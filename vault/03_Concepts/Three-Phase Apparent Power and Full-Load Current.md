---
type: concept
status: budding
confidence: 3
tier: "Tier 1"
nec_ref: "NEC 450.11"
created: 2026-12-08
updated: 2026-12-08
review_next: 2026-12-15
tags:
  - concept
  - theory/three-phase
  - practice/calculator
---

# Three-Phase Apparent Power and Full-Load Current

> [!summary] Quick Field Rule
> Transformers are rated in **kVA** (never kW) because heat comes from voltage (core loss) and current ($I^2R$ copper loss) regardless of load power factor; get line FLA on either side via $I_{FLA} = \dfrac{\text{kVA} \times 1000}{\sqrt{3} \cdot V_L}$.

## Plain-English Explanation (Feynman Check)
- A transformer does not know whether your load has a power factor of `1.0` (resistive heaters) or `0.7` (lightly loaded induction motors). Its iron core heats up with applied **voltage** ($V$), and its copper/aluminum windings heat up with **current** ($I^2R$).
- Because thermal stress depends strictly on the product $V \times I$ (apparent power $S$), every transformer nameplate is stamped in **kVA**.
- In a balanced three-phase system, total apparent power is the sum of three identical phase coils ($S = 3 \cdot V_\phi \cdot I_\phi$). Converting to line-to-line measurements ($V_L, I_L$) introduces $\sqrt{3} \approx 1.732$, giving $S = \sqrt{3} \cdot V_L \cdot I_L$ for **both** Wye and Delta banks.

## Core Formulas & Standards
| Quantity | Formula | Field Meaning |
| :--- | :--- | :--- |
| **3-Phase Apparent Power** | $S = \sqrt{3} \cdot V_L \cdot I_L = 3 \cdot V_\phi \cdot I_\phi$ | Total VA capacity; divide by $1000$ for kVA |
| **Full-Load Amperes (FLA)** | $I_{FLA} = \dfrac{\text{kVA} \times 1000}{\sqrt{3} \cdot V_L}$ | Rated line current at 100% nameplate load |
| **Real Power Delivered** | $P = S \cdot \cos\theta = \text{kVA} \cdot \text{PF}$ | Useful kW decreases as power factor drops |
| **Ideal Power Balance** | $S_{\text{pri}} = S_{\text{sec}} \implies V_{L1} I_{L1} = V_{L2} I_{L2}$ | Stepping voltage down steps line current up proportionally |

## Worked Example (Industrial Case)
- **Given:** `75 kVA`, `480V Δ → 208Y/120V` dry-type distribution transformer.
- **Step-by-Step:**
  1. **Primary Line FLA ($480\text{ V}$):**
     $$I_{L1} = \frac{75{,}000}{\sqrt{3} \times 480} = \frac{75{,}000}{831.38} = 90.21\text{ A}$$
  2. **Secondary Line FLA ($208\text{ V}$):**
     $$I_{L2} = \frac{75{,}000}{\sqrt{3} \times 208} = \frac{75{,}000}{360.27} = 208.18\text{ A}$$
- **Result & Sanity Check:** Ratio check: $\frac{I_{L2}}{I_{L1}} = \frac{208.18}{90.21} = 2.308$, matching $\frac{V_{L1}}{V_{L2}} = \frac{480}{208} = 2.308$. Handy jobsite rule of thumb: at `480V` 3-phase, $I \approx 1.2\text{ A/kVA}$; at `208V` 3-phase, $I \approx 2.78\text{ A/kVA}$.

## Common Pitfalls & Inspection Traps
> [!warning] Field / Exam Traps
> - **Forgetting $\sqrt{3}$:** Dividing $\text{VA}$ by $V_L$ alone gives the single-phase current, overestimating 3-phase FLA by $73.2\%$ and grossly oversizing breakers and conductors.
> - **Using $V_{L-N}$ ($120\text{ V}$) with $\sqrt{3}$:** Always plug **line-to-line** voltage (`208V`, `480V`) into $\sqrt{3} \cdot V_L$. If using phase voltage ($120\text{ V}$), divide by $3 \cdot V_\phi$ instead ($75{,}000 / (3 \times 120) = 208.3\text{ A}$).
> - **Confusing kW with kVA:** A `60 kW` load at `0.75 PF` draws `80 kVA` and will overload a `75 kVA` transformer.

## Active Recall Prompts
> [!question]- Q1: Why are transformers rated in kVA instead of kW?
> **Answer:** Because insulation/core losses depend on applied voltage ($V$) and winding losses depend on current ($I^2R$), making thermal limits independent of load power factor ($\cos\theta$).

> [!question]- Q2: What is the secondary FLA of a `150 kVA`, `480V → 208Y/120V` transformer?
> **Answer:** $I_{L2} = \frac{150{,}000}{\sqrt{3} \times 208} = 416.36\text{ A}$ (exactly double the `75 kVA` unit's `208.2 A`).

## Connections
- **MOC:** [[MOC - Tier 1 Fundamentals & Ratings]]
- **Related Concepts:** [[Wye vs Delta Winding Relationships]], [[Turns Ratio vs Line Voltage Ratio]], [[NEC 450.3 Overcurrent Protection Sizing]]
- **Sources:** [[Source - Core Textbooks and Field Handbooks]]
- **Practice Drills:** [[Drill - 75 kVA Delta-Wye Nameplate, FLA, and Fault Current]]
