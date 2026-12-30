# CuriosityFields.com — Indexing Root Cause Summary (December 12, 2026 Audit)

**Site:** `https://www.curiosityfields.com/`  
**Repository:** `Sunil-M02/curiosity-engine` (`main` branch, Vercel hosting)  
**Audit Date:** December 30, 2026 (analyzing Dec 12, 2026 GSC/GA4 report & supplied URL inventories)  
**Audit Scope:** 295 deduplicated non-indexed URLs supplied from Google Search Console (`206` Discovered – currently not indexed + `89` Crawled – currently not indexed)

---

## 1. Executive Summary & 44-URL Count Discrepancy Reconciliation

The reported 44-URL discrepancy in the Dec 12 briefing (`349` vs. `305` total Not Indexed) is a **transcription/transposition error** in the prompt summary text, **not** an indexing anomaly or missing URLs:

| Metric | Prompt Summary Text | Actual Verified Count in Supplied Lists | Delta / Explanation |
|---|---:|---:|---|
| **Discovered – currently not indexed** | Listed as `206` in summary table, transposed to `260` in Section 5/5A | **206 unique URLs** (`0` duplicates; `205` `/article/*` + `1` `/terms`) | `260 - 206 = 54` (transposed digits `206` → `260`) |
| **Crawled – currently not indexed** | `89` | **89 unique URLs** (`0` duplicates; all `/article/*`) | Exact match |
| **Overlap between lists** | Unknown | **0 URLs** | Mutually exclusive |
| **Combined Supplied Master Inventory** | `260 + 89 = 349` (erroneous) | **295 unique URLs** (`206 + 89 = 295`) | Exact match to GSC summary (`206 + 89 = 295`) |
| **Other Non-Indexed Exclusions** | `10` (Redirect, Redirect error, Alternate canonical, Duplicate canonical) | **10 URLs** (not exported in the two pasted lists) | `295 + 10 = 305` total Not Indexed |
| **Total GSC Inventory** | `104` Indexed + `305` Not Indexed = `409` | **409 URLs** | **0 unresolved discrepancy** |

---

## 2. Primary Root Causes of Non-Indexing

### Root Cause A — Historical Pre-SSG CSR Crawl Legacy (`93.3%` of Crawled – Not Indexed)
- **Evidence:** Out of **89** URLs in `Crawled - currently not indexed`, **83 URLs (93.3%)** were last crawled **before November 20, 2026** (between July and November 19, 2026), when CuriosityFields served an unhydrated client-side React SPA shell prior to PR #35 (Nov 20) and PR #36 (Nov 21) static HTML prerendering (`scripts/prerender-meta.mjs`).
- **Post-SSG Cohort:** Only **6 of 89 URLs (6.7%)** were last crawled after PR #35/#36 deployed (specifically on December 10–11, 2026):
  1. `ai-automating-tasks-not-entire-jobs-2026` (Dec 10, 2026)
  2. `joint-family-childhood-social-cognition-research` (Dec 10, 2026)
  3. `chola-dynasty-naval-empire-srivijaya-invasion` (Dec 11, 2026)
  4. `aryabhata-earth-rotation-calculation` (Dec 11, 2026)
  5. `kavach-technology-indian-railways-safety` (Dec 11, 2026)
  6. `hydrogen-storage-bottleneck-explained` (Dec 11, 2026)
- **Implication:** The vast majority of `Crawled - currently not indexed` pages have **not yet been recrawled by Googlebot** since static HTML prerendering went live. They do not require mass rewrites; they require crawl discovery signals (internal links from indexed pages) and normal post-SSG recrawl time.

### Root Cause B — Weak Internal Link Discovery & Crawl-Budget Queuing (`Discovered - currently not indexed`)
- **Evidence:** Among the **206** `Discovered - currently not indexed` URLs, **81 articles** present in the local Nov 28 repository snapshot have **0–2 inbound internal links** from other articles, leaving Googlebot to discover them primarily via `sitemap.xml` alone.
- **Recent Publication Cohort:** Roughly **47** of the `Discovered` URLs are recent December 2026 publications (`Dec 1–12, 2026`) that are naturally queued for initial crawl.
- **Action Taken (P1):** Added **16 contextual internal links** from verified indexed donor articles into prioritized `Discovered`/`Crawled` articles (including `CF-30`, `CF-32`, `voyager-1-one-light-day-interstellar-space`, `esa-hera-maps-asteroid-didymos`, `entangled-atomic-clocks-quantum-time`, `ai-bionic-eye-visual-cortex-implant`, `brain-tau-depression-before-memory-loss`, `barnes-ice-cap-next-glacial-cycle`, `conversation-order-multi-turn-ai-safety-jailbreak-explained`, `300-attosecond-hard-x-ray-pulses-focus-power-electron-motion`, `cell-free-protein-synthesis-drug-manufacturing`, `asteroid-ryugu-samples-all-five-dna-rna-nucleobases`, `choice-overload-effect-psychology-explained`, `fusion-reactor-net-energy-gain`, and `artemis-iii-update-nasa-2026-moon-landing`).

### Root Cause C — Confirmed P0 Broken Internal Links in December 2026 Articles
- **Evidence:** Six December 2026 articles contain a broken internal link targeting `/article/long-duration-energy-storage-grid-resilience-illinois` instead of the canonical live slug `/article/long-duration-energy-storage-grid-resilience-blackouts`:
  1. `skin-inspired-waterproof-flame-retardant-coating`
  2. `hydrogen-palladium-membranes-destroy-pfas-forever-chemicals`
  3. `dual-atom-catalysts-dual-sabatier-hydrogen-fuel-cells`
  4. `lunar-regolith-vermicompost-moon-potatoes`
  5. `vitamin-b12-catalyst-zinc-air-battery`
  6. `active-nonreciprocal-materials-crawl-dig`
