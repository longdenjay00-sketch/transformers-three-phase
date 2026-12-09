---
type: concept
status: budding
confidence: 3
tier: "Tier 2"
nec_ref: "NEC 240.4(F)"
created: 2026-12-08
updated: 2026-12-08
review_next: 2026-12-15
tags:
  - concept
  - topology/wye-delta
  - topology/delta-delta
  - topology/wye-wye
  - topology/zig-zag
---

# Wye-Delta, Delta-Delta, and Wye-Wye Topologies

> [!summary] Quick Field Rule
> Choose **$Y\text{-}\Delta$** for HV step-down/step-up, **$\Delta\text{-}\Delta$** for industrial motor banks needing single-unit continuity (Open-Delta fallback), and **$Y\text{-}Y$** only with a solid 4-wire primary neutral or a closed-Delta **tertiary winding**.

## Plain-English Explanation (Feynman Check)
- **Wye-Delta ($Y\text{-}\Delta$):** Used at utility transmission substations (stepping down high voltage where a Wye HV winding cuts coil insulation voltage by $1/\sqrt{3}$ and permits HV neutral grounding) or generator step-up (though $\Delta\text{-}Y$ is even more common for GSU). Exhibits a $30^\circ$ phase shift (`Yd1` / `Yd11`) and has no secondary neutral.
- **Delta-Delta ($\Delta\text{-}\Delta$):** Zero phase shift (`Dd0`). Ideal for balanced 3-wire industrial loads (`480V → 240V` motors). Big field perk: if one single-phase unit fails in a three-unit bank, the remaining two can keep running in **Open-Delta ($V\text{-}V$)** at $57.7\%$ capacity. Also the **only** 3-phase topology where NEC **240.4(F)** allows primary OCPD alone to protect 3-wire single-voltage secondary conductors.
- **Wye-Wye ($Y\text{-}Y$):** Zero phase shift (`Yy0`), dual neutrals available—**but hazardous if built without a zero-sequence path**. Without a solidly grounded 4-wire primary neutral or a **closed-Delta tertiary winding**, third-harmonic voltages distort the phase waveforms and unbalanced loads cause wild **neutral shift** (one phase sags while the other two swell).
- **Zig-Zag ($Z$):** Interconnected star winding used as a **grounding transformer** (to derive an artificial neutral on an ungrounded Delta system) or as a phase-shifting harmonic-canceling transformer.

## Core Formulas & Standards
| Topology | Phase Shift | Typical Vector Group | NEC 240.4(F) Primary Protects Sec Conductors? | Primary Use Case / Caution |
| :--- | :--- | :--- | :--- | :--- |
| **$Y\text{-}\Delta$** | $30^\circ$ | `Yd1`, `Yd11` | No (unless 3-wire? Wait: 240.4(F) applies ONLY to 2-wire 1-ph or 3-wire $\Delta\text{-}\Delta$) | HV step-down, motor-starting banks; secondary ungrounded unless corner-grounded or zig-zag grounded |
| **$\Delta\text{-}\Delta$** | $0^\circ$ | `Dd0` | **Yes** (3-wire, single-voltage $\Delta\text{-}\Delta$ only) | Industrial motor banks; can revert to Open-Delta ($57.7\%$) on single-unit failure |
| **$Y\text{-}Y$** | $0^\circ$ | `Yy0`, `YNyn0` | No | Utility 4-wire distribution; requires 4-wire grounded primary or Delta tertiary winding |
| **Zig-Zag** | $0^\circ$ / custom | `Zn0`, `Dz0` | N/A (grounding / specialty) | Derives neutral on Delta systems; cancels harmonics in multi-pulse VFD rectifiers |

## Worked Example (Industrial Case)
- **Given:** An industrial plant has a `300 kVA`, `480V Δ → 240V Δ` three-unit bank feeding 3-phase induction motors (no neutral loads).
- **Step-by-Step:**
  1. **Turns ratio:** $a = V_{\phi 1}/V_{\phi 2} = 480/240 = 2.00$ (equals line ratio).
  2. **Primary FLA:** $I_{L1} = \dfrac{300{,}000}{\sqrt{3} \times 480} = 360.8\text{ A}$ ($I_{\phi 1} = 208.3\text{ A}$).
  3. **Secondary FLA:** $I_{L2} = \dfrac{300{,}000}{\sqrt{3} \times 240} = 721.7\text{ A}$ ($I_{\phi 2} = 416.7\text{ A}$).
  4. **Contingency:** If Unit C fails, removing it leaves an Open-Delta bank rated at $300 \times 0.577 = 173.2\text{ kVA}$.
- **Result & Sanity Check:** Because it is a 3-wire, single-voltage $\Delta\text{-}\Delta$ bank, **NEC 240.4(F)** permits primary OCPD to protect secondary conductors (provided conductor ampacity $\ge$ primary OCPD rating $\times V_{L1}/V_{L2}$).

## Common Pitfalls & Inspection Traps
> [!warning] Field / Exam Traps
> - **Applying NEC 240.4(F) to $Y\text{-}\Delta$ or High-Leg Delta:** **240.4(F)** ONLY exempts 2-wire single-phase and **3-wire, single-voltage $\Delta\text{-}\Delta$** transformers. A 4-wire High-Leg Delta or $Y\text{-}\Delta$ requires secondary conductor protection under `240.21(C)`.
> - **Floating a $Y\text{-}Y$ primary neutral:** Leaving the primary star point ungrounded on a 3-limb/banked $Y\text{-}Y$ causes severe third-harmonic overvoltages and neutral shift under unbalanced loads.
> - **Paralleling `Dd0` ($0^\circ$) with `Dyn1` ($30^\circ$):** Causes a catastrophic dead short due to the $30^\circ$ angular displacement!

## Active Recall Prompts
> [!question]- Q1: What is the purpose of a closed-Delta **tertiary winding** inside a large $Y\text{-}Y$ power transformer?
> **Answer:** It provides a low-impedance circulating path for third-harmonic (triplen) magnetizing currents and stabilizes the neutral point against voltage shift during unbalanced line-to-neutral loads.

> [!question]- Q2: Which three-phase transformer topology is the only one where NEC 240.4(F) permits the primary OCPD to protect the secondary conductors?
> **Answer:** A **3-wire, single-voltage $\Delta\text{-}\Delta$** transformer (never $\Delta\text{-}Y$, $Y\text{-}\Delta$, or 4-wire High-Leg Delta).

## Connections
- **MOC:** [[MOC - Tier 2 Winding Topologies]]
- **Related Concepts:** [[Delta-Wye Step-Down Transformers]], [[Open-Delta (V-V) Banks and Capacity Derating]], [[High-Leg Delta (240-120V) Systems and Safety]], [[IEC 60076 Vector Groups and 30-Degree Phase Shift]]
- **Sources:** [[Source - NEC Articles 450, 240, and 250 Field Map]], [[Source - Core Textbooks and Field Handbooks]]
- **Practice Drills:** [[Drill - Open-Delta Emergency Sizing and High-Leg Delta Traps]]
