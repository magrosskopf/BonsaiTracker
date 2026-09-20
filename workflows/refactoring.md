# Refactoring

Use this workflow for structural improvement without intended behavior change. Shared risk, verification, MCP, approval, and communication rules live in [README.md](README.md).

If externally observable behavior, an API contract, schema, or requirement must change, switch to [feature-development.md](feature-development.md). For an active production incident, switch to [hot-fix.md](hot-fix.md).

## 1. Establish the safety boundary

Identify:

- the code seam and motivation;
- observable behavior that must remain unchanged;
- existing tests nearest to that behavior;
- consumers and shared dependencies;
- a reversible scope.

Run the smallest relevant baseline test before editing. A global coverage threshold is not a prerequisite: adequacy depends on whether tests protect the behavior being moved. If protection is insufficient, add focused characterization tests or use feature development when defining expected behavior requires product decisions.

Create `dev/refactorings/yyyy-MM-dd_name/analysis.md` and `plan.md` only for broad, high-risk, long-running, cross-team, or explicitly requested refactors. Otherwise a concise working plan is enough.

## 2. Refactor in coherent blocks

1. Separate mechanical movement from behavioral edits.
2. Keep each block reviewable and reversible.
3. Preserve public contracts unless a feature change was authorized.
4. Avoid opportunistic cleanup outside the selected seam.
5. Run targeted tests after a coherent block when feedback is useful.

Do not run the complete suite after every step. Do not require a commit per step; commits are user-controlled unless requested.

## 3. Verify behavior preservation

After the refactor:

- run the same relevant tests used for the baseline;
- compare public types, responses, side effects, persistence, and errors affected by the seam;
- run typecheck only when shared TypeScript boundaries changed;
- broaden to integration or full tests only for shared infrastructure, weak isolation, or high blast radius;
- benchmark only when performance is an explicit goal or credible risk.

Review the diff for accidental behavior, test weakening, scope creep, and needless abstraction. A human peer review is recommended for broad or high-risk changes, not a universal completion gate.

## 4. Complete

Report the structural improvement, evidence that behavior stayed stable, checks performed, and any uncovered risk. Update durable refactoring notes only when they exist.

Completion requires that the selected seam is clearer, triggered verification passes, and no intended behavior change remains hidden inside the refactor.
