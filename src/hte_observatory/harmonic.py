from __future__ import annotations

import re
from dataclasses import dataclass, asdict
from datetime import datetime, timezone
from typing import Any, Dict, List, Optional, Tuple
import numpy as np

from .embeddings import ElementalEmbedding
from .projection import CircularProjection

FORMULA_TOKEN_RE = re.compile(r"(E0|[A-Z][a-z]?)(\d*\.?\d*)")
SOFTWARE_VERSION = "2.0.0-rigor"


def parse_stoichiometry(formula: str) -> Dict[str, float]:
    """
    Parse chemical formulas including fractional stoichiometries (e.g., 'La0.85Sr0.15CuO4')
    and Element-0 null baselines ('E0' or 'Fe0.5E00.5') into normalized atomic fractions.
    """
    cleaned = formula.strip().replace(" ", "")
    if not cleaned:
        raise ValueError("Formula string cannot be empty.")

    tokens = FORMULA_TOKEN_RE.findall(cleaned)
    reconstructed = "".join(sym + count for sym, count in tokens)
    if reconstructed != cleaned:
        raise ValueError(f"Unrecognized syntax in chemical formula: '{formula}'")

    raw_counts: Dict[str, float] = {}
    for sym, count_str in tokens:
        val = float(count_str) if count_str else 1.0
        if val < 0:
            raise ValueError(f"Negative stoichiometry not allowed for {sym}: {val}")
        raw_counts[sym] = raw_counts.get(sym, 0.0) + val

    total = sum(raw_counts.values())
    if total <= 0.0:
        raise ValueError("Total stoichiometric weight must be positive.")

    return {sym: count / total for sym, count in raw_counts.items()}


@dataclass(frozen=True)
class CompoundMetrics:
    formula: str
    stoichiometry_weights: Dict[str, float]
    element_angles_rad: Dict[str, float]
    element_pitch_12: Dict[str, float]
    modal_coherence: float              # C_theta in: resultant circular vector length
    mean_resultant_angle_rad: float     # circular mean direction
    angular_dispersion: float           # 1 - C_theta (circular variance)
    weighted_cosine_contrast: float     # weighted pairwise 1 - cos(theta_i - theta_j)
    high_dim_cosine_coherence: float    # ground-truth cosine similarity in full embedding space
    coherence_ci_95: Tuple[float, float]
    null_permutation_p_value: float
    is_null_baseline: bool


def evaluate_compound(
    formula: str,
    embedding: ElementalEmbedding,
    projection: CircularProjection,
    n_bootstrap: int = 300,
    n_permutations: int = 500,
    seed: int = 42,
) -> CompoundMetrics:
    """
    Compute data-driven circular coherence, full-space baseline coherence, bootstrap confidence
    intervals, and permutation p-values for any fractional stoichiometry.
    """
    rng = np.random.default_rng(seed)
    weights_map = parse_stoichiometry(formula)

    # Separate active physical elements from E0 null weight
    e0_weight = weights_map.get("E0", 0.0)
    active_items = [(sym, w) for sym, w in weights_map.items() if sym != "E0" and w > 0.0]

    if not active_items or e0_weight >= 1.0 - 1e-12:
        return CompoundMetrics(
            formula=formula,
            stoichiometry_weights=weights_map,
            element_angles_rad={"E0": 0.0},
            element_pitch_12={"E0": 0.0},
            modal_coherence=0.0,
            mean_resultant_angle_rad=0.0,
            angular_dispersion=1.0,
            weighted_cosine_contrast=0.0,
            high_dim_cosine_coherence=0.0,
            coherence_ci_95=(0.0, 0.0),
            null_permutation_p_value=1.0,
            is_null_baseline=True,
        )

    symbols = [s for s, _ in active_items]
    weights = np.array([w for _, w in active_items], dtype=np.float64)
    angles = np.array([projection.get_angle(s) for s in symbols], dtype=np.float64)

    # Resultant phasor sum scaled by active physical fraction (1 - e0_weight)
    phasors = weights * np.exp(1j * angles)
    resultant = np.sum(phasors)
    coherence = float(np.abs(resultant))
    mean_angle = float(np.mod(np.angle(resultant), 2.0 * np.pi))

    # Pairwise weighted circular contrast
    contrast = 0.0
    for i in range(len(symbols)):
        for j in range(i + 1, len(symbols)):
            contrast += 2.0 * weights[i] * weights[j] * (1.0 - np.cos(angles[i] - angles[j]))

    # Full-dimensional embedding coherence (centroid norm in L2 space)
    vecs = np.vstack([embedding.vectors[s] for s in symbols])
    centroid = np.sum(weights[:, None] * vecs, axis=0)
    high_dim_coh = float(np.linalg.norm(centroid))

    # Bootstrap CI over stoichiometric sampling noise (Dirichlet perturbation)
    if len(symbols) > 1 and n_bootstrap > 0:
        alpha = np.maximum(weights * 50.0, 0.5)
        boot_weights = rng.dirichlet(alpha, size=n_bootstrap) * (1.0 - e0_weight)
        boot_res = np.abs(boot_weights @ np.exp(1j * angles))
        ci_low, ci_high = float(np.percentile(boot_res, 2.5)), float(np.percentile(boot_res, 97.5))
    else:
        ci_low, ci_high = coherence, coherence

    # Permutation null test: sample random element angles from the periodic table
    all_pool_angles = np.array(
        [theta for sym, theta in projection.angles_rad.items() if sym != "E0"],
        dtype=np.float64,
    )
    if len(symbols) > 1 and n_permutations > 0 and len(all_pool_angles) >= len(symbols):
        exceed_count = 0
        for _ in range(n_permutations):
            rand_angles = rng.choice(all_pool_angles, size=len(symbols), replace=False)
            null_coh = float(np.abs(np.sum(weights * np.exp(1j * rand_angles))))
            if null_coh >= coherence - 1e-12:
                exceed_count += 1
        p_val = float((exceed_count + 1) / (n_permutations + 1))
    else:
        p_val = 1.0

    return CompoundMetrics(
        formula=formula,
        stoichiometry_weights=weights_map,
        element_angles_rad={s: projection.get_angle(s) for s in weights_map},
        element_pitch_12={s: projection.pitch_coords_12[s] for s in weights_map},
        modal_coherence=coherence,
        mean_resultant_angle_rad=mean_angle,
        angular_dispersion=float(max(0.0, 1.0 - coherence)),
        weighted_cosine_contrast=float(contrast),
        high_dim_cosine_coherence=high_dim_coh,
        coherence_ci_95=(ci_low, ci_high),
        null_permutation_p_value=p_val,
        is_null_baseline=(e0_weight > 0.0),
    )


