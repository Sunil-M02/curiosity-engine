# Internal Linking & Broken-Link Recovery Report

## 1. P0 — Confirmed Broken Internal Link Repairs (6 Articles)

All 6 December 2026 articles linking to the non-existent slug `/article/long-duration-energy-storage-grid-resilience-illinois` are repaired by `scripts/apply-dec12-indexing-recovery.mjs` to point to the live canonical slug `/article/long-duration-energy-storage-grid-resilience-blackouts`:

| # | Source Article Slug | Broken Target (Removed) | Canonical Target (Restored) |
|---|---|---|---|
| 1 | `skin-inspired-waterproof-flame-retardant-coating` | `.../long-duration-energy-storage-grid-resilience-illinois` | `/article/long-duration-energy-storage-grid-resilience-blackouts` |
| 2 | `hydrogen-palladium-membranes-destroy-pfas-forever-chemicals` | `.../long-duration-energy-storage-grid-resilience-illinois` | `/article/long-duration-energy-storage-grid-resilience-blackouts` |
| 3 | `dual-atom-catalysts-dual-sabatier-hydrogen-fuel-cells` | `.../long-duration-energy-storage-grid-resilience-illinois` | `/article/long-duration-energy-storage-grid-resilience-blackouts` |
| 4 | `lunar-regolith-vermicompost-moon-potatoes` | `.../long-duration-energy-storage-grid-resilience-illinois` | `/article/long-duration-energy-storage-grid-resilience-blackouts` |
| 5 | `vitamin-b12-catalyst-zinc-air-battery` | `.../long-duration-energy-storage-grid-resilience-illinois` | `/article/long-duration-energy-storage-grid-resilience-blackouts` |
| 6 | `active-nonreciprocal-materials-crawl-dig` | `.../long-duration-energy-storage-grid-resilience-illinois` | `/article/long-duration-energy-storage-grid-resilience-blackouts` |

---

## 2. P1 — Contextual Internal Links (Indexed Donor → Prioritized Unindexed Target)

The patch script injects up to 16 topically aligned contextual links from verified indexed articles into prioritized `Discovered`/`Crawled` articles (automatically skipping any link already present on `main`):

| ID | Indexed Donor Article | Target Article | Target GSC Status |
|---|---|---|---|
| P1-01 | `rubber-hand-illusion-explained-body-ownership-brain` | `why-paper-cuts-hurt-more-than-larger-wounds-nerve-density` | Crawled – not indexed (CF-30) |
| P1-02 | `blindsight-explained-cortically-blind-vision-science` | `ai-bionic-eye-visual-cortex-implant` | Discovered – not indexed |
| P1-03 | `ai-biology-data-bottleneck-virtual-cell-models-explained` | `alphafold-protein-folding-explained` | Crawled – not indexed (CF-32) |
| P1-04 | `ai-scientist-self-driving-lab-experiments-explained` | `cell-free-protein-synthesis-drug-manufacturing` | Discovered – not indexed (skipped if already present) |
| P1-05 | `mars-earth-communication-delay-explained` | `voyager-1-one-light-day-interstellar-space` | Discovered – not indexed |
| P1-06 | `asteroid-belt-mostly-empty-space-explained` | `esa-hera-maps-asteroid-didymos` | Discovered – not indexed |
| P1-07 | `nasa-baby-planet-elias-2-24-b-protoplanetary-disk-born` | `asteroid-ryugu-samples-all-five-dna-rna-nucleobases` | Discovered – not indexed |
| P1-08 | `optical-atomic-clock-redefine-the-second-cgpm-2030` | `entangled-atomic-clocks-quantum-time` | Discovered – not indexed |
| P1-09 | `ai-model-safety-reports-disclosure-gap-explained` | `conversation-order-multi-turn-ai-safety-jailbreak-explained` | Discovered – not indexed |
| P1-10 | `waking-brain-ripples-tag-daytime-experiences-memory-storage` | `brain-tau-depression-before-memory-loss` | Discovered – not indexed |
| P1-11 | `antarctica-sea-ice-hole-atmospheric-rivers-polynya` | `barnes-ice-cap-next-glacial-cycle` | Discovered – not indexed |
| P1-12 | `photonic-materials-control-light-scale-of-atoms-picocavities` | `300-attosecond-hard-x-ray-pulses-focus-power-electron-motion` | Discovered – not indexed |
| P1-13 | `deadline-stress-brain-survival-response` | `choice-overload-effect-psychology-explained` | Discovered – not indexed |
| P1-14 | `enhanced-geothermal-systems-supercritical-heat-explained` | `fusion-reactor-net-energy-gain` | Crawled – not indexed (skipped if already present) |
| P1-15 | `nasa-moon-rover-lunar-south-pole-darkness-long-range-tests` | `artemis-iii-update-nasa-2026-moon-landing` | Crawled – not indexed |
| P1-16 | `why-astronauts-age-slower-time-dilation-explained` | `why-satellites-dont-fall-earth` | Indexed (CF-31 cluster; skipped if already present) |

---

## 3. P2 — Outbound Contextual Links Added Inside CF-30–CF-33

- **CF-30:** `/article/rubber-hand-illusion-explained-body-ownership-brain`, `/article/body-water-does-not-slosh-explained`
- **CF-31:** `/article/why-astronauts-age-slower-time-dilation-explained`, `/article/mars-earth-communication-delay-explained`, `/article/voyager-1-one-light-day-interstellar-space`
- **CF-32:** `/article/ai-biology-data-bottleneck-virtual-cell-models-explained`, `/article/cell-free-protein-synthesis-drug-manufacturing`, `/article/ai-scientist-self-driving-lab-experiments-explained`
- **CF-33:** `/article/long-duration-energy-storage-grid-resilience-blackouts`, `/article/enhanced-geothermal-systems-supercritical-heat-explained`, `/article/ev-battery-recycling-critical-minerals-lithium-cobalt-supply`

**Integrity Verification:** In sandbox testing across 339 articles (`1,652` total `/article/` links scanned), **`0` broken internal links** remained.
