---
type: practice
tier: "Tier 2"
difficulty: medium
passed: false
attempts: 0
created: 2026-12-08
last_attempt: 2026-12-08
tags:
  - practice
  - topology/open-delta
  - topology/high-leg-delta
  - nec/110-26
---

# Drill — Open-Delta Emergency Sizing and High-Leg Delta Traps

## Objective & Constraints
- **Target Skill:** Calculate Open-Delta ($V\text{-}V$) bank capacity and unit sizing under emergency derating, and catch every High-Leg Delta (240/120V) safety and NEC violation.
- **Mode:** Closed-book / Timed (`15 min`)
- **Related Concept(s):** [[Open-Delta (V-V) Banks and Capacity Derating]], [[High-Leg Delta (240-120V) Systems and Safety]], [[Wye-Delta, Delta-Delta, and Wye-Wye Topologies]]

## Prompts / Scenarios
1. A plant operates three `75 kVA` single-phase transformers in a closed $\Delta\text{-}\Delta$ bank (`225 kVA` total). One transformer fails and is removed to run temporarily in **Open-Delta ($V\text{-}V$)**. What is the maximum safe 3-phase kVA capacity of the remaining two units, and what percentage of its own nameplate kVA can each remaining unit deliver?
2. You are specifying a brand-new **Open-Delta ($V\text{-}V$)** bank of two identical single-phase transformers to serve a balanced **`120 kVA`** 3-phase load. What minimum kVA rating must each transformer have, and what standard commercial single-phase size (`50`, `75`, `100 kVA`) should you order?
3. On a 4-wire **`240/120V` High-Leg Delta** service, list all six voltages (`A–B`, `B–C`, `C–A`, `A–N`, `B–N`, `C–N`), the NEC-mandated conductor identification color (`NEC 110.15`), and the mandated panelboard bus position (`NEC 408.3(E)`).
4. An apprentice installs a **2-pole, `120/240V` slash-rated** `30 A` breaker spanning Phases **B** and **C** in a `240/120V` High-Leg Delta panelboard to feed a `240V` compressor. Does this pass inspection? Cite the exact NEC rule and reason.

## My Closed-Book Attempt
1. 
2. 
3. 
4. 

## Official Answer Key & Verification
> [!success]- Answer Key (reveal after attempting)
> 1. **Emergency Open-Delta Capacity:**
>    - Closed $\Delta\text{-}\Delta$ = `225 kVA` → Open-Delta max = $225 \times 0.57735 = \mathbf{129.9\text{ kVA}}$ (check: $\sqrt{3} \times 75 = 129.9\text{ kVA}$).
>    - Each remaining unit delivers **$86.6\%$** ($\cos 30^\circ$) of its nameplate rating (`64.95 kVA` effective per unit), NOT `100%` (`150 kVA`).
> 2. **New Open-Delta Unit Sizing:**
>    - Minimum per unit: $\dfrac{120}{\sqrt{3}} = \mathbf{69.28\text{ kVA}}$.
>    - Order two standard **`75 kVA`** units (providing up to $1.732 \times 75 = 129.9\text{ kVA}$).
> 3. **High-Leg Delta Voltages & NEC Identification:**
>    - Line-to-line: `A–B = 240 V`, `B–C = 240 V`, `C–A = 240 V`.
>    - Line-to-neutral: `A–N = 120 V`, `C–N = 120 V`, **`B–N = 208 V`** ($120 \times \sqrt{3}$).
>    - Identification: Durable **Orange** (`NEC 110.15`).
>    - Panelboard placement: **B-Phase (Center Bus)** (`NEC 408.3(E)`).
> 4. **Slash-Rated Breaker Inspection Trap:**
>    - **FAILS inspection (`NEC 240.85`).** A `120/240V` slash-rated breaker is only permitted where line-to-ground voltage does not exceed the lower value (`120V`). Because Phase B sits at **`208V` to ground**, any breaker touching B-phase MUST be a **straight-rated `240V`** breaker!

## Mistake Log & Root Cause
| Date | Missed Item | Why I Missed It | Fix / Next Review |
| :--- | :--- | :--- | :--- |
| 2026-12-08 | — | First attempt pending | Run closed-book |

---
← [[00_HOME]]
