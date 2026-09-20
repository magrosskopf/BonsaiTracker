import { CARE_PROFILE_CHAPTER_KEYS, type CareProfile, type CareTaskGuidance } from "./profiles";
import type { CarePlanRule } from "./rules";

function isNonEmpty(value: string | null | undefined): boolean {
  return Boolean(value?.trim());
}

export function validateCareProfileStructure(profile: CareProfile): string[] {
  const issues: string[] = [];
  const sourceIds = new Set(profile.sources.map((source) => source.id));
  const chaptersByKey = new Map(profile.chapters.map((chapter) => [chapter.key, chapter]));

  for (const key of CARE_PROFILE_CHAPTER_KEYS) {
    const chapter = chaptersByKey.get(key);
    if (!chapter) {
      issues.push(`Pflichtkapitel fehlt: ${key}`);
      continue;
    }
    if (!isNonEmpty(chapter.title) || !isNonEmpty(chapter.summary)) {
      issues.push(`Kapitel ${key} hat keinen Titel oder keine Zusammenfassung.`);
    }
    if (chapter.applicable && chapter.body.length === 0) {
      issues.push(`Kapitel ${key} hat keinen Inhalt.`);
    }
    if (chapter.sourceRefs.length === 0) {
      issues.push(`Kapitel ${key} hat keine Quellenreferenz.`);
    }
    for (const sourceRef of chapter.sourceRefs) {
      if (!sourceIds.has(sourceRef)) issues.push(`Kapitel ${key} verweist auf unbekannte Quelle ${sourceRef}.`);
    }
  }

  if (!isNonEmpty(profile.key) || !isNonEmpty(profile.contentVersion) || !isNonEmpty(profile.acceptedBotanicalName)) {
    issues.push("Profilidentität oder Inhaltsversion fehlt.");
  }
  if (profile.freeWarnings.length === 0) issues.push("Kostenlose Schutzwarnungen fehlen.");
  if (!isNonEmpty(profile.review.contentOwner)) issues.push("Inhaltsverantwortung fehlt.");
  return issues;
}

export function getCareProfilePublicationIssues(profile: CareProfile): string[] {
  const issues = validateCareProfileStructure(profile);
  if (profile.maturity !== "PUBLISHED") issues.push("Profil ist nicht als PUBLISHED freigegeben.");
  if (!isNonEmpty(profile.review.reviewedAt)) issues.push("Fachreview-Datum fehlt.");
  if (!isNonEmpty(profile.review.reviewerRole)) issues.push("Fachreview-Rolle fehlt.");
  return issues;
}

export function validateCareTaskGuidance(guidance: CareTaskGuidance, sourceIds: ReadonlySet<string>): string[] {
  const issues: string[] = [];
  if (!isNonEmpty(guidance.rationale) || guidance.observe.length === 0 || guidance.sourceRefs.length === 0) {
    issues.push("Aufgabenbegründung, Beobachtung oder Quellen fehlen.");
  }
  if (guidance.riskLevel === "HIGH" && (guidance.preconditions.length === 0 || guidance.contraindications.length === 0 || guidance.aftercare.length === 0)) {
    issues.push("Risikoreiche Aufgabe benötigt Voraussetzungen, Gegenanzeigen und Nachsorge.");
  }
  for (const sourceRef of guidance.sourceRefs) {
    if (!sourceIds.has(sourceRef)) issues.push(`Aufgabe verweist auf unbekannte Quelle ${sourceRef}.`);
  }
  return issues;
}

export function validateCareProfileRules(profile: CareProfile, rules: readonly CarePlanRule[]): string[] {
  const profileRules = rules.filter((rule) => rule.speciesIds.includes(profile.speciesId));
  if (profileRules.length === 0) return ["Pflegeprofil hat keine Pflegeplan-Regeln."];
  const sourceIds = new Set(profile.sources.map((source) => source.id));
  return profileRules.flatMap((rule) => {
    if (!rule.guidance) return [`Regel ${rule.id} hat keine erweiterte Aufgabenbeschreibung.`];
    return validateCareTaskGuidance(rule.guidance, sourceIds).map((issue) => `Regel ${rule.id}: ${issue}`);
  });
}
