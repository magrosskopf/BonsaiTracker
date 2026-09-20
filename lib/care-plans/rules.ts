import type { IndoorOutdoorOption } from "@/types/domain";
import type { CarePlanSpeciesId } from "./catalog";
import type { CareTaskGuidance } from "./profiles";

/** Legacy rule version retained for the nine profiles that are not part of the Ficus pilot. */
export const CARE_PLAN_VERSION = "2026-09-06.v1";
export const FICUS_CARE_PLAN_VERSION = "2026-09-15.ficus.v1";

export const CARE_PLAN_CARE_TYPES = ["FERTILIZING", "PRUNING", "WIRING", "REPOTTING", "INSPECTION"] as const;
export type CarePlanCareType = (typeof CARE_PLAN_CARE_TYPES)[number];

export interface CarePlanRule {
  id: string;
  speciesIds: readonly CarePlanSpeciesId[];
  months: readonly number[];
  careType: CarePlanCareType;
  title: string;
  note: string;
  placement?: Exclude<IndoorOutdoorOption, "BEIDES">;
  guidance?: CareTaskGuidance;
}

const deciduous: CarePlanSpeciesId[] = ["chinese-elm", "japanese-maple", "hornbeam", "beech"];
const conifers: CarePlanSpeciesId[] = ["juniper", "pine"];
const flowering: CarePlanSpeciesId[] = ["azalea", "serissa"];
const tropical: CarePlanSpeciesId[] = ["serissa"];
const legacySpecies: CarePlanSpeciesId[] = ["chinese-elm", "japanese-maple", "juniper", "pine", "azalea", "privet", "hornbeam", "beech", "serissa"];

