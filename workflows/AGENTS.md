# Workflow maintenance instructions

Before changing files in this directory, read [README.md](README.md). It is the single source for shared risk, verification, MCP, approval, and communication rules.

## Editing rules

- Keep shared policy in `README.md`; specialized workflows should reference it instead of copying it.
- Optimize for required context: short normative rules before optional explanation.
- Do not add mandatory examples, large templates, diagrams, or repeated checklists to the required path.
- Couple every expensive check to a concrete risk trigger.
- Preserve the distinct purposes of feature development, hotfix, and refactoring.
- Changes to these centrally managed files require explicit task scope, as in any other shared process dependency.

## Verification

For documentation-only workflow changes, use the documentation row in the verification matrix. Application tests, DB tests, typecheck, builds, browser checks, security reviews, and benchmarks are unnecessary unless the workflow change also modifies those surfaces.
