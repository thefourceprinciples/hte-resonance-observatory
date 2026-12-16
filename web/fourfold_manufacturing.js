const FOUR_FOLD_OPERATORS = Array.of(
  { id: 'ONCE', dim: '1D', title: 'Once — Feedstock & Carrier Flux', hte: 'Valence shell & spectral emission (ν)', mae: 'Select active carrier (e⁻, Li⁺, phonons, photons)', mfg: 'Raw Feedstock, Purity & Stoichiometry' },
  { id: 'TWICE', dim: '2D', title: 'Twice — Boundary & Aperture Grammar', hte: 'Planar bonding (sp² honeycomb, h-BN, BO₆ tilt)', mae: 'Kagome/harmonic aperture & controlled defects', mfg: 'Tooling, Photolithography & Laser Masking' },
  { id: 'THRICE', dim: '3D', title: 'Thrice — Consolidation & Bulk Synthesis', hte: '3D crystal phase (FCC/BCC, cubic garnet, strain)', mae: 'Heterostructure stacking & thermal/strain tuning', mfg: 'CVD/PVD, Field Sintering, Casting & Annealing' },
  { id: 'FOURCE', dim: '4D', title: 'Fource — Metrology & Promotion Gate', hte: 'Emergent collective state (Dirac fluid, GB flow)', mae: 'Control-matched verification (Level 0 → 5)', mfg: 'Raman (D/G/2D), XRD, EIS & Optical Interferometry' }
);

const MANUFACTURING_ROUTES = {
  graphene_2d: {
    id: 'MFG-2D-VDW',
    name: 'CVD Growth + Dry h-BN van der Waals Transfer + Laser Kagome Patterning',
    once: 'Ultra-pure CH₄/H₂ carbon feedstock + B/N dielectric precursors (low defect floor).',
    twice: 'E-beam / UV laser micromachining of Kagome aperture mask (match fill-factor vs P1 control).',
    thrice: '1000°C Cu-foil CVD growth, dry pickup onto exfoliated h-BN, and vacuum anneal (350°C).',
    fource: 'Raman D/G/2D mapping (I_D/I_G < 0.05), 4-probe sheet resistance, & THz/optical fringe contrast.',
    defects: 'PMMA transfer residue, grain-boundary wrinkles, uncontrolled strain, kerf taper.'
  },
  garnet_ceramic: {
    id: 'MFG-CER-SINT',
    name: 'Solid-State Calcination + Field-Assisted Sintering (FAST/SPS) + Amorphous GB Quench',
    once: 'Stoichiometric Li/La/Zr/Ta oxide powders (+10% excess Li₂O to offset volatilization).',
    twice: '24c-site cation substitution & Σ3(112) low-energy grain-boundary orientation control.',
    thrice: '900°C calcination followed by 1100°C Spark Plasma Sintering & glass-ceramic melt quench.',
    fource: 'XRD cubic phase verification, EIS ionic conductivity (>0.5 mS/cm), & Critical Current Density.',
    defects: 'Li loss at high temp, reversion to low-conductivity tetragonal phase, intergranular voids.'
  },
  hea_alloy: {
    id: 'MFG-MET-VAM',
    name: 'Vacuum Arc Melting (VAM) + Homogenization + Cold-Rolling & Recrystallization',
    once: 'High-purity (>99.9%) transition metal slug charge; verify VEC >= 8.0 (FCC) & δ < 6.6%.',
    twice: 'Grain-boundary segregation control (mitigate positive Cu mixing enthalpy at boundaries).',
    thrice: 'Multi-flip inert-argon arc melting, 1100°C 24h homogenization, 50% cold-roll + anneal.',
    fource: 'XRD single-phase FCC check, SEM/EDS elemental mapping, Vickers hardness & tensile yield.',
    defects: 'Dendritic coring, Cu grain-boundary precipitation, brittle intermetallic sigma phases.'
  },
  archaic_optics: {
    id: 'MAE-OPTICS-001',
    name: 'Archaic Tabletop Mach–Zehnder Optical Interferometer & Punched Brass Mask Bench',
    once: '532nm/650nm monochromatic laser (<5mW) collimated through 0.5mm aluminum-foil pinhole.',
    twice: '50/50 glass beam-splitter (45°) + punched brass Kagome mask vs P1 square-grid control.',
    thrice: 'Clear glass petri dish in Arm B with metered water/mineral-oil dropper phase shifter (Δφ).',
    fource: 'Converging convex lens (f=150mm) performing physical 2D Fourier transform onto target lux screen.',
    defects: 'Mirror vibration drift, uncalibrated hole fill-factor mismatch, ambient stray light.'
  }
};

