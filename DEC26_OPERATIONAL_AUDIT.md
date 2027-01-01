# December 26, 2026 Operational Audit Report (CF-29, CF-39, CF-14, PR #43 & Data Gaps)

**Audit Date:** January 1, 2027  
**Repository Baseline Verified:** `Sunil-M02/curiosity-engine` `main` commit `881d9da` (`401` articles in `src/data/articles.ts`, `401` article URLs in `public/sitemap.xml`)

---

## 1. PR #43 Verification (`CF-34`–`CF-38`)
- **GitHub `main` (`881d9da`) Check:** PR #43 (`e0aed5c`) merged `scripts/apply-dec19-seo-optimizations.mjs`, `scripts/dec19_seo_patch_data.json`, and documentation, **without** applying the patch to `src/data/articles.ts`. All five articles still carry their pre-Dec-19 `metaTitle` values in `src/data/articles.ts`.
- **Live Production HTML Check (`curl` Jan 1, 2027):** All five live URLs on `https://www.curiosityfields.com/article/*` returned their **old pre-Dec-19 `<title>` tags** (e.g., `Dark Energy Explained: The Evolving Universe Debate | CuriosityFields`).
- **Tracker Classification:** Accurately classified as **`Implementation package merged; article patch pending.`** (not completed; not blindly reapplied in this Dec 26 package).

---

## 2. CF-29 — 22 Daily Publishing Payloads Audit (Dec 5–26, 2026)
- **Workflow Execution:** Confirmed active (`881d9da` auto-sync commit on Jan 1, 2027; `88155db` on Dec 30).
- **Payload Ingestion vs. Drive Status Marker Separation:** Cross-checking all **22** daily JSON payloads (`daily_publish_payload_2026-12-05.json` through `daily_publish_payload_2026-12-26.json`) in `curiosity-engine-sync` (`1P8l-xqjJIKcqsUR1IF8fiZvrvRl1v5Md`) against `main` (`881d9da`) confirmed:
  - **22 / 22** article slugs exist in `src/data/articles.ts`.
  - **22 / 22** article URLs exist in `public/sitemap.xml`.
  - **22 / 22** cover images exist in `public/images/articles/`.
  - **22 / 22** Drive JSON files still display `"status": "READY_FOR_SYNC"` — meaning the sync pipeline ingested the articles into GitHub without updating the Drive status marker to `SYNCED`.
- **Dec 6 & Dec 13 Broken Link Status:** Both `lunar-regolith-vermicompost-moon-potatoes` (Dec 6) and `dual-atom-catalysts-dual-sabatier-hydrogen-fuel-cells` (Dec 13) are **already consumed and published in `main`**, and their broken `-illinois` links were **already fixed in `main` via PR #42** (`0` occurrences remain in `src/data/articles.ts`). Therefore, **do NOT replay or bulk-resubmit any of the 22 Drive payloads** (doing so risks duplicate articles), and no `payload-corrections/` ingestion batch is required.

---

## 3. CF-39 — GSC "Page with Redirect" Alert (`WNC-20237597`, Dec 20, 2026)
- **Direct GSC URL List Access:** **UNAVAILABLE / BLOCKED** (no direct GSC API or authenticated Search Console dashboard access in this environment; exact flagged URL list inside `WNC-20237597` cannot be inspected here).
- **Live HTTP Header Probes (`curl -sI`, Jan 1, 2027):**
  - `https://curiosityfields.com/` → **`HTTP/2 301`** → `https://www.curiosityfields.com/` (expected canonical non-www → www 301).
  - `https://www.curiosityfields.com/article/ai-safety-disclosure-gap-model-releases` → **`HTTP/2 200`** (unexpected: did not 301-redirect at edge despite `vercel.json` rule, likely served via SPA fallback).
  - `https://www.curiosityfields.com/article/basal-ganglia-damage-strategic-learning` → **`HTTP/2 200`** (same finding).
  - `https://www.curiosityfields.com/category/science` → **`HTTP/2 200`** (same finding).
- **Action & Status:** `vercel.json` was **not** modified without inspecting the exact GSC-flagged URL list. `CF-39` remains **`Reopened due to fresh evidence or regression.`** pending manual inspection of the affected URLs in GSC Page Indexing and verification of whether production routing is honoring `vercel.json` redirects.

---

## 4. CF-14 — Vercel 100% Deployment Storage Alert (Dec 13, 2026)
- **Current Vercel Account Access:** **UNAVAILABLE / UNVERIFIED** (no Vercel API token or authenticated dashboard access).
- **Action & Status:** Do not assume storage is still at 100% based solely on the Dec 13 alert, and do not delete deployments or change retention settings automatically. `CF-14` remains **`Reopened due to fresh evidence or regression.`** pending manual review of `sunilfun009-7466s-projects` deployment retention and pruning of non-production legacy preview artifacts.

---

## 5. GSC & GA4 Data Quality Gaps
- **Drive Folder Check (`CuriosityFields SEO Reports`, Jan 1, 2027):** Confirmed **no newer GSC or GA4 exports** exist beyond the historical baselines (GSC: Jun 1–Nov 27, 2026; GA4: Nov 11–Dec 8, 2026).
- **Missing Windows (`Source not available`):** GSC performance/indexing for **Nov 28, 2026–Jan 1, 2027** and GA4 channel-segmented Organic vs. Direct traffic for **Dec 9, 2026–Jan 1, 2027**. No metrics were invented or forecast.
