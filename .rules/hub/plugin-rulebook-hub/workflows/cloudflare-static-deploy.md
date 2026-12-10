---
description: "Cloudflare Workers Static Assets configuration and CI deployment rules"
mode: glob
paths:
  - "**/wrangler.jsonc"
  - ".github/workflows/**"
---

# Cloudflare Workers Static Assets Deployment

- Deploy plugin websites as Cloudflare Workers Static Assets using `wrangler.jsonc` with `"assets": { "directory": "./dist", "html_handling": "auto-trailing-slash", "not_found_handling": "404-page" }` and `"observability": { "enabled": true }`.
- Never hardcode `account_id` or secrets in `wrangler.jsonc` in public repos; pass `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` via GitHub Actions secrets.
- Support optional custom domains (`<plugin>.helms.ai`) via workflow input `custom-domain`, falling back cleanly to `*.workers.dev` when unset.
- Call `ryanhelms/marketplace/.github/workflows/deploy-site.yml@main` (or `release-plugin.yml@main`) on push to `main`, tagging every deploy with `--tag "v<version>-<short-sha>"`.
