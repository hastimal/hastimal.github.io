# AGENTS.md

Repository instructions for coding agents working in `hastimal/hastimal.github.io`:

- **Framework**: Astro static site (`astro.config.mjs`, `site: 'https://hastimal.com'`), deployed to GitHub Pages via `.github/workflows/deploy.yml` (Node 22).
- **Single source of truth**: Edit portfolio data in `src/data/*.ts`. Never hardcode duplicate stats in pages.
- **Automated AI exports**: `npm run build` runs `scripts/export-knowledge.mjs` and `scripts/export-ai-assets.mjs`, keeping `/data/knowledge.json`, `/data/profile.json`, `/data/mcp-tools.json`, `/llms.txt`, `/llms-full.txt`, `/agents.md`, `/openapi.json`, `/robots.txt`, `/sitemap.xml`, and `/*/index.md` synchronized.
- **UI conventions**: Preserve the dark terminal-inspired aesthetic, `~/` navigation convention, reusable `src/components/EntryRow.astro`, and unified bottom-right dock (`ChatWidget.astro`).
- **Privacy & accuracy**: Never commit API keys, private emails, confidential peer-review manuscript IDs, or internal evidence notes. Distinguish earned vs roadmap certifications, published vs accepted research, and patent applications vs granted patents.
- **Build command**: `ASTRO_TELEMETRY_DISABLED=1 npm run build`.
