import type { CarePlanSpeciesId } from "./catalog";

export const CARE_PROFILE_MATURITIES = ["LEGACY", "DRAFT", "REVIEWED", "PUBLISHED"] as const;
export type CareProfileMaturity = (typeof CARE_PROFILE_MATURITIES)[number];

export const CARE_PROFILE_CHAPTER_KEYS = [
  "suitability",
  "location",
  "watering",
  "substrate",
  "fertilizing",
  "repotting",
  "pruning",
  "wiring",
  "overwintering",
  "problems",
  "seasonalOverview",
] as const;
export type CareProfileChapterKey = (typeof CARE_PROFILE_CHAPTER_KEYS)[number];

export interface CareProfileSource {
  id: string;
  title: string;
  url: string;
  kind: "TAXONOMY" | "HORTICULTURE" | "BONSAI";
}

export interface CareProfileChapter {
  key: CareProfileChapterKey;
  title: string;
  summary: string;
  body: readonly string[];
  sourceRefs: readonly string[];
  applicable: boolean;
}

export interface CareTaskGuidance {
  rationale: string;
  observe: readonly string[];
  preconditions: readonly string[];
  contraindications: readonly string[];
  steps: readonly string[];
  aftercare: readonly string[];
  riskLevel: "LOW" | "MEDIUM" | "HIGH";
  sourceRefs: readonly string[];
}

export interface CareProfile {
  key: string;
  speciesId: CarePlanSpeciesId;
  contentVersion: string;
  maturity: CareProfileMaturity;
  locale: "de-DE";
  displayName: string;
  acceptedBotanicalName: string;
  taxonRank: "SPECIES" | "GENUS" | "HYBRID" | "GROUP";
  family: string;
  botanicalSynonyms: readonly string[];
  tradeNames: readonly string[];
  commonNames: readonly string[];
  scope: {
    includes: string;
    excludes: string;
  };
  freeSummary: string;
  freeWarnings: readonly string[];
  chapters: readonly CareProfileChapter[];
  sources: readonly CareProfileSource[];
  review: {
    contentOwner: string;
    reviewedAt: string | null;
    reviewerRole: string | null;
    limitations: readonly string[];
  };
}

