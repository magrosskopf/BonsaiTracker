import assert from "node:assert/strict";
import test from "node:test";
import { stripeSubscriptionStatusGrantsCarePlan } from "@/lib/care-plans/entitlements";
import { selectCarePlanSubscription } from "@/lib/billing/plus";

test("stripe status mapping grants care-plan entitlement only for active subscription states", () => {
  for (const status of ["active", "trialing"]) {
    assert.equal(stripeSubscriptionStatusGrantsCarePlan(status), true, status);
  }

  for (const status of ["past_due", "unpaid", "canceled", "incomplete", "incomplete_expired", "paused", undefined, null, "mystery"]) {
    assert.equal(stripeSubscriptionStatusGrantsCarePlan(status), false, String(status));
  }
});

test("only the configured Plus Price can back a care-plan entitlement", () => {
  const subscriptions = [
    { id: "sub_supporter", status: "active", items: { data: [{ price: { id: "price_supporter" } }] } },
    { id: "sub_plus", status: "active", current_period_end: 1_800_000_000, items: { data: [{ price: { id: "price_plus" } }] } },
  ];
  assert.equal(selectCarePlanSubscription(subscriptions, "price_plus")?.id, "sub_plus");
  assert.equal(selectCarePlanSubscription(subscriptions, "price_missing"), null);
});
