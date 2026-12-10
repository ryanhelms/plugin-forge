---
type: Playbook
title: Encrypted Vault Secrets
description: Distribute Cloudflare, GitHub Packages, and marketplace vendoring secrets across all plugin repositories from one AES-256-GCM encrypted vault.
status: stable
tags: [vault, secrets, security, github-actions]
generated:
  by: plugin-forge/0.4.0
  at: "2026-12-10T21:10:00Z"
stale_after: "2027-06-10T00:00:00Z"
---

# Encrypted Vault Secrets

Instead of re-entering API tokens on every new plugin repository, Plugin Forge reads from the private encrypted **`ryanhelms/plugin-deploy-vault`** (`vault/deploy-secrets.enc.json`, encrypted with AES-256-GCM + `scrypt`).

## Provisioning Modes

`setup-github` (`forge_setup_github`) supports three provisioning modes:

1. **`dispatch` (default when `FORGE_VAULT_KEY` is not local):** Triggers `provision-repo.yml` in `ryanhelms/plugin-deploy-vault` for the target repository — zero local master keys required!
2. **`local`:** Decrypts the vault envelope in memory using `FORGE_VAULT_KEY` and pushes encrypted secrets via `gh secret set`.
3. **`env`:** Reads explicit environment variables when bootstrapping outside the vault.

## Secrets Distributed

- **Actions:** `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`, `PACKAGES_READ_TOKEN`, and `APP_PRIVATE_KEY` (when `.github/workflows/vendor.yml` is present).
- **Dependabot:** `PACKAGES_READ_TOKEN` (for `@ryanhelms/*` updates).

See [Autonomous Cloudflare Deploy](autonomous-deploy.md) and [CLI & MCP Reference](../reference/cli-and-mcp.md).
