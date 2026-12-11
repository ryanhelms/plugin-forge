# Documentation Log

## 2026-12-10

- Released `plugin-forge@0.4.1` for Rulebook `0.3.0` (config v3 `hubs[]` / lockfile v2): updated `forge-rules` and `forge-audit` skills, `lib/scaffold.mjs` fallback config (v3 `hubs[]`), `lib/audit.mjs` multi-hub & legacy v1/v2 detection, `lib/sync.mjs` / `forge_sync_rules` (`--migrate` / `migrate: true` upgrade helper), mirrored `validate-deploy-config.mjs` into `templates/site/` and `site/`, updated OKF docs, and migrated `plugin-forge`'s own `.rules/` to v3.
- Migrated canonical rulebook subscription from `plugin-rulebook-hub` to `ryanhelms/plugin-site-rulebook-hub` (`packs: ["plugin-full"]`), mirrored `plugin-site-template` pre-commit and rulebook scripts into both `templates/site/` and `site/`, wired `.githooks/pre-commit` into `forge_init_plugin` / `forge_add_site`, added [Rulebook Hub & Pre-Commit Docs Sync](workflows/rulebook-and-precommit.md) and [Skills & Architecture Reference](reference/skills-and-architecture.md), and refreshed `site/plugin.site.json` to match HEAD.
- Upgraded site knowledge browser dependency to `@ryanhelms/docs@^0.2.1` with collapsible/pinnable side rails and interactive force graph.
- Released `plugin-forge@0.4.0` with canonical OKF 0.2 documentation scaffolding (`forge_init_docs`, `forge_check_docs`), `@ryanhelms/ui@0.16.0` `PluginSiteTemplate`, and `@ryanhelms/docs` Web 3.0 Knowledge Browser integration.
- Mounted shipped `skills/` read-only into `plugin-forge.helms.ai/docs`.
