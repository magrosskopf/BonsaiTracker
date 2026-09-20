# Token-effiziente Entwicklungsworkflows und MCP-Governance

**Status**: IMPLEMENTED
**Created**: 2026-09-15
**Last Modified**: 2026-09-15

## Purpose/Goal

Die zentralen Agenten-Workflows sollen deutlich weniger Kontext und Tool-Ausgaben verbrauchen, ohne risikorelevante Qualitaetssicherung zu verlieren. MCP-Server sollen nicht pauschal genutzt oder geladen werden, sondern nur, wenn ihr externer Kontext fuer die konkrete Aufgabe erforderlich ist.

## Ausgangslage

- `workflows/*.md` umfasst aktuell 3.621 Zeilen.
- Regeln zu vollstaendigem Einlesen, Statusmeldungen, Reviews, Freigaben, Dokumentation und wiederholten Tests kommen mehrfach vor.
- Der Refactoring-Workflow verlangt unter anderem die komplette Testsuite nach jedem Schritt und erneut in der Verifikation.
- Auch kleine Aenderungen fallen im Zweifel in einen vollstaendigen Spec- und Planprozess.
- Im Projekt ist keine MCP-Konfiguration vorhanden. Global sind `n8n_mcp`, `shopify-dev-mcp`, `node_repl` und `openaiDeveloperDocs` registriert. In der aktuellen Sitzung stellen nur `n8n_mcp` und `openaiDeveloperDocs` eigene Tools bereit.

## Functional Requirements

1. Die Workflow-Auswahl unterscheidet mindestens zwischen kleinen, normalen und risikoreichen Aenderungen.
2. Dokumentations- und Freigabepflichten sind proportional zum Risiko; kleine, eindeutige Aenderungen benoetigen keine eigenen Spec- und Planartefakte.
3. Pflichtpruefungen werden in einer gemeinsamen, knappen Verifikationsmatrix definiert und nicht in jedem Workflow wiederholt.
4. Zuerst werden die kleinsten relevanten Checks ausgefuehrt. Vollstaendige Testlaeufe, Builds, DB-Tests, Security- und Performance-Pruefungen erfolgen nur bei passendem Aenderungsrisiko oder expliziter Anforderung.
5. Derselbe teure Check wird nicht nach jedem Implementierungsschritt wiederholt. Er wird nach einem zusammenhaengenden Aenderungsblock und hoechstens einmal abschliessend ausgefuehrt, sofern kein Fehler eine Wiederholung notwendig macht.
6. Das vollstaendige erneute Einlesen langer Referenz-, Beispiel- und Troubleshooting-Abschnitte pro Aufgabe entfaellt. Der verpflichtende Einstieg bleibt kurz und verweist bei Bedarf gezielt auf optionale Details.
7. Statusmarker in jeder einzelnen Antwort entfallen. Fortschrittsmeldungen erfolgen nur bei laengerer Arbeit, Phasenwechseln, relevanten Entscheidungen oder Blockern.
8. MCP-Nutzung folgt einer gemeinsamen Governance:
   - Local-first: Repository, Shell und vorhandene Dokumentation vor externen MCPs.
   - MCP nur bei benoetigten externen, aktuellen oder kontogebundenen Daten.
   - Keine vorsorglichen Discovery-, Listen- oder Vollabrufe.
   - Abfragen werden auf benoetigte Felder, Trefferzahl und Zeitraum begrenzt.
   - Schreibende MCP-Aktionen brauchen eine eindeutige Autorisierung und ein vorab bestimmtes Ziel.
   - Nicht relevante MCPs werden fuer die Aufgabe nicht aufgerufen.
9. Fuer jeden registrierten MCP wird eine Empfehlung `behalten`, `bedarfsgesteuert aktivieren` oder `deaktivieren/entfernen` mit Begruendung dokumentiert.
10. Die drei bestehenden Anwendungsfaelle Feature/Aenderung, Hotfix und Refactoring bleiben erkennbar, werden aber auf gemeinsame Regeln konsolidiert.

## Technical Constraints

- `workflows/` darf fuer diesen Auftrag ausdruecklich geaendert werden.
- Bestehende, nicht zu diesem Auftrag gehoerende Working-Tree-Aenderungen bleiben unangetastet.
- Sicherheitskritische, produktive, Datenbank- und externe Schreiboperationen behalten strengere Gates.
- Die Regeln muessen fuer Codex und Claude Code verstaendlich sein und duerfen nicht von einem bestimmten MCP abhaengen.

## Acceptance Criteria

- [x] Die verpflichtend zu lesenden Workflow-Dateien haben zusammen hoechstens 1.000 Zeilen (Reduktion um mindestens 72 % gegenueber 3.621 Zeilen).
- [x] Es gibt genau eine zentrale Definition fuer risikobasierte Verifikation und MCP-Governance.
- [x] Kleine Dokumentations-, Styling- oder lokal begrenzte Aenderungen koennen ohne Spec, Implementierungsplan und zwei separate Freigaben abgeschlossen werden.
- [x] Kein Workflow verlangt pauschal die komplette Testsuite nach jedem Schritt.
- [x] Full Test, DB-Test, Typecheck, Build, Browser-/E2E-, Security- und Performance-Pruefung sind jeweils an konkrete Trigger gekoppelt.
- [x] MCPs werden standardmaessig nicht fuer lokale Repository-Aufgaben verwendet.
- [x] Alle vier lokal registrierten MCPs sind bewertet, ohne Secrets oder Zugangsdaten zu dokumentieren.
- [x] Markdown-Links auf Workflow-Dateien sind lokal aufloesbar.
- [x] Eine Textsuche bestaetigt, dass veraltete pauschale Regeln wie "every response", "run all tests after every step" und "read the complete workflow" aus dem verpflichtenden Pfad entfernt wurden.

## Out-of-Scope

- Aenderungen an Anwendungscode, Tests oder Datenbank des Bonsai-Trackers.
- Deinstallation oder globale Konfigurationsaenderung von MCP-Servern ohne gesonderte Entscheidung.
- Veraenderung von Secrets, Tokens oder MCP-Zugangsdaten.
- Ein echter Produktions-Deploy oder externe Schreiboperationen.

## Dependencies

- `AGENTS.md`
- `workflows/README.md`
- `workflows/AGENTS.md`
- `workflows/feature-development.md`
- `workflows/hot-fix.md`
- `workflows/refactoring.md`
- Lokale Codex-MCP-Registrierung in `~/.codex/config.toml` (nur lesender Audit)

## Open Questions

Keine blockierenden fachlichen Fragen. Die globale Aktivierung/Deaktivierung einzelner MCPs wird nach dem Audit separat entschieden.
