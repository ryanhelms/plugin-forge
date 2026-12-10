# Documentation Log

## 2026-12-10

- Migrated canonical rulebook subscription from `plugin-rulebook-hub` to `ryanhelms/plugin-site-rulebook-hub` (`packs: ["plugin-full"]`), mirrored `plugin-site-template` pre-commit and rulebook scripts into both `templates/site/` and `site/`, wired `.githooks/pre-commit` into `forge_init_plugin` / `forge_add_site`, added [Rulebook Hub & Pre-Commit Docs Sync](workflows/rulebook-and-precommit.md) and [Skills & Architecture Reference](reference/skills-and-architecture.md), and refreshed `site/plugin.site.json` to match HEAD.
- Upgraded site knowledge browser dependency to `@ryanhelms/docs@^0.2.1` with collapsible/pinnable side rails and interactive force graph.
- Released `plugin-forge@0.4.0` with canonical OKF 0.2 documentation scaffolding (`forge_init_docs`, `forge_check_docs`), `@ryanhelms/ui@0.16.0` `PluginSiteTemplate`, and `@ryanhelms/docs` Web 3.0 Knowledge Browser integration.
- Mounted shipped `skills/` read-only into `plugin-forge.helms.ai/docs`.
