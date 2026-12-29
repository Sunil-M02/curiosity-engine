# Changelog — CuriosityFields SEO Round 4 (Approved Dec 5 Batch: CF-24 to CF-28)

## [2026-12-29] — Round 4 Content & Internal-Linking Optimization (`CF-24`–`CF-28`)

### Modified Files
- `src/data/articles.ts` (only repository source file modified; all 333 article IDs, slugs, canonical URLs, `publishedAt` dates, and image paths preserved verbatim)

### Optimized Target Articles (`CF-24` through `CF-28`)
- **CF-24 (`titanic-sinking-causes-beyond-iceberg`)**:
  - Updated `metaTitle` (`47` → `54` chars) and `metaDescription` (`150` → `147` chars) for US forensic/metallurgy search intent.
  - Added H2 **Forensic Metallurgy and Structural Factors Compared** with a 4-row scientific comparison table covering NIST wrought-iron rivet slag analysis (Foecke & Hooper McCarty), 1911 mild steel cold-water fracture toughness, the starboard coal bunker fire (noting secondary-contributor consensus), and E-deck watertight bulkhead height.
  - Added 3 outbound contextual links and 4 inbound contextual links from maritime history and engineering articles.
- **CF-25 (`nalanda-university-ancient-library-history-oxford`)**:
  - Rewrote opening paragraph with a concise, answer-first lead covering 427 CE founding under Kumaragupta I, Xuanzang/Yijing eyewitness scale, the Dharmaganja library complex, and ~1193 CE destruction under Bakhtiyar Khilji.
  - Updated `metaTitle` (`51` → `49` chars) and `metaDescription` (`152` → `142` chars).
  - Added H2 **Nalanda, Oxford, and Alexandria: Institutional Comparison** with a historically accurate comparison table distinguishing institutional structures, active periods, and surviving primary evidence.
  - Added 3 outbound and 3 inbound contextual links across ancient India articles (Mauryan administration, Sushruta Samhita surgery, Dholavira water engineering).
- **CF-26 (`gps-relativity-einstein-atomic-clock-explained`)**:
  - Updated `metaTitle` (`54` → `53` chars) and `metaDescription` (`153` → `144` chars) to surface the `+38 µs/day` figure directly in SERPs.
  - Added H2 **How Relativistic Clock Corrections Keep GPS Accurate** explaining both General Relativity (`~+45.7 µs/day` at ~20,200 km altitude) and Special Relativity (`~-7.2 µs/day` at ~3.87 km/s), net `+38.5 µs/day` (`~11.4 km/day` drift), and the `10.22999999543 MHz` factory frequency offset (citing Neil Ashby, *Living Reviews in Relativity* 2003, and NIST).
  - Added bidirectional contextual links with `optical-atomic-clock-redefine-the-second-cgpm-2030` plus outbound links to `entangled-atomic-clocks-quantum-time` and `why-astronauts-age-slower-time-dilation-explained`.
- **CF-27 (`ai-scientist-self-driving-lab-experiments-explained`)**:
  - Updated `metaTitle` (`55` → `49` chars) and `metaDescription` (`152` → `144` chars).
  - Added H2 **Real-World Self-Driving Laboratories Compared** with a verifiable comparison table covering University of Liverpool's Mobile Robotic Chemist (*Nature* 2020), Carnegie Mellon's Coscientist (*Nature* 2023), Berkeley Lab's A-Lab (*Nature* 2023 + **January 2026 *Nature* Author Correction**), and OpenAI + Ginkgo Bioworks Cloud Lab (Feb 2026, 36,000 protein reactions).
  - Added bidirectional contextual links with `ai-lab-on-a-chip-droplet-robots-colorimetric-testing` plus outbound links to `worldparticle-ai-unifies-fluid-solid-protein-physics` and `ai-biology-data-bottleneck-virtual-cell-models-explained`.
- **CF-28 (`floating-cities-engineering-explained`)**:
  - Updated `metaTitle` (`54` → `53` chars) and `metaDescription` (`152` → `145` chars).
  - Added H2 **Engineering Feasibility: Semi-Submersibles, Pontoons, and VLFS** with a technical comparison table covering wave loads, mooring/anchoring, hydroelastic response (Japan's 1 km × 120 m Tokyo Bay Mega-Float), modular pontoons (UN-Habitat/OCEANIX Busan), and transparent cost caveats without inventing speculative figures.
  - Added bidirectional contextual links with `long-duration-energy-storage-grid-resilience-blackouts` and `is-water-more-valuable-than-oil-2040-scarcity`.

### Preserved Unchanged (Explicit Safeguard Confirmation)
- All GitHub Actions workflows (`.github/workflows/*`), Drive sync scripts, `READY_FOR_SYNC` payload handling, `vercel.json`, `vite.config.ts`, `package.json`, `public/sitemap.xml`, `scripts/prerender-meta.mjs`, `src/pages/ArticlePage.tsx`, `src/components/seo/SEO.tsx`, and `src/data/topicClusters.ts`.
- All `CF-01`–`CF-23` (PR #35, PR #36, PR #39), `CF-13`, `CF-14`, `CF-15`–`CF-18`, and `CF-29` onwards.
