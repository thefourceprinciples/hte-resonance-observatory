// web/mae_atlas_catalog.js — Standardized Materials Atlas Entry (MAE) Catalog (v2.0)
window.MAE_ATLAS_CATALOG = {
  version: "2.0.0",
  ontology_classes: [
    "E0: Elemental Reference Nodes (Z = 0..118)",
    "E1: Base Material & Crystal Phases",
    "E2: Processing, Patterning & Excitation States",
    "E3: Interface & Boundary Conditions",
    "E4: Measured Transport & Spectral Profiles",
    "E5: Phase & Composition Transition Pathways"
  ],
  entries: {
    "MATLAS-E001": {
      id: "MATLAS-E001",
      title: "Hydrogen — Interstitial Carrier, Proton Conductor & Isotope Platform",
      default_formula: "Pd4H3",
      anchor_elements: ["H", "Pd"],
      hte_coord: "HTE(1, 1) // Group 1, Period 1, 1s1",
      classification: "Diatomic Gas / Protonic Carrier / Metal Hydride / Plasma Feedstock",
      promotion_level: "TRL-6 / Experimental Benchmark Verified",
      metrology_metrics: [
        "Permeation flux (mol / m·s·Pa^0.5) via ASTM G148",
        "Embrittlement index (% reduction in area) via ASTM G142",
        "Gravimetric / volumetric reversible storage capacity (wt% H2)"
      ],
      invariant: "Bulk composition alone does not govern hydrogen transport; surface dissociation, interstitial diffusion, and containment permeability determine system stability.",
      return_phrase: "Verify interface permeability and embrittlement thresholds prior to pressurization.",
      states: [
        "H2 Molecular Gas (Compressed / Cryogenic Storage Regime)",
        "H+ Protonic Transport (PEM & Solid-Oxide Ion Exchange)",
        "Interstitial Metal Hydride (Solid-State Lattice Absorption)",
        "Deuterium / Tritium Isotopic Substitution (Mass-Shifted Phonon/Nuclear)",
        "Ionized Plasma State (High-Excitation Discharge Regime)"
      ],
      boundaries: [
        "Structural Steel / Alloy Interface (Hydrogen Embrittlement & Fatigue Acceleration)",
        "Elastomer / Polymer Seal Interface (High-Diffusivity Permeation Loss)",
        "Ceramic / Protonic Membrane (Selective Ion Conduction & Thermal Gradient)",
        "Catalytic Noble-Metal Host (Pd/Pt Dissociative Surface Loading)"
      ],
      fifth_ladder: ["H", "O", "P", "Ti", "Cu", "Kr"],
      quarantine: [
        "Requires ASTM G142 / ISO 11114 embrittlement and leak-rate verification for metallic containment.",
        "Net system energy density must account for compression, liquefaction, or host-lattice mass overhead."
      ]
    },
    "MAE-GRAPHENE-001": {
      id: "MAE-GRAPHENE-001",
      title: "2D sp2 Carbon & Patterned Graphene–Dielectric Heterostructures",
      default_formula: "C6B3N3",
      anchor_elements: ["C", "B", "N", "Mo", "W", "S", "Au"],
      hte_coord: "sp2 Honeycomb Lattice + Isostructural h-BN Spacer + Line-Graph Aperture Mask",
      classification: "2D Crystalline Conductor / van der Waals Heterostructure / Tunable Metasurface",
      promotion_level: "Gate 2 -> Gate 3 (EM/Transport Simulation Required)",
      metrology_metrics: [
        "Raman defect & layer ratio (I_D/I_G, I_2D/I_G, FWHM_2D)",
        "Sheet resistance (Ω/sq) & Hall carrier mobility (cm^2 / V·s)",
        "Control-normalized spectral contrast (ΔQ, Δf/f0 vs. matched fill-factor P1)"
      ],
      invariant: "Carrier mobility, collective hydrodynamic transport, and spectral tunability are bounded by defect density, substrate dielectric disorder, and aperture fill factor.",
      return_phrase: "Validate defect density via Raman ID/IG ratio and benchmark against matched fill-factor controls.",
      states: [
        "P0 — Unpatterned Monolayer Graphene / h-BN Reference Stack",
        "P1 — Non-Kagome Periodic Control (Matched Fill-Factor Bars/Rings)",
        "P2 — Uniform Kagome-Lattice Aperture Array",
        "P3 — Multi-Scale Harmonic-Spaced Array (2:1, 3:2, 4:3 Pitch Ratios)",
        "P4 — Aperiodic / Recurrence-Modulated Aperture Geometry",
        "P5 — Engineered Defect-Gradient Lattice (Controlled Bridge/Node Modulation)"
      ],
      boundaries: [
        "h-BN Encapsulation Stack (Atomically Flat Dielectric Isolation)",
        "Terahertz / Microwave Metasurface (0.5–3.0 THz Gate-Tunable Impedance)",
        "Nanoporous Separation Membrane (1–50 nm Molecular/Ionic Sieving)",
        "Elastomer / Electrode Composite Interface (Piezoresistive Strain & Thermal Spreading)"
      ],
      fifth_ladder: ["C", "F", "S", "V", "Zn", "Br"],
      quarantine: [
        "Must demonstrate statistically significant ΔQ, Δf/f0, or transmission contrast over matched fill-factor control P1.",
        "Geometric pitch ratios act strictly as spatial design parameters and require physical instantiation."
      ]
    },
    "MAE-CERAMIC-001": {
      id: "MAE-CERAMIC-001",
      title: "High-Constraint Refractory & Active Transducing Ceramic Stacks",
      default_formula: "SiC",
      anchor_elements: ["Si", "Al", "Zr", "O"],
      hte_coord: "Covalent / Ionic Refractory Matrix (SiC, Al2O3, ZrO2, h-BN)",
      classification: "Thermal Barrier / Phononic Dielectric / Piezoelectric Structural Ceramic",
      promotion_level: "Gate 3 -> Gate 4 (Thermal Shock & CTE Interface Verification)",
      metrology_metrics: [
        "Thermal shock resistance parameter R = σ_f(1-ν)/(E·α) via ASTM C1525",
        "Interfacial CTE mismatch Δα (ppm/K) & bond-coat adhesion strength (MPa)",
        "Spectral hemispherical emissivity ε(λ, T) & fracture toughness K_Ic (MPa·m^0.5)"
      ],
      invariant: "Ceramic structural survival is governed by thermal shock parameter (R = σ_f(1-ν)/Eα) and substrate CTE matching rather than static melting temperature alone.",
      return_phrase: "Match substrate thermal expansion and verify cyclic thermal-shock resistance prior to deployment.",
      states: [
        "Grade-1 Passive Thermal Barrier (Refractory Insulation & Wear Liner)",
        "Grade-2 Graded Interface Composite (CTE-Buffered Coating Stack)",
        "Grade-3 Radiative / Phononic Router (High-Emissivity & Vibration Damping)",
        "Grade-4 Instrumented Sensor Tile (Embedded Piezoelectric / Acoustic Emission)"
      ],
      boundaries: [
        "High-Emissivity Radiative Surface (Controlled Infrared Heat Rejection)",
        "Compliant Metallic Bond Coat (Mismatched CTE Stress Relief)",
        "Phononic / Acoustic Damping Interface (Brittle Fracture Arrest)",
        "Piezoelectric / Thermoelectric Layer (In-Situ Strain & Thermal Gradient Readout)"
      ],
      fifth_ladder: ["Si", "Sc", "Ni", "Br", "Mo", "In"],
      quarantine: [
        "Requires cyclic thermal-shock testing (ASTM C1525) and interfacial delamination inspection before high-flux service.",
        "Tensile and impact loads must be isolated via compressive pre-load or compliant backing layers."
      ]
    },
    "MAE-ALLOY-001": {
      id: "MAE-ALLOY-001",
      title: "Quenched & Tempered Structural Alloys & Multi-Principal Element HEAs",
      default_formula: "FeCrNiCoCu",
      anchor_elements: ["Fe", "Cr", "Co", "Cu", "Mn"],
      hte_coord: "Metallic d-Block Solid Solution (Hume-Rothery δ <= 6.6%, VEC Phase Map)",
      classification: "Structural Alloy / Martensitic Steel / Face- or Body-Centered Cubic HEA",
      promotion_level: "TRL-7 / ASTM & DIN Mechanical Standard Verified",
      metrology_metrics: [
        "Tensile yield & ultimate strength (Sy, Sut) via ASTM E8",
        "Endurance limit & notch sensitivity (Se, Kf) via DIN 743 / ASTM E466",
        "Atomic radius mismatch δ (%) & Valence Electron Concentration (VEC)"
      ],
      invariant: "Solid-solution phase stability and fatigue endurance depend on atomic size mismatch (δ <= 6.6%), VEC-controlled slip systems, and surface residual stress state.",
      return_phrase: "Verify heat-treat hardness profile, surface finish Ra, and Hume-Rothery solid-solution bounds.",
      states: [
        "Annealed / Normalized Baseline (Machining & Forming Condition)",
        "Quenched & Tempered Martensite (High-Strength Shaft & Gear Core)",
        "Case-Carburized / Nitrided Surface (Compressive Contact-Fatigue Shield)",
        "Single-Phase FCC/BCC High-Entropy Solid Solution (Cryogenic / Refractory Stability)"
      ],
      boundaries: [
        "H7/p6 Cylindrical Press-Fit Interface (Lamé Radial Pressure & Hoop Stress)",
        "Rolling / Sliding Hertzian Contact (Subsurface Shear & Pitting Limit)",
        "Galvanic Dissimilar-Metal Couple (Anodic Pitting & Passivation Gate)",
        "Welded Heat-Affected Zone (HAZ Softening & Residual Tensile Stress)"
      ],
      fifth_ladder: ["Fe", "As", "Zr", "Ag", "Nd", "Eu"],
      quarantine: [
        "Alloys with atomic size mismatch δ > 15% risk brittle intermetallic segregation and require CALPHAD phase verification.",
        "High-hardness martensitic steels (>45 HRC) require strict hydrogen-baking protocols after electroplating."
      ]
    },
    "MAE-SUPERALLOY-001": {
      id: "MAE-SUPERALLOY-001",
      title: "Precipitation-Strengthened Nickel & Titanium Aerospace Alloys",
      default_formula: "Ni3Al",
      anchor_elements: ["Ni", "Ti", "Nb", "Ta", "Re"],
      hte_coord: "Coherent gamma/gamma-prime L12 Superlattice & alpha+beta Titanium Matrix",
      classification: "High-Temperature Creep-Resistant Superalloy / Aerospace Structural Alloy",
      promotion_level: "TRL-8 / AMS 4928 & AMS 5662 Qualified",
      metrology_metrics: [
        "Larson-Miller creep-rupture life (P_LM) via ASTM E139",
        "Elevated-temperature yield retention at T_h > 0.45 Tm",
        "Gamma-prime precipitate volume fraction & lattice misfit (Δa/a)"
      ],
      invariant: "High-temperature load retention relies on coherent L12 precipitate pinning of dislocation climb and slow-diffusing refractory solutes (Re, Ta, W).",
      return_phrase: "Enforce homologous temperature derating and verify solution/aging heat-treatment certification.",
      states: [
        "Mill-Annealed alpha+beta Titanium (AMS 4928 Actuator & Clevis Grade)",
        "Solution-Treated & Double-Aged Inconel (gamma-double-prime Nb Precipitate Lock)",
        "Single-Crystal / Directionally Solidified Blade Alloy (Grain-Boundary Creep Elimination)",
        "Thermal-Barrier Coated Hot-Section Component (Bond-Coat + YSZ Topcoat)"
      ],
      boundaries: [
        "Oxidizing High-Temp Gas Stream (>650 °C Al2O3 / Cr2O3 Scale Formation)",
        "Titanium-Steel / Aluminum Galvanic Joint (Wet-Primer & Cadmium/CRES Isolation)",
        "High-Preload Bolted Flange (VDI 2230 Creep-Relaxation Margin)",
        "Fretting Fatigue Contact (Shot-Peened & Dry-Film Lubricated Bore)"
      ],
      fifth_ladder: ["Ni", "Br", "Mo", "In", "Ba", "Pm"],
      quarantine: [
        "Titanium alloys must never contact dry liquid oxygen (LOX) or hot halogenated solvents due to pyrophoric ignition risk.",
        "Verify creep relaxation over full service hours when operating above 0.40 homologous temperature."
      ]
    },
    "MAE-SEMI-001": {
      id: "MAE-SEMI-001",
      title: "Wide-Bandgap & Compound III-V / IV-IV Semiconductors",
      default_formula: "GaAs",
      anchor_elements: ["Ge", "Ga", "As", "In", "P"],
      hte_coord: "Tetrahedral Zincblende / Diamond Lattice (sp3 Hybridized Bandgap Manifold)",
      classification: "Direct-Bandgap Optoelectronic / High-Electron-Mobility / Power Semiconductor",
      promotion_level: "TRL-7 / Epitaxial Wafer & Hall Metrology Verified",
      metrology_metrics: [
        "Room-temperature Hall electron/hole mobility μ (cm^2 / V·s)",
        "Photoluminescence (PL) peak energy (eV) & threading dislocation density (cm^-2)",
        "Breakdown electric field E_c (MV/cm) & thermal conductivity κ (W/m·K)"
      ],
      invariant: "Electronic switching efficiency and optical quantum yield depend on lattice-matched heteroepitaxy, controlled shallow-dopant activation, and low threading dislocation density.",
      return_phrase: "Verify lattice constant mismatch (Δa/a < 0.1%) and carrier concentration via Hall/CV profiling.",
      states: [
        "Intrinsic High-Resistivity Substrate (Semi-Insulating RF / Optical Wafer)",
        "n-Type / p-Type Controlled Epitaxial Channel (MOCVD / MBE Grown)",
        "Strained Quantum-Well Heterostructure (Band-Offset Carrier Confinement)",
        "Wide-Bandgap High-Voltage Drift Layer (SiC / GaN Power Switching)"
      ],
      boundaries: [
        "Ohmic vs. Schottky Metal-Semiconductor Contact (Barrier Height Φ_B)",
        "High-k Gate Dielectric Interface (Interface Trap Density D_it)",
        "Epitaxial Buffer / Substrate Interface (Misfit Dislocation Nucleation)",
        "High-Flux Thermal Sink Interface (Junction-to-Case Thermal Resistance R_thJC)"
      ],
      fifth_ladder: ["Ga", "Sr", "Rh", "Sb", "La", "Gd"],
      quarantine: [
        "Lattice mismatch exceeding critical thickness generates misfit dislocations that quench carrier lifetime.",
        "Arsenide and phosphide precursors require certified toxic-gas scrubbing and interlocks."
      ]
    },
    "MAE-ELECTROLYTE-001": {
      id: "MAE-ELECTROLYTE-001",
      title: "Solid-State Alkali-Ion Conductors & Intercalation Cathodes",
      default_formula: "Li7La3Zr2O12",
      anchor_elements: ["Li", "Na", "La", "Cl"],
      hte_coord: "3D Percolating Ion-Hopping Framework (Garnet, Argyrodite, NASICON)",
      classification: "Superionic Solid Electrolyte / Intercalation Host / Solid-State Battery Interface",
      promotion_level: "Gate 3 -> Gate 4 (EIS Conductivity & Symmetric-Cell Cycling)",
      metrology_metrics: [
        "Bulk & grain-boundary ionic conductivity σ_ion (mS/cm) via EIS Nyquist fit",
        "Critical Current Density (CCD, mA/cm^2) before Li-dendrite shorting",
        "Electrochemical stability window (V vs. Li/Li+) via cyclic voltammetry"
      ],
      invariant: "High room-temperature ionic conductivity requires low-barrier concerted ion-hopping channels paired with a passivating, electronically insulating solid-electrolyte interphase.",
      return_phrase: "Measure grain-boundary impedance via EIS and verify moisture/air stability before cell assembly.",
      states: [
        "Cubic Ta/Nb-Doped Garnet LLZO (High-Modulus Oxide Dendrite Barrier)",
        "Lithium Argyrodite Li6PS5Cl (Cold-Press Sulfide Superionic Conductor)",
        "NASICON Framework Na3Zr2Si2PO12 (Sodium-Ion Ceramic Membrane)",
        "Layered Transition-Metal Oxide Cathode (Reversible Li+ Intercalation Host)"
      ],
      boundaries: [
        "Li-Metal Anode / Solid-Electrolyte Interface (Void Formation & Dendrite Propagation)",
        "Cathode-Electrolyte Interphase (CEI High-Voltage Oxidation Decomposition)",
        "Grain-Boundary Space-Charge Layer (Intergranular Resistance Bottleneck)",
        "Ambient Moisture Exposure (Sulfide H2S Hydrolysis & Garnet Li2CO3 Surface Film)"
      ],
      fifth_ladder: ["Li", "Ne", "Cl", "Cr", "Ga", "Sr"],
      quarantine: [
        "Sulfide solid electrolytes hydrolyze on contact with humid air to release toxic H2S gas; handle strictly in <1 ppm H2O gloveboxes.",
        "High bulk σ_ion does not prevent shorting if grain-boundary porosity permits metallic filament penetration."
      ]
    },
    "MAE-PIEZO-001": {
      id: "MAE-PIEZO-001",
      title: "Perovskite Ferroelectrics & Acoustic / Ultrasonic Transducers",
      default_formula: "BaTiO3",
      anchor_elements: ["Ba", "Pb", "Zn", "Sn"],
      hte_coord: "ABO3 Perovskite & Wurtzite Non-Centrosymmetric Polar Lattice (t = 0.80..1.00)",
      classification: "Piezoelectric Actuator / Ultrasonic Transducer / Ferroelectric Capacitor",
      promotion_level: "TRL-7 / IEEE Std 176 Resonance & d33 Verified",
      metrology_metrics: [
        "Longitudinal piezoelectric charge coefficient d_33 (pC/N) via Berlincourt meter",
        "Electromechanical coupling factor k_t / k_p & mechanical quality factor Q_m",
        "Curie temperature T_c (°C) & Goldschmidt tolerance factor t"
      ],
      invariant: "Electromechanical transduction peaks near morphotropic or polymorphic phase boundaries where polarization rotation is maximized below the Curie depolarization temperature.",
      return_phrase: "Verify poling field saturation, operating temperature margin below T_c, and acoustic impedance matching.",
      states: [
        "Poled Tetragonal/Rhombohedral PZT-4 / PZT-5H (High-Power / High-Sensitivity Ceramic)",
        "Lead-Free BaTiO3 / BZT-BCT Perovskite (RoHS-Compliant Piezoelectric)",
        "c-Axis Oriented ZnO / AlN Thin Film (MEMS & High-Frequency Acoustic Resonator)",
        "Relaxor Single-Crystal PMN-PT (Ultra-High Strain Actuator Grade)"
      ],
      boundaries: [
        "Acoustic Impedance Matching Layer (Quarter-Wave Coupling to Fluid/Solid)",
        "High-Voltage Poling & Drive Electrodes (Ag/Au Sputtered Contact & Dielectric Breakdown)",
        "Pre-Stressed Mechanical Stack (Compressive Bolt Bias Preventing Tensile Ceramic Fracture)",
        "Thermal Depolarization Boundary (Service Temperature < 0.5 T_c)"
      ],
      fifth_ladder: ["Ba", "Pm", "Yb", "Re", "Po", "Ac"],
      quarantine: [
        "Exceeding 50% of the Curie temperature T_c or applying high reverse electric fields causes irreversible domain depolarization.",
        "Dynamic ultrasonic stacks must operate under compressive mechanical preload to prevent tensile delamination."
      ]
    }
  }
};
