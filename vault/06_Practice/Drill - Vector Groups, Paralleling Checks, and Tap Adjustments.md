---
type: practice
tier: "Tier 4"
difficulty: hard
passed: false
attempts: 0
created: 2026-12-08
last_attempt: 2026-12-08
tags:
  - practice
  - theory/vector-groups
  - practice/taps
  - practice/commissioning
  - ieee/c57
---

# Drill — Vector Groups, Paralleling Checks, and Tap Adjustments

## Objective & Constraints
- **Target Skill:** Decode IEC/ANSI vector groups, catch unsafe paralleling proposals, compute DETC tap adjustments in the right direction, and diagnose a failing TTR commissioning report.
- **Mode:** Closed-book / Timed (`15 min`)
- **Related Concept(s):** [[IEC 60076 Vector Groups and 30-Degree Phase Shift]], [[Per-Unit Impedance, Bolted Fault Current, and Taps]], [[Triplen Harmonics, K-Factor, Losses, and Commissioning]]

## Prompts / Scenarios
1. Decode **`Dyn1`**, **`Dyn11`**, and **`Dd0`**: state HV winding, LV winding, whether neutral is brought out, exact LV phase angle relative to HV, and which one is the North American ANSI/IEEE C57.12.00 standard.
2. Approve or reject each proposed transformer paralleling pair (assuming identical voltage ratios and `ABC` phase sequence) and explain why:
   - **Pair A:** `Dyn1` (`%Z = 4.5%`) + `Dyn11` (`%Z = 4.5%`)
   - **Pair B:** `Dd0` (`%Z = 4.5%`) + `Yy0` (`%Z = 4.6%`)
   - **Pair C:** `Dyn1` (`%Z = 3.0%`) + `Dyn1` (`%Z = 5.5%`)
3. A newly energized `480V Δ → 208Y/120V` transformer sitting on its **`0%` nominal tap** measures **`456 V`** (`-5%`) on the incoming primary feeder and **`197.6 V`** L-L (`114 V` L-N) on the secondary. What exact safety procedure and DETC tap position (`+5%`, `+2.5%`, `-2.5%`, `-5%`) restore secondary voltage to `208Y/120V`?
4. During commissioning of a `480V Δ → 208Y/120V` transformer, your TTR test set (measuring winding turns ratio $a$) reports: **Phase A = `4.008`**, **Phase B = `4.004`**, **Phase C = `3.890`**. Should you energize this transformer? Cite the IEEE C57.12.00 tolerance and probable fault.

## My Closed-Book Attempt
1. 
2. 
3. 
4. 

## Official Answer Key & Verification
> [!success]- Answer Key (reveal after attempting)
> 1. **Vector Group Decoding:**
>    - **`Dyn1`:** Delta HV, Wye LV with neutral brought out, LV **lags** HV by $30^\circ$ ($-30^\circ$, 1 o'clock) — **North American ANSI/IEEE C57.12.00 standard**.
>    - **`Dyn11`:** Delta HV, Wye LV with neutral brought out, LV **leads** HV by $30^\circ$ ($+30^\circ$, 11 o'clock) — common **IEC** standard.
>    - **`Dd0`:** Delta HV, Delta LV, no neutral, **$0^\circ$** phase shift (12 o'clock).
> 2. **Paralleling Verdicts:**
>    - **Pair A (`Dyn1` + `Dyn11`):** **REJECT!** Opposite $30^\circ$ shifts create a **$60^\circ$ angular mismatch**, producing a massive dead short across the tie breaker.
>    - **Pair B (`Dd0` + `Yy0`):** **APPROVE!** Both have **$0^\circ$** displacement and `%Z` differs by only `2.2%` (well within `±7.5%`).
>    - **Pair C (`3.0%Z` + `5.5%Z`):** **REJECT!** Impedance differs far beyond `±7.5%`; the `3.0%Z` unit will hog load (`65%` vs. `35%`) and overheat long before the bank hits combined rated kVA.
> 3. **DETC Tap Adjustment:**
>    - **De-energize, lock out, tag out (LOTO), and verify zero energy** (never move a DETC hot!).
>    - Move primary tap links to **`-5%` (`456 V` tap)** — fewer primary turns lower turns ratio $a$, restoring secondary output to $208 \times (456 / 456) = \mathbf{208.0\text{ V}}$ (`120 V` L-N).
> 4. **TTR Commissioning Diagnosis:**
>    - **DO NOT ENERGIZE!** Nominal coil ratio is $a = 480 / 120 = 4.000$.
>    - IEEE C57.12.00 tolerance ($\pm 0.5\%$) is **`3.980` to `4.020`**.
>    - Phases A & B pass, but **Phase C (`3.890`, `-2.75%` error) FAILS**—indicating shorted primary turns or a miswired tap link on Phase C.

## Mistake Log & Root Cause
| Date | Missed Item | Why I Missed It | Fix / Next Review |
| :--- | :--- | :--- | :--- |
| 2026-12-08 | — | First attempt pending | Run closed-book |

---
← [[00_HOME]]