function selectManufacturingRoute(sig) {
  if (!sig) return MANUFACTURING_ROUTES.archaic_optics;
  const f = sig.formula.toLowerCase();
  const els = sig.nodes.map(n => n.element);
  if (f === 'e0' || sig.boundary_context === 'plasma_excited') return MANUFACTURING_ROUTES.archaic_optics;
  if (els.includes('C') && (els.includes('B') || els.includes('N') || sig.nodes.length <= 2)) return MANUFACTURING_ROUTES.graphene_2d;
  if (els.includes('Li') && (els.includes('Zr') || els.includes('La') || els.includes('Ti'))) return MANUFACTURING_ROUTES.garnet_ceramic;
  if (sig.nodes.length >= 4 && els.some(e => Array.of('Fe', 'Cr', 'Ni', 'Co', 'Cu', 'Ti').includes(e))) return MANUFACTURING_ROUTES.hea_alloy;
  return sig.physical.delta_chi >= 1.5 ? MANUFACTURING_ROUTES.garnet_ceramic : MANUFACTURING_ROUTES.graphene_2d;
}

function computeOpticsFringe(dropCount, maskType) {
  const phi = (Number(dropCount) * Math.PI) / 4.0;
  const maskGain = maskType === 'P3' ? 0.94 : maskType === 'P2' ? 0.88 : maskType === 'P1' ? 0.72 : 1.0;
  const intensity = Number((maskGain * Math.pow(Math.cos(phi / 2.0), 2)).toFixed(3));
  const status = intensity >= 0.85 ? 'CONSTRUCTIVE_LOCK (ACCEPT)' : intensity <= 0.12 ? 'DESTRUCTIVE_NULL (QUARANTINE)' : 'INTERMEDIATE_PHASE';
  return { phiDeg: Math.round((phi * 180) / Math.PI) % 360, intensity, status };
}

function renderFourFoldWorkbench(sig) {
  const host = document.getElementById('mfgWorkbenchBody');
  if (!host) return;
  const route = selectManufacturingRoute(sig);
  const drops = document.getElementById('opticsDrops')?.value || 0;
  const mask = document.getElementById('opticsMask')?.value || 'P2';
  const fringe = computeOpticsFringe(drops, mask);

  host.innerHTML = `
    <div style="margin-bottom:8px;padding:6px;border:1px solid #2a2a2a;background:#0d0d0d">
      <strong style="color:#ffd700">Active Manufacturing Route (${route.id}):</strong> ${route.name}<br>
      <span style="color:#ff8080"><strong>Watch Defects:</strong> ${route.defects}</span>
    </div>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:6px;margin-bottom:8px">
      <div class="d-card"><h2>1. ONCE (1D Feedstock)</h2><div>${route.once}</div></div>
      <div class="d-card"><h2>2. TWICE (2D Boundary/Mask)</h2><div>${route.twice}</div></div>
      <div class="d-card"><h2>3. THRICE (3D Synthesis)</h2><div>${route.thrice}</div></div>
      <div class="d-card"><h2>4. FOURCE (4D QC Gate)</h2><div>${route.fource}</div></div>
    </div>
    <div class="d-card" style="border-color:#00bfff">
      <h2>MAE-OPTICS-001 // Archaic Tabletop Interferometer Simulator</h2>
      <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:4px 0">
        <label>Mask: <select id="opticsMask" onchange="renderFourFoldWorkbench(current)">
          <option value="P0" ${mask==='P0'?'selected':''}>P0: Open Blank</option>
          <option value="P1" ${mask==='P1'?'selected':''}>P1: Square Grid Control</option>
          <option value="P2" ${mask==='P2'?'selected':''}>P2: Punched Brass Kagome</option>
          <option value="P3" ${mask==='P3'?'selected':''}>P3: Defect-Tuned Kagome</option>
        </select></label>
        <label>Arm-B Water Drops (Δφ): <input id="opticsDrops" type="range" min="0" max="8" value="${drops}" oninput="renderFourFoldWorkbench(current)"> <strong>${drops}</strong> (${fringe.phiDeg}°)</label>
      </div>
      <div>Focal Intensity: <strong style="color:#00ffcc">${fringe.intensity}</strong> | Gate State: <strong style="color:${fringe.intensity<=0.12?'#ff6b6b':'#ffd700'}">${fringe.status}</strong></div>
    </div>
  `;
}
