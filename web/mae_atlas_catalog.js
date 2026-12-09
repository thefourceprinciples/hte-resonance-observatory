// web/mae_atlas_catalog.js — Materials Atlas Entry (MAE) Ontology & Catalog
window.MAE_ATLAS_CATALOG = {
  ontology_classes: [
    "E0: Element Anchors (119)",
    "E1: Material Nodes",
    "E2: State Variants",
    "E3: Boundary Conditions",
    "E4: Behavior Profiles",
    "E5: Pathways / Transitions"
  ],
  identity_clusters: {
    Conductive: ["Cu", "Al", "Zn"],
    Magnetic: ["Fe", "Ni", "Co"],
    Bridge: ["C", "Si"],
    Dielectric: ["O", "B", "N"]
  },
  entries: {
    "MATLAS-E001": {
      id: "MATLAS-E001",
      title: "Hydrogen — Origin Carrier & Fifth-Ladder Root",
      anchor_elements: ["H"],
      hte_coord: "HTE(1, 1) // Pitch Class 1, Octave 1",
      classification: "Element / Gas / Plasma Seed / Hydride Former / Isotope Platform",
      promotion_level: "Level 4 — Experimental Measurement",
      invariant: "Hydrogen = Origin Carrier: the first HTE note, the smallest material actor, and the most boundary-sensitive seed of energy, storage, plasma, and lattice interaction.",
      return_phrase: "Hydrogen is the first note of matter, but it only becomes a song under constraint.",
      states: [
        "H2 Diatomic Gas (Fuel / High Diffusivity Carrier)",
        "H+ Protonic State (PEM / Acid-Base Transfer)",
        "Metal Hydride / Interstitial (Shadow State Storage)",
        "Deuterium / Tritium Isotope Platform (Z=1, p=1)",
        "Ionized Plasma Seed (High-Excitation Regime)"
      ],
      boundaries: [
        "Metal Lattice Interface (Embrittlement & Crack-Growth Risk)",
        "High-Pressure / Cryogenic Containment (Permeation Gate)",
        "Proton Exchange Membrane (Coherent Gold-State Transfer)",
        "Palladium / Host Lattice Loading (Shadow Storage)"
      ],
      fifth_ladder: ["H", "O", "P", "Ti", "Cu", "Kr"],
      quarantine: [
        "Hydrogen is not 'infinite energy' — behavior is strictly governed by boundary confinement."
      ]
    },
    "MAE-GRAPHENE-001": {
      id: "MAE-GRAPHENE-001",
      title: "Graphene, Harmonic Constraint Modes & Graphene–Kagome Nanomesh",
      anchor_elements: ["C", "B", "N", "O", "Mo", "W", "S", "Au"],
      hte_coord: "C (Pitch 6) + B-N Dielectric Spacer + Kagome Edge-Line-Graph Aperture",
      classification: "2D Crystal / Conductive Boundary / Heterostructure / Aperture Platform",
      promotion_level: "Level 2 -> Level 3 (Simulation-First Gate)",
      invariant: "Defects decide which physics is allowed to appear; measurement decides promotion.",
      return_phrase: "Clean the lattice, reveal the flow. Weave the honeycomb into an aperture.",
      states: [
        "P0 — Plain Graphene / h-BN Boundary (Baseline)",
        "P1 — Non-Kagome Control (Matched Fill-Factor Bars/Rings)",
        "P2 — Regular Kagome Aperture Layer",
        "P3 — Harmonic-Ratio Kagome (2:1, 3:2, 4:3, 9:8 Spacing)",
        "P4 — Spirograph-Derived Recurrence Kagome",
        "P5 — Defect-Tuned Kagome (Controlled Missing Nodes/Bridges)"
      ],
      boundaries: [
        "h-BN Clean Dielectric Spacer (Vertical/Lateral van der Waals Stack)",
        "THz / Microwave Metasurface (0.5–3.0 THz Tunable Carrier Plane)",
        "Nanoporous Molecular/Ion Sieve (1–50 nm Patterned Ribbons)",
        "Battery / Tire Smart Strain-Sensing Composite Layer"
      ],
      fifth_ladder: ["C", "F", "S", "V", "Zn", "Br"],
      quarantine: [
        "Graphene is honeycomb, not secretly kagome.",
        "Pythagorean ratios are design grammar, not direct physical forces.",
        "Visual symmetry never equals functional performance without matched controls."
      ]
    },
    "MAE-CERAMIC-001": {
      id: "MAE-CERAMIC-001",
      title: "Boundary-State Ceramics & Matter-Reorganization Stack",
      anchor_elements: ["Si", "C", "O", "Al", "Zr", "B", "N"],
      hte_coord: "Dielectric / Refractory Constraint Lattice (SiC, Al2O3, ZrO2, h-BN)",
      classification: "Boundary-State Material / Thermal & Phonon Router",
      promotion_level: "Level 3 -> Level 4 (Thermal Shock & Interface Gate)",
      invariant: "Ceramics do not merely resist energy — they organize how energy moves through constraint.",
      return_phrase: "A cut is a boundary in space. A reorganization is a boundary in state.",
      states: [
        "H1 — Passive Barrier (Furnace Lining / Insulator)",
        "H2 — Managed Boundary (Thermal Barrier Coating / Graded Composite)",
        "H3 — Harmonic Resolution (Radiative Shedding / Piezo / Phononic)",
        "H4 — Active Coherence Ceramic (Sensor-Integrated Self-Reporting Tile)",
        "H5 — Ideal Horizon (Design North Star — Non-Claim)"
      ],
      boundaries: [
        "SHED — High-Emissivity Radiative Heat Rejection",
        "SPREAD / DAMP — Phonon Pathway & Vibration Attenuation",
        "BUFFER / SACRIFICE — Compliant Interface & Crack Deflection",
        "CONVERT — Piezoelectric / Thermoelectric Transduction"
      ],
      fifth_ladder: ["Si", "Sc", "Ni", "Br", "Mo", "In"],
      quarantine: [
        "Thermal shock resistance and substrate CTE mismatch govern survival more than raw melting point."
      ]
    }
  }
};
