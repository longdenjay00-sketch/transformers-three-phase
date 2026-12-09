---
type: concept
status: budding
confidence: 3
tier: "Tier 4"
nec_ref: "NEC 110.9, 110.10"
created: 2026-12-08
updated: 2026-12-08
review_next: 2026-12-15
tags:
  - concept
  - theory/per-unit
  - practice/fault-current
  - practice/taps
  - ieee/c57
---

# Per-Unit Impedance, Bolted Fault Current, and Taps

> [!summary] Quick Field Rule
> Nameplate impedance ($\%Z$) limits worst-case secondary short-circuit current to **$I_{sc} = \dfrac{I_{FLA} \times 100}{\%Z}$** (infinite-bus upper bound). Primary **DETC taps** adjust turns ratio (`±2.5%` steps) to compensate for high or low incoming utility voltage—**lower tap setting = fewer primary turns = higher secondary voltage**.

## Plain-English Explanation (Feynman Check)
- **What is $\%Z$ physically?** Bolt the secondary terminals into a dead short, then slowly crank up primary voltage until rated full-load current flows. If it takes `4.5%` of rated primary voltage to push `100%` FLA into a dead short, the transformer's impedance is **`4.5%Z`**.
- **Flip that around:** At `100%` applied primary voltage into a bolted secondary fault, current jumps to $\frac{100\%}{4.5\%} = 22.2\times I_{FLA}$! That single calculation gives the **infinite-bus bolted 3-phase fault current** used to verify downstream breaker **AIC ratings (NEC 110.9)**.
- **How do primary taps (`DETC` / `OLTC`) work?** Standard commercial dry-type transformers come with a **De-Energized Tap Changer (DETC)** on the primary winding—typically **`2 × +2.5%` FCAN** and **`4 × -2.5%` FCBN** (`+5%, +2.5%, 0%, -2.5%, -5%, -7.5%, -10%`).
  - Moving to a **negative tap** (`-5%`, i.e., `456V` tap on a `480V` primary) removes primary turns, lowering turns ratio $a = N_1/N_2$, which **boosts secondary voltage** back up when utility voltage sags!
  - Moving to a **positive tap** (`+5%`, `504V` tap) adds primary turns, raising $a$, which **bucks secondary voltage** down when utility voltage runs hot.

## Core Formulas & Standards
| Quantity | Formula | Field Meaning |
| :--- | :--- | :--- |
| **Per-Unit Impedance** | $Z_{\text{pu}} = \dfrac{\%Z}{100}$ | Dimensionless normalized impedance |
| **Base Impedance (Secondary)** | $Z_{\text{base}} = \dfrac{V_{L2}^2}{S_{\text{base}}}$ | Converts p.u. impedance to Ohms: $Z_\Omega = Z_{\text{pu}} \cdot Z_{\text{base}}$ |
| **Infinite-Bus Bolted Fault** | $I_{sc} = \dfrac{I_{FLA}}{Z_{\text{pu}}} = \dfrac{I_{FLA} \times 100}{\%Z}$ | Conservative upper bound at secondary lugs (ignores upstream utility impedance) |
| **Tap-Adjusted Secondary Voltage** | $V_{L2,\text{actual}} = V_{L2,\text{nom}} \cdot \dfrac{V_{L1,\text{applied}}}{V_{L1,\text{tap}}}$ | Match $V_{L1,\text{tap}}$ to measured incoming $V_{L1,\text{applied}}$ to hold nominal $V_{L2}$ |
| **Voltage Regulation ($\%VR$)** | $\%VR = \dfrac{V_{\text{no-load}} - V_{\text{full-load}}}{V_{\text{full-load}}} \times 100\%$ | Lower $\%Z$ = stiffer voltage, but **higher** fault current ($I_{sc}$) |

