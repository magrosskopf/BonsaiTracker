# Plus-Pflegeprofile und Ficus-Pilot

**Status**: APPROVED
**Created**: 2026-09-15
**Last Modified**: 2026-09-15

## Purpose/Goal

Bonsai Tracker Plus soll sich von einer reinen Reminder-Automatik zu einem
fachlich kuratierten Pflegebegleiter pro Bonsai entwickeln. Nutzer sollen nicht
nur erfahren, wann eine typische Arbeit anstehen kann, sondern auch warum sie
sinnvoll ist, welche Voraussetzungen gelten, woran die Entscheidung am eigenen
Baum festgemacht wird und wann eine Massnahme unterbleiben sollte.

Der erste vertikale Ausbau liefert ein vollstaendiges, fachlich pruefbares
Pflegeprofil fuer `Ficus microcarpa`. Der Pilot definiert zugleich das
Inhaltsschema, die Quellenanforderungen, die kostenlose/Plus-Abgrenzung und die
Qualitaetsgates fuer spaetere Pflegeprofile.

## Risk Class

Standard. Die Erweiterung betrifft Produktkommunikation, Paywall-Ausgabe,
Pflegeplan-Domaene und mehrere UI-/API-Vertraege. Sie darf weder Preis,
Stripe-Produkt, Checkout, Subscription-Status noch die serverseitige
Entitlement-Erteilung veraendern. Sobald eine spaetere Umsetzung diese
Billing-Grenzen beruehrt, ist der betroffene Teil als Hochrisiko-Aufgabe separat
zu behandeln.

## Current Situation

1. Der Artenkatalog enthaelt zehn Eintraege mit `id`, Anzeigename und
   botanischem Namen.
2. Neun redaktionelle Regeln erzeugen die Pflegeplan-Vorschau; fuenf davon
   gelten pauschal fuer alle zehn Katalogeintraege.
3. Die Vorschau zeigt fuer die kommenden zwoelf Monate Datum, Pflegeart, Titel
   und einen kurzen Hinweis.
4. Die gesamte Vorschau ist kostenlos sichtbar. Plus schaltet die explizite
   Aktivierung und automatische System-Reminder frei.
5. Inhalte unterscheiden nicht zwischen botanischem Taxon, Katalogeintrag,
   Pflegeprofil und pflegerelevanter Variante.
6. Einige Eintraege sind bis zur Art bestimmt, etwa `Acer palmatum`; andere
   bilden nur eine Gattung ab, etwa `Pinus`, `Juniperus` und `Ligustrum`.
7. Fehlende Indoor-/Outdoor-Angaben werden fuer die Pflegeplan-Generierung
   derzeit pauschal als Outdoor behandelt.
8. Es gibt keine fachlichen Quellen, Review-Metadaten, Vollstaendigkeitsstufen
   oder oeffentlich nachvollziehbare Inhaltsversion pro Pflegeprofil.

## Problem Statement

Die vorhandene Vorschau belegt die technische Funktionsfaehigkeit des
Pflegeplans, liefert aber noch keinen hinreichend differenzierten Plus-Mehrwert.
Pauschale Monatsregeln koennen nicht alle relevanten Unterschiede zwischen
tropischen, laubabwerfenden und immergruenen Bonsai abbilden. Ein Nutzer kann
aus einem kurzen Reminder ausserdem nicht sicher erkennen, ob sein konkreter
Baum gesund und weit genug entwickelt ist oder ob Standort, Temperatur,
Substrat, Blüte beziehungsweise vorangegangene Arbeiten gegen die Massnahme
sprechen.

Der Ausbau darf dieses Problem nicht durch mehr generische Reminder loesen.
Qualitaet entsteht durch fachliche Abgrenzung, beobachtungsbasierte
Entscheidungshilfen, Bedingungen, Gegenanzeigen und nachvollziehbare Quellen.

## Product Promise

`Bonsai Tracker Plus` verbindet drei Werte:

1. **Verstehen**: Ein kuratiertes Pflegeprofil erklaert die relevanten
   Eigenschaften und Pflegeentscheidungen des Bonsai.
