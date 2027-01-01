# CuriosityFields — December 26, 2026 SEO Optimization Batch (`CF-40`–`CF-44`)

Safe, idempotent, slug-based patch package for `Sunil-M02/curiosity-engine` covering **only** the five December 26 target articles (`hydrogen-storage-bottleneck-explained`, `astronaut-tools-spacewalk-engineering`, `13-engineering-problems-mars-colonisation-harder-than-told`, `placebo-effect-brain-chemistry-science-healing`, `rubber-hand-illusion-explained-body-ownership-brain`) plus 10 verified contextual incoming internal links.

## Quick Start (From Repository Root on `feat/seo-dec26-cf40-cf44`)

1. Copy `scripts/apply-dec26-seo-optimizations.mjs` and `scripts/dec26_seo_patch_data.json` into your repo's `scripts/` folder.
2. Run dry-run preview (no files modified):
   ```bash
   node scripts/apply-dec26-seo-optimizations.mjs --dry-run
   ```
3. Apply the patch:
   ```bash
   node scripts/apply-dec26-seo-optimizations.mjs
   ```
4. Verify idempotency, diff hygiene, and production build:
   ```bash
   node scripts/apply-dec26-seo-optimizations.mjs --dry-run
   git diff --check
   npm run build
   ```

See `DEC26_CHANGE_REPORT.md`, `DEC26_RESEARCH_REFERENCES.md`, `DEC26_OPERATIONAL_AUDIT.md`, `IMPLEMENTATION_MANIFEST.md`, `UPDATED_IMPLEMENTATION_TRACKER.xlsx`, and `GITHUB_DESKTOP_INSTRUCTIONS.md` for full details.