## Worked Example (Industrial Case)
- **Given:** `75 kVA`, `480V Δ → 208Y/120V`, **`%Z = 4.5%`**, `2 × +2.5% / 4 × -2.5%` primary DETC.
- **Step-by-Step:**
  1. **Secondary FLA:** $I_{FLA2} = \dfrac{75{,}000}{\sqrt{3} \times 208} = 208.18\text{ A}$.
  2. **Infinite-Bus Bolted Fault Current:**
     $$I_{sc} = \frac{208.18}{0.045} = 4{,}626\text{ A} \approx 4.63\text{ kA}$$
     *(Sanity check via Ohms: $Z_{\text{base}} = \frac{208^2}{75{,}000} = 0.5769\ \Omega \implies Z_\Omega = 0.045 \times 0.5769 = 0.02596\ \Omega \implies I_{sc} = \frac{120.09}{0.02596} = 4{,}626\text{ A}$!)*
  3. **NEC 110.9 AIC Check:** Standard `10 kAIC` secondary panelboard breakers (`10,000 A > 4,626 A`) are safely rated.
  4. **Tap Adjustment Scenario:** Incoming utility measures `456V` (`-5%` low) on nominal `0%` tap → secondary sags to $208 \times (456/480) = 197.6\text{ V}$. De-energize, lock out, and move DETC to **`-5%` (`456V` tap)** → secondary restores to $208 \times (456/456) = 208.0\text{ V}$!
- **Result & Sanity Check:** Always verify incoming voltage under normal load before finalizing DETC tap settings.

## Common Pitfalls & Inspection Traps
> [!warning] Field / Exam Traps
> - **Moving the DETC tap in the wrong direction:** Remember the rule: **set the tap label to match the measured incoming primary voltage** (if primary is `456V` = `-5%`, set tap to `-5%` to bring secondary UP to `208V`).
> - **Operating a DETC while energized:** DETC stands for **De-Energized** Tap Changer—switching under load causes an arc-flash explosion. Only an **OLTC** (On-Load Tap Changer) can shift under load.
> - **Ignoring `%Z` tolerance (`±7.5%` per IEEE C57.12.00):** When a calculated $I_{sc}$ sits close to a `10 kAIC` or `22 kAIC` breaker threshold (e.g., `9.6 kA`), account for actual nameplate $\%Z$ and utility impedance (or step up to the next AIC rating).

## Active Recall Prompts
> [!question]- Q1: A `500 kVA`, `480V Δ → 208Y/120V` transformer has `%Z = 5.0%`. Estimate the infinite-bus bolted 3-phase fault current and state whether `22 kAIC` secondary breakers are adequate.
> **Answer:** $I_{FLA2} = \frac{500{,}000}{\sqrt{3} \times 208} = 1{,}387.9\text{ A}$; $I_{sc} = \frac{1{,}387.9}{0.05} = 27{,}757\text{ A} \approx 27.8\text{ kA}$. **`22 kAIC` breakers are INADEQUATE**—you must either run a full impedance study (including utility + feeder impedance) or upgrade to **`35 kAIC` / `65 kAIC`** equipment per NEC 110.9!

> [!question]- Q2: Measured primary voltage is `492V` (`+2.5%` above `480V`), causing secondary lighting to run hot at `123V`. Which DETC tap should you select?
> **Answer:** Move the DETC to the **`+2.5%` (`492V`) tap** (more primary turns) to bring secondary voltage back down to `208Y/120V`.

## Connections
- **MOC:** [[MOC - Tier 4 Vector Groups, Faults & Diagnostics]]
- **Related Concepts:** [[Three-Phase Apparent Power and Full-Load Current]], [[IEC 60076 Vector Groups and 30-Degree Phase Shift]], [[Triplen Harmonics, K-Factor, Losses, and Commissioning]]
- **Sources:** [[Source - IEEE C57 and IEC 60076 Standards Index]], [[Source - NEC Articles 450, 240, and 250 Field Map]]
- **Practice Drills:** [[Drill - 75 kVA Delta-Wye Nameplate, FLA, and Fault Current]], [[Drill - Vector Groups, Paralleling Checks, and Tap Adjustments]]