export const CARE_PLAN_RULES: readonly CarePlanRule[] = [
  {
    id: "spring-repot-check",
    speciesIds: legacySpecies,
    months: [3, 4],
    careType: "REPOTTING",
    title: "Umtopfen prüfen",
    note: "Wurzelballen und Substrat kontrollieren; nur bei passendem Zustand umtopfen.",
  },
  {
    id: "spring-fertilize-start",
    speciesIds: legacySpecies,
    months: [4, 5],
    careType: "FERTILIZING",
    title: "Düngesaison starten",
    note: "Nach stabilem Austrieb mit moderater Düngung beginnen.",
  },
  {
    id: "deciduous-structure-prune",
    speciesIds: deciduous,
    months: [2, 3],
    careType: "PRUNING",
    title: "Strukturschnitt prüfen",
    note: "Vor starkem Austrieb Verzweigung, Silhouette und Schnittstellen beurteilen.",
    placement: "OUTDOOR",
  },
  {
    id: "tropical-prune",
    speciesIds: tropical,
    months: [5, 8],
    careType: "PRUNING",
    title: "Formschnitt prüfen",
    note: "Lange Triebe einkürzen, wenn der Baum kräftig wächst.",
    placement: "INDOOR",
  },
  {
    id: "conifer-wire-check",
    speciesIds: conifers,
    months: [6, 9],
    careType: "WIRING",
    title: "Draht kontrollieren",
    note: "Drahtspuren früh erkennen und eingewachsene Drähte entfernen.",
  },
  {
    id: "azalea-after-flower",
    speciesIds: ["azalea"],
    months: [6],
    careType: "PRUNING",
    title: "Nach der Blüte schneiden",
    note: "Verblühtes entfernen und Form nur nach tatsächlicher Blüte korrigieren.",
  },
  {
    id: "summer-health-inspection",
    speciesIds: legacySpecies,
    months: [7, 8],
    careType: "INSPECTION",
    title: "Sommerkontrolle",
    note: "Laub, Substrat, Schädlinge und Hitzestress systematisch prüfen.",
  },
  {
    id: "autumn-fertilize-finish",
    speciesIds: legacySpecies,
    months: [9],
    careType: "FERTILIZING",
    title: "Herbstdüngung prüfen",
    note: "Düngung an Wachstum und Vorbereitung auf die Ruhephase anpassen.",
  },
  {
    id: "winter-wire-prune",
    speciesIds: [...deciduous, ...conifers],
    months: [11, 12],
    careType: "WIRING",
    title: "Wintergestaltung planen",
    note: "Laubfreie oder ruhigere Phasen für Drahtung und Strukturbeurteilung nutzen.",
    placement: "OUTDOOR",
  },
  {
    id: "ficus-repot-assessment",
    speciesIds: ["ficus"],
    months: [4, 5],
    careType: "REPOTTING",
    title: "Umtopfbedarf beurteilen",
    note: "Wurzelballen, Substratstruktur, Wasserabzug und aktive Erholungsvoraussetzungen gemeinsam prüfen.",
    guidance: {
      rationale: "Umtopfen soll verdichtetes Substrat oder einen durchwurzelten Ballen korrigieren, ist aber selbst eine starke Belastung.",
      observe: ["Umkreisen Wurzeln den Ballen?", "Läuft Gießwasser noch gleichmäßig ab?", "Wächst der Baum gesund und aktiv?"],
      preconditions: ["Gesunder Baum", "Aktives Wachstum", "Warmer, sehr heller Erholungsplatz"],
      contraindications: ["Akuter Schädlingsbefall oder deutliche Schwäche", "Kühle oder lichtarme Erholungsbedingungen", "Ballen und Substrat sind noch intakt"],
      steps: ["Ballen vorsichtig aus dem Topf heben und prüfen.", "Nur bei erkennbarem Bedarf umtopfen.", "Luftiges, zum Gießverhalten passendes Substrat verwenden."],
      aftercare: ["Vor Extremsonne und Zugluft schützen.", "Feuchte kontrollieren und erst nach stabiler Erholung wieder normal düngen."],
      riskLevel: "HIGH",
      sourceRefs: ["bonsai-empire-ficus", "bonsai4me-ficus", "bonsai-empire-repotting"],
    },
  },
  {
    id: "ficus-growth-fertilize",
    speciesIds: ["ficus"],
    months: [4, 6, 8],
    careType: "FERTILIZING",
    title: "Wachstum vor der Düngung prüfen",
    note: "Nur bei gesundem, aktivem Wachstum passend zu Licht und Temperatur düngen.",
    guidance: {
      rationale: "Der Nährstoffbedarf folgt der tatsächlichen Wachstumsleistung und nicht allein dem Kalendermonat.",
      observe: ["Bildet der Baum gesunde neue Triebe?", "Sind Licht, Temperatur und Wasserversorgung stabil?"],
      preconditions: ["Aktives Wachstum", "Gesunder Wurzelbereich"],
      contraindications: ["Wachstumsstopp", "Akute Schwäche", "Frisch durchgeführte starke Wurzelarbeit"],
      steps: ["Wachstum und Pflegebedingungen beurteilen.", "Düngung an Produktangabe und Wuchskraft anpassen."],
      aftercare: ["Reaktion des Baums und Salzspuren am Substrat beobachten."],
      riskLevel: "MEDIUM",
      sourceRefs: ["bonsai-empire-ficus", "bonsai4me-ficus"],
    },
  },
  {
    id: "ficus-prune-assessment",
    speciesIds: ["ficus"],
    months: [5, 8],
    careType: "PRUNING",
    title: "Schnittziel und Wuchskraft prüfen",
    note: "Erhaltungsschnitt nur bei kräftigem Wachstum ausführen und Aufbauäste bewusst weiterwachsen lassen.",
    guidance: {
      rationale: "Schnitt steuert entweder die vorhandene Silhouette oder den weiteren Aufbau; beide Ziele verlangen unterschiedliche Entscheidungen.",
      observe: ["Ist der neue Trieb ausgereift und kräftig?", "Soll der Ast verdicken oder die Silhouette halten?"],
      preconditions: ["Gesunder, aktiv wachsender Baum", "Klares Gestaltungsziel"],
      contraindications: ["Schwacher oder frisch umgestellter Baum", "Unklare Funktion des Triebs", "Pauschale Vollentlaubung ohne fachliche Einzelfallabwägung"],
      steps: ["Ziel jedes betroffenen Triebs festlegen.", "Nur die dafür notwendigen Schnitte ausführen.", "Werkzeug sauber halten und größere Wunden beobachten."],
      aftercare: ["Austrieb, Wasserverbrauch und Wundreaktion kontrollieren."],
      riskLevel: "MEDIUM",
      sourceRefs: ["bonsai-empire-ficus", "bonsai4me-ficus"],
    },
  },
  {
    id: "ficus-wire-inspection",
    speciesIds: ["ficus"],
    months: [3, 6, 9, 12],
    careType: "WIRING",
    title: "Drahtstellen kontrollieren",
    note: "Draht früh auf Druckstellen prüfen und vor dem Einschneiden entfernen oder neu anlegen.",
    guidance: {
      rationale: "Ficus-Triebe können bei gutem Wachstum rasch dicker werden und Drahtspuren entwickeln.",
      observe: ["Liegt Draht bereits fest an?", "Zeigt die Rinde erste Druckspuren?"],
      preconditions: ["Draht oder Zugdraht ist vorhanden"],
      contraindications: ["Weiteres Belassen bei sichtbaren Druckstellen"],
      steps: ["Alle Drahtwindungen kontrollieren.", "Einschneidenden Draht abwickeln oder stückweise entfernen, ohne die Rinde zu verletzen."],
      aftercare: ["Druckstellen dokumentieren und bis zur Erholung beobachten."],
      riskLevel: "LOW",
      sourceRefs: ["bonsai-empire-ficus"],
    },
  },
  {
    id: "ficus-seasonal-placement-check",
    speciesIds: ["ficus"],
    months: [5, 9],
    careType: "INSPECTION",
    title: "Saisonalen Standort prüfen",
    note: "Licht, Nachtwerte und Gewöhnung prüfen; ein Außenplatz ist nur unter passenden Bedingungen sinnvoll.",
    guidance: {
      rationale: "Mehr Licht kann Wachstum fördern, abrupte Licht- oder Temperaturwechsel verursachen jedoch Stress.",
      observe: ["Bleiben die lokalen Nachtwerte geeignet?", "Kann der Baum schrittweise an stärkeres Licht gewöhnt werden?"],
      preconditions: ["Stabile warme Bedingungen", "Geschützter Eingewöhnungsplatz"],
      contraindications: ["Frost- oder Kälterisiko", "Abrupter Wechsel in intensive Sonne", "Kalte Zugluft"],
      steps: ["Lokale Bedingungen prüfen.", "Standortwechsel schrittweise durchführen.", "Vor kühlen Nächten rechtzeitig zurückstellen."],
      aftercare: ["Blätter, Wasserverbrauch und Stressreaktionen beobachten."],
      riskLevel: "MEDIUM",
      sourceRefs: ["bonsai-empire-ficus", "bonsai4me-ficus"],
    },
  },
] as const;

export function getCarePlanRuleVersion(speciesId: CarePlanSpeciesId): string {
  return speciesId === "ficus" ? FICUS_CARE_PLAN_VERSION : CARE_PLAN_VERSION;
}
