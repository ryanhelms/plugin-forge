---
type: Guide
title: Quickstart
description: Install Plugin Forge across Claude Code, Codex, and Antigravity, scaffold or upgrade a plugin repository, activate pre-commit hooks, and run full local validation.
status: stable
tags: [quickstart, install, scaffold, pre-commit]
generated:
  by: plugin-forge/0.4.0
  at: "2026-12-10T22:35:00Z"
stale_after: "2027-06-10T00:00:00Z"
---

# Quickstart

## Install Plugin Forge

### Claude Code

```bash
/plugin install plugin-forge --marketplace ryanhelms/marketplace
```

Or via the CLI:

```bash
claude plugin marketplace add ryanhelms/marketplace
claude plugin install plugin-forge@ryanhelms
```

### OpenAI Codex

```bash
codex plugin marketplace add https://github.com/ryanhelms/marketplace
```

Then enable `plugin-forge@ryanhelms` in `/plugins`.

### Google Antigravity

Copy `plugins/plugin-forge` from `ryanhelms/marketplace` into `~/.gemini/config/plugins/plugin-forge`. Native `.antigravity-plugin/plugin.json` and `mcp_config.json` are bundled.

## Scaffold a Brand-New Plugin

```bash
node scripts/plugin-forge.mjs init ~/GitHub/ryanhelms/my-plugin \
  --name my-plugin \
  --custom-domain my-plugin.helms.ai
```

This generates multi-harness manifests, `vendor.json`, canonical OKF 0.2 `docs/`, `site/`, tracked `.githooks/pre-commit`, `.rules/` subscribed to `ryanhelms/plugin-site-rulebook-hub`, and self-contained `.github/workflows/`. Pass `--no-site` for a headless plugin (`plugin-core` pack) or `--dry-run` to preview files without writing.

## Add a Site, OKF Docs & Pre-Commit Hook to an Existing Plugin

```bash
node scripts/plugin-forge.mjs add-site \
  --repo ~/GitHub/ryanhelms/existing-plugin \
  --custom-domain existing-plugin.helms.ai
```

`add-site` copies the bundled template into `site/`, installs `.githooks/pre-commit` at the repo root (and activates `core.hooksPath=.githooks` when `.git/` exists), initializes `docs/` if missing, auto-detects read-only mounts for `skills/`, `commands/`, `references/`, and `knowledge/`, wires root `.gitignore` and `package.json` scripts, subscribes `.rules/` to `plugin-site-rulebook-hub`, and runs `configure-deploy` automatically.

## Activate Hooks, Provision Secrets & Validate Locally

```bash
# Activate .githooks/pre-commit (if git init ran after scaffolding)
npm --prefix site run hooks:install

# Provision missing GitHub Actions & Dependabot secrets from the encrypted vault
node scripts/plugin-forge.mjs setup-github --repo .

# Validate local deployment config, OKF 0.2 docs, rulebook sync, and GitHub secrets
node scripts/plugin-forge.mjs validate-deploy --repo . --check-secrets
node scripts/plugin-forge.mjs check-docs --repo .
node scripts/plugin-forge.mjs audit --repo . --validate

# Install site dependencies from GitHub Packages and verify the site build
NODE_AUTH_TOKEN=$(gh auth token) npm --prefix site ci --no-audit --no-fund
npm --prefix site run typecheck && npm --prefix site test && npm --prefix site run check:rules && npm --prefix site run build
```

## Continue Reading

- Return to [Plugin Forge Overview](overview.md).
- Dive into [OKF 0.2 Documentation](../workflows/okf-docs.md), [Rulebook Hub & Pre-Commit Docs Sync](../workflows/rulebook-and-precommit.md), and [Encrypted Vault Secrets](../workflows/vault-secrets.md).
- Look up every flag and MCP schema in [CLI & MCP Reference](../reference/cli-and-mcp.md).