2. **Entscheiden**: Anstehende Arbeiten nennen Voraussetzungen, Warnzeichen und
   beobachtbare Entscheidungskriterien.
3. **Planen**: Ein aktivierter Pflegeplan erzeugt weiterhin versionierte,
   nachvollziehbare System-Reminder fuer typische Zeitfenster.

Plus gibt Orientierung, aber keine Pflegegarantie und keine Ferndiagnose. Der
aktuelle Zustand des Baums und die lokalen Bedingungen bleiben entscheidend.

## Free/Plus Boundary

Bestehender kostenloser Nutzen wird nicht entfernt.

| Inhalt oder Funktion | Kostenlos | Plus |
| --- | --- | --- |
| Sammlung, Pflegedokumentation und Nutzer-Reminder | Vollstaendig | Vollstaendig |
| Auswahl eines kuratierten Katalogeintrags | Ja | Ja |
| Identitaet und kompakte Einordnung des Pflegeprofils | Ja | Ja |
| Gesundheits- oder standortkritische Grundwarnungen | Ja | Ja |
| Bestehende 12-Monats-Vorschau mit Datum, Titel und Kurznotiz | Ja | Ja |
| Vollstaendige Pflegeprofil-Kapitel | Nein | Ja |
| Ausfuehrliche Begruendung, Voraussetzungen und Gegenanzeigen pro Aufgabe | Nein | Ja |
| Schrittweise Arbeitshinweise und anschliessende Kontrolle | Nein | Ja |
| Aktivierung, System-Reminder und Synchronisierung | Nein | Ja |
| Fachlich versionierte Profilaktualisierungen | Sichtbarer Hinweis | Ja |

Kostenlose Inhalte duerfen keine wesentliche Gesundheits- oder
Standortwarnung ausblenden, nur um einen Kaufanreiz zu erzeugen. Plus verkauft
Tiefe, Kontext und Automatisierung, nicht das Vorenthalten grundlegender
Schutzinformationen.

## Domain Model

### Botanisches Taxon

Die taxonomische Einordnung einer Pflanze mit Rang und akzeptiertem
wissenschaftlichem Namen. Ein Taxon kann eine Art, Gattung, Hybride oder
andere botanische Einheit sein und ist nicht automatisch fein genug fuer ein
Pflegeprofil.

### Katalogeintrag

Die vom Nutzer auswaehlbare, stabile Produktidentitaet. Ein Katalogeintrag
enthaelt Anzeigenamen, botanische Einordnung und Verweise auf kompatible
Pflegeprofile. Bestehende IDs bleiben stabil, damit gespeicherte Bonsai und
Reminder-Herkunft nicht ungueltig werden.

### Pflegeprofil

Die redaktionell verantwortete Wissens- und Regelbasis fuer ein klar
abgegrenztes Taxon oder eine nachweislich pflegegleiche Gruppe. Aus dem
Pflegeprofil entsteht fuer einen konkreten Bonsai die Vorschau beziehungsweise
der aktivierte Pflegeplan.

### Pflegevariante

Eine Unterteilung innerhalb eines Katalogeintrags, wenn unterschiedliche
Pflegemethoden oder Zeitfenster eine getrennte Behandlung erfordern. Eine
Variante wird nur eingefuehrt, wenn die Unterscheidung vom Nutzer verlaesslich
getroffen werden kann und zu einer materiell anderen Empfehlung fuehrt.

### Pflegeprofil-Reife

Der redaktionelle Status eines Pflegeprofils:

- `LEGACY`: bestehende kurze Monatsregeln ohne neuen Vollstaendigkeitsnachweis;
- `DRAFT`: Inhalt in Bearbeitung und nicht als Plus-Pflegeprofil sichtbar;
- `REVIEWED`: Quellen- und Fachreview abgeschlossen;
- `PUBLISHED`: geprueft und fuer Nutzer freigegeben.

Nur `PUBLISHED` darf als vollstaendiges Plus-Pflegeprofil beworben und
angezeigt werden. Die neun nicht pilotierten Katalogeintraege behalten ihre
bisherige Vorschau, werden aber nicht als bereits vollstaendig fachlich
ausgebaute Profile dargestellt.