def build_reproducibility_ledger_entry(
    metrics: CompoundMetrics,
    embedding: ElementalEmbedding,
    projection: CircularProjection,
    seed: int = 42,
    notes: str = "",
) -> Dict[str, Any]:
    """
    Generate a self-contained reproducibility ledger record with full provenance.
    """
    raw_vectors = {
        sym: np.round(embedding.vectors[sym], 8).tolist()
        for sym in metrics.stoichiometry_weights
    }
    return {
        "schema_version": "hte-observatory-ledger-v2",
        "timestamp_utc": datetime.now(timezone.utc).isoformat(),
        "software_version": SOFTWARE_VERSION,
        "random_seed": seed,
        "provenance": {
            "embedding_name": embedding.metadata.name,
            "embedding_family": embedding.metadata.family,
            "embedding_sha256": embedding.metadata.sha256,
            "embedding_dimensions": embedding.metadata.dimensions,
            "projection_method": projection.method,
            "projection_pearson_r": round(projection.pearson_r, 6),
            "projection_pearson_p": projection.pearson_p_value,
            "projection_stress": round(projection.stress, 6),
            "variance_explained_2d": round(projection.variance_explained_2d, 6),
        },
        "compound": asdict(metrics),
        "raw_element_vectors": raw_vectors,
        "notes": notes,
    }
_PITCH_NAMES = ["C", "C#", "D", "Eb", "E", "F", "F#", "G", "Ab", "A", "Bb", "B"]
_MODAL_TEMPLATES = [
    ("Ionian", [0, 2, 4, 5, 7, 9, 11], 11, 4, 7, "Structural Clarity Field", "Coherent symmetric lattice"),
    ("Dorian", [0, 2, 3, 5, 7, 9, 10], 9, 3, 7, "Restoration Field", "Reversible recovery manifold"),
    ("Phrygian", [0, 1, 3, 5, 7, 8, 10], 1, 3, 7, "Boundary / Threshold Field", "High-gradient interface boundary"),
    ("Lydian", [0, 2, 4, 6, 7, 9, 11], 6, 4, 7, "Expansion / Levitation Field", "Extended polar dispersion"),
    ("Mixolydian", [0, 2, 4, 5, 7, 9, 10], 10, 4, 7, "Continuity Field", "Steady transport channel"),
    ("Aeolian", [0, 2, 3, 5, 7, 8, 10], 8, 3, 7, "Memory / Gravitational Field", "Hysteretic storage basin"),
    ("Locrian", [0, 1, 3, 5, 6, 8, 10], 6, 3, 6, "Fracture / Collapse Field", "Tritone instability regime"),
]

