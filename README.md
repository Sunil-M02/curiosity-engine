# CuriosityFields — December 19, 2026 SEO Optimization Batch (`CF-34`–`CF-38`)

Safe, idempotent, slug-based patch package for `Sunil-M02/curiosity-engine` covering **only** `CF-34`, `CF-35`, `CF-36`, `CF-37`, and `CF-38` plus 10 verified contextual incoming internal links.

## Quick Start (From Repository Root on `feat/seo-dec19-cf34-cf38`)

1. Copy `scripts/apply-dec19-seo-optimizations.mjs` and `scripts/dec19_seo_patch_data.json` into your repository's `scripts/` directory.
2. Preview changes without modifying any files:
   ```bash
   node scripts/apply-dec19-seo-optimizations.mjs --dry-run
   ```
3. Apply the patch to `src/data/articles.ts`:
   ```bash
   node scripts/apply-dec19-seo-optimizations.mjs
   ```
4. Verify idempotency, whitespace hygiene, and production build:
   ```bash
   node scripts/apply-dec19-seo-optimizations.mjs --dry-run
   git diff --check
   npm run build
   ```

See `IMPLEMENTATION_MANIFEST.md`, `DEC19_CHANGE_REPORT.md`, `DEC19_RESEARCH_REFERENCES.md`, and `GITHUB_DESKTOP_INSTRUCTIONS.md` for complete audit, citation, and pull-request details.
