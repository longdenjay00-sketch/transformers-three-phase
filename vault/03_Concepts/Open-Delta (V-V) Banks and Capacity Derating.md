---
type: concept
status: budding
confidence: 3
tier: "Tier 2"
nec_ref: ""
created: 2026-12-08
updated: 2026-12-08
review_next: 2026-12-15
tags:
  - concept
  - topology/open-delta
  - theory/three-phase
  - theory/phasors
---

# Open-Delta (V-V) Banks and Capacity Derating

> [!summary] Quick Field Rule
> Removing one transformer from a 3-unit $\Delta\text{-}\Delta$ bank leaves an **Open-Delta ($V\text{-}V$)** bank that delivers only **$57.7\%$ ($1/\sqrt{3}$)** of the closed-delta capacity—NOT $66.7\%$—because each remaining unit is derated to **$86.6\%$ ($\cos 30^\circ$)** of its nameplate kVA.

## Plain-English Explanation (Feynman Check)
- A closed $\Delta\text{-}\Delta$ bank needs three single-phase transformers (`A-B`, `B-C`, `C-A`). Even if you remove the third unit (`C-A`), Kirchhoff's Voltage Law guarantees that the vector sum of `V_AB` and `V_BC` still produces the exact missing third line-to-line voltage `V_CA` across the open corner!
- **Why isn't capacity $2/3 = 66.7\%$?** In a closed Delta, coil current is smaller than line current ($I_\phi = I_L / \sqrt{3}$). Once the third unit is gone, the two remaining coils are forced to carry **full line current** ($I_\phi = I_L$).
- Even at unity load power factor ($\text{PF} = 1.0$), the line currents lag/lead the coil voltages by **$30^\circ$** inside the two remaining units (one operates at $\cos 30^\circ = 0.866$ leading, the other at $0.866$ lagging). Each unit can only push $86.6\%$ of its rated real power before hitting its thermal current limit:
  $$S_{\text{open}} = 2 \times (0.866 \cdot \text{kVA}_{\text{unit}}) = \sqrt{3} \cdot \text{kVA}_{\text{unit}} = \frac{1}{\sqrt{3}} \cdot (3 \cdot \text{kVA}_{\text{unit}}) \approx 0.577 \cdot S_{\Delta\text{-}\Delta}$$

## Core Formulas & Standards
| Quantity | Formula | Value / Ratio |
| :--- | :--- | :--- |
| **Open-Delta vs. Closed-Delta Capacity** | $S_{\text{open}} = \dfrac{1}{\sqrt{3}} \cdot S_{\Delta\text{-}\Delta}$ | **$57.7\%$** of original 3-unit bank |
| **Open-Delta from Single-Unit kVA** | $S_{\text{open}} = \sqrt{3} \cdot \text{kVA}_{\text{unit}} = 2 \times 0.866 \cdot \text{kVA}_{\text{unit}}$ | **$1.732 \times$** one unit's kVA |
| **Per-Unit Utilization Factor** | $\dfrac{S_{\text{open}}}{2 \cdot \text{kVA}_{\text{unit}}} = \cos 30^\circ$ | **$86.6\%$** of the two units' combined nameplate |
| **Minimum Unit Size for Target Load** | $\text{kVA}_{\text{unit}} \ge \dfrac{S_{\text{load}}}{\sqrt{3}} = 0.5774 \cdot S_{\text{load}}$ | Size each of the 2 units to at least $57.7\%$ of total 3-phase kVA |

## Worked Example (Industrial Case)
- **Given:** Three `50 kVA` single-phase transformers (`150 kVA` closed $\Delta\text{-}\Delta$, `480V → 240V`). Unit 3 fails during a night shift; plant needs to keep running on an emergency Open-Delta bank.
- **Step-by-Step:**
  1. **Original closed-delta capacity:** $3 \times 50 = 150\text{ kVA}$.
  2. **Emergency Open-Delta capacity:**
     $$S_{\text{open}} = 0.5774 \times 150 = 86.6\text{ kVA}$$
     *(Cross-check: $2 \times 50 \times 0.866 = 86.6\text{ kVA}$, and $\sqrt{3} \times 50 = 86.6\text{ kVA}$.)*
  3. **Max safe secondary line current at `240V`:**
     $$I_{L2,\text{max}} = \frac{86{,}600}{\sqrt{3} \times 240} = 208.3\text{ A}$$
     *(Check single-unit current limit: each `50 kVA / 240 V` coil is rated $50{,}000 / 240 = 208.3\text{ A}$! Because $I_\phi = I_L$ in Open-Delta, line current hits the coil limit right at `86.6 kVA`.)*
- **Result & Sanity Check:** Load must be shed below `86.6 kVA` (`208 A` at `240V`) until the third `50 kVA` unit is replaced.

## Common Pitfalls & Inspection Traps
> [!warning] Field / Exam Traps
> - **The $66.7\%$ trap:** Assuming 2 out of 3 transformers = $66.7\%$ capacity (`100 kVA` in the example above) overloads both remaining units by $15.5\%$ (`240.6 A` on a `208.3 A` coil) and risks burning out the entire bank.
> - **Voltage unbalance on the open leg:** Because the third phase has no dedicated winding, its impedance path passes through both remaining units in series, causing asymmetric voltage drop under heavy inductive motor loads.
> - **Confusing $57.7\%$ and $86.6\%$:**
>   - **$57.7\%$** compares Open-Delta to the **3-unit closed Delta** ($1/\sqrt{3}$).
>   - **$86.6\%$** compares Open-Delta to the **2 remaining units' summed kVA** ($\sqrt{3}/2 = \cos 30^\circ$).

## Active Recall Prompts
> [!question]- Q1: You need to supply a `100 kVA` balanced 3-phase load using an Open-Delta ($V\text{-}V$) bank of two identical transformers. What minimum kVA rating must each unit have?
> **Answer:** $\text{kVA}_{\text{unit}} = 100 / \sqrt{3} = 57.74\text{ kVA}$ → select two standard **`75 kVA`** units (delivering up to $1.732 \times 75 = 129.9\text{ kVA}$).

> [!question]- Q2: Physically, why does each unit in an Open-Delta bank only deliver $86.6\%$ of its nameplate kVA?
> **Answer:** With the third unit missing, each remaining coil must carry full line current ($I_L$), which is phase-shifted by $\pm 30^\circ$ relative to the coil voltage ($\cos 30^\circ = 0.866$).

## Connections
- **MOC:** [[MOC - Tier 2 Winding Topologies]]
- **Related Concepts:** [[Wye-Delta, Delta-Delta, and Wye-Wye Topologies]], [[Wye vs Delta Winding Relationships]], [[High-Leg Delta (240-120V) Systems and Safety]]
- **Sources:** [[Source - Core Textbooks and Field Handbooks]], [[Source - Diagram Prompt Library and Visual Conventions]]
- **Practice Drills:** [[Drill - Open-Delta Emergency Sizing and High-Leg Delta Traps]]
