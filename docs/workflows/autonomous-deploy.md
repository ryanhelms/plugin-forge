---
type: Architecture
title: Autonomous Cloudflare Deploy
description: Self-contained local GitHub Actions workflows that validate config, check OKF docs, build static assets, and deploy version-tagged Cloudflare Workers on push to main.
status: stable
tags: [deploy, cloudflare, ci, dependencies]
generated:
  by: plugin-forge/0.4.0
  at: "2026-12-10T21:10:00Z"
stale_after: "2027-06-10T00:00:00Z"
---

# Autonomous Cloudflare Deploy

Every plugin repository owns two self-contained local workflows under `.github/workflows/`:

- **`deploy-site.yml`**: Runs `npm ci`, executes `validate-deploy-config.mjs` (deployment config + `@ryanhelms/docs/check` OKF 0.2 conformance + loose-doc gate), runs `.rules/sync.mjs --check`, typechecks/tests/builds Vite, verifies `dist/version.json`, `dist/docs.json`, `dist/docs-index.json`, `dist/llms.txt`, and `dist/llms-full.txt`, and deploys via `npx wrangler deploy --tag v<version>-<short-sha>` on push to `main`.
- **`sync-ryanhelms-deps.yml`**: Listens for `repository_dispatch: ryanhelms-package-published` and daily cron to upgrade `@ryanhelms/tokens`, `@ryanhelms/ui`, and `@ryanhelms/docs` automatically across every plugin site.

## SPA Routing on Cloudflare Workers Static Assets

Every site sets `assets.not_found_handling: "single-page-application"` in `wrangler.jsonc` so deep links like `/docs`, `/docs/graph`, and `/docs/workflows/autonomous-deploy` resolve directly to the React app while static endpoints (`/version.json`, `/docs.json`, `/docs-index.json`, `/docs-data/*.json`, `/llms.txt`, `/llms-full.txt`) serve straight from edge cache.

See [Encrypted Vault Secrets](vault-secrets.md) and [OKF 0.2 Documentation](okf-docs.md).
