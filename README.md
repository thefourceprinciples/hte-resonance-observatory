# HTE Resonance Observatory (`v5.0 Pre-DFT Rigor` + `v0.4 MAE`)

[![DOI](https://zenodo.org/badge/github/1288300048.svg)](https://doi.org/10.5281/zenodo.25140389)

## Live Demos & What This Does

* **Unified Materials & Metrology Workbench (`v0.4 MAE` + `v5.0 Rigor`):** "https://thefourceprinciples.github.io/hte-resonance-observatory/web/index.html"
* **Circular MDS & 3D Crystal Lattice Workbench (`v5.0 Pre-DFT Rigor`):** "https://thefourceprinciples.github.io/hte-resonance-observatory/web/v5.html"
* **User & College Laboratory Guide:** [USER_GUIDE.md](USER_GUIDE.md)
* **What It Does:** A zero-install, browser-based materials pre-screening and statistical falsification workbench. It combines classical physical-metallurgy heuristics (Hume-Rothery atomic-size mismatch δ%, Valence Electron Concentration VEC, and oxidation-state charge neutrality) with **Classical Multidimensional Scaling (MDS)**, interactive **3D crystal unit-cell visualization**, **Leave-One-Out Cross-Validation (LOOCV) Ridge regression vs. shuffled-angle null audits**, and automated OpenAlex literature synchronization from (https://thefourceprinciples.github.io/hoshi-engine/hoshi/index.html).

---

## Core Capabilities

1. **Circular MDS Pre-DFT Rigor Workbench (`web/v5.html`):**
   - **Deterministic Multi-Embedding Projections:** Projects 118 empirical chemical elements (plus `E0` as an explicit zero-norm null/vacancy control excluded from the MDS fit) from `Magpie-Physical-12D`, `Pettifor-Scale-4D`, `Chemical-Role-10D`, and `Coordination-Topology-12D` descriptors onto S¹ (\(\theta \in [0, 2\pi)\)), reporting Pearson \(r_{\text{proj}}\), Kruskal stress, 95% Dirichlet bootstrap CIs, and 500-shuffle permutation p-values.
   - **2D S¹ Manifold & Rotatable 3D Crystal Lattice:** Toggle seamlessly between the circular phase manifold and a real-space 3D wireframe unit cell (Cubic Perovskite ABO₃, Layered Cuprate CuO₂, Binary B1/B2, and FCC Solid-Solution cells) displaying lattice constant a (\(\text{\AA}\)) and nearest-neighbor bond distance \(d_{\text{NN}}\) (\(\text{\AA}\)).
   - **4-Way LOOCV Statistical Audit (`1D vs. Full 12D Ridge vs. Null`):** Benchmarks 1D Circular \(C_\theta\) and 1D Norm \(\Vert\mathbf{v}\Vert_2\) against Full Multi-Feature Ridge Regression (\(\mu_{\mathbf{v}} \oplus \sigma_{\mathbf{v}}\), λ = 0.25) and a shuffled-angle null baseline across Materials Project \(\Delta H_f\), superconductors (\(T_c\)), metal hydrides, and solid electrolytes—explicitly flagging `NULL RESULT` or `1D NULL -> 12D RESCUE`.
   - **Hidden Substitute Finder & Custom Matrix Loader:** Scans all 118 elements for high physical/topological similarity paired with low functional-role overlap, and supports drag-and-drop custom `.csv` / `.json` elemental embeddings.

2. **Unified Materials & Metrology Workbench (`web/index.html`):**
   - **Chemical Feasibility Gate & 119-Element Grid (`E0`–`Og`):** Evaluates oxidation-state charge balance, Hume-Rothery atomic-radius mismatch (δ ≤ 6.6%), and VEC phase stability (`FCC`, `Duplex FCC+BCC`, `BCC`) across five boundary-condition contexts (`Free Bulk`, `Metal Host / Hydride`, `Ceramic / Proton Matrix`, `Cryo / High-Pressure`, `Plasma Excitation`).
   - **Materials Atlas (MAE) Dossiers & Live `hoshi-engine` Sync:** Combines 8 domain-standardized metrology dossiers (`mae_atlas_catalog.js`) with automated live ingestion of OpenAlex-grounded research candidates (`MAE-HOSHI-ALM-*`) published by `hoshi-engine`'s autonomous sweep pipeline, plus SHA-256 provenance exports for [`fource-md-kernel`](https://github.com).

3. **Python Validation & Atlas Engine (`src/hte_observatory/`):**
   - Deterministic 119-element coordinate engine (`elements.py`), harmonic/stoichiometric field solver (`harmonic.py`), MDS projection engine (`projection.py`), and Materials Atlas dossier generator (`atlas.py`).

---

## Repository Structure

```text
hte-resonance-observatory/
├── web/
│   ├── index.html             # Unified v0.4 MAE / v5.0 Rigor workbench & Hoshi MAE sync
│   ├── v5.html                # Circular MDS, 3D Crystal Lattice & 4-way LOOCV Ridge audit UI
│   └── mae_atlas_catalog.js   # Standardized ASTM/IEEE/AMS Materials Atlas dossiers
├── src/hte_observatory/
│   ├── elements.py            # Deterministic 119-element HTE coordinate mapping
│   ├── harmonic.py            # Formula parser, modal field solver & Fource Lock metrics
│   ├── projection.py          # Classical MDS & descriptor embedding routines
│   └── atlas.py               # Materials Atlas Engine (MAE) dossier generator
├── tests/                     # Automated pytest verification suite
├── USER_GUIDE.md              # Step-by-step walkthrough & 4-Lab College Course Supplement
└── README.md                  # Project overview & quickstart
```

---

## Running Tests Locally

```bash
pip install -e ".[dev]"
pytest -v
```

For full walkthroughs, custom matrix schemas, and the **4-Lab College Course Supplement (`MATS-LAB`)**, see the **[User & Laboratory Guide](./USER_GUIDE.md)**.

*Claim Boundary: All pre-DFT screening metrics, Hume-Rothery/VEC heuristics, and MDS projections represent rapid computational pre-filters and educational tools rather than replacements for full DFT or experimental characterization.*
