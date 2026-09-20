# Production hotfix

Use this workflow only for an active production outage, severe user impact, security exposure, data corruption, or another incident where delay materially increases harm. Shared risk, verification, MCP, approval, and communication rules live in [README.md](README.md).

Hotfixes are high risk. Speed changes sequencing, not authorization for destructive, deployment, or external-write actions.

## 1. Stabilize and record

First determine:

- symptoms, start time, affected users/systems, and current impact;
- whether harm is ongoing;
- the safest reversible mitigation;
- who owns deployment and incident communication.

Create `dev/hotfixes/yyyy-MM-dd_issue-name/incident.md` when repository writes are available. Keep it brief: impact, timeline, evidence, decisions, and current state. Do not delay an authorized reversible mitigation merely to fill a template.

Never expose secrets or copy unnecessary customer data into notes, chat, logs, or MCP calls.

## 2. Assess

Use production evidence narrowly:

1. Reproduce or identify the failure signal.
2. Bound blast radius and recent relevant changes.
3. Form the smallest testable cause hypothesis.
4. Choose rollback, feature disablement, configuration correction, or code fix based on reversibility and time to reduce harm.
5. Define success and rollback signals before changing production.

Prefer read-only diagnostics. MCPs or provider tools are used only when their external data is necessary and access is authorized. Avoid broad log, workflow, or dataset retrieval.

## 3. Fix

- Make the smallest change that safely stops the incident.
- Avoid unrelated refactoring and feature work.
- Add a focused regression test when it can be done without delaying necessary mitigation.
- Document temporary workarounds and follow-up debt.
- Prepare an exact rollback procedure for code, config, schema, or deployment changes.

Do not deploy, execute an external workflow, mutate production data, or change security controls without explicit authorization and an exact target.

## 4. Verify before release

Use the production row and affected-surface rows from the central verification matrix.

At minimum:

- confirm the original failure is fixed in the safest available environment;
- run targeted regression and smoke checks selected by blast radius;
- confirm rollback criteria and observability;
- review the diff or exact operational command.

Full suites and broad E2E checks are not automatic. Run them only when they fit the incident surface and time/risk tradeoff. A passing unrelated suite is not evidence that the incident is fixed.

## 5. Deploy and monitor

After authorization:

1. Execute the scoped deployment or operational action.
2. Observe the predefined success, error, security, and performance signals.
3. Roll back when the predefined failure threshold is met.
4. Record outcome and timestamps in the incident note.

Do not claim deployment or recovery without direct evidence.

## 6. Learn proportionally

Once stable, record root cause, contributing conditions, what detected the issue, and concrete prevention actions. Create a follow-up feature/refactoring task only when work remains.

For severe, repeated, security, or data incidents, schedule a fuller review. For a contained incident with an obvious cause, a concise note is sufficient.

Completion requires verified recovery, monitoring appropriate to the incident, a known rollback outcome, and ownership of remaining actions.