- **Action Taken (P0):** The slug-based patch script (`scripts/apply-dec12-indexing-recovery.mjs`) repairs all 6 articles and runs a global scan across `src/data/articles.ts` to guarantee zero occurrences of `long-duration-energy-storage-grid-resilience-illinois` remain.

### Root Cause D — Content Depth, Factual Precision & Missing Structured Tables (`CF-30`–`CF-33`)
- **`CF-30` (`why-paper-cuts-hurt-more-than-larger-wounds-nerve-density`)** — `Crawled - currently not indexed` (last crawled Sep 13, 2026): Contained a factual misstatement claiming fingertips have the highest concentration of nociceptors; had 0 internal links and no comparison table. Fixed using NIH/PMC (`PMC3778751`) and StatPearls (`NBK470255`) findings on cortical pain fovea acuity and A-delta/C-fiber mechanisms.
- **`CF-31` (`why-satellites-dont-fall-earth`)**: Lacked a structured LEO/MEO/GEO orbital velocity & altitude comparison table and inbound cluster links from relativistic/deep-space articles.
- **`CF-32` (`alphafold-protein-folding-explained`)** — `Crawled - currently not indexed` (last crawled Oct 16, 2026): Had 0 internal links and lacked an AlphaFold 2 vs. AlphaFold 3 architecture/limitations comparison table.
- **`CF-33` (`carbon-capture-industrial-manufacturing-decarbonization`)**: Had only 1 internal link and lacked a sector-by-sector industrial capture cost/concentration comparison table (cement, steel, chemicals, natural gas processing).

### Root Cause E — Near-Duplicate / Topical Overlap Review
- **Flagged Pair:** `rise-of-ai-scientists-autonomous-research` (`Discovered - currently not indexed`) overlaps closely in search intent with the indexed article `ai-scientist-self-driving-lab-experiments-explained`. Flagged in the audit CSV as `consolidation_review` (do not delete or redirect without editorial review; consider differentiating intent or canonicalizing/consolidating in a future round).
- **Static Legal Page:** `https://www.curiosityfields.com/terms` appears in `Discovered - currently not indexed`. This is expected low-priority legal boilerplate — marked `no_change`.

---

## 3. Technical SEO & Indexability Verification (P3)

| Check | Repository Verification Result | Live Production Verification |
|---|---|---|
| `public/robots.txt` | `Allow: /`, only `Disallow: /contact/thank-you/`, points to `https://www.curiosityfields.com/sitemap.xml` | `NOT VERIFIED` (offline VM) |
| `vercel.json` | Enforces 301 non-www → `www.curiosityfields.com`, `/category/:slug` → `/categories/:slug`, and 2 dead-slug 301 redirects (PR #39). `cleanUrls: true`, `trailingSlash: false`. | `NOT VERIFIED` (offline VM) |
| `scripts/prerender-meta.mjs` | Emits self-referencing `<link rel="canonical">`, `<meta name="robots" content="index, follow">`, `Article` + `BreadcrumbList` JSON-LD, and full article HTML body in prerendered `dist/article/<slug>/index.html`. | `NOT VERIFIED` (offline VM) |
| `CF-13` Canonical Mismatch | Repo code sets self-referencing `https://www.curiosityfields.com/article/<slug>` canonicals; historical mismatch likely stems from pre-PR #35/#36 CSR shell or non-www/category URLs. | `NOT VERIFIED` — inspect affected URLs in GSC Page Indexing |
| Daily Publishing Automation | `.github/workflows/*`, `READY_FOR_SYNC`, Drive sync scripts untouched. Workflow run #286 confirmed succeeded Dec 30, 2026. | Confirmed by user |
| December GA4 Traffic Surge | Insufficient log/hostname/bot-signature data to classify as confirmed bot traffic. Marked **unverified / requires GA4 hostname, engagement-time, and city/device breakdown** rather than speculating. | `NOT VERIFIED` |

---

## 4. Audit CSV Classification Breakdown (295 Rows)

- **P0 (`tech_fix`):** `5` URLs in the 295 list (+ `skin-inspired-waterproof-flame-retardant-coating` outside the 295 list = `6` total P0 broken-link fixes applied by patch script)
- **P1 (`internal_link` / `content_improve`):** `87` URLs (`81` prioritized for internal linking + `6` post-SSG Dec 10–11 crawled pages prioritized for content review)
- **P2 (`content_improve`):** `2` URLs in the 295 list (`CF-30`, `CF-32`), plus `CF-31` and `CF-33` outside the 295 list = `4` full P2 content/metadata upgrades applied by patch script
- **P2 Review (`consolidation_review`):** `1` URL (`rise-of-ai-scientists-autonomous-research`)
- **Low (`no_change`):** `1` URL (`/terms`)
- **Monitor (`monitor_no_change`):** `199` URLs (recent Dec 2026 publications, already-optimized Rounds 2–4 articles, and pre-SSG pages awaiting recrawl)

*Note on Expectations:* No specific indexing or ranking timelines are promised. Post-deployment monitoring should track Googlebot recrawl dates in GSC URL Inspection for the 83 pre-Nov-20 crawled URLs and the 16 newly internally linked articles.
