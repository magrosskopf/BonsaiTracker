import type { NextApiRequest, NextApiResponse } from "next";
import { fail, ok } from "@/lib/api/response";
import { requireUser } from "@/lib/authz";
import { getStripeCustomer } from "@/lib/repositories/profiles";
import { getCurrentPlusOffer, getCurrentSupporterOffer, getStripeBillingOverview } from "@/lib/stripe/server";
import type { BillingPlan, BillingStatus } from "@/lib/billing/plus";

export default async function handler(req: NextApiRequest, res: NextApiResponse): Promise<void> {
  const actor = await requireUser(req, res);
  if (!actor) return;
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    fail(res, "BAD_REQUEST", `Methode ${req.method} wird nicht unterstützt.`, 400);
    return;
  }

  const requestedPlan = Array.isArray(req.query.plan) ? req.query.plan[0] : req.query.plan;
  if (requestedPlan !== undefined && requestedPlan !== "plus" && requestedPlan !== "supporter") {
    fail(res, "BAD_REQUEST", "Ungültiger Abo-Plan.", 400);
    return;
  }
  const plan: BillingPlan = requestedPlan === "supporter" ? "supporter" : "plus";

  const customer = await getStripeCustomer(actor.id);
  let offer: BillingStatus["offer"] = null;
  let purchaseState: BillingStatus["purchaseState"] = customer ? "unavailable" : "available";
  let canCheckout = customer === null;
  try {
    offer = plan === "supporter" ? await getCurrentSupporterOffer() : await getCurrentPlusOffer();
  } catch {
    // The UI deliberately keeps product value visible without presenting stale price data.
  }
  if (customer) {
    try {
      const overview = await getStripeBillingOverview(customer.stripe_customer_id, plan);
      purchaseState = overview.purchaseState.kind;
      canCheckout = overview.canCheckout;
    } catch {
      purchaseState = "unavailable";
      canCheckout = false;
    }
  }
  ok(res, { offer, purchaseState, canManage: customer !== null, canCheckout: canCheckout && offer !== null } satisfies BillingStatus);
}
