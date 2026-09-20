# Token-efficient development workflows

Read this file before starting a task. Its purpose is to select the smallest safe workflow and the smallest meaningful verification set. Do not load every workflow or run every check by default.

## 1. Classify the task

Use impact and reversibility, not the number of edited lines.

| Class | Typical work | Required process |
| --- | --- | --- |
| Small | Docs, copy, formatting, isolated styling, obvious local config | Inspect, change, run one relevant check, report |
| Standard | Feature, bug fix, API or multi-file behavior change | Read the matching workflow, keep a short working plan when useful, implement, verify |
| High risk | Production, security, auth, billing, destructive data or schema work, external writes, difficult rollback | Read the matching workflow, create durable notes/spec as appropriate, require explicit approval before irreversible or external action |

A small-looking change is high risk when failure can affect production data, access control, money, secrets, deployment, or external systems.

## 2. Select one workflow

- Feature, behavior change, or non-critical bug: [feature-development.md](feature-development.md)
- Production incident or urgent security fix: [hot-fix.md](hot-fix.md)
- Behavior-preserving structural improvement: [refactoring.md](refactoring.md)
- Small task: use the fast path below; no additional workflow file is required.

If selection remains unclear after a short local inspection, use feature development. Do not read unrelated workflows.

## 3. Fast path for small tasks

1. Confirm the target and inspect only the affected files.
2. Make the scoped change.
3. Run the smallest check that can detect a mistake.
4. Review the diff and report what changed and what was checked.

No separate spec, implementation plan, phase gate, or status marker is required unless the user requests one.

## 4. Shared working rules

- Preserve unrelated working-tree changes.
- Search narrowly and expand only when evidence requires it.
- Prefer repository sources and deterministic local commands over external context.
- Batch related edits before verification.
- Do not repeat an unchanged expensive check after every step.
- Stop and ask only when a missing decision changes scope materially or when new authority is required.
- Never perform destructive, production, deployment, or external-write actions without clear scope and authorization.
- Keep documentation proportional: record durable decisions and operational facts, not a transcript of routine work.

## 5. Risk-based verification matrix

Choose checks from the changed surface. Start with the cheapest check that can falsify the change, then broaden only for risk, failure evidence, or an explicit request.

| Changed surface | Minimum useful verification | Broader trigger |
| --- | --- | --- |
| Markdown or process docs | Link/content search and diff review | Render only when layout matters |
| CSS or isolated UI | Relevant source/unit test | Browser or screenshot for visible responsive/interactivity changes |
| TypeScript logic | Targeted test for affected module | `npm run typecheck` for shared types, exports, or compiler-sensitive changes |
| API behavior | Targeted API/contract tests | Broader integration tests for shared middleware or response contracts |
| Supabase schema, RLS, generated DB types | Relevant migration/DB checks | `npm run test:db` and type generation when schema contracts change |
| Auth, billing, permissions, secrets | Targeted tests plus explicit security review | Integration/E2E when trust boundaries or provider flows change |
| Build/dependency/runtime config | Targeted config check | `npm run build` when bundling, routes, dependencies, or deployment output can change |
| Refactoring | Baseline targeted tests and the same tests afterward | Full suite only for broad shared seams or weak isolation |
| Production hotfix | Reproduce failure and verify the fix | Smoke/integration checks selected by blast radius; monitor after authorized deploy |

Frequency rules:

- Run targeted checks after a coherent edit block.
- Run an expensive full suite, DB suite, build, browser/E2E, security review, or performance benchmark only when its trigger applies.
- Normally run each expensive final check once. Repeat only after a relevant fix or when the result was inconclusive.
- If a check cannot run, report the reason and the remaining risk; do not substitute unrelated checks for appearance of coverage.

## 6. MCP governance

MCPs are optional external dependencies, not a default research step.

Use an MCP only when all are true:

1. The task needs current, external, account-bound, or application-specific information unavailable locally.
2. The selected server is authoritative for that information or action.
3. The call can be scoped to the required object, fields, result count, and time range.

Operating rules:

- Local-first: inspect repository files, local documentation, logs, and available CLI output before MCP calls.
- Do not call discovery, list-all, schema-all, or broad search tools "just in case".
- Prefer one narrow query over several overlapping queries; reuse returned identifiers and results.
- Do not fetch full documents, histories, logs, or datasets when a summary or targeted section is sufficient.
- On failure, make at most one meaningful retry with corrected parameters, then use a local fallback or report the blocker.
- Never send secrets or unrelated repository content to an MCP.
- Read-only MCP calls still need task relevance. Writing, executing workflows, publishing, or mutating external state requires clear user authorization and an exact target.
- Servers unrelated to the current task are not called. Where configuration supports it, enable specialist servers per project or on demand instead of globally.

Review registered MCPs periodically for:

- actual recent use;
- overlap with local tools;
- tool-schema/context cost;
- data access and write permissions;
- startup reliability;
- whether project-scoped or on-demand activation is possible.

Classify each as `keep`, `enable on demand`, or `disable/remove`, and document the reason without credentials.

## 7. Planning, approvals, and communication

- Small: no durable planning artifact or approval gate.
- Standard: use a concise in-message plan or repository note only when multiple dependent steps benefit from it.
- High risk: record assumptions, rollback, and acceptance criteria. Get explicit approval before destructive, production, deployment, financial, or external-write operations.
- User-requested specs, ADRs, plans, or review gates always take precedence.
- Send progress updates when work is long-running, a meaningful decision is made, scope changes, or a blocker appears. Routine responses need no phase marker.

## 8. Completion

Before handing off:

1. Review the scoped diff.
2. Map completed checks to the changed surface and risk.
3. Confirm unrelated user changes were preserved.
4. State the outcome, verification performed, and any residual risk or skipped triggered check.

## 9. Repository integration

Projects may keep task artifacts under `dev/features/`, `dev/hotfixes/`, and `dev/refactorings/`. Create them only when the selected risk level or the user requires durable documentation.

If `workflows/` is a Git submodule, the parent repository records only its commit. Update or publish the submodule deliberately; never discard local workflow edits merely to clean the parent status.
