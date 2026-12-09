---
type: concept
status: budding
confidence: 3
tier: "Tier 1"
nec_ref: ""
created: 2026-12-08
updated: 2026-12-08
review_next: 2026-12-15
tags:
  - concept
  - theory/three-phase
  - theory/phasors
---

# Wye vs Delta Winding Relationships

> [!summary] Quick Field Rule
> **Wye splits voltage ($V_L = \sqrt{3}\,V_\phi$, $I_L = I_\phi$); Delta splits current ($V_L = V_\phi$, $I_L = \sqrt{3}\,I_\phi$).**

## Plain-English Explanation (Feynman Check)
- **Wye ($Y$ / Star):** One end of each of the three coils ties to a common star point (`X0` neutral). Measuring line-to-line crosses **two coils** spaced $120^\circ$ apart, whose vector sum is $\sqrt{3} \cdot V_\phi$ (not $2 \cdot V_\phi$). Because each outgoing line feeds straight from a single coil end, line current equals coil current ($I_L = I_\phi$).
- **Delta ($\Delta$):** The three coils connect head-to-tail in a closed triangle. Every line-to-line pair lands directly across **one single coil** ($V_L = V_\phi$). However, each outgoing line junction connects to **two coils** spaced $120^\circ$ apart, so line current is the vector difference of two coil currents: $I_L = \sqrt{3} \cdot I_\phi$.

```mermaid
flowchart LR
    subgraph WYE["Wye (Y): V_L = √3·V_φ, I_L = I_φ"]
        N(("X0 Neutral")) --- CA["Coil A (V_φ)"] --- LA["Line A (I_L = I_φ)"]
        N --- CB["Coil B (V_φ)"] --- LB["Line B (I_L = I_φ)"]
        N --- CC["Coil C (V_φ)"] --- LC["Line C (I_L = I_φ)"]
    end
    subgraph DELTA["Delta (Δ): V_L = V_φ, I_L = √3·I_φ"]
        H1(("H1 / Line A")) --- D1["Coil AB (V_φ = V_L)"] --- H2(("H2 / Line B"))
        H2 --- D2["Coil BC (V_φ = V_L)"] --- H3(("H3 / Line C"))
        H3 --- D3["Coil CA (V_φ = V_L)"] --- H1
    end
```

## Core Formulas & Standards
| Winding Topology | Line vs. Phase Voltage | Line vs. Phase Current | Key Structural Trait |
| :--- | :--- | :--- | :--- |
| **Wye ($Y$)** | $V_L = \sqrt{3} \cdot V_\phi$ | $I_L = I_\phi$ | Provides neutral (`X0`) for dual voltage (`208Y/120V`, `480Y/277V`) & solid grounding |
| **Delta ($\Delta$)** | $V_L = V_\phi$ | $I_L = \sqrt{3} \cdot I_\phi$ | Closed loop traps triplen (3rd, 9th, 15th) magnetizing harmonics |
| **Phase Shift Inside Bank** | $V_L$ leads $V_\phi$ by $30^\circ$ in Wye (ABC) | $I_L$ lags $I_\phi$ by $30^\circ$ in Delta (ABC) | Source of the $30^\circ$ shift in $\Delta\text{-}Y$ and $Y\text{-}\Delta$ transformers |

## Worked Example (Industrial Case)
- **Given:** `75 kVA`, `480V Δ → 208Y/120V` transformer (`I_L1 = 90.21 A`, `I_L2 = 208.18 A`).
- **Step-by-Step:**
  1. **Primary Delta ($\Delta$) Side:**
     - Coil voltage: $V_{\phi 1} = V_{L1} = 480\text{ V}$
     - Coil current: $I_{\phi 1} = \dfrac{I_{L1}}{\sqrt{3}} = \dfrac{90.21}{1.732} = 52.08\text{ A}$
  2. **Secondary Wye ($Y$) Side:**
     - Coil voltage: $V_{\phi 2} = \dfrac{V_{L2}}{\sqrt{3}} = \dfrac{208}{1.732} = 120.09\text{ V} \approx 120\text{ V}$
     - Coil current: $I_{\phi 2} = I_{L2} = 208.18\text{ A}$
- **Result & Sanity Check:** Verify per-coil power:
  - Primary coil: $480\text{ V} \times 52.08\text{ A} = 25.0\text{ kVA}$ ($\times 3 = 75\text{ kVA}$).
  - Secondary coil: $120.09\text{ V} \times 208.18\text{ A} = 25.0\text{ kVA}$ ($\times 3 = 75\text{ kVA}$).

## Common Pitfalls & Inspection Traps
> [!warning] Field / Exam Traps
> - **Swapping $\sqrt{3}$ on Delta coils:** A `480V` Delta winding has `480V` across each coil—not `277V`—and carries only $57.7\%$ ($1/\sqrt{3}$) of line current inside each coil.
> - **Assuming Wye has $2 \times V_\phi$ line-to-line:** Two `120V` legs on a 3-phase Wye give $120 \times \sqrt{3} = 208\text{ V}$, not `240V` (unlike single-phase $180^\circ$ split-phase).

## Active Recall Prompts
> [!question]- Q1: On a `480V` Delta primary drawing `90.2 A` line current, what are the voltage and current inside each individual primary coil?
> **Answer:** $V_\phi = 480\text{ V}$ and $I_\phi = 90.2 / \sqrt{3} = 52.1\text{ A}$.

> [!question]- Q2: Why does a `480Y/277V` Wye winding require lower coil insulation voltage than a `480V` Delta winding?
> **Answer:** Because each Wye coil only sees $V_\phi = 480 / \sqrt{3} = 277\text{ V}$ to neutral, whereas each Delta coil sees the full $480\text{ V}$ line-to-line voltage.

## Connections
- **MOC:** [[MOC - Tier 1 Fundamentals & Ratings]]
- **Related Concepts:** [[Three-Phase Apparent Power and Full-Load Current]], [[Turns Ratio vs Line Voltage Ratio]], [[Delta-Wye Step-Down Transformers]]
- **Sources:** [[Source - Core Textbooks and Field Handbooks]], [[Source - Diagram Prompt Library and Visual Conventions]]
- **Practice Drills:** [[Drill - 75 kVA Delta-Wye Nameplate, FLA, and Fault Current]]
