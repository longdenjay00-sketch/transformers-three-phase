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
  - theory/turns-ratio
  - theory/three-phase
  - practice/commissioning
---

# Turns Ratio vs Line Voltage Ratio

> [!summary] Quick Field Rule
> The physical **winding turns ratio** $a = N_1/N_2$ ALWAYS equals the **phase-to-phase coil voltage ratio** $V_{\phi 1}/V_{\phi 2}$—it only equals the terminal line ratio $V_{L1}/V_{L2}$ in like-to-like banks ($\Delta\text{-}\Delta$, $Y\text{-}Y$).

## Plain-English Explanation (Feynman Check)
- Magnetic flux links one primary **coil** to one secondary **coil** on the same core leg. Faraday's law therefore governs **coil voltages**, never directly line terminals:
  $$a = \frac{N_1}{N_2} = \frac{V_{\phi 1}}{V_{\phi 2}} = \frac{I_{\phi 2}}{I_{\phi 1}}$$
- When both sides share the same topology ($\Delta\text{-}\Delta$ or $Y\text{-}Y$), the $\sqrt{3}$ factors cancel out, so line voltage ratio equals turns ratio.
- When topologies cross ($\Delta\text{-}Y$ or $Y\text{-}\Delta$), only **one** side multiplies its coil voltage by $\sqrt{3}$. The terminal line voltage ratio shifts by $\sqrt{3}$ relative to the physical coil turns ratio—a crucial detail when running a **TTR (Transformer Turns Ratio)** commissioning test.

## Core Formulas & Standards
| Topology | Winding Turns Ratio ($a = V_{\phi 1}/V_{\phi 2}$) | Line Voltage Ratio ($V_{L1}/V_{L2}$) | Ratio Relation |
| :--- | :--- | :--- | :--- |
| **$\Delta\text{-}\Delta$** | $V_{L1} / V_{L2}$ | $a$ | $V_{L1}/V_{L2} = a$ |
| **$Y\text{-}Y$** | $(V_{L1}/\sqrt{3}) / (V_{L2}/\sqrt{3})$ | $a$ | $V_{L1}/V_{L2} = a$ |
| **$\Delta\text{-}Y$** | $V_{L1} / (V_{L2}/\sqrt{3})$ | $a / \sqrt{3}$ | $a = \sqrt{3} \cdot (V_{L1}/V_{L2})$ |
| **$Y\text{-}\Delta$** | $(V_{L1}/\sqrt{3}) / V_{L2}$ | $\sqrt{3} \cdot a$ | $a = (V_{L1}/V_{L2}) / \sqrt{3}$ |

## Worked Example (Industrial Case)
- **Given:** Standard commercial `480V Δ → 208Y/120V` transformer undergoing a TTR acceptance test (IEEE C57.12.00 tolerance: $\pm 0.5\%$).
- **Step-by-Step:**
  1. **Terminal line-to-line ratio:** $\dfrac{V_{L1}}{V_{L2}} = \dfrac{480}{208} = 2.3077$.
  2. **Physical coil turns ratio ($a$):** Primary coil sees $480\text{ V}$; secondary coil sees $120\text{ V}$.
     $$a = \frac{V_{\phi 1}}{V_{\phi 2}} = \frac{480}{120} = 4.000$$
  3. **Verify formula:** $\dfrac{a}{\sqrt{3}} = \dfrac{4.000}{1.73205} = 2.3094 \approx \dfrac{480}{208}$ (note exact $120 \times \sqrt{3} = 207.85\text{ V}$, rounded to `208V` nominal).
- **Result & Sanity Check:** On a 3-phase TTR test set configured for `Dyn1`, the expected **coil turns ratio** is `4.000` (acceptable pass band: `3.980` to `4.020`), NOT `2.308`.

## Common Pitfalls & Inspection Traps
> [!warning] Field / Exam Traps
> - **Misreading a TTR tester on $\Delta\text{-}Y$ units:** Expecting `2.31` instead of `4.00` makes a healthy transformer look wildly out of tolerance during commissioning.
> - **Comparing single-phase nameplate ratings to bank ratings:** Three single-phase `480V → 120V` (`4:1`) units wired $\Delta\text{-}Y$ deliver `208Y/120V` line-to-line—not `120V` line-to-line.

## Active Recall Prompts
> [!question]- Q1: What is the physical turns ratio $a = N_1/N_2$ of a `13.8 kV Δ → 480Y/277V` transformer?
> **Answer:** $V_{\phi 1} = 13{,}800\text{ V}$ and $V_{\phi 2} = 277.13\text{ V}$, so $a = 13{,}800 / 277.13 = 49.80$ (whereas the line-to-line ratio is $13{,}800 / 480 = 28.75$).

> [!question]- Q2: What is the IEEE C57.12.00 pass/fail tolerance for a no-load TTR test?
> **Answer:** Within **$\pm 0.5\%$** of the nameplate voltage ratio on all tap positions.

## Connections
- **MOC:** [[MOC - Tier 1 Fundamentals & Ratings]]
- **Related Concepts:** [[Wye vs Delta Winding Relationships]], [[Delta-Wye Step-Down Transformers]], [[Triplen Harmonics, K-Factor, Losses, and Commissioning]]
- **Sources:** [[Source - IEEE C57 and IEC 60076 Standards Index]], [[Source - Core Textbooks and Field Handbooks]]
- **Practice Drills:** [[Drill - 75 kVA Delta-Wye Nameplate, FLA, and Fault Current]]
