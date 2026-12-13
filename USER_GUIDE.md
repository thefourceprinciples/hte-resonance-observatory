# HTE Resonance Observatory — User & Laboratory Guide (v5.0 Pre-DFT Rigor)

Welcome to the **HTE Resonance Observatory**, a browser-based materials pre-screening and computational falsification workbench. It combines classical physical-metallurgy heuristics (Hume-Rothery atomic-size mismatch, Valence Electron Concentration, and oxidation-state charge balance) with **Classical Multidimensional Scaling (MDS)**, Dirichlet bootstrap confidence intervals, and permutation null audits—running 100% locally in the browser with zero server installation.

---

## 1. Dual-Workbench Architecture

The repository deploys two linked interfaces on GitHub Pages:

1. **Unified Materials & Metrology Workbench (`web/index.html`)**
   * **119-Element Grid & Formula Stacker:** Interactive periodic table (`E0` through `Og`) with stoichiometric formula parsing, boundary-condition profiles (`Free Bulk`, `Metal Host / Hydride`, `Ceramic / Proton Matrix`, `Cryo / High-Pressure`, `Plasma Excitation`), and `v0.4 MAE` / `v5.0 Rigor` mode switching.
   * **Chemical Feasibility Gate:** Evaluates oxidation-state charge neutrality, atomic covalent-radius mismatch ($\delta\%$, flagging Hume-Rothery solid-solution limits at $\delta \le 6.6\%$), and Valence Electron Concentration ($\text{VEC}$) phase stability (`FCC`, `Duplex FCC+BCC`, `BCC`).
   * **Materials Atlas (MAE) Dossiers (`mae_atlas_catalog.js`):** Eight domain-standardized engineering profiles (`MATLAS-E001`, `MAE-GRAPHENE-001`, `MAE-CERAMIC-001`, `MAE-ALLOY-001`, `MAE-SUPERALLOY-001`, `MAE-SEMI-001`, `MAE-ELECTROLYTE-001`, `MAE-PIEZO-001`) anchored to ASTM/IEEE/AMS metrology metrics and quarantine gates.
2. **Circular MDS Pre-DFT Rigor Workbench (`web/v5.html`)**
   * **Layer 1 — Data & Physics (Ground Truth):** Loads L2-normalized deterministic elemental feature vectors (plus `E0` as an explicit zero-norm baseline excluded from the MDS fit), projects them onto $S^1$ ($\theta \in [0, 2\pi)$) via symmetric Jacobi eigendecomposition, and computes circular coherence ($C_\theta$), 95% Dirichlet bootstrap CIs, and 500-shuffle permutation $p$-values.
   * **Layer 2 — Visualization & Interaction:** Renders the $S^1$ angular manifold, side-by-side embedding comparison ring ($R = 0.72$), universal 2-channel doping sweep ($x \in [0, 1]$) with second-derivative inflection detection, and continuous-$\theta$ Web Audio sonification ($f_i = 261.63 \times 2^{\theta_i / 2\pi}\text{ Hz}$).
   * **Layer 3 — Interpretive Narrative (Isolated & Post-Hoc):** Translates Layer 1 observables into qualitative screening notes without ever feeding back into Layer 1 calculations; completely hidden when **Rigor Mode: ON** is active.

---

## 2. Quickstart Walkthrough (`web/v5.html` & `web/index.html`)

Access the live workbenches in any browser:
* **Unified Workbench:** `[https://github.io](https://thefourceprinciples.github.io/hte-resonance-observatory/web/)`
* **MDS Pre-DFT Rigor Workbench:** `[https://github.io](https://thefourceprinciples.github.io/hte-resonance-observatory/web/v5.html)`

### Step A: Compare Deterministic Elemental Embeddings (`v5.html` Left Column)
Switch between four zero-noise, 118-element representations:
* **`Magpie-Physical-12D` (Default):** Standardized empirical descriptors (Z, Pettifor Mendeleev rank, period, group, Pauling $\chi$, empirical covalent radius, $s/p/d/f$ valence occupancy, and metallic character).
* **`Pettifor-Scale-4D`:** Continuous harmonic encoding of the Pettifor chemical scale for intermetallic structure-map transitions.
* **`Chemical-Role-10D`:** Deterministic periodic-group and functional-role taxonomy separating alkali/alkaline-earth dopants, rare earths, early/late transition metals, metalloids, chalcogens, and halides.
* **`Coordination-Topology-12D`:** Periodic group/period harmonics paired with covalent radius ratios and orbital-block indicators.

Check **Projection Fidelity ($r_{\text{proj}}$ & Stress)** in the top header pill whenever switching embeddings, or select a second embedding in **Side-by-Side Comparison Embedding** to inspect where physical descriptors diverge from functional chemical roles.

### Step B: Evaluate Compounds & 2-Channel Doping Sweeps (`v5.html` Center Column)
* **Fractional Stoichiometries & Null Baseline:** Test compounds like `La0.85Sr0.15CuO4`, `YBa2Cu3O7`, or `Li7La3Zr2O12`, or test `Fe0.5E00.5` and `E0` to verify that zero-vector dilution collapses $C_\theta \to 0$ with $p = 1.0000$.
* **Universal 2-Channel Doping Sweep:** Set a fixed host matrix (e.g., `CuO4`), Host Site (`La`), and Dopant (`Sr`), then drag $x \in [0.00, 1.00]$ to track $C_\theta(x)$, full-space norm $\Vert\mathbf{v}(x)\Vert_2$, and the automatic second-derivative inflection point $x^*$.

