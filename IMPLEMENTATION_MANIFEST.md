# CuriosityFields.com — Round 4 Implementation Manifest (`CF-24`–`CF-28`, Approved Dec 5 Batch)

## 1. Scope & Snapshot Safety Note
- **Approved Scope Implemented:** ONLY `CF-24`, `CF-25`, `CF-26`, `CF-27`, and `CF-28` from the December 5 Weekly SEO Report and `CuriosityFields_SEO_Implementation_Tracker`.
- **CRITICAL SNAPSHOT SAFETY NOTE (Zero-Data-Loss Guarantee):** The latest repository source available in this workspace is the `333`-article `main` snapshot (through Nov 28, 2026, with PR #35, PR #36, and PR #39 merged). Because newer December 2026 articles may now exist on your local `main` branch, this ZIP provides **both**:
  1. `src/data/articles.ts` (the complete modified source file for the 333-article snapshot), **AND**
  2. `apply_round4_dec05.mjs` + `round4_dec05_patch_data.json` (a zero-dependency Node.js applicator that applies the **exact same verified edits in-place** to your local `main` branch's `src/data/articles.ts`, preserving 100% of any December 2026 articles!).
  - **Recommended:** Run `node apply_round4_dec05.mjs` from your local repo root so any December articles on `main` remain untouched.

## 2. File-by-File Change Summary
- **Modified Repository Files (1 file):** `src/data/articles.ts`
- **Explicitly Unmodified Files & Systems:**
  - `.github/workflows/*` (all GitHub Actions & daily Gemini → Drive → GitHub publishing automation untouched)
  - `vercel.json`, `vite.config.ts`, `package.json`, `public/sitemap.xml`, `public/robots.txt`, `scripts/*`
  - `src/pages/ArticlePage.tsx`, `src/components/seo/SEO.tsx`, `src/data/topicClusters.ts`, `src/App.tsx`
  - All existing article IDs, slugs, canonical URLs, `publishedAt` dates, and image paths
  - `CF-01`–`CF-23`, `CF-13`, `CF-14`, `CF-15`–`CF-18`, and `CF-29` onwards (all untouched)

## 3. Original vs. Updated Metadata (`CF-24`–`CF-28`)

| ID | Article URL | Original `metaTitle` → Updated `metaTitle` | Original `metaDescription` → Updated `metaDescription` |
| :--- | :--- | :--- | :--- |
| **CF-24** | `/article/titanic-sinking-causes-beyond-iceberg` | `Why the Titanic Really Sank: Beyond the Iceberg` (47c) → `Why the Titanic Really Sank: Metallurgy, Rivets & Fire` (54c) | `The iceberg was only the trigger. Discover the design flaws, human errors, and overlooked details that actually sank the Titanic in under three hours.` (150c) → `Iceberg damage was only the trigger. See what NIST rivet metallurgy, cold-water brittle fracture, bulkhead height, and the coal fire really caused.` (147c) |
| **CF-25** | `/article/nalanda-university-ancient-library-history-oxford` | `Nalanda University History: India's Ancient Library` (51c) → `Nalanda University: Ancient Library Before Oxford` (49c) | `Long before Oxford, Nalanda University hosted 10,000 scholars from across Asia. Discover what its ancient library really held, and how it was destroyed.` (152c) → `Founded around 427 CE—600+ years before Oxford—Nalanda hosted thousands of scholars from across Asia. Compare Nalanda, Oxford, and Alexandria.` (142c) |
| **CF-26** | `/article/gps-relativity-einstein-atomic-clock-explained` | `GPS Relativity Explained: How Satellites Stay Accurate` (54c) → `GPS Relativity: Why Satellite Clocks Gain 38 µs a Day` (53c) | `Without Einstein's relativity, GPS would drift 10 km a day. See how atomic clocks aboard satellites correct for time dilation to keep your maps accurate.` (153c) → `GPS satellite clocks gain +45 µs/day from weaker gravity and lose -7 µs/day from speed—a +38 µs/day net drift that would skew maps ~11 km daily.` (144c) |
| **CF-27** | `/article/ai-scientist-self-driving-lab-experiments-explained` | `Autonomous AI Labs: How AI Designs and Runs Experiments` (55c) → `Self-Driving AI Labs: Autonomous Systems & Limits` (49c) | `AI labs now design, run and learn from their own experiments. See what GPT-5's 36,000-test run and a yeast AI scientist proved, and where it fell short.` (152c) → `Compare real autonomous AI labs—A-Lab, Coscientist, Ginkgo GPT-5, and the 2026 Nature correction—to see what self-driving labs actually achieve.` (144c) |
| **CF-28** | `/article/floating-cities-engineering-explained` | `How Floating Cities Really Work, Engineering Explained` (54c) → `Floating Cities Engineering: VLFS, Anchoring & Limits` (53c) | `Floating cities aren't boats. Maldives Floating City and Oceanix Busan use tension-leg anchors and flexible concrete joints to stay fixed against waves.` (152c) → `Compare semi-submersible platforms, modular pontoons, and Tokyo Bay's Mega-Float VLFS—covering wave loads, mooring, structural limits, and costs.` (145c) |

## 4. Original vs. Updated Content Sections
- **CF-24:** Inserted `<h2>Forensic Metallurgy and Structural Factors Compared</h2>` + 4-row forensic/metallurgical table + contextual internal-link paragraph immediately before `<h2>Frequently Asked Questions</h2>`. All original sections preserved.
- **CF-25:** Replaced opening `<p>` (`"Centuries before Oxford held its first lecture..."`) with a concise, answer-first `<p class="lead">` directly stating 427 CE founding under Kumaragupta I, Xuanzang/Yijing eyewitness scale, Dharmaganja library, and ~1193 CE decline under Bakhtiyar Khilji; inserted `<h2>Nalanda, Oxford, and Alexandria: Institutional Comparison</h2>` + 3-row table + ancient India internal-link paragraph before FAQ.
- **CF-26:** Inserted `<h2>How Relativistic Clock Corrections Keep GPS Accurate</h2>` + quantitative 4-row table (`+45.7 µs/day` gravitational, `-7.2 µs/day` velocity, `+38.5 µs/day` net, `~11.4 km/day` drift, `10.22999999543 MHz` factory offset) + internal-link paragraph before FAQ.
- **CF-27:** Inserted `<h2>Real-World Self-Driving Laboratories Compared</h2>` + 4-row table (Liverpool Mobile Robotic Chemist 2020, CMU Coscientist 2023, Berkeley A-Lab 2023 + Jan 2026 *Nature* correction, OpenAI + Ginkgo Bioworks Feb 2026) + internal-link paragraph before FAQ.
- **CF-28:** Inserted `<h2>Engineering Feasibility: Semi-Submersibles, Pontoons, and VLFS</h2>` + 3-row table (Semi-Submersible, Modular Pontoon / OCEANIX Busan, Tokyo Bay Mega-Float VLFS) + transparent cost-assumption note and utility internal links before FAQ.

## 5. All 23 Added Contextual Internal Links (Source → Destination | Anchor)
See `round4_dec05_manifest.json` for the complete machine-readable table of all 12 outbound links from `CF-24`–`CF-28` and 11 inbound links into `CF-24`–`CF-28` (every destination verified against canonical live slugs in `src/data/articles.ts`).

## 6. Authoritative Research References
- **CF-24:** NIST — Hooper, Foecke, Graham & Weihs (2003), *Metallurgical Analysis of Wrought Iron From the RMS Titanic* (`https://www.nist.gov/publications/metallurgical-analysis-wrought-iron-rms-titanic`); PSW Science — Tim Foecke, *Forensic Metallurgy of the RMS Titanic* (`https://pswscience.org/meeting/forensic-metallurgy-of-the-rms-titanic/`).
- **CF-25:** UNESCO World Heritage Nomination Dossier (2016) & Xuanzang (*Great Tang Records on the Western Regions*) / Yijing historical chronologies; University of Oxford historical records (~1096 CE); Library of Alexandria classical sources.
- **CF-26:** Neil Ashby (2003), *Relativity in the Global Positioning System*, *Living Reviews in Relativity* (`https://link.springer.com/article/10.12942/lrr-2003-1`); NIST optical clock & relativity references (`Chou et al., Science 2010`).
- **CF-27:** Burger et al. (*Nature*, 2020 — Liverpool Mobile Robotic Chemist); Boiko et al. (*Nature*, 2023 — CMU Coscientist); Szymanski et al. (*Nature*, 2023 + Jan 2026 Author Correction — Berkeley A-Lab); Pharma Now / Robot on Rails 2026 syntheses (`https://www.pharmanow.live/future-pharma-trends/autonomous-labs-self-driving-experimentation-pharma`).
- **CF-28:** Wang et al., *Very Large Floating Structures: Applications, Research and Development* (`https://www.researchgate.net/publication/251716800_Very_Large_Floating_Structures_Applications_Research_and_Development`); ASME OMAE Proceedings on VLFS (`https://ebooks.asmedigitalcollection.asme.org/OMAE/proceedings-pdf/OMAE2007/42681/597/4580143/597_1.pdf`); UN-Habitat / OCEANIX Busan Press Release (`https://unhabitat.org/media/stories/un-habitat-and-partners-unveil-oceanix-busan-the-worlds-first-prototype-floating-city`).

## 7. Build & Validation Results
- **PASSED — Inventory & Integrity (`src/data/articles.ts`):** All `333` articles, article IDs, and slugs preserved verbatim (`0` added/removed); all `1,622` internal links verified (`0` broken links).
- **PASSED — Prerenderer (`scripts/prerender-meta.mjs`):** Prerendered `349` static HTML files (`/` + `333` articles + categories + static pages + `404.html`). All 5 target articles (`CF-24`–`CF-28`) verified with updated `<title>`, `<meta name="description">`, `<table>`, `Article` + `BreadcrumbList` + `FAQPage` JSON-LD, and `0` duplicate meta tags.
- **NOT RUN IN VM (Run Locally Before Pushing):** `npm run build` (`vite build` + TypeScript compilation) could not execute in the offline VM because `node_modules/` is not present and outbound `npm install` is disabled.

## 8. Step-by-Step GitHub Desktop Instructions
1. Open **GitHub Desktop**, select `Sunil-M02/curiosity-engine`, switch to `main`, and click **Fetch origin / Pull origin**.
2. Create a new feature branch: `feat/seo-round4-dec05-cf24-cf28`.
3. **Recommended Safe Method (preserves all December 2026 articles on `main`):** Copy `apply_round4_dec05.mjs` and `round4_dec05_patch_data.json` from this ZIP into your local `curiosity-engine` root, open Terminal (**Repository → Open in Terminal**), and run:
   ```bash
   node apply_round4_dec05.mjs
   rm apply_round4_dec05.mjs round4_dec05_patch_data.json
   npm run build
   ```
   *(Only if your local `main` is still at the 333-article Nov 28 snapshot, you may alternatively replace `src/data/articles.ts` directly from this ZIP.)*
4. In **GitHub Desktop**, inspect `git diff src/data/articles.ts` to verify ONLY the 5 target articles (`CF-24`–`CF-28`) and the 11 inbound link paragraphs changed, with zero deleted articles.
5. Commit (`feat(seo): implement approved Dec 5 recommendations CF-24 to CF-28`), click **Publish branch**, open a Pull Request, verify the Vercel preview URL, and merge only when satisfied.
