# Changelog — Dec 12, 2026 Indexing Recovery & CF-30–CF-33

## [2026-12-30] — Dec 12 Indexing Recovery Package (`CuriosityFields_SEO_Dec12_Indexing_Recovery.zip`)

### Fixed (P0 — Broken Internal Links)
- Repaired all 6 confirmed broken internal links pointing to `/article/long-duration-energy-storage-grid-resilience-illinois` → `/article/long-duration-energy-storage-grid-resilience-blackouts` in:
  - `skin-inspired-waterproof-flame-retardant-coating`
  - `hydrogen-palladium-membranes-destroy-pfas-forever-chemicals`
  - `dual-atom-catalysts-dual-sabatier-hydrogen-fuel-cells`
  - `lunar-regolith-vermicompost-moon-potatoes`
  - `vitamin-b12-catalyst-zinc-air-battery`
  - `active-nonreciprocal-materials-crawl-dig`
- Added a global safety assertion in `scripts/apply-dec12-indexing-recovery.mjs` confirming zero remaining occurrences of the broken `-illinois` slug across `src/data/articles.ts`.

### Added (P1 — Indexing Discovery & Internal Linking)
- Created `CuriosityFields_Indexing_Audit_Dec12.csv` auditing all **295** deduplicated GSC URLs (`206` Discovered + `89` Crawled) across 18 mandatory columns.
- Created `Indexing_Root_Cause_Summary.md` reconciling the 44-URL prompt count transposition (`260` vs. actual `206`) and documenting the `83/89` (`93.3%`) pre-SSG CSR crawl legacy.
- Added up to **16** contextual internal links from verified indexed donor articles into prioritized `Discovered`/`Crawled` articles (automatically skipping any link already present on `main`).

### Changed (P2 — CF-30 to CF-33 Content & Metadata Upgrades)
- **CF-30 (`why-paper-cuts-hurt-more-than-larger-wounds-nerve-density`)**: Corrected opening factual error regarding fingertip nociceptor density using NIH/PMC (`PMC3778751`) cortical pain-fovea research and NIH StatPearls (`NBK470255`) A-delta/C-fiber mechanisms; added structured Paper Cut vs. Deeper Cut table; tightened `metaTitle` (50c) and `metaDescription` (150c); added 2 new contextual internal links.
- **CF-31 (`why-satellites-dont-fall-earth`)**: Added NASA Earthdata-verified LEO vs. MEO vs. GEO orbital comparison table; tightened `metaTitle` (54c) and `metaDescription` (151c); added 3 contextual internal links to relativity and deep-space articles.
- **CF-32 (`alphafold-protein-folding-explained`)**: Added AlphaFold 2 vs. AlphaFold 3 architecture & documented limitations comparison table (2024 *Nature* / PoseBusters findings); tightened `metaTitle` (55c) and `metaDescription` (153c); added 3 contextual internal links.
- **CF-33 (`carbon-capture-industrial-manufacturing-decarbonization`)**: Added IEA / EU JRC sector-by-sector industrial carbon capture comparison table (Natural Gas Processing, Ammonia/Chemicals, Cement, Iron & Steel); tightened `metaTitle` (53c) and `metaDescription` (151c); added 3 contextual internal links.

### Preserved
- Delivered as a slug-based Node.js patch applicator (`scripts/apply-dec12-indexing-recovery.mjs`) rather than a full `src/data/articles.ts` replacement, preserving all ~397+ live articles, daily GitHub Actions auto-sync, `public/sitemap.xml`, `vercel.json`, and all existing images.