export const FICUS_CARE_PROFILE: CareProfile = {
  key: "ficus-microcarpa",
  speciesId: "ficus",
  contentVersion: "2026-09-15.ficus-profile.v1",
  maturity: "PUBLISHED",
  locale: "de-DE",
  displayName: "Ficus microcarpa",
  acceptedBotanicalName: "Ficus microcarpa L.f.",
  taxonRank: "SPECIES",
  family: "Moraceae",
  botanicalSynonyms: ["Urostigma microcarpum (L.f.) Miq."],
  tradeNames: ["Ginseng-Ficus", "Tiger Bark"],
  commonNames: ["Chinesische Feige", "Lorbeer-Feige"],
  scope: {
    includes: "Der bewusst gewählte Katalogeintrag Ficus microcarpa einschließlich handelsüblicher Formen dieser Art.",
    excludes: "Andere Ficus-Arten wie Ficus benjamina sowie Pflanzen, die nur unbestimmt als „Ficus“ bezeichnet wurden.",
  },
  freeSummary:
    "Tropischer bis subtropischer, nicht frostharter Bonsai für einen ganzjährig sehr hellen Standort; ein Sommeraufenthalt im Freien ist nur bei geeigneten Temperaturen und nach Gewöhnung sinnvoll.",
  freeWarnings: [
    "Nicht frosthart: vor kalter Zugluft und ungeeigneten Außentemperaturen schützen.",
    "Sehr hell stellen; dauerhaft zu wenig Licht schwächt den Baum und kann Blattfall begünstigen.",
    "Nach Substratzustand statt nach starrem Tagesintervall gießen und überschüssiges Wasser sicher ablaufen lassen.",
    "Staunässe vermeiden. Plötzlicher Blattfall ist ein unspezifisches Stresssignal und keine eindeutige Ferndiagnose.",
  ],
  sources: [
    {
      id: "kew-powo-ficus-microcarpa",
      title: "Plants of the World Online: Ficus microcarpa L.f.",
      url: "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:853217-1",
      kind: "TAXONOMY",
    },
    {
      id: "bonsai-empire-ficus",
      title: "Bonsai Empire: Ficus Bonsai care",
      url: "https://www.bonsaiempire.com/tree-species/ficus",
      kind: "BONSAI",
    },
    {
      id: "bonsai4me-ficus",
      title: "Bonsai4Me: Ficus/Fig Bonsai",
      url: "https://bonsai4me.com/speciesguides/ficus-fig-bonsai/",
      kind: "BONSAI",
    },
    {
      id: "bonsai-empire-repotting",
      title: "Bonsai Empire: Repotting Bonsai",
      url: "https://www.bonsaiempire.com/basics/bonsai-care/repotting",
      kind: "BONSAI",
    },
  ],
  chapters: [
    {
      key: "suitability",
      title: "Eignung und Erfolgsfaktoren",
      summary: "Robust gegenüber Formschnitt, aber dauerhaft auf viel Licht, Wärme und kontrollierte Wasserversorgung angewiesen.",
      body: [
        "Ficus microcarpa eignet sich für die Indoor-Haltung, wenn der Platz ganzjährig sehr hell und temperaturstabil ist.",
        "Die wichtigsten Erfolgsfaktoren sind ausreichend Licht, ein luftiges Substrat, bedarfsgerechtes Gießen und Arbeiten nur an einem gesund wachsenden Baum.",
      ],
      sourceRefs: ["kew-powo-ficus-microcarpa", "bonsai-empire-ficus", "bonsai4me-ficus"],
      applicable: true,
    },
    {
      key: "location",
      title: "Standort, Licht und Luftbewegung",
      summary: "Sehr hell, ohne kalte Zugluft; stärkere Sommersonne langsam angewöhnen.",
      body: [
        "Innen möglichst nah an ein sehr helles Fenster stellen. Bei zu wenig Licht werden Triebe schwächer und Blattabstände größer.",
        "Ein warmer Sommerplatz im Freien kann das Wachstum fördern. Den Baum schrittweise an intensiveres Licht gewöhnen und vor kalten Nächten rechtzeitig wieder schützen.",
      ],
      sourceRefs: ["bonsai-empire-ficus", "bonsai4me-ficus"],
      applicable: true,
    },
    {
      key: "watering",
      title: "Bewässerung",
      summary: "Substrat regelmäßig prüfen und durchdringend gießen, sobald die Oberfläche leicht abtrocknet.",
      body: [
        "Kein starres Intervall verwenden: Verbrauch und Abtrocknung ändern sich mit Licht, Temperatur, Wachstum, Topf und Substrat.",
        "Beim Gießen den Ballen vollständig benetzen und freien Wasserabzug sicherstellen. Weder dauerhaft nass halten noch vollständig austrocknen lassen.",
      ],
      sourceRefs: ["bonsai-empire-ficus", "bonsai4me-ficus"],
      applicable: true,
    },
    {
      key: "substrate",
      title: "Substrat und Drainage",
      summary: "Ein strukturstabiles, luftiges Substrat muss Wasser aufnehmen und zugleich sicher ableiten.",
      body: [
        "Verdichtetes, lange nasses Substrat erschwert die Sauerstoffversorgung der Wurzeln. Körnung und Wasserspeicherung müssen zum Standort und Gießverhalten passen.",
      ],
      sourceRefs: ["bonsai4me-ficus", "bonsai-empire-repotting"],
      applicable: true,
    },
    {
      key: "fertilizing",
      title: "Düngung",
      summary: "Nur einen gesunden, aktiv wachsenden Baum passend zu seiner Wachstumsstärke düngen.",
      body: [
        "Licht, Temperatur und Gesundheit bestimmen den Nährstoffbedarf. Bei Wachstumsstopp, Krankheit oder kurz nach belastenden Arbeiten nicht schematisch weiterdüngen.",
      ],
      sourceRefs: ["bonsai-empire-ficus", "bonsai4me-ficus"],
      applicable: true,
    },
    {
      key: "repotting",
      title: "Umtopfen und Wurzelarbeit",
      summary: "Den Bedarf am Wurzelballen, Wasserabzug, Substratzustand und Wachstum prüfen, nicht allein am Kalender.",
      body: [
        "Umtopfen erwägen, wenn Wurzeln den Ballen dicht umkreisen, der Wasserabzug nachlässt oder das Substrat seine Struktur verliert.",
        "Stärkere Wurzelarbeit nur bei gesundem, aktivem Baum und verlässlichen warmen, hellen Erholungsbedingungen durchführen.",
      ],
      sourceRefs: ["bonsai-empire-ficus", "bonsai4me-ficus", "bonsai-empire-repotting"],
      applicable: true,
    },
    {
      key: "pruning",
      title: "Schnitt und Aufbau",
      summary: "Erhaltungsschnitt und Aufbauwachstum nach Ziel und tatsächlicher Wuchskraft unterscheiden.",
      body: [
        "Für Verdickung oder neue Struktur Triebe länger wachsen lassen; für eine bestehende Silhouette kräftige neue Triebe gezielt zurücknehmen.",
        "Teil- oder Vollentlaubung ist eine fortgeschrittene Technik und keine pauschale Standardmaßnahme. Sie kommt nur für sehr gesunde, kräftig wachsende Bäume unter geeigneten Erholungsbedingungen infrage.",
      ],
      sourceRefs: ["bonsai-empire-ficus", "bonsai4me-ficus"],
      applicable: true,
    },
    {
      key: "wiring",
      title: "Drahten und Formgebung",
      summary: "Flexible Triebe lassen sich formen, Draht kann aber schnell Druckstellen verursachen.",
      body: [
        "Draht regelmäßig kontrollieren und entfernen, bevor er einschneidet. Bei stärker werdenden Ästen alternative Zugdrähte oder erneutes Drahten erwägen.",
      ],
      sourceRefs: ["bonsai-empire-ficus"],
      applicable: true,
    },
    {
      key: "overwintering",
      title: "Überwinterung und Temperatur",
      summary: "Frostfrei, hell und ohne kalte Zugluft überwintern; weniger Wachstum bedeutet meist weniger Wasser- und Nährstoffverbrauch.",
      body: [
        "Temperaturgrenzen sind Orientierung, keine Garantie. Lokales Mikroklima, Lichtangebot und Baumzustand haben Vorrang.",
      ],
      sourceRefs: ["kew-powo-ficus-microcarpa", "bonsai-empire-ficus", "bonsai4me-ficus"],
      applicable: true,
    },
    {
      key: "problems",
      title: "Stress, Schädlinge und Pflegefehler",
      summary: "Blattfall oder Vergilbung können unter anderem auf Lichtmangel, Gießfehler, Zugluft oder Standortwechsel hinweisen.",
      body: [
        "Ursachen systematisch prüfen, statt aus einem einzelnen Symptom eine Diagnose abzuleiten.",
        "Blattunterseiten und Triebe regelmäßig auf Schildläuse und Spinnmilben kontrollieren. Behandlung an Befall, Baumzustand und Produktzulassung ausrichten.",
      ],
      sourceRefs: ["bonsai-empire-ficus", "bonsai4me-ficus"],
      applicable: true,
    },
    {
      key: "seasonalOverview",
      title: "Jahresüberblick für Mitteleuropa",
      summary: "Kalenderfenster dienen nur als Anlass zur Zustandsprüfung; Licht, Temperatur und aktives Wachstum entscheiden.",
      body: [
        "Im Frühjahr Licht und Wachstum beobachten und bei Bedarf den Wurzelballen prüfen. Im warmen Halbjahr können Wachstum, Düngung und Gestaltung intensiver sein.",
        "Vor kühlen Nächten rechtzeitig an den hellen Innenstandort zurückkehren. Im Winter Pflege an das meist geringere Licht und Wachstum anpassen.",
      ],
      sourceRefs: ["bonsai-empire-ficus", "bonsai4me-ficus", "bonsai-empire-repotting"],
      applicable: true,
    },
  ],
  review: {
    contentOwner: "Bonsai Tracker Redaktion",
    reviewedAt: "2026-09-20",
    reviewerRole: "Fachkundiger Bonsai-Praktiker",
    limitations: [
      "Konkrete Temperaturangaben bleiben bewusst konservative Orientierung und werden nicht als Garantie formuliert.",
    ],
  },
};

const careProfilesBySpecies: ReadonlyMap<CarePlanSpeciesId, CareProfile> = new Map([[FICUS_CARE_PROFILE.speciesId, FICUS_CARE_PROFILE]]);

export function getCareProfile(speciesId: CarePlanSpeciesId | null | undefined): CareProfile | null {
  return speciesId ? careProfilesBySpecies.get(speciesId) ?? null : null;
}

export function isPublishedCareProfile(profile: CareProfile | null | undefined): profile is CareProfile {
  return profile?.maturity === "PUBLISHED";
}
