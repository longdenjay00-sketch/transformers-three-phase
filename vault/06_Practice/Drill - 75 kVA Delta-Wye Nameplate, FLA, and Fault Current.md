---
type: practice
tier: "Tier 1"
difficulty: medium
passed: false
attempts: 0
created: 2026-12-08
last_attempt: 2026-12-08
tags:
  - practice
  - theory/three-phase
  - theory/turns-ratio
  - practice/fault-current
---

# Drill — 75 kVA Delta-Wye Nameplate, FLA, and Fault Current

## Objective & Constraints
- **Target Skill:** Derive full-load line/phase values, physical turns ratio, bolted 3-phase fault current, and peak efficiency point from a standard commercial dry-type nameplate.
- **Mode:** Closed-book / Timed (`15 min`, basic scientific calculator only)
- **Related Concept(s):** [[Three-Phase Apparent Power and Full-Load Current]], [[Wye vs Delta Winding Relationships]], [[Turns Ratio vs Line Voltage Ratio]], [[Per-Unit Impedance, Bolted Fault Current, and Taps]], [[Triplen Harmonics, K-Factor, Losses, and Commissioning]]

## Prompts / Scenarios
You are commissioning a **`75 kVA`, `480V Δ → 208Y/120V`, `Dyn1`** dry-type transformer with nameplate **`%Z = 4.5%`**, no-load core loss **$P_c = 280\text{ W}$**, and full-load copper loss **$P_{cu,\text{fl}} = 1{,}120\text{ W}$**.

1. Calculate primary **line current ($I_{L1}$)**, primary **phase coil current ($I_{\phi 1}$)**, and primary **phase coil voltage ($V_{\phi 1}$)**.
2. Calculate secondary **line current ($I_{L2}$)**, secondary **phase coil current ($I_{\phi 2}$)**, and secondary **phase coil voltage ($V_{\phi 2}$)**.
3. Compute both the **terminal line voltage ratio** ($V_{L1}/V_{L2}$) and the **physical winding turns ratio** ($a = N_1/N_2$). What is the IEEE C57.12.00 pass/fail TTR band for $a$?
4. Estimate the **infinite-bus bolted 3-phase short-circuit current ($I_{sc}$)** at the secondary terminals and verify whether standard **`10 kAIC`** secondary panelboard breakers meet NEC 110.9.
5. At what load percentage (and kVA) does this transformer reach **maximum efficiency**?

## My Closed-Book Attempt
1. 
2. 
3. 
4. 
5. 

## Official Answer Key & Verification
> [!success]- Answer Key (reveal after attempting)
> 1. **Primary (480V Delta):**
>    - $I_{L1} = \dfrac{75{,}000}{\sqrt{3} \times 480} = \mathbf{90.21\text{ A}}$
>    - $I_{\phi 1} = \dfrac{90.21}{\sqrt{3}} = \mathbf{52.08\text{ A}}$
>    - $V_{\phi 1} = V_{L1} = \mathbf{480\text{ V}}$
> 2. **Secondary (208Y/120V Wye):**
>    - $I_{L2} = \dfrac{75{,}000}{\sqrt{3} \times 208} = \mathbf{208.18\text{ A}}$
>    - $I_{\phi 2} = I_{L2} = \mathbf{208.18\text{ A}}$
>    - $V_{\phi 2} = \dfrac{208}{\sqrt{3}} = \mathbf{120.09\text{ V}}$ ($\approx 120\text{ V}$)
> 3. **Ratios & TTR Band:**
>    - Terminal line ratio: $480 / 208 = \mathbf{2.308}$
>    - Winding turns ratio: $a = V_{\phi 1} / V_{\phi 2} = 480 / 120 = \mathbf{4.000}$
>    - IEEE C57.12.00 ($\pm 0.5\%$) pass band: **`3.980` to `4.020`**
> 4. **Fault Current & AIC Check:**
>    - $I_{sc} = \dfrac{208.18}{0.045} = \mathbf{4{,}626\text{ A}}$ (**`4.63 kA`**)
>    - **`10 kAIC` breakers PASS** (`10,000 A > 4,626 A`)
> 5. **Peak Efficiency Point ($P_{cu} = P_c$):**
>    - $x = \sqrt{\dfrac{280}{1{,}120}} = \sqrt{0.25} = \mathbf{0.50}$ (**`50%` load = `37.5 kVA`**)

## Mistake Log & Root Cause
| Date | Missed Item | Why I Missed It | Fix / Next Review |
| :--- | :--- | :--- | :--- |
| 2026-12-08 | — | First attempt pending | Run closed-book |

---
← [[00_HOME]]
