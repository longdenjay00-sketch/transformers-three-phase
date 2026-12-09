---
type: concept
status: budding
confidence: 3
tier: "Tier 2"
nec_ref: "NEC 250.30, 240.4(F), 450.3(B)"
created: 2026-12-08
updated: 2026-12-08
review_next: 2026-12-15
tags:
  - concept
  - topology/delta-wye
  - theory/harmonics
  - nec/250-30
---

# Delta-Wye Step-Down Transformers

> [!summary] Quick Field Rule
> **Delta-Wye ($\Delta\text{-}Y$) is the commercial building standard** (`480V Δ → 208Y/120V`): the Wye secondary derives a solidly grounded neutral for dual-voltage loads, while the Delta primary traps triplen harmonics and stabilizes neutral voltage under unbalanced loads.

## Plain-English Explanation (Feynman Check)
- Commercial facilities bring in `480V` 3-wire feeders (`H1-H2-H3`) and need both `208V` 3-phase (HVAC, kitchen equipment, motors) and `120V` single-phase (receptacles, lighting).
- Wiring the secondary in **Wye** creates a center star point (`X0`) that is solidly bonded to earth under **NEC 250.30**, giving `120V` from any phase (`X1/X2/X3`) to `X0` and `208V` between phases.
- Wiring the primary in **Delta** does two invisible engineering favors:
  1. **Triplen harmonic trap:** 3rd, 9th, and 15th harmonics from computers/LED drivers are in-phase (zero-sequence). They induce circulating current inside the closed Delta loop instead of escaping upstream into the utility feeder.
  2. **Unbalanced load stability:** Heavy single-phase load on `X1-X0` reflects directly across one Delta primary coil (`H1-H3`) without shifting the secondary neutral point.

```mermaid
flowchart LR
    PRI["480V 3-Wire Feeder (H1, H2, H3)"] --> D["Delta Primary (Δ)\nV_φ = 480V\nTraps Triplen Harmonics"]
    D -. "Magnetic Core\n30° Phase Shift (Dyn1)" .-> Y["Wye Secondary (Y)\nV_L = 208V, V_φ = 120V\nNeutral X0 Grounded"]
    Y --> PANEL["208Y/120V 4-Wire Panel\nSBJ + GEC per NEC 250.30\nSecondary OCPD per 240.21(C)"]
```

## Core Formulas & Standards
| Aspect | Rule / Spec | Field Meaning |
| :--- | :--- | :--- |
| **Standard US Vector Group** | `Dyn1` (ANSI/IEEE C57.12.00) | HV leads LV by $30^\circ$ (LV at 1 o'clock) |
| **Common IEC Vector Group** | `Dyn11` (IEC 60076-1) | LV leads HV by $30^\circ$ (LV at 11 o'clock) |
| **Separately Derived System** | **Yes** (NEC 250.30) | Secondary `X0` is galvanically isolated from primary; requires SBJ + GEC |
| **Secondary Conductor OCP** | **Mandatory on secondary** (NEC 240.4(F)) | Primary breaker does **not** protect 4-wire secondary conductors |

## Worked Example (Industrial Case)
- **Given:** Commercial tenant fit-out fed by a `75 kVA`, `480V Δ → 208Y/120V` dry-type transformer supplying a `225 A` main-breaker panelboard.
- **Step-by-Step:**
  1. **Primary (`480V Δ`):** $I_{L1} = 90.2\text{ A}$, $I_{\phi 1} = 52.1\text{ A}$, $V_{\phi 1} = 480\text{ V}$.
  2. **Secondary (`208Y/120V`):** $I_{L2} = I_{\phi 2} = 208.2\text{ A}$, $V_{\phi 2} = 120\text{ V}$.
  3. **Protection & Grounding:** Primary breaker up to `225 A` (250% max with secondary protection) or `125 A` (125% primary-only rule, still requiring the `225 A` secondary main per 240.21(C)); install one SBJ + GEC at `X0` per 250.30.
- **Result & Sanity Check:** Phase coloring per trade convention: Primary `480V` = Brown / Orange / Yellow; Secondary `208Y/120V` = Black / Red / Blue + White neutral + Green EGC.

## Common Pitfalls & Inspection Traps
> [!warning] Field / Exam Traps
> - **Relying on primary-only OCPD to protect secondary conductors:** Violates **NEC 240.4(F)**; a 4-wire $\Delta\text{-}Y$ secondary MUST have secondary OCPD sized to conductor ampacity under `240.21(C)`.
> - **Double-bonding neutral `X0`:** Bonding `X0` inside the transformer AND again at the main panelboard violates **NEC 250.30(A)(1)** and creates objectionable parallel neutral current on conduit/steel.
> - **Back-feeding a $\Delta\text{-}Y$ step-down unit as a $Y\text{-}\Delta$ step-up without checking manufacturer rules:** Can cause inrush, neutral-grounding issues, and non-compliant fault paths unless specifically listed for reverse feed.

## Active Recall Prompts
> [!question]- Q1: Why does a $\Delta\text{-}Y$ transformer handle unbalanced 120V single-phase loads far better than a $Y\text{-}Y$ transformer?
> **Answer:** Because the closed Delta primary supplies compensating ampere-turns directly across the loaded leg and circulates zero-sequence currents internally, keeping the secondary neutral point (`X0`) stiff and centered.

> [!question]- Q2: Does a `480V Δ → 208Y/120V` transformer create a Separately Derived System under NEC 250.30?
> **Answer:** Yes—there is no direct electrical connection (including any solidly connected grounded neutral) between primary and secondary conductors.

## Connections
- **MOC:** [[MOC - Tier 2 Winding Topologies]]
- **Related Concepts:** [[Wye vs Delta Winding Relationships]], [[NEC 240.21(C) Secondary Conductor Tap Rules]], [[NEC 250.30 Grounding Separately Derived Systems]], [[IEC 60076 Vector Groups and 30-Degree Phase Shift]]
- **Sources:** [[Source - NEC Articles 450, 240, and 250 Field Map]], [[Source - Diagram Prompt Library and Visual Conventions]]
- **Practice Drills:** [[Drill - 75 kVA Delta-Wye Nameplate, FLA, and Fault Current]], [[Drill - NEC 450.3(B), 240.21(C), and 250.30 Field Sizing]]
