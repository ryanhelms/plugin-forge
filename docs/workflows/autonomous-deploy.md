---
type: Architecture
title: Autonomous Cloudflare Deploy
description: Self-contained local GitHub Actions workflows that validate config, check OKF docs and rulebook projections, build static assets, sync @ryanhelms/* packages, and deploy version-tagged Cloudflare Workers on push to main.
status: stable
tags: [deploy, cloudflare, ci, dependencies, workflows]
generated:
  by: plugin-forge/0.4.0
  at: "2026-12-10T22:35:00Z"
stale_after: "2027-06-10T00:00:00Z"
---

# Autonomous Cloudflare Deploy

Every plugin repository owns self-contained local GitHub Actions workflows under `.github/workflows/` generated and maintained by `forge_configure_deploy` (`site/scripts/configure-deploy.mjs`) and validated before every release by `forge_validate_deploy` (`site/scripts/validate-deploy-config.mjs`).

## Local Workflows Owned by Each Repo

- **`deploy-site.yml`:** Runs on pull requests (dry-run validation & build), pushes to `main` (live deploy), and `workflow_dispatch`:
  1. Installs website dependencies from GitHub Packages (`npm ci` using `PACKAGES_READ_TOKEN || github.token`).
  2. Runs `validate-deploy-config.mjs --site-dir site` to check zero templated placeholders, `deploy.config.json` / `wrangler.jsonc` / `plugin.site.json` alignment, no hardcoded `account_id`, `@ryanhelms/docs/check` OKF 0.2 conformance, and loose-doc hygiene.
  3. Runs `node .rules/sync.mjs --check` to verify canonical `ryanhelms/plugin-site-rulebook-hub` projections are in sync.
  4. Resolves plugin name and version (`site/scripts/resolve-version.mjs`), runs `npm run typecheck`, `npm test`, and `npm run build`, and verifies generated `dist/version.json`, `dist/docs.json`, `dist/docs-index.json`, `dist/llms.txt`, and `dist/llms-full.txt`.
  5. On push to `main`, deploys version-tagged static assets via `npx wrangler deploy --tag "v${PLUGIN_VERSION}-${SHORT_SHA}"`.
- **`sync-ryanhelms-deps.yml`:** Runs on `repository_dispatch: ryanhelms-package-published`, daily cron (`0 7 * * *`), and `workflow_dispatch` to upgrade `@ryanhelms/tokens`, `@ryanhelms/ui`, `@ryanhelms/docs`, `@ryanhelms/okf`, and `@ryanhelms/mcp-kit` via `site/scripts/sync-ryanhelms-deps.mjs` (opening/updating `chore/sync-ryanhelms-deps` PR in `commitMode: "pr"`, or committing directly in `commitMode: "direct"`).
- **`ci.yml`:** Verifies 6-file manifest version parity (`.claude-plugin/plugin.json`, `.codex-plugin/plugin.json`, `.antigravity-plugin/plugin.json`, `package.json`, `site/package.json`, `site/plugin.site.json`), `.rules/sync.mjs --check`, `validate-deploy-config.mjs`, `npm test`, and staged `claude plugin validate --strict`.
- **`vendor.yml`:** Calls `ryanhelms/marketplace/.github/workflows/vendor.yml@main` using `APP_PRIVATE_KEY` to vendor runtime paths declared in `vendor.json` when `.claude-plugin/plugin.json` version changes.

## Autonomous Pre-Deploy Gate

Before shipping, agents run `forge_validate_deploy(check_secrets: true)`:

- If `needsConfiguration: true`, invoke `forge_configure_deploy` immediately to replace templated placeholders across `deploy.config.json`, `wrangler.jsonc`, `plugin.site.json`, `package.json`, `index.html`, `.github/dependabot.yml`, and local workflows.
- If `missingActionsSecrets` or `missingDependabotSecrets` is non-empty, invoke `forge_setup_github` automatically to pull them from `ryanhelms/plugin-deploy-vault`.
- When `ok: true` (`needsUserAction: false`), proceed directly to `forge_bump_version`, local test/build verification, and push without prompting the user.

## SPA Routing & Static Endpoints on Cloudflare Workers Static Assets

Every site sets `assets.not_found_handling: "single-page-application"` in `site/wrangler.jsonc` (without hardcoding `account_id`, which comes from `CLOUDFLARE_ACCOUNT_ID` in CI). Deep links like `/docs`, `/docs/graph`, and `/docs/workflows/autonomous-deploy` render directly in the React SPA while build-time artifacts (`/version.json`, `/docs.json`, `/docs-index.json`, `/docs-data/*.json`, `/llms.txt`, `/llms-full.txt`) serve straight from edge cache.

## Related Documentation

- Return to [Plugin Forge Overview](../getting-started/overview.md).
- Configure secrets via [Encrypted Vault Secrets](vault-secrets.md).
- Review docs validation in [OKF 0.2 Documentation](okf-docs.md) and pre-commit enforcement in [Rulebook Hub & Pre-Commit Docs Sync](rulebook-and-precommit.md).
- Inspect deployment commands and skills in [CLI & MCP Reference](../reference/cli-and-mcp.md) and [Skills & Architecture Reference](../reference/skills-and-architecture.md).
