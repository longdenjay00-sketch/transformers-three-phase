---
type: practice
tier: "Tier 3"
difficulty: hard
passed: false
attempts: 0
created: 2026-12-08
last_attempt: 2026-12-08
tags:
  - practice
  - nec/450-3
  - nec/240-21c
  - nec/250-30
---

# Drill — NEC 450.3(B), 240.21(C), and 250.30 Field Sizing

## Objective & Constraints
- **Target Skill:** Size primary/secondary OCPDs, 25-foot secondary tap conductors, and separately derived system grounding jumpers end-to-end without falling into rounding-up or double-bonding traps.
- **Mode:** Closed-book / Timed (`20 min`; NEC standard OCPD sizes from `240.6(A)`: `150, 175, 200, 225, 250, 300, 350, 400 A`)
- **Related Concept(s):** [[NEC 450.3 Overcurrent Protection Sizing]], [[NEC 240.21(C) Secondary Conductor Tap Rules]], [[NEC 250.30 Grounding Separately Derived Systems]]

## Prompts / Scenarios
You are designing an indoor installation for a **`112.5 kVA`, `480V Δ → 208Y/120V`** dry-type transformer feeding a **`400 A` main-breaker panelboard** located **20 ft away** in EMT raceway.

1. Compute primary FLA ($I_1$) and secondary FLA ($I_2$). What is the **maximum Primary-Only OCPD** permitted under **NEC Table 450.3(B)**?
2. Using the **Primary & Secondary Protection** row of **NEC Table 450.3(B)**, determine the **maximum secondary OCPD** AND the **maximum primary OCPD**. *(Watch the Note 1 rounding trap!)*
3. Because the secondary feeder is **20 ft** long in EMT, cite the exact **NEC 240.21(C)** rule that applies, compute the $1/3$ primary-reflected ampacity floor (using the maximum primary OCPD from Q2), and select compliant **copper secondary conductors** (`Table 310.16`, $75^\circ\text{C}$ column: `3/0 = 200 A`, `4/0 = 230 A`, `250 kcmil = 255 A`, `500 kcmil = 380 A`, `600 kcmil = 420 A`).
4. Assuming you run a single set of **`600 kcmil Cu`** secondary conductors and install the **SBJ inside the transformer at `X0`**, specify the exact copper size and NEC table for the **SBJ** and **GEC**, and state what MUST be done with the main bonding screw inside the `400 A` panelboard. *(Hint: Table `250.102(C)(1)` and Table `250.66` both map `>350–600 kcmil Cu` to `#1/0 AWG Cu`.)*
5. Does this `112.5 kVA` indoor dry-type unit require a fire-resistant transformer room under **NEC 450.21(B)**?

## My Closed-Book Attempt
1. 
2. 
3. 
4. 
5. 

## Official Answer Key & Verification
> [!success]- Answer Key (reveal after attempting)
> 1. **FLAs & Primary-Only Max OCPD:**
>    - $I_1 = \dfrac{112{,}500}{\sqrt{3} \times 480} = \mathbf{135.32\text{ A}}$
>    - $I_2 = \dfrac{112{,}500}{\sqrt{3} \times 208} = \mathbf{312.27\text{ A}}$
>    - Primary-Only max: $135.32 \times 1.25 = 169.15\text{ A}$ → Note 1 next higher standard per `240.6(A)` = **`175 A`**.
> 2. **Primary & Secondary Max OCPDs:**
>    - Secondary max: $312.27 \times 1.25 = 390.34\text{ A}$ → Note 1 next higher = **`400 A`**.
>    - Primary max: $135.32 \times 2.50 = \mathbf{338.30\text{ A}}$ → **NO rounding up on 250% column!** Next lower standard size = **`300 A`** max! *(Picking `350 A` violates Table 450.3(B)!)*
> 3. **20 ft Secondary Tap (`NEC 240.21(C)(6)` — 25 ft Rule):**
>    - $1/3$ reflected floor: $\dfrac{1}{3} \times 300\text{ A} \times \dfrac{480}{208} = \mathbf{230.8\text{ A}}$.
>    - Terminating single OCPD limit: `400 A` (no `240.4(B)` next-size-up allowed on tap conductors → `500 kcmil Cu` at `380 A` FAILS!).
>    - Compliant choice: single set of **`600 kcmil Cu` (`420 A`)** OR parallel **`2 × 3/0 AWG Cu` (`400 A`)** terminating directly into the single `400 A` main breaker.
> 4. **NEC 250.30 Grounding & Bonding (`600 kcmil Cu`):**
>    - **SBJ (`250.30(A)(1)`):** **`#1/0 AWG Cu`** per **Table 250.102(C)(1)** at `X0`.
>    - **GEC (`250.30(A)(5)`):** **`#1/0 AWG Cu`** per **Table 250.66**, landed at **`X0`** (the exact same point as the SBJ) to nearest structural steel / water pipe / electrode.
>    - **Panelboard Bonding Screw:** **REMOVE / DO NOT INSTALL**—keep panelboard neutral bus strictly isolated from the enclosure to avoid parallel neutral paths!
> 5. **NEC 450.21(B) Room Requirement:**
>    - **No.** `450.21(B)` applies strictly to indoor dry-type transformers rated **over `112.5 kVA`** (`> 112.5 kVA`). Standard `450.21(A)` clearances from combustibles still apply.

## Mistake Log & Root Cause
| Date | Missed Item | Why I Missed It | Fix / Next Review |
| :--- | :--- | :--- | :--- |
| 2026-12-08 | — | First attempt pending | Run closed-book |

---
← [[00_HOME]]
