# Controlled Tag Registry

This document defines the canonical tag taxonomy for the `transformers-three-phase` repository. Consistent tagging enables fast filtering across Markdown editors, Obsidian graph views, CLI search tools (`rg`), and future interactive web filters.

---

## Tagging Rules

1. **Lowercase kebab-case only:** e.g., `#delta-wye`, `#nec-450`, `#per-unit`.
2. **Hierarchical namespaces:** Use `/` for sub-topics (e.g., `#topology/open-delta`, `#nec/450-3`).
3. **Avoid duplicates:** Check this registry before introducing a new tag; prefer existing canonical tags over synonyms.
4. **3–6 tags per note:** Keep metadata high-signal rather than exhaustive.

---

## Domain Taxonomy

### 1. Core Theory (`#theory/...`)

| Tag | Scope |
| :--- | :--- |
| `#theory/three-phase` | General balanced and unbalanced 3-phase circuit relationships |
| `#theory/turns-ratio` | Winding ratio ($a = N_1/N_2$) vs. line-to-line voltage ratio |
| `#theory/phasors` | Phase sequence (ABC/CBA), 30° phase displacement, vector diagrams |
| `#theory/vector-groups` | IEC 60076 clock-hour notation (`Dyn11`, `Dd0`, `Yd1`, `Yy0`) |
| `#theory/per-unit` | Per-unit system, $\%Z$, $R/X$ ratio, base impedance conversions |
| `#theory/losses-efficiency` | No-load core loss (hysteresis + eddy current) and $I^2R$ load loss |
| `#theory/harmonics` | Triplen (3rd, 9th, 15th) currents, K-factor, zero-sequence paths |

### 2. Winding Configurations (`#topology/...`)

| Tag | Scope |
| :--- | :--- |
| `#topology/delta-wye` | Step-down / distribution standard (e.g., 480V $\Delta$ → 208Y/120V) |
| `#topology/wye-delta` | Step-up / high-voltage transmission and motor starting banks |
| `#topology/delta-delta` | Closed-delta industrial banks, continuity under single-unit loss |
| `#topology/wye-wye` | Four-wire systems, neutral instability, tertiary winding mitigation |
| `#topology/open-delta` | $V\text{-}V$ two-transformer bank, 57.7% / 86.6% capacity rules |
| `#topology/high-leg-delta` | 240/120V center-tapped delta with 208V high leg (orange phase B) |
| `#topology/zig-zag` | Grounding transformers and phase-shifting harmonic cancellation |

### 3. Standards & NEC Compliance (`#nec/...`, `#ieee/...`)

| Tag | Scope |
| :--- | :--- |
| `#nec/450` | General transformer installation, ventilation, accessibility, guarding |
| `#nec/450-3` | Primary-only and primary-and-secondary overcurrent protection tables |
| `#nec/240-21c` | Secondary conductor tap rules (10 ft, 25 ft, outside) |
| `#nec/250-30` | Separately derived systems: SBJ, GEC, SSBJ, grounding electrode |
| `#nec/110-26` | Working space clearances and headroom around equipment |
| `#ieee/c57` | IEEE C57 transformer design, testing, loading, and thermal standards |

### 4. Engineering Practice & Tools (`#practice/...`)

| Tag | Scope |
| :--- | :--- |
| `#practice/calculator` | Interactive formula solvers and CLI/web calculation specs |
| `#practice/fault-current` | Available short-circuit current ($I_{sc}$), AIC ratings, interrupting duty |
| `#practice/commissioning` | TTR testing, insulation resistance (Megger), polarity & phasing checks |
| `#practice/taps` | De-energized tap changers (DETC) and on-load tap changers (OLTC) |
| `#practice/diagrams` | Headless diagram prompts, Mermaid schematics, phasor illustrations |
