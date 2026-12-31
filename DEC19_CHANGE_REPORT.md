# December 19, 2026 SEO Batch — Change Report (CF-34 through CF-38, Rev 2)

**Target Repository:** `Sunil-M02/curiosity-engine` (rechecked against `main` commit `46fd9f6`, 399 articles)  
**Scope:** Strictly `CF-34`, `CF-35`, `CF-36`, `CF-37`, and `CF-38`, plus 10 contextual incoming links from 10 verified donor articles (`15` articles modified inside `src/data/articles.ts`: `107 insertions(+)`, `12 deletions(-)`).  
**Note on Historical Metrics:** The December 19 report's GSC figures reflect the historical June 1–November 27, 2026 baseline and are not presented as current performance.

---

## 1. Old vs. New Metadata Comparison (All Within 55c / 155c Targets)

| ID | Slug | Old `metaTitle` | New `metaTitle` | Old `metaDescription` | New `metaDescription` |
|---|---|---|---|---|---|
| **CF-34** | `dark-energy-weakening-desi-evidence-explained` | `Dark Energy Explained: The Evolving Universe Debate` (51c) | `Is Dark Energy Weakening? DESI BAO Evidence Explained` (**53c**) | `Dark energy makes up 68% of the universe, but DESI data hints it may be weakening. See the evidence, the 2026 dispute, and what it means for the cosmos.` (151c) | `DESI DR2 BAO data with supernovae and CMB hints at evolving dark energy, not proof. Compare datasets, sigma tensions, and systematic limits.` (**140c**) |
| **CF-35** | `how-ancient-engineers-moved-massive-stone-blocks` | `How Ancient Engineers Moved 1,650-Ton Stones by Hand` (52c) | `How Ancient Engineers Moved Massive Stone Blocks` (**48c**) | `Wet sand, levers, and center-of-mass rocking explain how Egypt, Baalbek, and Easter Island moved stones up to 1,650 tons without cranes or lost technology.` (155c) | `Compare sledges, wet-sand friction reduction, ramps, and timber rollers. See what archaeology proves versus experimental reconstructions.` (**137c**) |
| **CF-36** | `anthrobots-human-cells-self-assembling-living-machines` | `Anthrobots: Self-Assembling Machines From Human Cells` (53c) | `Anthrobots vs. Xenobots: Human Living Biobots` (**45c**) | `Tufts built Anthrobots from human cells with no gene editing. They heal neurons in lab tests, and a 2025 study found their cells grow biologically younger.` (155c) | `Anthrobots self-assemble from adult human airway cells without gene editing. Compare anthrobots vs. xenobots, lab neuron repair, and limits.` (**140c**) |
| **CF-37** | `spider-silk-stronger-than-steel-molecular-bond` | `Spider Silk Stronger Than Steel: The Molecular Trick` (52c) | `Is Spider Silk Stronger Than Steel or Kevlar?` (**45c**) | `New research pinpoints the amino acid bond that makes spider silk outperform steel by weight, plus why silk still cannot replace steel in construction.` (151c) | `Compare spider dragline silk, high-strength steel, and Kevlar by tensile strength, toughness, density, and stretch using compatible units.` (**138c**) |
| **CF-38** | `why-astronauts-age-slower-time-dilation-explained` | `Why NASA Astronauts Return From Space Slightly Younger` (54c) | `Why Astronauts Age Slower: ISS, Moon & Mars Clocks` (**50c**) | `Scott Kelly came back from space 5 milliseconds younger than his twin. See the relativity behind astronaut time dilation, GPS clocks, and orbital physics.` (154c) | `Compare relativistic clock rates on the ISS, Moon, and Mars in ms/year using NIST and NASA physics, separating velocity from gravity effects.` (**141c**) |

---

## 2. Article-by-Article Content Modifications (Including Rev 2 Scientific Fixes)

### CF-34 — `/article/dark-energy-weakening-desi-evidence-explained`
- **Opening Lead (`<p class="lead">`) & Section Before `<h2>Conclusion</h2>`:**
  - Qualified DESI DR2-only findings explicitly: DESI DR2 BAO measurements alone are **underconstrained** for two-parameter *w*₀*w*ₐ models and exhibit **tracer-specific tensions** (notably in LRG1 and LRG3+ELG1 bins).
  - Explained the 2026 supernova truncation research (*MNRAS*, Sept 2026) accurately without attributing all evidence solely to calibration systematics: while low-*z* excision collapses the recalibrated DES-Dovekie signal, **Pantheon+ stays flat near ~2σ** and **DES-SN5YR retains a ~1.4σ–2σ high-redshift component**.

