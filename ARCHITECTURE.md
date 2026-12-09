# System & Learning Repository Architecture

This document defines the structural architecture of `transformers-three-phase`, separating **authoritative knowledge**, **deterministic calculation logic**, and **presentation interfaces** (Markdown/Obsidian, CLI, and interactive web UI).

---

## High-Level Layers

```mermaid
flowchart TD
    A["Knowledge Layer (Markdown + NEC/IEEE Specs)"] --> B["Domain Schema (Topologies, Vector Groups, Ratings)"]
    B --> C["Pure Calculation Engine (Stateless Math & Rule Solvers)"]
    C --> D["CLI Reference Tool (Zero-Dependency / Python or Bash)"]
    C --> E["Interactive Web Calculator (Phasor & Fault Visualizer)"]
    A --> F["Visual Asset Pipeline (Mermaid + Headless Diagram Prompts)"]
```

---

## 1. Knowledge Layer

All technical content is stored as plain-text, version-controlled Markdown so it remains readable offline, diffable in Git, and portable into Obsidian or static site generators:

- **Reference Notes:** `README.md`, `GLOSSARY_OF_TERMS.md`, `NEC_ARTICLES.md`, `SOURCES.md`.
- **Taxonomy & Governance:** `META-DATA.md`, `TAGS.md`, `MILESTONES.md`, `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `CHANGELOG.md`.
- **Diagram Specifications:** `TXT_TO_IMAGE_PROMPTS_HEADLESS_LEARNING_DIAGRAMS.md` stores reproducible visual prompts decoupled from binary image files.

---

## 2. Calculation Engine Boundaries (Planned — Milestone M2)

The calculator core must remain **pure, deterministic, and UI-agnostic** so identical formulas power unit tests, CLI commands, and browser widgets without drift.

### Core Modules

| Module | Inputs | Outputs | Invariants & Validation |
| :--- | :--- | :--- | :--- |
| `ratings` | `kVA`, `V_pri_LL`, `V_sec_LL`, `connection` ($\Delta\text{-}Y$, $Y\text{-}\Delta$, $\Delta\text{-}\Delta$, $Y\text{-}Y$, Open-$\Delta$) | $I_{L1}, I_{\phi 1}, I_{L2}, I_{\phi 2}, V_{\phi 1}, V_{\phi 2}$, turns ratio $a$ | Reject $\le 0$ values; verify $\sqrt{3} \cdot V_L \cdot I_L = S$ within $10^{-6}$ |
| `vector_group` | High-voltage winding, low-voltage winding, clock index ($0\text{–}11$) | Phase displacement angle ($\theta = -30^\circ \times \text{index}$), parallel compatibility check | Enforce even clock index for $\Delta\text{-}\Delta$ / $Y\text{-}Y$ and odd index for $\Delta\text{-}Y$ / $Y\text{-}\Delta$ |
| `fault_impedance` | `kVA`, `V_sec_LL`, `%Z`, optional `X/R` ratio and upstream `MVA_sc` | $I_{FLA}$, infinite-bus $I_{sc}$, source-limited $I_{sc}$, base impedance $Z_{\text{base}}$ | `%Z` bounded to $(0, 100]$; clearly label infinite-bus upper bound |
| `taps` | `V_nominal`, tap step (`±2.5%` / `±5%`), tap position, applied `V_in` | Effective turns ratio, actual no-load secondary $V_{L2}$ | Explicit warning when tap voltage exceeds nameplate insulation class |
| `open_delta` | Single-unit `kVA`, `V_LL` | Bank capacity ($1.732 \times \text{kVA}_{\text{unit}}$), closed-delta derate ($57.7\%$), per-unit utilization ($86.6\%$) | Flag unbalanced impedance and voltage regulation risks |
| `nec_450_ocp` | `I_pri_FLA`, `I_sec_FLA`, voltage class ($\le 1000\text{V}$ vs. $> 1000\text{V}$), protection scheme (`primary-only` vs. `primary-and-secondary`) | Maximum NEC Table 450.3(B)/(A) multiplier, raw amp ceiling, next standard OCPD size (NEC 240.6(A)) | Enforce Note 1 rounding rules; never allow rounding up where table forbids it |

---

## 3. Data Flow & Unit Discipline

1. **Internal SI Normalization:** Convert all user inputs to base Volts ($V$), Amperes ($A$), Volt-Amperes ($\text{VA}$), Ohms ($\Omega$), and Radians ($\text{rad}$) at the engine boundary.
2. **Explicit Precision:** Maintain IEEE 754 `float64` internally; format display values with explicit significant digits and engineering units (e.g., `kA`, `kVA`, `%Z`).
3. **Code Citations as Data:** Every NEC calculation returns both the numeric answer and the exact NEC section/table/note citation so learners can verify the rule directly.

---

## 4. Verification Strategy

- **Golden Test Vectors:** Validate engine outputs against published textbook problems (Chapman, Wildi) and standard nameplate examples (e.g., `75 kVA, 480V Δ → 208Y/120V, %Z = 4.5%`).
- **Dimensional Consistency Checks:** Assert $S_{\text{pri}} = S_{\text{sec}}$ for ideal transformations and $I_{L} / I_{\phi} = \sqrt{3}$ on every Delta winding.
- **Zero-Secret & Clean Git Policy:** Keep runtime credentials out of the repository and commit changes atomically one logical concern at a time.
