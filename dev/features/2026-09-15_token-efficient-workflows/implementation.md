# Implementation Plan: Token-effiziente Workflows und MCP-Governance

**Status**: COMPLETE
**Created**: 2026-09-15
**Last Modified**: 2026-09-15

## Overview

Die derzeit 3.621 Zeilen langen Workflow-Dokumente werden durch einen kurzen gemeinsamen Einstieg und drei fokussierte Spezialablaeufe ersetzt. Gemeinsame Regeln fuer Risikoklassen, Verifikation, Kommunikation und MCP-Nutzung stehen nur noch in `workflows/README.md`. Ein separater Audit bewertet die lokal registrierten MCPs, ohne globale Konfiguration zu veraendern.

## Reference

- **Spec**: `spec.md`
- **Key criteria**: maximal 1.000 Pflichtzeilen, eine zentrale Verifikationsmatrix, keine mehrfachen pauschalen Full Checks, Local-first-MCP-Regeln und Bewertung aller vier registrierten MCPs.

## File Structure

### Files to Create

- `dev/features/2026-09-15_token-efficient-workflows/mcp-audit.md` - lokaler MCP-Befund und Empfehlungen.

### Files to Modify

- `AGENTS.md` - kurzer Projekteinstieg mit risikobasierter Workflow-Auswahl.
- `workflows/README.md` - zentrale, kompakte Regeln und alleinige Verifikations-/MCP-Matrix.
- `workflows/AGENTS.md` - minimaler, verschachtelter Hinweis ohne Regeldopplung.
- `workflows/feature-development.md` - schlanker Ablauf fuer normale und risikoreiche Aenderungen.
- `workflows/hot-fix.md` - schlanker Notfallablauf mit unveraenderten Sicherheitsgates.
- `workflows/refactoring.md` - schlanker Refactoring-Ablauf mit gebuendelter statt schrittweiser Full-Suite-Verifikation.
- `dev/features/2026-09-15_token-efficient-workflows/spec.md` - Abschlussstatus nach erfolgreicher Verifikation.
- `dev/features/2026-09-15_token-efficient-workflows/implementation.md` - Fortschritt und Abschlussstatus.

## Implementation Steps

### Step 1: Gemeinsame Policy konsolidieren

**Goal**: Einen einzigen verpflichtenden Einstieg schaffen.

**Actions**:

1. `workflows/README.md` auf Auswahl, Risikoklassen, Arbeitsregeln, Verifikationsmatrix, MCP-Governance und knappe Submodule-Hinweise reduzieren.
2. Kleine Aenderungen als Fast Path ohne Spec-/Planpflicht definieren.
3. Normale und hohe Risiken mit angemessenen Dokumentations- und Freigabegates definieren.

### Step 2: Spezifische Workflows kuerzen

**Goal**: Nur die ablaufartspezifischen Regeln behalten.

**Actions**:

1. Feature-Workflow auf Scope, Vorbereitung, Implementierung, Verifikation und Abschluss reduzieren.
2. Hotfix-Workflow auf Stabilisierung, Diagnose, Fix, gezielte Verifikation, autorisierten Deploy und Nachbereitung reduzieren.
3. Refactoring-Workflow auf Baseline, Aenderungsblock, relevante Checks und Verhaltensvergleich reduzieren.
4. Lange Vorlagen, doppelte Beispiele, ASCII-Diagramme, Statusmarkerpflichten und wiederholte Checklisten entfernen.

### Step 3: Agenten-Einstiege entduplizieren

**Goal**: Projekt- und Unterverzeichnis-Anweisungen widerspruchsfrei halten.

**Actions**:

1. Root-`AGENTS.md` an die neue Auswahl und Fast-Path-Regel anpassen.
2. `workflows/AGENTS.md` auf einen kurzen Wartungshinweis reduzieren und auf `README.md` verweisen.

### Step 4: MCPs bewerten

**Goal**: Registrierte MCPs nach Nutzen, Tokenkosten und Aktivierungsbedarf klassifizieren.

**Actions**:

1. `n8n_mcp`, `shopify-dev-mcp`, `node_repl` und `openaiDeveloperDocs` bewerten.
2. Pro Server `behalten`, `bedarfsgesteuert aktivieren` oder `deaktivieren/entfernen` empfehlen.
3. Keine URLs, Header, Tokens oder Secrets dokumentieren.
4. Globale Konfigurationsaenderungen ausdruecklich fuer eine spaetere Entscheidung offenlassen.

### Step 5: Dokumentarisch verifizieren

**Goal**: Alle Akzeptanzkriterien mit kleinen, deterministischen Checks pruefen.