## Editorial Content Schema

Jedes veroeffentlichte Pflegeprofil enthaelt mindestens:

1. stabilen Schluessel, Inhaltsversion, Reifestatus und Zielsprache;
2. Anzeigenamen, akzeptierten botanischen Namen, Rang und Familie;
3. klar getrennte botanische Synonyme, Handelsnamen und umgangssprachliche
   Namen;
4. Abgrenzung: welche Pflanzen das Profil abdeckt und welche nicht;
5. Eignung, Schwierigkeitsgrad und die wichtigsten Erfolgsfaktoren;
6. Standort, Licht, Temperatur, Luftbewegung und saisonalen Standortwechsel;
7. beobachtungsbasierte Bewaesserung ohne starres Intervall;
8. Substrat, Drainage und gegebenenfalls relevante pH-Anforderungen;
9. Duengung in Abhaengigkeit von Wachstum, Gesundheit und vorangegangenen
   Arbeiten;
10. Umtopfen und Wurzelarbeit mit Entscheidungsmerkmalen und Nachsorge;
11. Erhaltungs-, Aufbau- und Strukturschnitt sowie artspezifische Techniken;
12. Drahten, alternative Gestaltungstechniken und Kontrollbedarf;
13. Ueberwinterung und relevante Temperaturgrenzen als vorsichtige,
   quellenbelegte Orientierung;
14. typische Schaedlinge, Stresssymptome und haeufige Pflegefehler;
15. einen saisonalen Jahresueberblick fuer mitteleuropaeische Haltung;
16. Quellenreferenzen pro wesentlicher Aussage oder Regel;
17. fachlichen Review-Status, Review-Datum und Inhaltsverantwortung.

Kapitel duerfen explizit als nicht anwendbar markiert werden. Sie duerfen nicht
lautlos fehlen.

## Guidance Model for Plus Tasks

Eine erweiterte Pflegeaufgabe besteht nicht nur aus Titel und Monatsfenster,
sondern kann folgende Bestandteile besitzen:

- `summary`: kurzer, auch in der kostenlosen Vorschau nutzbarer Hinweis;
- `rationale`: warum die Arbeit beim Pflegeprofil relevant ist;
- `observe`: Merkmale, die der Nutzer am eigenen Baum pruefen soll;
- `preconditions`: Voraussetzungen wie aktives Wachstum oder guter
  Gesundheitszustand;
- `contraindications`: Gruende, die Arbeit aufzuschieben oder auszulassen;
- `steps`: kompakte, sichere Arbeitsschritte;
- `aftercare`: Nachsorge und erwartbare Reaktion;
- `riskLevel`: redaktionelle Einstufung der Fehlertoleranz;
- `sourceRefs`: Quellen fuer Zeitfenster und Handlungsaussagen.

Nicht jeder Reminder benoetigt jedes Feld. Risikoreiche Arbeiten wie starkes
Wurzelschneiden oder Entlauben benoetigen jedoch Voraussetzungen,
Gegenanzeigen und Nachsorge.

## Ficus Pilot Scope

### Covered Identity

Der Pilot deckt `Ficus microcarpa L.f.` ab. Der akzeptierte Name und Rang werden
gegen eine botanische Referenz geprueft. Handelsformen wie „Ginseng“ oder
„Tiger Bark“ werden als Handelsnamen beziehungsweise Formen gefuehrt und nicht
ungeprueft als botanische Synonyme ausgegeben.

Andere Ficus-Arten, insbesondere `Ficus benjamina`, erhalten nicht automatisch
dasselbe Pflegeprofil. Ein Bonsai mit nur der ungenauen Nutzerangabe „Ficus“
kann das Pilotprofil erst verwenden, nachdem der Nutzer die Zuordnung zu
`Ficus microcarpa` bestaetigt hat.

### Free Ficus Overview

Die kostenlose Einordnung muss mindestens vermitteln:

- tropische beziehungsweise subtropische Herkunft und fehlende Frosthaerte;
- sehr hellen Standort als wesentlichen Erfolgsfaktor;
- ganzjaehrige Indoor-Eignung unter passenden Bedingungen und einen moeglichen
  Sommeraufenthalt draussen nur bei geeigneten Temperaturen;