### CF-35 — `/article/how-ancient-engineers-moved-massive-stone-blocks`
- **Section Before `<h2>The Bottom Line</h2>`:**
  - Supported the ~2–5% wet-sand water-content range with the **2020 *Granular Matter* experimental study** (Liefferink, Aliasgari, Maleki & Bonn, 2020, DOI `10.1007/s10035-020-01022-0`) alongside the 2014 UvA *PRL* paper, explaining penetration hardness and liquid capillary bridges (~4 vol% in their test sand) and clarifying that the exact optimum varies with **grain-size distribution, normal load, and experimental conditions**.

### CF-36 — `/article/anthrobots-human-cells-self-assembling-living-machines`
- **Opening Paragraph & Section Before `<h2>What Still Stands Between the Lab and a Clinic</h2>`:**
  - Added the **2021 *PNAS* primary study** on kinematic self-replication in reconfigurable organisms (Kriegman et al., Nov 2021, DOI `10.1073/pnas.2112672118`).
  - Explicitly distinguished **2020 Xenobot v1 construction** (manually sculpted *Xenopus laevis* skin and cardiac progenitor cells) from **2021 follow-up studies** (self-assembling ciliated spheroids / AI-optimized semi-toroidal shapes performing kinematic self-replication in loose-stem-cell dishes).

### CF-37 — `/article/spider-silk-stronger-than-steel-molecular-bond`
- **Section Before `<h2>Conclusion</h2>`:**
  - Corrected the inconsistent steel strength values by using a single traceable **high-tensile steel benchmark** (`1.5 GPa` tensile strength, `0.8%` strain at break, `6 MJ/m³` toughness, `~7.8 g/cm³` density) alongside **Kevlar 49** (`3.6 GPa`, `2.7%`, `50 MJ/m³`, `~1.44 g/cm³`) and species-specific major ampullate dragline silk rows (**_Araneus diadematus_**: `1.1 GPa`, `27%`, `160 MJ/m³`, `~1.3 g/cm³`; **_Caerostris darwini_**: `~1.65 GPa`, `~52%`, `~350 MJ/m³`, `~1.3 g/cm³`), traceable to Vollrath & Knight (*Nature* 2001) and the 2022 *Advanced Science* review (`10.1002/advs.202103965`), while preserving species, humidity, and supercontraction caveats.

### CF-38 — `/article/why-astronauts-age-slower-time-dilation-explained`
- **Section Before `<h2>Conclusion</h2>`:**
  - Clarified reference clocks and coordinate frameworks: Earth sea-level geoid (Terrestrial Time / geocentric frame), Lunar selenoid (Earth–Moon center-of-mass frame, NIST 2024), and Martian areoid (Solar System Barycenter Coordinates, NIST Dec 2025).
  - Added the **NIST Mars daily variation of up to ±226 µs/day** around the `+477 µs/day` average across Mars's eccentric orbit.
  - Explicitly labeled annualization as **per Earth year (365.25 Earth days)**.
  - Added transparent assumptions and calculation for the ISS circular-orbit estimate (`400–420 km`, `~7.67–7.66 km/s`: velocity term `−v²/(2c²) ≈ −28.30 µs/day` + gravitational term `(GM/R_E − GM/r)/c² ≈ +3.55 µs/day` at 400 km → net `≈ −24.7 to −24.5 µs/day`, or `≈ −9.04 to −8.95 ms / Earth year`).

---

## 3. Contextual Incoming Internal Links Added (10 Verified Donor Articles — Unchanged Structure)

All 10 donor and target slugs exist exactly once in `src/data/articles.ts` and `public/sitemap.xml`, use 2–4 word anchors, and sit well past word 130 (words 450–1,362), outside FAQ and Conclusion:

| ID | Target | Donor Article Slug | Anchor Text | Placement (Words Before) |
|---|---|---|---|---:|
| DL-34A | CF-34 | `james-webb-telescope-discoveries-changing-astronomy` | `DESI dark energy evidence` | 954 |
| DL-34B | CF-34 | `big-bang-explosion-myth-space-expansion` | `evolving dark energy` | 1,105 |
| DL-35A | CF-35 | `ancient-technologies-surprisingly-advanced-engineering` | `ancient stone transport` | 1,169 |
| DL-35B | CF-35 | `civilisation-invented-wheel-not-used-transport-first` | `moving massive stones` | 1,260 |
| DL-36A | CF-36 | `ai-biology-data-bottleneck-virtual-cell-models-explained` | `human-cell anthrobots` | 895 |
| DL-36B | CF-36 | `3d-printed-human-organs-explained` | `self-assembling anthrobots` | 814 |
| DL-37A | CF-37 | `technology-behind-self-healing-materials-polymer-chains` | `spider dragline silk` | 1,362 |
| DL-37B | CF-37 | `networked-metamaterials-absorb-impacts` | `spider silk toughness` | 687 |
| DL-38A | CF-38 | `mit-diamond-quantum-sensor-navigation-without-gps` | `relativistic time dilation` | 450 |
| DL-38B | CF-38 | `mars-earth-communication-delay-explained` | `astronaut time dilation` | 1,041 |