def build_hte_signature(
    formula: str,
    mapping_mode: str = "raw",
    period: int | None = None,
    substrate_weight: float = 0.0,
    seed: int = 42,
) -> dict:
    """Unified CLV-HTE-001 signature + v2.0 circular rigor builder for api.py and ledger.py."""
    from .elements import element_coordinates

    weights = parse_stoichiometry(formula)
    composition: Dict[str, float] = {}
    histogram: Dict[int, float] = {}
    weighted_chord: List[int] = []

    for sym, w in weights.items():
        composition[sym] = round(w, 6)
        if sym == "E0":
            pc = 0
        else:
            coords = element_coordinates(sym)
            pc = coords.pitch_group if mapping_mode == "group" else coords.pitch_raw
        histogram[pc] = round(histogram.get(pc, 0.0) + w, 6)
        weighted_chord.append(pc)

    unique_pcs = sorted(histogram.keys())
    interval_walk = [
        (unique_pcs[i + 1] - unique_pcs[i]) % 12 for i in range(len(unique_pcs) - 1)
    ]

    if list(weights.keys()) == ["E0"]:
        overlay_state = "SUBSTRATE_ZERO"
    elif len(unique_pcs) == 1:
        overlay_state = "SINGLET_SEED"
    elif any((b - a) % 12 == 6 for a in unique_pcs for b in unique_pcs):
        overlay_state = "PIEZO_TENSION"
    elif len(unique_pcs) >= 4 and any((b - a) % 12 in (1, 11) for a in unique_pcs for b in unique_pcs):
        overlay_state = "PLASMA_FLUX"
    elif 7 in unique_pcs:
        overlay_state = "GOLD_ANCHOR"
    elif len(unique_pcs) >= 3 and any(p in (0, 5, 8, 10) for p in unique_pcs):
        overlay_state = "ARMOR_SHIELD"
    else:
        overlay_state = "SHADOW_PHASE"

    norm_h = [histogram.get(p, 0.0) for p in range(12)]
    heatmap_12x7: List[List[float]] = []
    best = {"score": -1.0, "tonic": 0, "mode": _MODAL_TEMPLATES[0], "fource": 0.0, "c_modal": 0.0, "off": 0.0, "m2": 0.0, "tri": 0.0}

    m2 = sum(
        norm_h[i] * norm_h[j]
        for i in range(12)
        for j in range(i + 1, 12)
        if (j - i) % 12 in (1, 11)
    )
    tri = sum(
        norm_h[i] * norm_h[j]
        for i in range(12)
        for j in range(i + 1, 12)
        if (j - i) % 12 == 6
    )

    for tonic in range(12):
        row_scores: List[float] = []
        for tpl in _MODAL_TEMPLATES:
            name, intervals, char_iv, third_iv, fifth_iv, field_type, cog_sig = tpl
            tpl_set = {(tonic + d) % 12 for d in intervals}
            off_mass = sum(norm_h[p] for p in range(12) if p not in tpl_set)
            h_root = norm_h[tonic]
            h_fifth = norm_h[(tonic + fifth_iv) % 12]
            h_third = norm_h[(tonic + third_iv) % 12]
            h_char = norm_h[(tonic + char_iv) % 12]

            o_term = min(1.0, (0.5 * h_root + 0.3 * h_fifth + 0.2 * h_third) * 2.0)
            e_term = max(0.0, 1.0 - off_mass)
            h_term = min(1.0, 0.25 + 1.5 * h_char)
            x_term = max(0.0, 1.0 - (m2 + tri))
            c_modal = o_term * e_term * h_term * x_term
            fource_lock = (h_root * (h_char + 0.15 * h_fifth)) / (0.05 + off_mass + m2 + tri)
            row_scores.append(round(c_modal, 6))

            score = c_modal + 0.05 * float(np.tanh(fource_lock))
            if score > best["score"]:
                best = {
                    "score": score,
                    "tonic": tonic,
                    "mode": tpl,
                    "fource": fource_lock,
                    "c_modal": c_modal,
                    "off": off_mass,
                    "m2": m2,
                    "tri": tri,
                    "O": o_term,
                    "E": e_term,
                    "H": h_term,
                    "X": x_term,
                }
        heatmap_12x7.append(row_scores)

    angles = np.array([(p * np.pi) / 6.0 for p in range(12)], dtype=np.float64)
    w_arr = np.array(norm_h, dtype=np.float64)
    circ_coh = float(np.abs(np.sum(w_arr * np.exp(1j * angles))))

    m_name, _, _, _, _, m_field, m_cog = best["mode"]
    return {
        "formula": formula,
        "period": period,
        "substrate_weight": substrate_weight,
        "mapping_mode": mapping_mode,
        "mapping_rule": "group_pi = round((g - 1) * 12 / 18) mod 12" if mapping_mode == "group" else "raw_pi = Z mod 12",
        "composition": composition,
        "weighted_chord": weighted_chord,
        "pitch_class_histogram": histogram,
        "interval_walk": interval_walk,
        "overlay_state": overlay_state,
        "circular_coherence": round(circ_coh, 6),
        "angular_dispersion": round(max(0.0, 1.0 - circ_coh), 6),
        "modal_field": {
            "optimal_tonic": best["tonic"],
            "optimal_tonic_name": _PITCH_NAMES[best["tonic"]],
            "optimal_mode": m_name,
            "field_type": m_field,
            "cognitive_signature": m_cog,
            "fource_lock": round(best["fource"], 6),
            "c_modal": round(best["c_modal"], 6),
            "heatmap_12x7": heatmap_12x7,
            "coherence_components": {
                "O": round(best.get("O", 0.0), 4),
                "E": round(best.get("E", 0.0), 4),
                "H": round(best.get("H", 0.0), 4),
                "X": round(best.get("X", 0.0), 4),
            },
            "friction": {
                "off_template": round(best["off"], 4),
                "minor_second": round(best["m2"], 4),
                "tritone": round(best["tri"], 4),
            },
        },
    }