- Bewaesserung nach Substratzustand statt nach festem Tagesintervall;
- Warnung vor Staunaesse, dauerhaft zu wenig Licht und kalter Zugluft;
- Hinweis, dass ploetzlicher Blattfall ein Stresssignal mit mehreren moeglichen
  Ursachen ist und keine eindeutige Ferndiagnose erlaubt.

### Plus Ficus Chapters

Das vollstaendige Profil vertieft mindestens:

1. Lichtbedarf und sichere Gewoehnung an staerkere Sommersonne;
2. Zusammenhang von Temperatur, Licht, Wachstum und Wasserverbrauch;
3. Substratkontrolle, durchdringendes Giessen und sicheren Wasserabzug;
4. Duengung nur passend zu aktivem Wachstum und Baumgesundheit;
5. Erhaltungsschnitt gegenueber Aufbauwachstum;
6. vorsichtigen Einsatz von Teil- oder Vollentlaubung als fortgeschrittene
   Technik, niemals als pauschale Standardaufgabe;
7. Drahtkontrolle wegen des Risikos schneller Druckstellen;
8. Umtopfentscheidung anhand von Wurzelballen, Substratzustand, Wachstum und
   Erholungsbedingungen statt allein nach einem starren Jahresintervall;
9. Nachsorge nach Umtopfen, starkem Schnitt oder Standortwechsel;
10. typische Probleme wie Lichtmangel, Giessfehler, Schildlaeuse und
    Spinnmilben, jeweils ohne diagnostische Garantie.

### Ficus Plan Rules

Der Pilot ersetzt die pauschalen Ficus-Regeln durch fachlich gepruefte Regeln.
Dabei gelten folgende Grenzen:

- Kein automatischer Giess-Reminder und kein festes Giessintervall.
- Kein pauschaler Entlaubungs-Reminder.
- Kein Umtopf-Reminder ohne vorherige Zustandspruefung.
- Schnitt- und Duengehinweise orientieren sich an aktivem Wachstum, nicht nur
  am Kalendermonat.
- Der mitteleuropaeische Jahresverlauf darf als Orientierung dienen; konkrete
  Temperaturen und der Zustand des Baums haben Vorrang.
- Ein fehlender Haltungswert wird fuer das Ficus-Pilotprofil nicht mehr als
  Outdoor interpretiert. Vor Aktivierung muss der Nutzer die Haltung pruefen
  oder festlegen.

Die Abweichung von der bisherigen pauschalen Outdoor-Annahme muss vor der
Implementierung gegen ADR 0004 dokumentiert werden. Andere bestehende
Pflegeprofile behalten bis zu ihrer eigenen Ueberarbeitung ihr bisheriges
Verhalten.

## Source and Review Standard

### Source hierarchy

1. Taxonomische Referenzen fuer akzeptierte Namen und Rang.
2. Botanische Gaerten, Fachgesellschaften, Hochschulen oder vergleichbare
   Gartenbauquellen fuer allgemeine Pflanzenphysiologie und Kulturbedingungen.
3. Etablierte Bonsai-Fachquellen fuer bonsaispezifische Techniken und
   Zeitfenster.
4. Hersteller-, Shop-, Forum- oder Social-Media-Inhalte nur als Ausgangspunkt,
   niemals als alleinige Grundlage einer relevanten Empfehlung.

Eine Quelle muss nicht jede Aussage abdecken. Wesentliche, potenziell
schadentraechtige Empfehlungen sollen durch mindestens zwei voneinander
unabhaengige Quellen oder eine besonders belastbare Fachreferenz plus
qualifizierten Review gestuetzt sein.

### Review gate

Ein Pflegeprofil darf erst `PUBLISHED` werden, wenn:

