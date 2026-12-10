---
type: Reference
title: CLI & MCP Reference
description: All 12 Plugin Forge CLI subcommands and corresponding stdio MCP server tools.
status: stable
tags: [reference, cli, mcp, tools]
generated:
  by: plugin-forge/0.4.0
  at: "2026-12-10T21:10:00Z"
stale_after: "2027-06-10T00:00:00Z"
---

# CLI & MCP Reference

Plugin Forge exposes identical capabilities over CLI (`scripts/plugin-forge.mjs`) and zero-dependency JSON-RPC 2.0 stdio MCP (`scripts/plugin-forge.mjs mcp`).

| MCP Tool | CLI Command | Purpose |
| :--- | :--- | :--- |
| `forge_init_plugin` | `init <dir> --name <slug>` | Scaffold a complete multi-harness plugin with `docs/`, `site/`, and `.rules/` |
| `forge_add_site` | `add-site --repo <dir>` | Attach the shared `@ryanhelms/ui` + `@ryanhelms/docs` website to an existing plugin |
| `forge_configure_deploy` | `configure-deploy --repo <dir>` | Replace placeholders, auto-detect read-only docs mounts, and generate local workflows |
| `forge_validate_deploy` | `validate-deploy --repo <dir>` | Validate deploy config, OKF docs, loose-doc hygiene, rulebook sync, and optional GitHub secrets |
| `forge_setup_github` | `setup-github --repo <dir>` | Provision missing Actions & Dependabot secrets from `ryanhelms/plugin-deploy-vault` |
| `forge_bump_version` | `bump <patch\|minor\|major\|X.Y.Z>` | Bump SemVer in lockstep across all plugin and site manifests |
| `forge_audit` | `audit --repo <dir>` | Audit manifest parity, `vendor.json` hygiene, rulebook sync, and strict Claude validation |
| `forge_sync_rules` | `sync-rules --repo <dir>` | Sync or check canonical `.rules/` against `ryanhelms/plugin-rulebook-hub` |
| `forge_sync_deps` | `sync-deps --repo <dir>` | Update `@ryanhelms/*` packages in `package.json` and `site/package.json` |
| `forge_init_docs` | `init-docs --repo <dir>` | Initialize a canonical OKF 0.2 `docs/` bundle |
| `forge_check_docs` | `check-docs --repo <dir>` | Run OKF 0.2 conformance and `vendor.json`-aware loose-doc hygiene checks |
| `forge_deploy_plan` | `deploy-plan --repo <dir>` | Inspect git state, validation status, and required secrets into an actionable deploy plan |

See [Quickstart](../getting-started/quickstart.md) and [OKF 0.2 Documentation](../workflows/okf-docs.md).
