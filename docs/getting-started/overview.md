---
type: Overview
title: Plugin Forge Overview
description: Zero-dependency toolkit for scaffolding multi-harness marketplace plugins, versioned Cloudflare static websites, encrypted vault secrets, and canonical OKF 0.2 docs.
status: stable
tags: [overview, plugin-forge, marketplace, okf]
generated:
  by: plugin-forge/0.4.0
  at: "2026-12-10T21:10:00Z"
stale_after: "2027-06-10T00:00:00Z"
---

# Plugin Forge Overview

**Plugin Forge** wraps the complete lifecycle of a `ryanhelms/marketplace` plugin into one zero-dependency CLI + 12-tool stdio MCP server:

- **Cross-harness scaffolding:** Generates `.claude-plugin/plugin.json`, `.codex-plugin/plugin.json`, `.antigravity-plugin/plugin.json`, `vendor.json`, and lockstep SemVer tests.
- **Shared website & docs:** Stamps the `@ryanhelms/ui` (`PluginSiteTemplate`) + `@ryanhelms/docs` OKF 0.2 Knowledge Browser into `site/` with read-only mounts for `skills/`, `commands/`, `references/`, and `knowledge/`.
- **Autonomous secret distribution:** Provisions GitHub Actions and Dependabot secrets from the private AES-256-GCM encrypted `ryanhelms/plugin-deploy-vault` via `forge_setup_github`.
- **Rulebook alignment:** Subscribes every plugin repo to `ryanhelms/plugin-rulebook-hub` so `CLAUDE.md`, `AGENTS.md`, and `.claude/rules/` stay enforced in CI.

## Continue Reading

- Follow the [Quickstart](quickstart.md) to scaffold or upgrade a plugin repository.
- Review [Autonomous Cloudflare Deploy](../workflows/autonomous-deploy.md) and [Encrypted Vault Secrets](../workflows/vault-secrets.md).
- Inspect all 12 tools in [CLI & MCP Reference](../reference/cli-and-mcp.md).
