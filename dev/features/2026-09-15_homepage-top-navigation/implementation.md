# Implementation Plan: Homepage Top Navigation

## Status

COMPLETE

**Last Modified**: 2026-09-15

## Overview

Die oeffentliche Startseite erhaelt oberhalb des bisherigen Hero-Bereichs eine responsive In-Page-Navigation mit den Eintraegen „Preise“, „Funktionen“ und „FAQ“. Die vorhandene Plus-Karte wird zum Preis-Sprungziel erweitert; kompakte Funktions- und FAQ-Bereiche ergaenzen die beiden bislang fehlenden Ziele. Die vorhandenen Authentifizierungsablaeufe und die separate In-App-Navigation bleiben unveraendert.

## Reference

- **Spec**: `dev/features/2026-09-15_homepage-top-navigation/spec.md`
- **Key Acceptance Criteria**:
  1. Drei sichtbare und per Tastatur erreichbare Navigationslinks am Seitenanfang.
  2. Funktionierende Sprungziele fuer Preise, Funktionen und FAQ.
  3. Responsive Darstellung ohne horizontales Ueberlaufen.
  4. Keine Regression der vorhandenen Startseiten- und Authentifizierungslogik.

## File Structure

### Files to Create

Keine weiteren Dateien.

### Files to Modify

1. `pages/index.tsx` – semantische Top-Navigation, stabile Abschnitts-IDs sowie kompakte Funktions- und FAQ-Inhalte ergaenzen.
2. `styles/globals.css` – globales weiches Scrollen und Abstand fuer angesprungene Bereiche definieren, sofern die Browserdarstellung dies fuer die neue Navigation benoetigt.
3. `dev/features/2026-09-15_homepage-top-navigation/spec.md` – Status nach erfolgreicher Verifikation auf `IMPLEMENTED` setzen.
4. `dev/features/2026-09-15_homepage-top-navigation/implementation.md` – Status nach erfolgreicher Verifikation auf `COMPLETE` setzen.

## Implementation Steps

### Step 1: Semantische Startseiten-Navigation ergaenzen

**Goal**: Die drei gewuenschten Navigationspunkte am oberen Rand der Startseite bereitstellen.

**Actions**:

1. Direkt innerhalb des bestehenden `main` und vor dem Hero-Grid ein `nav`-Element mit eindeutiger deutscher `aria-label` einfuegen.
2. Drei normale Ankerlinks in der vorgegebenen Reihenfolge „Preise“, „Funktionen“, „FAQ“ rendern.
3. Die Links auf `#preise`, `#funktionen` und `#faq` ausrichten.
4. Vorhandene Theme-, Button- und Oberflaechenklassen fuer einen konsistenten, responsiven Aufbau verwenden.

**Files involved**: `pages/index.tsx`

### Step 2: Sprungziele und Inhalte bereitstellen

**Goal**: Sicherstellen, dass jeder Navigationslink zu einem sichtbaren, sinnvollen Seitenbereich fuehrt.

**Actions**:

1. Die vorhandene Plus-Angebotskarte mit `id="preise"` als Preisbereich kennzeichnen.
2. Einen kompakten Bereich `id="funktionen"` mit den bereits vorhandenen Kernfunktionen der Anwendung ergaenzen: Sammlung verwalten, Pflege dokumentieren sowie Entwicklung mit Notizen und Bildern nachvollziehen.
3. Einen kompakten Bereich `id="faq"` mit wenigen haeufigen Fragen und Antworten zur Nutzung, zum Plus-Angebot und zu Pflegeplaenen ergaenzen.
4. Semantische Ueberschriftenhierarchie und gut lesbare Karten-/Listenstruktur verwenden.

**Files involved**: `pages/index.tsx`

### Step 3: Sprungverhalten und responsive Darstellung absichern

**Goal**: Gute Bedienbarkeit auf schmalen und breiten Viewports sowie klare Zielpositionen sicherstellen.

**Actions**:

1. Die Navigation mit flexibler Breite und Umbruchmoeglichkeit gestalten.
2. Bei Bedarf `scroll-behavior: smooth` fuer die Seite und `scroll-margin-top` fuer die Zielbereiche in `styles/globals.css` ergaenzen.
3. Bestehende Fokusdarstellung der Links/Buttons beibehalten und keine rein mausabhaengige Interaktion einfuehren.

**Files involved**: `pages/index.tsx`, `styles/globals.css`

