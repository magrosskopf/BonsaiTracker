import { createHmac, timingSafeEqual } from "node:crypto";
import type { NextApiRequest } from "next";
import {
  buildCheckoutIdempotencyKey,
  classifyStripePurchase,
  type BillingOffer,
  type BillingPlan,
  type PlusOffer,
  type StripeCheckoutSessionSummary,
  type StripePriceLike,
  type StripePurchaseState,
  type StripeSubscriptionSummary,
  selectCarePlanSubscription,
  toPlusOffer,
  toSupporterOffer,
} from "@/lib/billing/plus";
import { getOptionalStripeSupporterPriceId, getStripeServerConfig, getStripeSupporterPriceId } from "@/lib/config/runtime";

interface StripeSession {
  id: string;
  url: string | null;
  customer: string | null;
}

interface StripeList<T> {
  data: T[];
  has_more: boolean;
}

export interface StripeSubscriptionLike {
  id: string;
  customer: string;
  status: string;
  current_period_end?: number | null;
}

function getPriceId(plan: BillingPlan): string {
  return plan === "supporter" ? getStripeSupporterPriceId() : getStripeServerConfig().carePlanPriceId;
}

function encodeForm(data: Record<string, string | number | null | undefined>): URLSearchParams {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(data)) {
    if (value !== undefined && value !== null) {
      params.set(key, String(value));
    }
  }
  return params;
}

async function stripeRequest<T>(
  path: string,
  body: Record<string, string | number | null | undefined> = {},
  method: "GET" | "POST" = "POST",
  idempotencyKey?: string,
): Promise<T> {
  const { secretKey } = getStripeServerConfig();
  const encoded = encodeForm(body);
  const response = await fetch(`https://api.stripe.com/v1${path}${method === "GET" && encoded.size ? `?${encoded}` : ""}`, {
    method,
    headers: {
      Authorization: `Bearer ${secretKey}`,
      "Content-Type": "application/x-www-form-urlencoded",
      ...(idempotencyKey ? { "Idempotency-Key": idempotencyKey } : {}),
    },
    body: method === "POST" ? encoded : undefined,
  });
  const json = (await response.json()) as T & { error?: { message?: string } };
  if (!response.ok) {
    throw new Error(json.error?.message ?? "Stripe request failed.");
  }
  return json;
}

export async function getCurrentPlusOffer(): Promise<PlusOffer> {
  const { carePlanPriceId } = getStripeServerConfig();
  const price = await stripeRequest<StripePriceLike>(`/prices/${encodeURIComponent(carePlanPriceId)}`, { "expand[]": "product" }, "GET");
  const offer = toPlusOffer(price);
  if (!offer) {
    throw new Error("The configured Stripe Price is not an active annual EUR subscription offer.");
  }
  return offer;
}

export async function getCurrentSupporterOffer(): Promise<BillingOffer> {
  const supporterPriceId = getStripeSupporterPriceId();
  const price = await stripeRequest<StripePriceLike>(`/prices/${encodeURIComponent(supporterPriceId)}`, { "expand[]": "product" }, "GET");
  const offer = toSupporterOffer(price);
  if (!offer) {
    throw new Error("The configured Stripe Supporter Price must be an active annual 5.99 EUR subscription offer.");
  }
  return offer;
}

export async function createStripeCustomer(email: string | null, userId: string): Promise<string> {
  const customer = await stripeRequest<{ id: string }>("/customers", {
    email,
    "metadata[user_id]": userId,
  }, "POST", `plus-customer:${userId}`);
  return customer.id;
}

async function listStripeCollection<T extends { id: string }>(
  path: string,
  parameters: Record<string, string | number>,
): Promise<T[]> {
  const items: T[] = [];
  let startingAfter: string | undefined;
  while (true) {
    const page = await stripeRequest<StripeList<T>>(path, {
      ...parameters,
      limit: 100,
      starting_after: startingAfter,
    }, "GET");
    items.push(...page.data);
    if (!page.has_more || page.data.length === 0) return items;
    startingAfter = page.data[page.data.length - 1].id;
  }
}

async function getStripePurchases(customerId: string): Promise<{
  sessions: StripeCheckoutSessionSummary[];
  subscriptions: StripeSubscriptionSummary[];
}> {
  const [sessions, subscriptions] = await Promise.all([
    listStripeCollection<StripeCheckoutSessionSummary>("/checkout/sessions", { customer: customerId }),
    listStripeCollection<StripeSubscriptionSummary>("/subscriptions", { customer: customerId, status: "all" }),
  ]);
  await Promise.all(sessions.map(async (session) => {
    if (session.status !== "open" || session.metadata?.price_id) return;
    session.line_items = await stripeRequest<StripeList<{ id: string; price: { id: string } | string | null }>>(
      `/checkout/sessions/${encodeURIComponent(session.id)}/line_items`,
      { limit: 100 },
      "GET",
    );
  }));
  return { sessions, subscriptions };
}

