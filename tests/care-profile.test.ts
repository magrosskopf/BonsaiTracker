import assert from "node:assert/strict";
import test from "node:test";
import { getCarePlanSpecies } from "@/lib/care-plans/catalog";
import { serializeCarePlanContext, serializeCareProfile } from "@/lib/care-plans/presentation";
import { getCareProfilePublicationIssues, validateCareProfileRules, validateCareProfileStructure, validateCareTaskGuidance } from "@/lib/care-plans/profile-validation";
import { CARE_PROFILE_CHAPTER_KEYS, FICUS_CARE_PROFILE, type CareProfile } from "@/lib/care-plans/profiles";
import { CARE_PLAN_RULES } from "@/lib/care-plans/rules";
import type { CarePlanContext } from "@/lib/care-plans/service";

test("published Ficus profile has complete sourced chapters and review metadata", () => {
  assert.deepEqual(validateCareProfileStructure(FICUS_CARE_PROFILE), []);
  assert.deepEqual(FICUS_CARE_PROFILE.chapters.map((chapter) => chapter.key), [...CARE_PROFILE_CHAPTER_KEYS]);
  assert.equal(FICUS_CARE_PROFILE.maturity, "PUBLISHED");
  assert.equal(FICUS_CARE_PROFILE.review.reviewedAt, "2026-09-20");
  assert.equal(FICUS_CARE_PROFILE.review.reviewerRole, "Fachkundiger Bonsai-Praktiker");
  assert.deepEqual(getCareProfilePublicationIssues(FICUS_CARE_PROFILE), []);
});

test("Ficus identity separates botanical synonyms from trade names and carries free safety warnings", () => {
  assert.equal(FICUS_CARE_PROFILE.acceptedBotanicalName, "Ficus microcarpa L.f.");
  assert.deepEqual(FICUS_CARE_PROFILE.botanicalSynonyms, ["Urostigma microcarpum (L.f.) Miq."]);
  assert.ok(FICUS_CARE_PROFILE.tradeNames.includes("Ginseng-Ficus"));
  const warnings = FICUS_CARE_PROFILE.freeWarnings.join("\n");
  assert.match(warnings, /Nicht frosthart/i);
  assert.match(warnings, /Licht/i);
  assert.match(warnings, /Substratzustand/i);
  assert.match(warnings, /Staunässe/i);
});

test("every Ficus rule has valid guidance and risky work has safeguards", () => {
  const sourceIds = new Set(FICUS_CARE_PROFILE.sources.map((source) => source.id));
  const ficusRules = CARE_PLAN_RULES.filter((rule) => rule.speciesIds.includes("ficus"));
  assert.ok(ficusRules.length > 0);
  for (const rule of ficusRules) {
    assert.ok(rule.guidance, `${rule.id} has no guidance`);
    assert.deepEqual(validateCareTaskGuidance(rule.guidance!, sourceIds), []);
  }
  assert.deepEqual(validateCareProfileRules(FICUS_CARE_PROFILE, CARE_PLAN_RULES), []);
});

test("draft and missing entitlement both prevent Plus profile and task details from serialization", () => {
  const draft: CareProfile = {
    ...FICUS_CARE_PROFILE,
    maturity: "DRAFT",
    review: { ...FICUS_CARE_PROFILE.review, reviewedAt: null, reviewerRole: null },
  };
  const profileWithoutEntitlement = serializeCareProfile(FICUS_CARE_PROFILE, false);
  const draftWithEntitlement = serializeCareProfile(draft, true);
  assert.equal("chapters" in profileWithoutEntitlement, false);
  assert.equal("chapters" in draftWithEntitlement, false);
  assert.ok(profileWithoutEntitlement.freeWarnings.length > 0);

  const species = getCarePlanSpecies("ficus")!;
  const context = {
    bonsai: { id: 7, care_plan_species_id: "ficus", care_plan_active: false, care_plan_version: null, indoor_outdoor: "INDOOR" },
    species,
    preview: [{
      date: "2026-04-01",
      targetMonth: "2026-04-01",
      careType: "REPOTTING",
      title: "Umtopfbedarf beurteilen",
      note: "Kurzfassung",
      ruleId: "ficus-repot-assessment",
      speciesId: "ficus",
      version: "2026-09-15.ficus.v1",
      guidance: CARE_PLAN_RULES.find((rule) => rule.id === "ficus-repot-assessment")!.guidance,
    }],
    entitlementActive: false,
    replacementSuggested: false,
  } as CarePlanContext;
  const serialized = serializeCarePlanContext(context);
  assert.equal("details" in serialized.preview[0], false);
});

test("only an entitled and review-complete published profile exposes Plus chapters", () => {
  const published: CareProfile = {
    ...FICUS_CARE_PROFILE,
    maturity: "PUBLISHED",
    review: { ...FICUS_CARE_PROFILE.review, reviewedAt: "2026-09-20", reviewerRole: "Bonsai practitioner" },
  };
  const free = serializeCareProfile(published, false);
  const entitled = serializeCareProfile(published, true);
  assert.equal("chapters" in free, false);
  assert.equal("sources" in free, false);
  assert.equal("chapters" in entitled, true);
  assert.equal(entitled.publishedProfileAvailable, true);
});