### Step 4: Dokumentation abschliessen

**Goal**: Den Workflow-Status mit dem verifizierten Implementierungsstand synchronisieren.

**Actions**:

1. Nach erfolgreichen Checks den Spec-Status auf `IMPLEMENTED` setzen.
2. Nach erfolgreichen Checks den Plan-Status auf `COMPLETE` setzen.

**Files involved**: `dev/features/2026-09-15_homepage-top-navigation/spec.md`, `dev/features/2026-09-15_homepage-top-navigation/implementation.md`

## Code Architecture

### Key Components

#### Homepage Top Navigation

- **Purpose**: Direkter Zugriff auf die drei oeffentlichen Informationsbereiche.
- **Location**: `pages/index.tsx`, am Anfang des `Home`-Renderings.
- **Structure**: Semantisches `nav` mit Ankerlinks; kein React-State und keine Client-Logik erforderlich.
- **Dependencies**: Bestehende Tailwind-/DaisyUI-Klassen und Browser-Ankerverhalten.

#### Homepage Content Sections

- **Purpose**: Stabile Ziele und kompakte Marketinginformationen fuer Funktionen, Preise und FAQ.
- **Location**: `pages/index.tsx`, unterhalb des bestehenden Hero-/Auth-Bereichs.
- **Structure**: Semantische `section`-Elemente mit eindeutigen IDs und Ueberschriften.
- **Dependencies**: Vorhandenes `offer`, `status`, `session` und `switchAuthMode()` fuer die unveraenderte Preis-Karte.

### Data Models

Keine neuen Datenmodelle. Statische Navigations-, Funktions- und FAQ-Inhalte koennen als JSX oder kleine dateilokale Konstanten dargestellt werden.

### Module Interactions

```text
Top-Navigation --Anker--> Preise-Sektion
Top-Navigation --Anker--> Funktionen-Sektion
Top-Navigation --Anker--> FAQ-Sektion
Preise-Sektion --bestehend--> offer/auth state
```

## Technical Decisions

### Framework/Library Choices

1. **Native HTML-Anker**: Benoetigen keine zusaetzliche Routing- oder State-Logik und bleiben auch per Tastatur sowie ohne JavaScript verstaendlich.
2. **Vorhandenes Styling-System**: Tailwind, DaisyUI und `surface-card` vermeiden neue Abhaengigkeiten und halten die visuelle Sprache konsistent.

### Patterns & Approaches

1. **Progressive Enhancement**: Browser-Ankerspruenge funktionieren grundsaetzlich ohne zusaetzliche Logik; sanftes Scrollen ist nur eine visuelle Verbesserung.
2. **Semantisches HTML**: `nav`, `section`, Ueberschriften und stabile IDs verbessern Bedienbarkeit und Orientierung.
3. **State Management**: Kein neuer State; vorhandener Auth- und Angebots-State bleibt unveraendert.
4. **Error Handling**: Fuer statische Anker und Inhalte ist keine neue Fehlerbehandlung erforderlich. Der bestehende Fallback fuer ein nicht verfuegbares Angebot bleibt erhalten.

### Configuration

- Keine neuen Umgebungsvariablen.
- Keine Konfigurationsaenderungen.

## Integration Points

### Existing Code Integration

1. **Homepage**: Einfuegen in das bestehende Layout von `pages/index.tsx` ohne Umbau der Auth-Handler.
2. **Plus-Angebot**: Die bestehende Angebotskarte und deren dynamische Daten bleiben erhalten und erhalten lediglich das Sprungziel.
3. **App-Navigation**: `components/Navigation.tsx` bleibt unveraendert und weiterhin auf `/` ausgeblendet.

### Database Changes

Keine.

## Test Strategy

### Automated Checks

1. `npm run typecheck` – TypeScript-/JSX-Korrektheit pruefen.
2. `npm test` – bestehende Regressionstests ausfuehren.
3. Bestehende oder gezielt ergaenzte Startseitentests pruefen die Navigationslabels, `href`-Werte und zugehoerigen Abschnitts-IDs, sofern die aktuelle Testarchitektur dies ohne unverhaeltnismaessige Kopplung unterstuetzt.

### Manual/Structural Verification