export async function getStripePurchaseState(customerId: string, plan: BillingPlan = "plus"): Promise<StripePurchaseState> {
  const { sessions, subscriptions } = await getStripePurchases(customerId);
  return classifyStripePurchase(sessions, subscriptions, getPriceId(plan));
}

export async function getStripeBillingOverview(customerId: string, plan: BillingPlan): Promise<{
  purchaseState: StripePurchaseState;
  canCheckout: boolean;
}> {
  const { sessions, subscriptions } = await getStripePurchases(customerId);
  const plusPriceId = getStripeServerConfig().carePlanPriceId;
  const supporterPriceId = getOptionalStripeSupporterPriceId();
  const purchaseState = classifyStripePurchase(sessions, subscriptions, getPriceId(plan));
  const appStates = [classifyStripePurchase(sessions, subscriptions, plusPriceId)];
  if (supporterPriceId) {
    appStates.push(classifyStripePurchase(sessions, subscriptions, supporterPriceId));
  }
  return { purchaseState, canCheckout: appStates.every((state) => state.kind === "available") };
}

export async function getCarePlanEntitlementSnapshot(customerId: string): Promise<StripeSubscriptionSummary | null> {
  const subscriptions = await listStripeCollection<StripeSubscriptionSummary>("/subscriptions", { customer: customerId, status: "all" });
  return selectCarePlanSubscription(subscriptions, getStripeServerConfig().carePlanPriceId);
}

export async function retrieveCheckoutSession(sessionId: string): Promise<StripeCheckoutSessionSummary> {
  return stripeRequest<StripeCheckoutSessionSummary>(`/checkout/sessions/${encodeURIComponent(sessionId)}`, {}, "GET");
}

export async function createCarePlanCheckoutSession(input: {
  userId: string;
  customerId: string;
  bonsaiId?: number | null;
  purchaseState: StripePurchaseState;
}): Promise<StripeSession> {
  return createSubscriptionCheckoutSession({ ...input, plan: "plus" });
}

export async function createSubscriptionCheckoutSession(input: {
  userId: string;
  customerId: string;
  plan: BillingPlan;
  bonsaiId?: number | null;
  purchaseState: StripePurchaseState;
}): Promise<StripeSession> {
  const { appUrl } = getStripeServerConfig();
  const priceId = getPriceId(input.plan);
  const contextPath = input.bonsaiId ? `/bonsai/${input.bonsaiId}` : "/profile";
  return stripeRequest<StripeSession>("/checkout/sessions", {
    mode: "subscription",
    customer: input.customerId,
    "line_items[0][price]": priceId,
    "line_items[0][quantity]": 1,
    success_url: `${appUrl}${contextPath}?checkout=success&plan=${input.plan}&session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${appUrl}${contextPath}?checkout=cancelled&plan=${input.plan}`,
    "metadata[user_id]": input.userId,
    "metadata[price_id]": priceId,
    "metadata[plan]": input.plan,
    "metadata[bonsai_id]": input.bonsaiId ?? null,
    "subscription_data[metadata][user_id]": input.userId,
    "subscription_data[metadata][plan]": input.plan,
  }, "POST", buildCheckoutIdempotencyKey(input.userId, input.purchaseState, input.plan));
}

export async function createCustomerPortalSession(customerId: string): Promise<StripeSession> {
  const { appUrl } = getStripeServerConfig();
  return stripeRequest<StripeSession>("/billing_portal/sessions", {
    customer: customerId,
    return_url: `${appUrl}/profile`,
  });
}

export async function readRawBody(req: NextApiRequest): Promise<Buffer> {
  const chunks: Buffer[] = [];
  for await (const chunk of req) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  }
  return Buffer.concat(chunks);
}

function parseStripeSignature(header: string | string[] | undefined): { timestamp: string; signatures: string[] } | null {
  const raw = Array.isArray(header) ? header[0] : header;
  if (!raw) {
    return null;
  }
  const parts = raw.split(",").map((part) => part.split("="));
  const timestamp = parts.find(([key]) => key === "t")?.[1];
  const signatures = parts.filter(([key]) => key === "v1").map(([, value]) => value);
  return timestamp && signatures.length ? { timestamp, signatures } : null;
}

export function verifyStripeWebhookSignature(rawBody: Buffer, signatureHeader: string | string[] | undefined): boolean {
  const { webhookSecret } = getStripeServerConfig();
  const parsed = parseStripeSignature(signatureHeader);
  if (!parsed) {
    return false;
  }
  const expected = createHmac("sha256", webhookSecret)
    .update(`${parsed.timestamp}.${rawBody.toString("utf8")}`)
    .digest("hex");
  const expectedBuffer = Buffer.from(expected);
  return parsed.signatures.some((signature) => {
    const signatureBuffer = Buffer.from(signature);
    return signatureBuffer.length === expectedBuffer.length && timingSafeEqual(signatureBuffer, expectedBuffer);
  });
}

export function currentPeriodEndFromStripe(seconds: number | null | undefined): string | null {
  return seconds ? new Date(seconds * 1000).toISOString() : null;
}
