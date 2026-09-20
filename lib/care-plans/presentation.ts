import type { CarePlanContext } from "./service";
import { getCareProfilePublicationIssues, validateCareProfileRules } from "./profile-validation";
import { getCareProfile, isPublishedCareProfile, type CareProfile } from "./profiles";
import { CARE_PLAN_RULES } from "./rules";

function isPublishable(profile: CareProfile): boolean {
  return (
    isPublishedCareProfile(profile) &&
    getCareProfilePublicationIssues(profile).length === 0 &&
    validateCareProfileRules(profile, CARE_PLAN_RULES).length === 0
  );
}

export function serializeCareProfile(profile: CareProfile, entitlementActive: boolean) {
  const published = isPublishable(profile);
  const canAccessDetails = entitlementActive && published;

  return {
    key: profile.key,
    contentVersion: profile.contentVersion,
    maturity: profile.maturity,
    displayName: profile.displayName,
    acceptedBotanicalName: profile.acceptedBotanicalName,
    taxonRank: profile.taxonRank,
    family: profile.family,
    scope: profile.scope,
    freeSummary: profile.freeSummary,
    freeWarnings: profile.freeWarnings,
    publishedProfileAvailable: published,
    ...(canAccessDetails
      ? {
          chapters: profile.chapters,
          sources: profile.sources,
          review: profile.review,
          botanicalSynonyms: profile.botanicalSynonyms,
          tradeNames: profile.tradeNames,
          commonNames: profile.commonNames,
        }
      : {}),
  };
}

export function serializeCarePlanContext(context: CarePlanContext) {
  const profile = getCareProfile(context.species?.id);
  const profilePublished = Boolean(profile && isPublishable(profile));
  const canAccessDetails = context.entitlementActive && profilePublished;

  return {
    bonsaiId: context.bonsai.id,
    carePlanSpeciesId: context.bonsai.care_plan_species_id,
    carePlanActive: context.bonsai.care_plan_active,
    carePlanVersion: context.bonsai.care_plan_version,
    species: context.species,
    profile: profile ? serializeCareProfile(profile, context.entitlementActive) : null,
    preview: context.preview.map(({ guidance, ...item }) => ({
      ...item,
      ...(canAccessDetails && guidance ? { details: guidance } : {}),
    })),
    entitlementActive: context.entitlementActive,
    replacementSuggested: context.replacementSuggested,
    activationRequirement:
      context.species?.id === "ficus" && !context.bonsai.indoor_outdoor
        ? "Bitte lege in den Bonsai-Grunddaten zuerst die Haltung fest."
        : null,
    note: "Pflegeplan-Termine sind typische Monatszeitpunkte. Bitte prüfe deinen Bonsai vor jeder Maßnahme.",
  };
}
