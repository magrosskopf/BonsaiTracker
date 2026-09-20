# Feature development

Use this workflow for new behavior, non-critical bug fixes, API changes, and multi-file product changes. Shared risk, verification, MCP, approval, and communication rules live in [README.md](README.md) and are not repeated here.

## 1. Frame the change

Inspect the smallest relevant part of the repository and establish:

- desired outcome and current behavior;
- affected users, interfaces, data, and external systems;
- acceptance criteria that can be observed or tested;
- explicit non-goals;
- risk class from `README.md`.

For a standard change, keep this in the conversation or a short working plan when sufficient. Create `dev/features/yyyy-MM-dd_name/spec.md` only for high-risk, ambiguous, long-running, cross-team, or explicitly requested work.

Do not ask questions whose answers are available locally. Ask before implementation only when a missing decision would materially change behavior, scope, data, or authority.

## 2. Plan proportionally

For changes with several dependent steps, list concise vertical slices. Each slice should produce observable progress and name its relevant verification.

A durable `implementation.md` is required only when the spec is durable, handoff matters, rollback is complex, or the user requests it. It should contain only:

- files or seams affected;
- ordered implementation slices;
- key decisions and constraints;
- verification by risk trigger;
- rollback for high-risk work.

Routine implementation choices within the approved outcome do not require re-approval. Stop only for scope expansion, a changed external contract, a destructive action, or newly discovered high risk.

## 3. Implement

1. Preserve unrelated working-tree changes.
2. Add or adjust the nearest test first when it clarifies behavior or protects a regression.
3. Implement one coherent slice at a time.
4. Run a targeted check after a coherent edit block, not after every file or mechanical step.
5. Keep scope narrow; record optional improvements separately.

Use repository patterns unless there is concrete evidence they are unsuitable. External documentation or MCPs are governed by the need test in `README.md`.

## 4. Verify

Select checks from the central verification matrix based on changed surfaces and risk.

- Verify every acceptance criterion with the cheapest reliable evidence.
- Broaden from targeted tests only when shared seams, weak isolation, failure evidence, or high risk justify it.
- Run expensive final checks once after related edits are complete.
- Review the diff for accidental API, schema, permission, dependency, or scope changes.

Do not run application tests for documentation-only changes or DB/browser/build checks for unaffected surfaces.

## 5. Complete

If durable task documents exist, update only their status and decisions that will matter later. The final handoff states:

- what changed;
- which acceptance criteria were met;
- which checks ran and their outcome;
- any residual risk, skipped triggered check, or follow-up.

The change is complete when the requested behavior exists, triggered verification passes, unrelated work is preserved, and no authorized in-scope action remains.