**Actions**:

1. Zeilenumfang mit `wc -l` messen.
2. Veraltete pauschale Regeln mit `rg` ausschliessen.
3. Verifikations- und MCP-Policy auf genau eine zentrale Definition pruefen.
4. Lokale Markdown-Links in den geaenderten Dateien per kleinem Skript auf Existenz pruefen.
5. Diff auf unbeabsichtigte Aenderungen und Beruehrung fremder Working-Tree-Dateien pruefen.

## Code Architecture

Die Dokumentation folgt einem Hub-and-Spoke-Modell:

```text
AGENTS.md -> workflows/README.md
                         |-> feature-development.md
                         |-> hot-fix.md
                         `-> refactoring.md
```

`README.md` besitzt die gemeinsamen Regeln. Die drei Spezialworkflows duerfen diese Regeln referenzieren, aber nicht kopieren. Projektbezogene Audit-Ergebnisse bleiben unter `dev/features/` und werden dadurch nicht bei jeder Aufgabe als Pflichtkontext geladen.

## Technical Decisions

- **Risiko statt Dateityp**: Umfang und Auswirkung bestimmen die Tiefe der Checks.
- **Targeted-first**: Der kleinste aussagekraeftige Check laeuft zuerst; teure Checks brauchen einen Trigger.
- **Ein Abschlusslauf**: Ein Full Check wird nach gebuendelten Aenderungen ausgefuehrt, nicht nach jedem Schritt.
- **Local-first MCP**: Externe Kontexte werden nur bei konkretem Informationsbedarf geladen.
- **Keine pauschalen Kommunikationsmarker**: Updates richten sich nach Informationswert und Laufzeit.

## Integration Points

- Root-`AGENTS.md` bleibt der Projekteinstieg.
- `workflows/README.md` bleibt vor jeder Aufgabe der kurze Auswahlpunkt.
- Bestehende Verzeichnisse `dev/features`, `dev/hotfixes` und `dev/refactorings` bleiben fuer normale bzw. risikoreiche Arbeiten verfuegbar.
- Die nuetzlichen Projektbefehle `npm test`, `npm run test:db`, `npm run typecheck` und `npm run build` bleiben erhalten, werden aber nur durch passende Trigger aktiviert.

## Test Strategy

Da nur Markdown-Regeln geaendert werden, sind Anwendungs-, DB-, Typecheck- und Build-Laeufe nicht aussagekraeftig und werden nicht ausgefuehrt.

- Strukturcheck: Zeilenlimit und erwartete Dateien.
- Inhaltscheck: verbotene pauschale Formulierungen und doppelte Policy-Ueberschriften.
- Linkcheck: lokale Markdown-Ziele existieren.
- Diffcheck: nur die geplanten Dokumente wurden veraendert; bestehende Nutzerarbeit bleibt unberuehrt.

## Edge Cases & Error Handling

- **Kleine, aber riskante Aenderung**: Sicherheits-, Produktions-, Datenbank-, Auth-, Billing- oder externe Schreibauswirkung hebt sie mindestens auf hohes Risiko.
- **Unsichere Workflow-Wahl**: Zuerst kurze lokale Inspektion; bei verbleibendem Risiko Feature-Workflow verwenden.
- **MCP-Ausfall**: Ein enger Retry, danach lokale Alternative oder transparenter Blocker; keine Discovery-Schleifen.
- **Nicht sichtbarer MCP**: Als registriert, aber in der Sitzung nicht exponiert dokumentieren; keine Funktionsfaehigkeit behaupten.
- **Submodule-Widerspruch**: Der Nutzer hat die Bearbeitung von `workflows/` explizit autorisiert; diese Ausnahme wird nicht als allgemeine Regel fortgeschrieben.

## Rollback Plan

Die Aenderungen betreffen ausschliesslich Markdown-Dateien. Ein Rollback kann gezielt anhand des Diffs pro geplanter Datei erfolgen; fremde Working-Tree-Aenderungen werden nicht angefasst.

## Validation Checklist

- [x] Alle geplanten Dateien erstellt/geaendert.
- [x] Pflichtumfang maximal 1.000 Zeilen.
- [x] Gemeinsame Policies nur in `workflows/README.md` definiert.
- [x] Keine pauschalen mehrfachen Full Checks.
- [x] MCP-Audit vollstaendig und ohne Secrets.
- [x] Lokale Markdown-Links aufloesbar.
- [x] Keine Anwendungscode- oder Testaenderung durch diesen Auftrag.
- [x] Spec-Kriterien vollstaendig erfuellt.