### Step C: Screen Feasibility & Metrology Gates (`index.html`)
* Click **v5.0 Rigor** in the top bar of `index.html` to hide exploratory/musical labels.
* Stack or enter formulas (`FeCrNiCoCu`, `Ni3Al`, `BaTiO3`, `Pd4H3`) to inspect **Chemical Feasibility Gate** outputs ($\delta\%$, $\text{VEC}$, oxidation balance) alongside **Boundary / Interface Risk** profiles and 9-section **MATLAS** dossiers.

---

## 3. Running Null-Model Audits & Hidden Substitute Scans (`v5.html`)

* **Experimental Benchmark Suite (LOOCV vs. Shuffled Null):** Select one of four built-in datasets—Materials Project $\Delta H_f$ (18 phases), Cuprate/Pnictide Superconductors ($T_c$), Metal Hydrides ($\text{wt\% H}_2$), or Solid Electrolytes ($\sigma_{\text{ion}}$)—and click **Run Null & Ablation Audit**. The workbench computes Leave-One-Out Cross-Validation (LOOCV) MAE and out-of-sample Pearson $r$ against a randomly permuted angle baseline, explicitly flagging **`NULL RESULT`** whenever 1D circular compression does not beat random chance.
* **Hidden Substitute Finder (Blind Spots):** Click **Scan 118 Elements** to rank element pairs with high physical/topological similarity (`Magpie-Physical-12D` + `Coordination-Topology-12D` $> 0.78$) but low functional-role overlap (`Chemical-Role-10D` $< 0.30$), surfacing non-obvious substitution candidates for DFT screening.

---

## 4. Loading Custom Elemental Matrices (CSV or JSON)

Drop any external elemental table (`mat2vec`, `MatScholar`, `Oliynyk`, `MEGNet`) into **Drop-In Custom Matrix (.csv or .json)**:
* **CSV Format:** First column must be IUPAC element symbols (`H`, `He`, `Li`, ...); remaining columns must be numeric feature values.
* **JSON Format:** Either `{"H": [0.1, -0.4, ...], ...}` or `{"vectors": {...}}`.
* Custom matrices are automatically L2-normalized, paired with `E0 = 0`, projected via Classical MDS, and hashed (`FNV-1a`) for ledger provenance.

---

## 5. Exporting Reproducible Ledgers & Provenance Capsules

* **Materials Atlas Ledger (`v5.html`):** Click **+ Log** to capture timestamped snapshots with embedding hash, $r_{\text{proj}}$, $C_\theta$, 95% bootstrap CI, permutation $p$-value, full-space norm, and raw elemental vectors. Export as **JSON**, **MD**, or a SHA-256 **Hoshi Capsule**.
* **LGC SHA-256 Export (`index.html`):** Exports a cryptographically hashed JSON provenance record (`sha256:...`) bundling stoichiometry, Chemical Feasibility Gate metrics, and active MAE context.

---

## 6. Running the Python Validation Suite

```bash
pip install -e ".[dev]"
pytest -v
```

---

## 7. Suggested 4-Lab College Course Supplement (`MATS-LAB`)

Instructors in **Materials Science**, **Solid-State Physics**, or **Computational Engineering** can deploy the workbench directly from GitHub Pages with zero student installation:

| Lab | Module Title | Workbench | Student Deliverable |
| :--- | :--- | :--- | :--- |
| **Lab 1** | **Stoichiometry, VEC & Hume-Rothery Rules** | `index.html` (`v5.0 Rigor`) | Evaluate `FeCrNiCoCu`, `Ni3Al`, and `SiC`. Record atomic radius mismatch ($\delta\%$), VEC, and charge neutrality, and verify why $\delta \le 6.6\%$ bounds single-phase solid solutions. |
| **Lab 2** | **Dimensionality Reduction & Projection Stress** | `v5.html` (Layer 1 MDS) | Compare `Magpie-Physical-12D` vs. `Pettifor-Scale-4D`. Record $r_{\text{proj}}$ and Kruskal stress, and explain why compressing 12D descriptors onto $S^1$ introduces angular distortion. |
| **Lab 3** | **Doping Sweeps & Phase Inflection Points** | `v5.html` (2-Channel Sweep) | Run a substitution sweep on $\text{La}_{1-x}\text{Sr}_x\text{CuO}_4$ ($x \in [0, 1]$). Identify the inflection point $x^*$ in $C_\theta(x)$ and $\Vert\mathbf{v}(x)\Vert_2$, and compare against experimental superconductor phase diagrams. |
| **Lab 4** | **Null-Hypothesis Falsification & Provenance** | `v5.html` (Benchmarks + Ledger) | Run **Null & Ablation Audits** across all four property datasets. Document which properties beat the shuffled-angle null ($p < 0.05$) vs. where `NULL RESULT` requires full-dimensional regression, and submit an exported `.md` ledger. |
