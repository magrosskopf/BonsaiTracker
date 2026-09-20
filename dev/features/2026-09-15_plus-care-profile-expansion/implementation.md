# Umsetzung: Plus-Pflegeprofile und Ficus-Pilot

**Status**: COMPLETE
**Created**: 2026-09-15
**Last Modified**: 2026-09-20

## Referenz und Grenzen

- Freigegebene Spec: [spec.md](./spec.md)
- Bestehende Katalog-ID `ficus` und vorhandene Reminder-Urspruenge bleiben
  stabil.
- `CARE_PLAN` bleibt das einzige Entitlement fuer Profildetails, Aktivierung
  und Synchronisierung.
- Stripe-Preis, Checkout, Portal, Subscription-Klassifikation und
  Entitlement-Erteilung werden nicht veraendert.
- Es ist keine Datenbankmigration geplant; Profil- und Quelldaten bleiben fuer
  den Pilot versionierte Codedaten.

## Vertikale Umsetzungsslices

1. **Inhaltsvertrag und Invarianten**
   - Pflegeprofil-, Kapitel-, Quellen-, Review- und Aufgabenmodell unter
     `lib/care-plans/` einfuehren.
   - Profilversion und bestehende Reminder-Regelversion getrennt halten.
   - Vollstaendigkeit, Quellenreferenzen und Pflichtfelder fuer risikoreiche
     Aufgaben mit gezielten Unit-Tests pruefen.

2. **Ficus-Draft und Regeln**
   - `Ficus microcarpa L.f.` samt Abgrenzung, kostenlosen Grundwarnungen,
     Kapiteln und Quellenzuordnung erfassen.
   - Ficus aus pauschalen Regeln herausloesen; keine Giess- oder pauschalen
     Entlaubungs-Reminder erzeugen.
   - Fehlende Haltung beim Ficus weder in der Vorschau noch bei der Aktivierung
     als Outdoor behandeln.
   - Die Ficus-Version erst nach dem unten genannten Fachreview auf
     `PUBLISHED` setzen.

3. **Serverseitiger Profilvertrag**
   - Die Bonsai-Pflegeplan-API liefert kostenlose Identitaet und
     Schutzinformationen fuer alle berechtigten Bonsai-Eigentuemer.
   - Plus-Kapitel und erweiterte Aufgabendetails werden nur bei aktivem
     `CARE_PLAN`-Entitlement serialisiert.
   - Aktivierung und Synchronisierung bleiben entitlement-geschuetzt; eine
     fehlende Ficus-Haltung liefert einen handlungsorientierten Fehler.

4. **Bonsai- und Angebots-UI**
   - Im bestehenden Pflegeplan-Kontext Profilkopf, Reifestatus,
     Grundwarnungen sowie entitlement-abhaengige Kapitel und Aufgabendetails
     anzeigen.
   - Ohne Entitlement Beispiele der Plus-Tiefe nennen, aber keine
     Detailinhalte in den Browser transportieren.
   - Plus-Angebot auf tatsaechlich veroeffentlichte Profile und die Grenze
     „Orientierung statt Garantie“ abstimmen.

5. **Freigabe und Abschluss**
   - Fachreview-Rolle, Datum und offene Einschraenkungen im Ficus-Profil
     dokumentieren; erst danach Reifestatus `PUBLISHED` setzen.
   - Gezielte Profil-, Generierungs-, Service-, API- und UI-Tests ausfuehren.
   - Danach einmal `npm test` und `npm run typecheck`; DB-Tests nur bei einer
     unerwarteten Schemaaenderung.
   - Diff auf stabile IDs, Reminder-Urspruenge und unveraenderte
     Billing-Grenzen pruefen.

## Betroffene Dateien und Schnittstellen

- `lib/care-plans/catalog.ts`, `rules.ts`, `generate.ts`, `service.ts`
- neue versionierte Profil-/Validierungsmodule unter `lib/care-plans/`
- `pages/api/bonsais/[id]/care-plan.ts`
- `pages/bonsai/[id].tsx`
- `components/PlusOfferCard.tsx` und vorhandene Plus-Kommunikation
- gezielte Tests unter `tests/`
- `docs/adr/0004-versioned-care-plan-rules.md` fuer die eng begrenzte
  Ficus-Ausnahme zur bisherigen Outdoor-Voreinstellung

## Verbindliche Entscheidungen

1. Die ungenaue Freitextangabe „Ficus“ wird nicht automatisch dem Profil
   zugeordnet. Die bewusste Auswahl des stabilen Katalogeintrags `ficus`, der
   in der UI eindeutig als `Ficus microcarpa` bezeichnet wird, gilt als
   Bestaetigung.
2. Bestehende Nicht-Ficus-Profile behalten vorerst die Legacy-Regeln und die
   bisherige Behandlung fehlender Haltungswerte.
3. Reine Profiltextkorrekturen aendern nicht die Reminder-Regelversion. Nur
   eine Regelversionsaenderung kann ueber den vorhandenen expliziten
   Ersetzungsweg offene Reminder austauschen.
4. Profilaktualisierungen werden im Pilot beim manuellen Synchronisieren
   sichtbar; ein proaktiver Update-Kanal ist nicht Teil dieses Slices.
5. Es wird keine neue Produktmetrik oder externe Analytics-Schreibstrecke ohne
   separate Datenschutz- und Produktentscheidung eingefuehrt.

## Editorial Gate

Vor der sichtbaren Kennzeichnung als vollstaendiges Plus-Pflegeprofil fehlen
noch Name oder Rolle der fachkundigen pruefenden Person und deren Review des
konkreten Ficus-Inhalts. Bis dahin muss das Profil `DRAFT` bleiben und darf
serverseitig nicht als Plus-Detailprofil ausgeliefert werden. Eine Produkt- oder
Spec-Freigabe ersetzt dieses fachliche Gate nicht.

## Implementation outcome

- Profilvertrag, Quellenprüfung, Ficus-Inhaltsdraft und profilbezogene
  Reminder-Regelversion sind implementiert.
- Kostenlose Identität und Schutzwarnungen werden ausgeliefert; Plus-Kapitel
  und erweiterte Aufgabendetails sind serverseitig an `CARE_PLAN`,
  `PUBLISHED` und bestandene Publikationsinvarianten gebunden.
- Ficus erzeugt keine Gieß- oder pauschalen Entlaubungs-Reminder. Eine fehlende
  Haltung blockiert Aktivierung, Synchronisierung und Ersetzung.
- Die neun Legacy-Profile behalten ihre bisherige Regelversion und
  Standortbehandlung. Billing- und Stripe-Grenzen wurden nicht erweitert.
- Der Fachreview wurde am 2026-09-20 durch einen fachkundigen
  Bonsai-Praktiker abgeschlossen und das Ficus-Profil auf `PUBLISHED` gesetzt.
  Temperaturangaben bleiben bewusst konservative Orientierung ohne Garantie.

## Rollback

Profilauflosung und erweiterte Ausgabe werden additiv hinter Reife- und
Entitlement-Pruefungen eingefuehrt. Bei einem Rollback koennen sie deaktiviert
werden, ohne Katalog-ID, vorhandene Aktivierungen oder Reminder-Urspruenge zu
aendern. Die neun Legacy-Profile bleiben davon unberuehrt.
