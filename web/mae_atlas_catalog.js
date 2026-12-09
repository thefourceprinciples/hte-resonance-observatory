// web/mae_atlas_catalog.js — Standardized Materials Atlas Entry (MAE) Schema (v1.2)
window.MAE_ATLAS_CATALOG = {
  version: "1.2.0",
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
      anchor_elements: ["H"],
      hte_coord: "HTE(1, 1) // Group 1, Period 1, 1s1",
      classification: "Diatomic Gas / Protonic Carrier / Metal Hydride / Plasma Feedstock",
      promotion_level: "TRL-6 / Experimental Benchmark Verified",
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
      anchor_elements: ["C", "B", "N", "O", "Mo", "W", "S", "Au"],
      hte_coord: "sp2 Honeycomb Lattice + Isostructural h-BN Spacer + Line-Graph Aperture Mask",
      classification: "2D Crystalline Conductor / van der Waals Heterostructure / Tunable Metasurface",
      promotion_level: "Gate 2 -> Gate 3 (EM/Transport Simulation Required)",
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
      anchor_elements: ["Si", "Al", "Zr", "Ti"],
      hte_coord: "Covalent / Ionic Refractory Matrix (SiC, Al2O3, ZrO2, h-BN)",
      classification: "Thermal Barrier / Phononic Dielectric / Piezoelectric Structural Ceramic",
      promotion_level: "Gate 3 -> Gate 4 (Thermal Shock & CTE Interface Verification)",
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
    }
  }
};
