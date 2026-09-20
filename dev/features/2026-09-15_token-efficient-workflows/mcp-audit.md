# MCP audit

**Date**: 2026-09-15
**Scope**: MCP servers registered in the local Codex configuration; read-only review without credentials or configuration changes.

## Decision criteria

- relevance to regular work in this repository;
- overlap with repository files, CLI, or shell tools;
- tool-schema and response-context cost;
- external read/write authority;
- whether activation can be limited to relevant tasks or projects;
- whether the server exposed usable tools in the current session.

## Findings

| Server | Current observation | Recommendation | Reason |
| --- | --- | --- | --- |
| `n8n_mcp` | Registered globally and disabled by default | **Enable on demand** | Not needed for local Bonsai Tracker development. Search/detail responses add external context, and execution mutates an external automation system. Activate only for an explicitly scoped n8n task; require authorization before execution. |
| `shopify-dev-mcp` | Registered globally and disabled by default | **Enable on demand** | Specialist tooling has no routine relevance to this non-Shopify repository. Limit it to Shopify projects. Diagnose availability only when such a task actually needs the server. |
| `node_repl` | Removed from the global configuration | **Disable/remove** | Local `node` execution already covers repository-scoped JavaScript experiments with less external machinery. Re-add only if a concrete REPL-only capability is identified. |
| `openaiDeveloperDocs` | Registered globally and disabled by default | **Enable on demand** | Authoritative and useful for OpenAI API/product work, but irrelevant to ordinary Bonsai Tracker tasks. Activate for OpenAI-specific questions instead of carrying it as a general default. |

## Recommended default for this repository

No reviewed specialist MCP should be required for normal local development. Repository files, local commands, Supabase CLI/SDK, and targeted tests are the default sources.

When a task genuinely needs one of the servers:

1. enable or select only that server;
2. make one narrowly scoped read call first;
3. avoid list-all or full-history retrieval;
4. require explicit authorization for workflow execution or another external write;
5. disable the specialist server again when persistent activation is unnecessary.

## Limitations

- This audit does not benchmark exact prompt-token cost because the client may load tool schemas eagerly, lazily, or through plugins depending on the session.
- Registration was confirmed from configuration without recording URLs, commands, headers, environment values, or secrets.
- `shopify-dev-mcp` and `node_repl` being absent from the current tool surface does not prove they are broken; it only means they provided no callable server-specific tools in this session.
- Codex app/plugin connectors exposed by the host are outside the four locally registered MCP servers reviewed here. They should follow the same task-relevance and least-context rules.

## Configuration decision

Applied on 2026-09-15 in the global Codex configuration:

- `n8n_mcp`, `shopify-dev-mcp`, and `openaiDeveloperDocs` have `enabled = false`;
- `node_repl` was removed;
- no credentials or endpoint definitions were added to this repository.

Restart Codex or start a new session for the reduced MCP tool surface to take effect consistently.
