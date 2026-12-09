---
type: concept
status: budding
confidence: 3
tier: "Tier 2"
nec_ref: "NEC 110.15, 408.3(E), 240.85"
created: 2026-12-08
updated: 2026-12-08
review_next: 2026-12-15
tags:
  - concept
  - topology/high-leg-delta
  - nec/110-26
  - theory/phasors
---

# High-Leg Delta (240-120V) Systems and Safety

> [!summary] Quick Field Rule
> In a 4-wire `240/120V` center-tapped Delta, grounding the midpoint of one `240V` winding gives `120V` to neutral on Phases **A** and **C**, leaving **Phase B (Orange, B-bus)** at **$208\text{ V}$ to ground/neutral**—never connect `120V` single-phase loads to the High Leg.

## Plain-English Explanation (Feynman Check)
- Older workshops and light-industrial sites often needed `240V` 3-phase for machine tools plus a bit of `120V` single-phase for lighting and outlets without buying a separate transformer.
- Electricians center-tapped one coil of a `240V` Delta (the "lighting pot," often larger kVA than the other two "power pots") and grounded its midpoint (`N`).
- Look at the geometry of an equilateral triangle with `240V` sides:
  - From the grounded midpoint `N` to the two adjacent corners (`A` and `C`) is half a side = **$120\text{ V}$**.
  - From the grounded midpoint `N` straight across to the opposite corner (**`B` — the High Leg / Wild Leg / Stinger Leg**) is the altitude of an equilateral triangle:
    $$V_{B\text{-}N} = \sqrt{240^2 - 120^2} = 120\sqrt{3} = 207.85\text{ V} \approx 208\text{ V}$$

```mermaid
flowchart TD
    B["Phase B — HIGH LEG (ORANGE)\n208V to Neutral / Ground\nNEC 110.15 & 408.3(E): Center B-Bus"]
    A["Phase A (Black)\n120V to N"]
    C["Phase C (Blue)\n120V to N"]
    N(("Grounded Neutral N\nCenter Tap of A–C Coil"))
    B ---|"240V"| A
    B ---|"240V"| C
    A ---|"120V"| N ---|"120V"| C
    B -.-|"208V (120 × √3) — NO 120V LOADS!"| N
```

## Core Formulas & Standards
| Measurement / Rule | Value / NEC Citation | Field Requirement |
| :--- | :--- | :--- |
| **Line-to-Line (`A-B`, `B-C`, `C-A`)** | `240 V` | Feeds 3-phase `240V` motors and 2-pole `240V` loads |
| **Phase A & C to Neutral (`A-N`, `C-N`)** | `120 V` | Safe for `120V` single-phase lighting & receptacles |
| **Phase B to Neutral (`B-N`, High Leg)** | `208 V` ($120\sqrt{3}$) | **NEVER** connect `120V` loads; destroys equipment instantly |
| **NEC 110.15 (Identification)** | Durable **Orange** finish or tagging | Required at every point where a neutral is present |
| **NEC 408.3(E) (Panelboard Bus)** | **B-Phase (Center Bus)** | Mandatory placement in panelboards/switchboards (note: utility meter sockets often place high leg on right-hand C-jaw!) |
| **NEC 240.85 (Breaker Rating)** | Full `240V` straight-rated breaker | **Never** use slash-rated `120/240V` breakers on the High Leg (`208V` to ground exceeds `120V` slash rating!) |

## Worked Example (Industrial Case)
- **Given:** You open an unfamiliar 3-phase, 4-wire `240V` panelboard to add a `20A` `120V` receptacle circuit.
- **Step-by-Step:**
  1. Meter every phase to neutral/ground BEFORE landing any breaker:
     - `A–N = 121 V`, `C–N = 120 V`, **`B–N = 208 V`**.
  2. Verify the B-phase conductor is marked **orange** (NEC 110.15) and occupies the **center B-bus** (NEC 408.3(E)).
  3. Land the `120V` single-pole breaker ONLY on an **A-phase** or **C-phase** bus stab—never on B-phase.
  4. If adding a 2-pole or 3-pole `240V` breaker that touches B-phase, verify it is **straight-rated `240V`** (not slash-rated `120/240V`) per **NEC 240.85**.
- **Result & Sanity Check:** Zero fried `120V` electronics, full NEC compliance.

## Common Pitfalls & Inspection Traps
> [!warning] Field / Exam Traps
> - **Using slash-rated `120/240V` breakers on High-Leg circuits:** A `120/240V` breaker is only tested to clear `120V` line-to-ground faults. Because the High Leg is `208V` to ground, NEC **240.85** requires **straight-rated `240V`** breakers for any circuit touching B-phase!
> - **Meter socket vs. panelboard mismatch:** Many utilities require the high leg on the **C-phase (right)** lug inside the meter base, which must then be rolled to the **B-phase (center)** bus at the service disconnect/panelboard per NEC 408.3(E).
> - **Unmarked high leg in old buildings:** Always test phase-to-neutral with a multimeter before assuming `120V`.

## Active Recall Prompts
> [!question]- Q1: What voltage do you measure from the High Leg to neutral on a `240/120V` center-tapped Delta, and why?
> **Answer:** **$208\text{ V}$** ($120 \times \sqrt{3} = 207.85\text{ V}$), which is the geometric altitude of the `240V` Delta triangle from the grounded midpoint of the opposite coil.

> [!question]- Q2: Why is a slash-rated `120/240V` 3-pole breaker prohibited on a High-Leg Delta panelboard?
> **Answer:** Per **NEC 240.85**, a slash-rated breaker can only be applied where line-to-ground voltage does not exceed the lower rating (`120V`). The High Leg sits at `208V` to ground, requiring a **straight-rated `240V`** breaker.

## Connections
- **MOC:** [[MOC - Tier 2 Winding Topologies]]
- **Related Concepts:** [[Wye-Delta, Delta-Delta, and Wye-Wye Topologies]], [[Open-Delta (V-V) Banks and Capacity Derating]], [[NEC 240.21(C) Secondary Conductor Tap Rules]]
- **Sources:** [[Source - NEC Articles 450, 240, and 250 Field Map]], [[Source - Diagram Prompt Library and Visual Conventions]]
- **Practice Drills:** [[Drill - Open-Delta Emergency Sizing and High-Leg Delta Traps]]
