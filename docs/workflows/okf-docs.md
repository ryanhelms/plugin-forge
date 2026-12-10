---
type: Guide
title: OKF 0.2 Documentation
description: Author canonical OKF 0.2 docs under docs/, mount protected runtime plugin files read-only, and enforce the loose-doc CI gate.
status: stable
tags: [okf, documentation, hygiene, mounts]
generated:
  by: plugin-forge/0.4.0
  at: "2026-12-10T21:10:00Z"
stale_after: "2027-06-10T00:00:00Z"
---

# OKF 0.2 Documentation

All documentation across `ryanhelms/marketplace` plugins follows one canonical format: **OKF 0.2 under `docs/`**.

## Protected Plugin Runtime Boundary

Runtime plugin assets declared in `vendor.json` (`skills/`, `commands/`, `references/`, `knowledge/`, `agents/`, `hooks/`, `scripts/`) and standard root files (`README.md`, `CHANGELOG.md`, `AGENTS.md`, `CLAUDE.md`, `LICENSE`) **stay in place** and are never removed or duplicated.

Instead, `site/deploy.config.json` mounts them read-only at Vite build time:

- `kind: "okf"` — validates and mounts existing OKF knowledge bases (`knowledge/`).
- `kind: "markdown-tree"` — projects runtime reference trees (`references/`) into searchable, hashed concepts.
- `kind: "plugin-components"` — auto-discovers shipped `skills/*/SKILL.md`, `commands/*.md`, and `agents/*.md`.

## Scaffolding & Checking

```bash
node scripts/plugin-forge.mjs init-docs --repo .
node scripts/plugin-forge.mjs check-docs --repo .
```

See [Plugin Forge Overview](../getting-started/overview.md) and [CLI & MCP Reference](../reference/cli-and-mcp.md).
