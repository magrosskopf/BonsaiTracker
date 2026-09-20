import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";

const source = (...parts: string[]) => readFileSync(join(process.cwd(), ...parts), "utf8");

test("quickstart points to the optional care-plan species and distinguishes it from free text", () => {
  const form = source("components", "BonsaiForm.tsx");
  const config = source("lib", "config", "forms.ts");
  assert.match(form, /Pflegeplan-Pflanzenart.*Weitere Details/s);
  assert.match(config, /Art-Freitext/);
  assert.match(config, /Pflegeplan-Pflanzenart/);
});

test("bonsai care-plan context keeps preview and exposes selection, purchase, return, activation and reminder paths", () => {
  const detail = source("pages", "bonsai", "[id].tsx");
  assert.match(detail, /id="pflegeplan"/);
  assert.match(detail, /Pflegeplan-Pflanzenart auswählen/);
  assert.match(detail, /PlusOfferCard/);
  assert.match(detail, /CheckoutReturnNotice/);
  assert.match(detail, /useBilling/);
  assert.doesNotMatch(detail, /apiFetch\("\/api\/billing\/(checkout|portal)"/);
  assert.match(detail, /System-Reminder wurden angelegt/);
  assert.match(detail, /href="\/reminders"/);
  assert.match(detail, /carePlan\.preview\.map/);
  assert.match(detail, /freeWarnings\.map/);
  assert.match(detail, /carePlan\.profile\?\.chapters/);
  assert.match(detail, /item\.details/);
  assert.match(detail, /activationRequirement/);
});

test("Plus messaging names only published profile depth and the available Ficus profile", () => {
  const offer = source("components", "PlusOfferCard.tsx");
  const home = source("pages", "index.tsx");
  for (const text of [offer, home]) {
    assert.match(text, /veröffentlichten Pflegeprofil/);
    assert.match(text, /Vollprofil.*Ficus microcarpa/s);
    assert.match(text, /Orientierung statt Garantie/);
    assert.doesNotMatch(text, /Ficus microcarpa.*Fachreview/s);
  }
});

test("profile offers Plus independently and never prints raw Stripe status values", () => {
  const profile = source("pages", "profile.tsx");
  assert.match(profile, /Bonsai Tracker Plus/);
  assert.match(profile, /PlusOfferCard/);
  assert.match(profile, /CheckoutReturnNotice/);
  assert.match(profile, /useBilling/);
  assert.doesNotMatch(profile, /apiFetch\("\/api\/billing\/(checkout|portal)"/);
  assert.match(profile, /Bonsai auswählen/);
  assert.doesNotMatch(profile, /carePlanEntitlement\.status/);
  assert.doesNotMatch(profile, /Status:/);
  assert.match(profile, /SupporterOfferCard/);
  assert.match(profile, /useBilling\("supporter"\)/);
});

test("home presents Free, Supporter and Plus in that order without a hard-coded Supporter price", () => {
  const home = source("pages", "index.tsx");
  const freePosition = home.indexOf(">Kostenlos<");
  const supporterPosition = home.indexOf('supporterOffer?.productName');
  const plusPosition = home.indexOf('offer?.productName');
  assert.ok(freePosition >= 0 && freePosition < supporterPosition && supporterPosition < plusPosition);
  assert.match(home, /keine zusätzlichen Funktionen/);
  assert.doesNotMatch(home, /5,99/);
});
