# CF-30 to CF-33 Content & Metadata Change Report

All four articles were upgraded via slug-based patching (`scripts/apply-dec12-indexing-recovery.mjs`) preserving all existing article IDs, slugs, URLs, publish dates, cover images, and FAQ sections.

---

## 1. Before / After Metadata Comparison

| ID | Slug | Before `metaTitle` | After `metaTitle` | Before `metaDescription` | After `metaDescription` |
|---|---|---|---|---|---|
| **CF-30** | `why-paper-cuts-hurt-more-than-larger-wounds-nerve-density` | `Why Paper Cuts Hurt So Much: Pain Receptors and Nerve Density` (61c) | `Why Paper Cuts Hurt So Much: Nerve & Brain Science` (**50c**) | `Fingertips contain more pain receptors per cm² than anywhere on the body and paper cuts penetrate at the precise depth. Here's the neuroscience of why they sting so much.` (170c) | `Fingertips have a pain fovea in the brain, not just dense nerves. Learn how A-delta fibers, shallow depth, and constant flexing make paper cuts sting.` (**150c**) |
| **CF-31** | `why-satellites-dont-fall-earth` | `Why Don't Satellites Fall? Orbital Physics Explained` (52c) | `Why Don't Satellites Fall? Free Fall & Orbital Physics` (**54c**) | `Satellites aren't gravity-free floaters. They're falling toward Earth every second, saved only by sideways speed fast enough to keep missing the ground.` (152c) | `Satellites stay in orbit through constant free fall, not zero gravity. Compare LEO, MEO, and GEO speeds and see how sideways velocity balances gravity.` (**151c**) |
| **CF-32** | `alphafold-protein-folding-explained` | `AlphaFold Explained: How AI Solved a 50-Year Biology Problem` (60c) | `AlphaFold Explained: Protein Folding, AF3 & Limitations` (**55c**) | `AlphaFold solved protein folding in minutes—a challenge that took labs years. Here's how it works, its 2024 Nobel Prize story, and why 200M protein structures are free.` (168c) | `How AlphaFold 2 solved 50-year protein folding and earned the 2024 Chemistry Nobel—plus how AlphaFold 3 models DNA and drugs and where its limits remain.` (**153c**) |
| **CF-33** | `carbon-capture-industrial-manufacturing-decarbonization` | `Carbon Capture in Industrial Manufacturing Explained` (52c) | `Industrial Carbon Capture: Cement, Steel & CCUS Costs` (**53c**) | `Cement releases CO2 from limestone chemistry, beyond fuel burning. See why carbon capture, not clean power alone, is now built into factories worldwide.` (152c) | `Why clean electricity alone cannot decarbonize cement or steel—compare industrial carbon capture rates, IEA cost ranges, and commercial CCUS retrofits.` (**151c**) |

---

## 2. Detailed Content & Factual Improvements

### CF-30 — `why-paper-cuts-hurt-more-than-larger-wounds-nerve-density` (`Crawled - currently not indexed`, last crawled Sep 13, 2026)
- **Factual Correction (Opening Lead):** Replaced the inaccurate claim that fingertips have the highest concentration of nociceptors on the body. Grounded the lead in Mancini et al. (*Annals of Neurology*, NIH/PMC `PMC3778751`), showing fingertips exhibit a high-resolution cortical **"pain fovea"** in primary somatosensory cortex (S1) despite *lower* intraepidermal nerve fiber density than the hand dorsum, combined with fast myelinated A-delta fibers and slow unmyelinated C-fibers (NIH StatPearls `NBK470255`).
- **Structured Comparison Table:** Added `<h2>Paper Cut vs. Deeper Skin Wound: Why Shallow Hurts More</h2>` with a 4-row HTML comparison table (Cortical Representation, Primary Pain Fibers, Clotting & Wound Closure, Mechanical Re-irritation).
- **Internal Linking:** Added contextual outbound links to `/article/rubber-hand-illusion-explained-body-ownership-brain` and `/article/body-water-does-not-slosh-explained` (+ inbound link from `rubber-hand-illusion-explained-body-ownership-brain`).

### CF-31 — `why-satellites-dont-fall-earth` (Indexed ranking & cluster reinforcement)
- **Structured Comparison Table:** Added `<h2>LEO vs. MEO vs. GEO: How Altitude Sets Orbital Speed</h2>` with a NASA Earthdata-grounded HTML table comparing Low Earth Orbit (~160–2,000 km; ISS ~407–420 km; ~7.8 km/s; ~90 min), Medium Earth Orbit (GPS ~20,200 km; ~3.87 km/s; ~12 h), and Geostationary Orbit (35,786 km; ~3.07 km/s; 23h 56m 4s).
- **Internal Linking:** Added 3 contextual outbound links to `/article/why-astronauts-age-slower-time-dilation-explained`, `/article/mars-earth-communication-delay-explained`, and `/article/voyager-1-one-light-day-interstellar-space`.

### CF-32 — `alphafold-protein-folding-explained` (`Crawled - currently not indexed`, last crawled Oct 16, 2026)
- **Structured Comparison Table:** Added `<h2>AlphaFold 2 vs. AlphaFold 3: Architecture, Scope, and Known Limitations</h2>` comparing Evoformer + Structure Module vs. Pairformer + Diffusion Module, molecular scope (proteins/multimers vs. proteins, DNA, RNA, ligands, ions), and documented 2024–2025 limitations (static single-state predictions, disordered-region hallucinations, ~4.4% chirality violations on PoseBusters, occasional atomic clashes in protein–nucleic acid complexes).
- **Internal Linking:** Added 3 contextual outbound links to `/article/ai-biology-data-bottleneck-virtual-cell-models-explained`, `/article/cell-free-protein-synthesis-drug-manufacturing`, and `/article/ai-scientist-self-driving-lab-experiments-explained` (+ inbound link from `ai-biology-data-bottleneck-virtual-cell-models-explained`).

### CF-33 — `carbon-capture-industrial-manufacturing-decarbonization` (Indexed ranking & CCUS depth upgrade)
- **Structured Comparison Table:** Added `<h2>Industrial Carbon Capture by Sector: CO2 Concentration and Cost Trade-Offs</h2>` grounded in IEA and EU JRC analyses comparing Natural Gas Processing & Bioethanol (~$15–$25/t CO2), Ammonia & Chemicals (~20%–40% cost premium for CCUS-equipped production), Cement (~60% limestone calcination process CO2), and Iron & Steel (diluted multi-stack flue gases), noting 90%–99% chemical-absorption capability and U.S. onshore storage (<$10/t CO2 for >50% of capacity).
- **Internal Linking:** Added 3 contextual outbound links to `/article/long-duration-energy-storage-grid-resilience-blackouts`, `/article/enhanced-geothermal-systems-supercritical-heat-explained`, and `/article/ev-battery-recycling-critical-minerals-lithium-cobalt-supply`.
