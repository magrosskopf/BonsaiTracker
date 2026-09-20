# AGENTS

## Pflicht vor jeder Aufgabe

Lies zuerst [workflows/README.md](workflows/README.md). Waehle dort Risikoklasse und den kleinsten sicheren Pruefumfang.

Nur fuer Standard- und Hochrisiko-Aufgaben wird danach genau der passende Spezialworkflow gelesen:

- Feature, Aenderung, Bugfix: [workflows/feature-development.md](workflows/feature-development.md)
- Produktionsproblem, akuter Fix: [workflows/hot-fix.md](workflows/hot-fix.md)
- Refactoring, strukturelle Verbesserung mit Tests: [workflows/refactoring.md](workflows/refactoring.md)

## Arbeitsregel

Kleine, eindeutige Aufgaben nutzen den Fast Path aus `workflows/README.md` ohne eigene Spec- oder Planpflicht. Bei verbleibender Unsicherheit wird [workflows/feature-development.md](workflows/feature-development.md) verwendet. Nicht passende Workflows werden nicht eingelesen.

`workflows/` ist zentral vorgegeben und wird nicht geaendert, ausser die Aufgabe verlangt das explizit.

## Projekt kurz

- Stack: Next.js Pages Router, TypeScript, Supabase CLI/SDK, Tailwind
- UI: `pages/`, `components/`, `styles/`
- Backend: `pages/api/`, `lib/`
- Datenmodell: `supabase/migrations/`, generierte Typen in `types/supabase.ts`
- Tests: `tests/`

## Verfuegbare Checks

- Tests: `npm test`
- DB-Tests: `npm run test:db`
- Typecheck: `npm run typecheck`
- Build: `npm run build`

Diese Befehle sind keine pauschale Pflicht. Nutze die risikobasierte Verifikationsmatrix aus `workflows/README.md`.
