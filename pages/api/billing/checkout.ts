import type { NextApiRequest, NextApiResponse } from "next";
import { requireUser } from "@/lib/authz";
import { fail, ok } from "@/lib/api/response";
import {
  createStripeCustomer,
  createSubscriptionCheckoutSession,
  getCurrentPlusOffer,
  getCurrentSupporterOffer,
  getStripeBillingOverview,
} from "@/lib/stripe/server";
import type { BillingPlan } from "@/lib/billing/plus";
import { getStripeCustomer, upsertStripeCustomer } from "@/lib/repositories/profiles";

export default async function handler(req: NextApiRequest, res: NextApiResponse): Promise<void> {
  const actor = await requireUser(req, res);
  if (!actor) {
    return;
  }
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    fail(res, "BAD_REQUEST", `Methode ${req.method} wird nicht unterstützt.`, 400);
    return;
  }

  try {
    const requestedPlan = req.body?.plan ?? "plus";
    if (requestedPlan !== "plus" && requestedPlan !== "supporter") {
      fail(res, "BAD_REQUEST", "Ungültiger Abo-Plan.", 400);
      return;
    }
    const plan: BillingPlan = requestedPlan;
    const bonsaiId = req.body?.bonsaiId ? Number(req.body.bonsaiId) : null;
    if (bonsaiId !== null && (!Number.isInteger(bonsaiId) || bonsaiId <= 0)) {
      fail(res, "BAD_REQUEST", "Ungültige Bonsai-ID.", 400);
      return;
    }
    if (plan === "supporter" && bonsaiId !== null) {
      fail(res, "BAD_REQUEST", "Der Supporter-Plan ist keinem einzelnen Bonsai zugeordnet.", 400);
      return;
    }
    await (plan === "supporter" ? getCurrentSupporterOffer() : getCurrentPlusOffer());
    const existing = await getStripeCustomer(actor.id);
    const customerId = existing?.stripe_customer_id ?? (await createStripeCustomer(actor.email, actor.id));
    if (!existing) {
      await upsertStripeCustomer(actor.id, customerId);
    }
    const overview = await getStripeBillingOverview(customerId, plan);
    const purchaseState = overview.purchaseState;
    if (purchaseState.kind === "checkout_processing") {
      ok(res, { kind: "processing" as const });
      return;
    }
    if (!overview.canCheckout || purchaseState.kind === "subscribed" || purchaseState.kind === "subscription_processing") {
      ok(res, { kind: "manage" as const });
      return;
    }
    const session = await createSubscriptionCheckoutSession({ userId: actor.id, customerId, plan, bonsaiId, purchaseState });
    ok(res, { kind: "redirect" as const, url: session.url });
  } catch {
    fail(res, "INTERNAL_SERVER_ERROR", "Das aktuelle Angebot konnte nicht geladen oder Stripe Checkout nicht gestartet werden. Bitte versuche es später erneut.", 500);
  }
}