1. Quellcodepruefung: alle drei Links besitzen ein vorhandenes, eindeutiges Ziel.
2. Responsive Sichtpruefung: Navigation auf kleinem und grossem Viewport ohne horizontales Ueberlaufen.
3. Interaktionspruefung: Links per Tastatur fokussierbar und Sprungziele erreichbar.
4. Regression: Anmelde-, Registrierungs- und Preis-CTA bleiben unveraendert bedienbar.

### Test Data

1. Dynamisches `offer` vorhanden: Preis-Badge und CTA werden wie bisher angezeigt.
2. Dynamisches `offer` nicht vorhanden: bestehende Warnmeldung bleibt sichtbar; das Sprungziel funktioniert trotzdem.

## Edge Cases & Error Handling

### Edge Cases

1. **Sehr schmaler Viewport**: Navigationslinks duerfen umbrechen, aber nicht horizontal aus dem Viewport laufen.
2. **Direkter Aufruf mit Fragment**: `/#preise`, `/#funktionen` und `/#faq` muessen jeweils ein vorhandenes Ziel finden.
3. **Lange dynamische Preisangabe**: Die bestehende Preis-Karte behaelt ihre flexible Layoutstruktur.
4. **Authentifizierte Besucher**: Die Startseiten-Navigation bleibt sichtbar; der bestehende Dashboard-/Logout-Zustand funktioniert unveraendert.

### Error Scenarios

1. **Angebot nicht ladbar**: Bestehender Preis-Fallback bleibt unveraendert erhalten.
2. **JavaScript deaktiviert**: Native Ankerlinks bleiben funktionsfaehig.

## Performance Considerations

1. Nur statisches Markup und CSS; keine zusaetzlichen Requests oder Client-Abhaengigkeiten.
2. Keine Bilder, Schriften oder Skripte fuer die Navigation nachladen.

## Security Considerations

1. Keine externen URLs oder nutzergenerierten Inhalte.
2. Keine Aenderung an Authentifizierungs-, Billing- oder API-Logik.

## Rollback Plan

1. Navigations-Markup und die zwei neuen Inhaltsbereiche aus `pages/index.tsx` entfernen.
2. Eventuelle Scroll-Regeln aus `styles/globals.css` entfernen.
3. Workflow-Dokumentstatus auf den vorherigen Stand zuruecksetzen.

## Validation Checklist

- [x] Alle geplanten Dateien wurden wie beschrieben geaendert.
- [x] „Preise“, „Funktionen“ und „FAQ“ sind am oberen Seitenrand sichtbar.
- [x] Jeder Link besitzt ein vorhandenes und eindeutiges Sprungziel.
- [x] Navigation und Inhalte funktionieren auf kleinen und grossen Viewports.
- [x] Tastaturfokus und semantische Beschriftung sind vorhanden.
- [x] Bestehende Auth- und Preislogik bleibt unveraendert.
- [x] `npm run typecheck` ist erfolgreich.
- [x] `npm test` ist erfolgreich.
- [x] Keine neuen Abhaengigkeiten oder Breaking Changes.

## Verification Results

1. `npm run typecheck`, `npm test` (126/126 Tests) und `npm run build` wurden erfolgreich ausgefuehrt.
2. Der fokussierte Startseitentest prueft das semantische Navigationslabel, die Link-Reihenfolge, alle drei `href`-Werte, eindeutige Ziel-IDs und die responsive Umbruchklasse.
3. Die Browserpruefung mit emulierten 390 px bestaetigte fuer `window.innerWidth`, `document.documentElement.scrollWidth` und `document.body.scrollWidth` jeweils 390 px. Die Navigation lag vollstaendig zwischen 24 px und 366 px.
4. Alle drei nativen Anker wurden im Browser fokussiert und als aktive Elemente bestaetigt; jeder Anker loeste genau eine vorhandene Zielsektion mit sichtbarer `h2` auf.
5. Eine persistente Browser-Integration wurde nicht ergaenzt, weil die bestehende Testsuite keinen DOM-/Browser-Test-Runner enthaelt und eine neue Testabhaengigkeit ausserhalb des genehmigten Umfangs laege. Die im Plan vorgesehene manuelle Browserpruefung deckt deshalb Viewport, Fokus und Zielaufloesung ab.

## Notes

Die sichtbare Reihenfolge der Navigation folgt exakt der Nutzeranforderung „Preise, Funktionen, FAQ“. Die Anordnung der Inhaltsbereiche darf dem bestehenden Lesefluss folgen, solange alle Anker korrekt aufgeloest werden.