1. botanische Identitaet und Abgrenzung geprueft sind;
2. alle Pflichtkapitel vorhanden oder begruendet nicht anwendbar sind;
3. jede Pflegeplan-Regel mindestens eine Quellenreferenz besitzt;
4. risikoreiche Aussagen Voraussetzungen, Gegenanzeigen und Nachsorge nennen;
5. ein fachkundiger Bonsai-Praktiker oder Gartenbauer das Profil geprueft hat;
6. Review-Datum, pruefende Rolle und offene fachliche Einschraenkungen
   dokumentiert sind;
7. Sprache keine Garantie, Diagnose oder unvertretbare Genauigkeit suggeriert.

### Initial pilot references

Die folgenden Referenzen sind Ausgangspunkte und ersetzen den fachlichen
Review nicht:

- [Plants of the World Online: Ficus microcarpa](https://powo.science.kew.org/taxon/urn%3Alsid%3Aipni.org%3Anames%3A853217-1)
  fuer akzeptierten Namen, Rang und natuerliche Verbreitung;
- [Bonsai Empire: Ficus Bonsai care](https://www.bonsaiempire.com/tree-species/ficus)
  fuer bonsaispezifische Hinweise zu Standort, Bewaesserung, Duengung, Schnitt,
  Drahten, Umtopfen und typischen Problemen;
- [Bonsai4Me: Ficus/Fig Bonsai](https://bonsai4me.com/speciesguides/ficus-fig-bonsai/)
  als unabhaengige bonsaispezifische Gegenpruefung;
- [Bonsai Empire: Repotting Bonsai](https://www.bonsaiempire.com/basics/bonsai-care/repotting)
  fuer die zustandsbasierte Umtopfentscheidung und Nachsorge.

## Functional Requirements

1. Die App muss kostenlose und Plus-Inhalte gemaess der festgelegten Grenze
   unterscheiden.
2. Bestehende kostenlose Funktionen und die kostenlose 12-Monats-Vorschau
   muessen erhalten bleiben.
3. Das bestehende serverseitige `CARE_PLAN`-Entitlement autorisiert im Pilot
   sowohl die Plus-Pflegeprofildetails als auch Pflegeplan-Aktivierung und
   Synchronisierung.
4. Nicht autorisierte API-Antworten duerfen keine Plus-Detailinhalte enthalten;
   reines Verbergen im Client reicht nicht aus.
5. Kostenlose gesundheits- und standortkritische Hinweise muessen auch ohne
   Entitlement geliefert werden.
6. Das Ficus-Profil muss die Kapitel und Qualitaetsgates dieser Spec erfuellen,
   bevor es als veroeffentlicht gilt.
7. Nur veroeffentlichte Profile duerfen in der UI als „vollstaendiges
   Plus-Pflegeprofil“ bezeichnet werden.
8. Bestehende stabile IDs und gespeicherte Reminder-Herkunft muessen gueltig
   bleiben.
9. Profil- und Regelversionen muessen getrennt nachvollziehbar sein, wenn eine
   reine Textkorrektur keine Reminder-Ersetzung erfordert.
10. Eine Regelversion-Aenderung darf offene Reminder nur ueber die bestehende
    explizite Ersetzungslogik austauschen.
11. Die Plus-Angebotskommunikation muss konkrete enthaltene Leistungen nennen
    und darf nicht behaupten, alle Katalogeintraege seien bereits vollstaendig
    ausgebaut.
12. Preis, Abrechnungszeitraum und Verfuegbarkeit muessen weiterhin aus der
    bestehenden Stripe-Quelle stammen.
13. Die Erweiterung darf kein neues Abo, keine neue Price und keine zweite
    parallele Subscription einfuehren.

## User Experience

### Bonsai detail

- Das Pflegeprofil erscheint im bestehenden Pflegeplan-Kontext des Bonsai.
- Eine kompakte Kopfzeile zeigt Name, botanischen Namen, Reifestatus und
  wichtigste Standortwarnung.
- Kostenlose Nutzer sehen die bestehende Vorschau sowie klar benannte Beispiele
  der Plus-Tiefe.
- Plus-Nutzer koennen Profilkapitel und erweiterte Aufgabendetails lesen.
- Jede Aufgabe trennt Zeitpunkt, Beobachtung, Entscheidung und Ausfuehrung.
- Fehlende pflegerelevante Angaben fuehren zu einer konkreten Aufforderung,
  nicht zu einer stillen, potenziell falschen Annahme.

### Plus offer

Die Angebotsdarstellung nennt mindestens:

- vollstaendige, fachlich gepruefte Pflegeprofile fuer entsprechend markierte
  Katalogeintraege;
- ausfuehrliche Entscheidungshilfen zu saisonalen Arbeiten;
- automatische, versionierte System-Reminder;
- den Hinweis, welche Profile bereits vollstaendig verfuegbar sind;
- die weiterhin geltende Grenze: typische Orientierung statt Garantie.

## Acceptance Criteria

1. Die Spec unterscheidet botanisches Taxon, Katalogeintrag, Pflegeprofil,
   Pflegevariante und konkreten Pflegeplan eindeutig.
2. Kostenloser Bestand, Plus-Mehrwert und unverzichtbare kostenlose Warnungen
   sind testbar voneinander abgegrenzt.
3. `Ficus microcarpa` ist taxonomisch abgegrenzt; Handelsnamen werden nicht als
   ungepruefte botanische Synonyme dargestellt.
4. Ein Nutzer mit nur der ungenauen Zuordnung „Ficus“ muss `Ficus microcarpa`
   bestaetigen, bevor das Pilotprofil aktiviert wird.
5. Das veroeffentlichte Ficus-Profil deckt alle Pflichtkapitel ab und besitzt
   Quellen- sowie Review-Metadaten.
6. Der kostenlose Ficus-Bereich enthaelt Frost-, Licht-, Giess- und
   Staunaesse-Grundwarnungen.
7. Der Plus-Bereich erklaert fuer relevante Arbeiten Beobachtung,
   Voraussetzungen, Gegenanzeigen und Nachsorge.
8. Der Ficus-Plan erzeugt weder Giess- noch pauschale Entlaubungs-Reminder.
9. Ein fehlender Haltungswert blockiert die Ficus-Aktivierung mit einer
   hilfreichen Aufforderung statt still als Outdoor zu gelten.
10. Nutzer ohne Entitlement erhalten ueber APIs keine Plus-Detailinhalte.
11. Nutzer mit Entitlement koennen die Plus-Details lesen und den bestehenden
    Pflegeplan aktivieren beziehungsweise synchronisieren.
12. Die neun nicht pilotierten Katalogeintraege behalten ihre bisherige
    Vorschau und werden nicht als vollstaendig ausgebaute Profile beworben.
13. Bestehende Katalog-IDs, aktive Pflegeplaene, System-Reminder und deren
    Herkunft bleiben gueltig.
14. Es gibt keine Aenderung an Preis, Stripe Checkout, Customer Portal,
    Subscription-Klassifikation oder Entitlement-Erteilung.
15. Quellen- und Schemapruefungen, gezielte Pflegeplan-/API-Tests,
    Plus-UI-Tests und Typecheck bestehen bei der spaeteren Umsetzung.

## Delivery Slices

### Slice 1: Content contract and validation

- Pflegeprofil-, Quellen-, Reife- und Aufgabenmodell definieren.
- Maschinell pruefbare Vollstaendigkeits- und Referenzregeln erstellen.
- Bestehende Katalog-IDs und Regelherkunft als Kompatibilitaetsgrenze sichern.
- Verifikation: Schema-, Invarianten- und Kompatibilitaetstests.

### Slice 2: Reviewed Ficus content

- Ficus-Inhalte anhand des Schemas verfassen.
- Aussagen auf Quellen abbilden und fachlich reviewen lassen.
- Ficus-Regeln samt Voraussetzungen und Gegenanzeigen ueberarbeiten.
- Verifikation: Inhaltsqualitaetsmatrix, Quellencheck und gezielte
  Generierungstests.

### Slice 3: Entitled API contract

- kostenlose Zusammenfassung von Plus-Details serverseitig trennen.
- Bestehendes `CARE_PLAN`-Entitlement fuer Detailzugriff wiederverwenden.
- Fehlende Ficus-Haltungsangabe als validierbaren Zustand behandeln.
- Verifikation: autorisierte und nicht autorisierte API-Vertragstests.

### Slice 4: Profile and offer experience

- Pflegeprofil und Aufgabendetails im Bonsai-Kontext darstellen.
- Angebotskarte und Startseitenkommunikation auf den real verfuegbaren Umfang
  aktualisieren.
- Lade-, Fehler-, Legacy- und Nicht-Entitled-Zustaende abdecken.
- Verifikation: gezielte UI-Tests und responsiver Browser-Smoke-Test.

### Slice 5: Pilot release and learning

- Nur das gepruefte Ficus-Profil als vollstaendig markieren.
- Nutzung von Vorschau, Profil, Aktivierung und Aufgabendetails ohne invasive
  Personenprofile messbar machen.
- Support- und Fehlerrueckmeldungen fuer die naechste Profilauswahl auswerten.
- Verifikation: Release-Checkliste und manueller Pilot-Smoke-Test.

## Verification Strategy for Implementation

- Inhaltsschema: gezielte Unit-Tests fuer Pflichtfelder, Reifezustaende,
  Quellenreferenzen und risikoreiche Aufgabendetails.
- Generierung: Ficus-spezifische Tests fuer rollierende zwoelf Monate,
  Bedingungen, fehlende Haltung und ausgeschlossene Reminder-Arten.
- API: Vertragstests fuer kostenlose, Plus- und Legacy-Ausgaben.
- Security/paywall: serverseitige Tests, dass Plus-Inhalte und Mutationen ein
  aktives Entitlement benoetigen.
- UI: Source-/Komponententests fuer Angebotswahrheit, Reifestatus und
  Profilzustaende; Browserpruefung fuer sichtbare responsive Aenderungen.
- Regression: bestehende Care-Plan-, Billing- und Entitlement-Tests.
- Abschluss: `npm test` und `npm run typecheck`; DB-Tests nur, falls die
  Umsetzung entgegen der aktuellen Planung das Schema aendert.

## Non-Goals

- Kein Ausbau der uebrigen neun Katalogeintraege in diesem Pilot.
- Keine automatische Artenbestimmung aus Freitext oder Bildern.
- Keine KI-generierten individuellen Pflegeanweisungen.
- Keine Wetter-, Standort-, Klimazonen- oder Sensordatenintegration.
- Keine automatischen Giess-Reminder.
- Keine Garantie, Ferndiagnose oder Behandlungsempfehlung fuer Krankheiten.
- Kein redaktionelles Admin-Backend.
- Keine neue Datenbanktabelle, solange versionierte Codedaten den Pilotbedarf
  abdecken.
- Keine Aenderung des Plus-Preises, der Abrechnung oder der Stripe-Produkte.
- Kein Entzug bestehender kostenloser Vorschauinhalte.

## Rollback and Compatibility

Das neue Pflegeprofil muss additiv hinter Reife- und Entitlement-Pruefungen
eingefuehrt werden. Bei einem Produkt-Rollback kann die erweiterte Ficus-Ansicht
deaktiviert werden, waehrend bestehender Katalogeintrag, Vorschau,
Pflegeplan-Aktivierung und System-Reminder unveraendert weiterlaufen. Stabile
IDs und vorhandene Reminder-Urspruenge werden nicht umgeschrieben.

## Dependencies

- `dev/features/2026-09-06_pflegeplan-paywall/spec.md`
- `dev/features/2026-09-09_pflegeplan-launch-experience/spec.md`
- `docs/adr/0004-versioned-care-plan-rules.md`
- bestehender Artenkatalog, Pflegeplan-Generator und Care-Plan-Entitlement
- fachlicher Review durch eine qualifizierte Person vor `PUBLISHED`

## Open Questions

1. Wer uebernimmt den namentlich beziehungsweise rollenbezogen dokumentierten
   fachlichen Review des Ficus-Profils?
2. Soll die Profilaktualisierung fuer Plus-Nutzer zunaechst nur beim manuellen
   Synchronisieren oder spaeter auch proaktiv als Update-Hinweis erscheinen?
3. Welche datensparsame Produktmetrik entscheidet nach dem Ficus-Pilot, welches
   Pflegeprofil als Naechstes ausgebaut wird?
