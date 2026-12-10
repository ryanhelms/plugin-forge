---
type: Guide
title: Quickstart
description: Install Plugin Forge and run your first scaffold, site attachment, or pre-deploy validation.
status: stable
tags: [quickstart, install, scaffold]
generated:
  by: plugin-forge/0.4.0
  at: "2026-12-10T21:10:00Z"
stale_after: "2027-06-10T00:00:00Z"
---

# Quickstart

## Install Plugin Forge

```bash
/plugin install plugin-forge --marketplace ryanhelms/marketplace
```

## Scaffold a Brand-New Plugin

```bash
node scripts/plugin-forge.mjs init ~/GitHub/ryanhelms/my-plugin \
  --name my-plugin \
  --custom-domain my-plugin.helms.ai
```

This creates multi-harness manifests, `vendor.json`, canonical OKF 0.2 `docs/`, `site/`, `.rules/` subscribed to `plugin-rulebook-hub`, and self-contained `.github/workflows/`.

## Add a Site & OKF Docs to an Existing Plugin

```bash
node scripts/plugin-forge.mjs add-site \
  --repo ~/GitHub/ryanhelms/existing-plugin \
  --custom-domain existing-plugin.helms.ai
```

## Validate Everything Before Pushing

```bash
node scripts/plugin-forge.mjs validate-deploy --repo . --check-secrets
node scripts/plugin-forge.mjs check-docs --repo .
node scripts/plugin-forge.mjs audit --repo . --validate
```

See [OKF 0.2 Documentation Workflow](../workflows/okf-docs.md) and [CLI & MCP Reference](../reference/cli-and-mcp.md).
