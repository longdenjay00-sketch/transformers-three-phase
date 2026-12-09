# Instructional & Interactive Design Specification

This document establishes the pedagogical model, visual standards, electrical schematic conventions, and interactive UX guidelines for `transformers-three-phase`.

---

## 1. Pedagogical Principles

1. **Physical Intuition Before Algebra:** Present magnetic flux coupling, winding polarity dots (`H1/X1`), and phasor geometry before raw formula tables.
2. **Progressive Disclosure:** Layer every topic into three scannable levels:
   - **Quick Field Rule:** Immediate answer or nameplate lookup (e.g., `I_FLA = kVA × 1000 / (1.732 × V_L)`).
   - **Worked Example:** Concrete industrial case (e.g., `75 kVA, 480V Δ → 208Y/120V`).
   - **Deep Theory & Code Notes:** Zero-sequence impedance, triplen harmonic circulation, and NEC footnotes.
3. **Side-by-Side Primary & Secondary Visibility:** Learners frequently confuse line vs. phase values on the Delta side versus the Wye side. Every calculator view must pin Primary (`H1-H2-H3`) and Secondary (`X0-X1-X2-X3`) quantities side by side.

---

## 2. Visual & Phase Color Standards

To keep diagrams immediately recognizable for North American field electricians while remaining colorblind-accessible (paired with text labels `A/B/C` and line patterns):

| Conductor / Role | 208Y/120V System | 480Y/277V System | High-Leg Delta (240/120V) | Accessible Pattern |
| :--- | :--- | :--- | :--- | :--- |
| **Phase A (`H1`/`X1`)** | Black (`#1E293B`) | Brown (`#78350F`) | Black (`#1E293B`) | Solid + label `A` |
| **Phase B (`H2`/`X2`)** | Red (`#DC2626`) | Orange (`#EA580C`) | **Orange (`#F97316`, High Leg 208V to N)** | Dashed + label `B` |
| **Phase C (`H3`/`X3`)** | Blue (`#2563EB`) | Yellow (`#CA8A04`) | Blue (`#2563EB`) | Dotted + label `C` |
| **Neutral (`X0`)** | White (`#E2E8F0` / dark stroke) | Gray (`#64748B`) | White (`#E2E8F0` / dark stroke) | Double-line + label `N` |
| **Equipment Ground / GEC** | Green (`#16A34A`) | Green (`#16A34A`) | Green (`#16A34A`) | Ground symbol `⏚` |

> **NEC Note:** Only the High-Leg conductor (NEC 110.15 / 408.3(E) — orange or durable tagging), grounded neutral (white/gray — NEC 200.6), and equipment grounding conductor (green/bare — NEC 250.119) are strictly color-mandated by the NEC. Phase A/B/C colors above follow widespread US trade convention.

---

## 3. Phasor & Schematic Conventions

- **Reference Rotation:** Counter-clockwise (CCW) positive phase rotation; positive sequence `A → B → C` spaced at $120^\circ$ ($0^\circ, -120^\circ, +120^\circ$).
- **Polarity Dots:** Every winding diagram must mark subtractive polarity dots (`H1` aligned with `X1`) consistent with IEEE C57.12.00 for standard distribution transformers above 200 kVA / high-voltage classes.
- **IEC Clock-Hour Overlay:** Overlay the 12-hour clock face when illustrating vector groups:
  - High-voltage line-to-neutral reference phasor pinned to **12 o'clock ($0^\circ$)**.
  - Low-voltage corresponding phasor points to the clock hour (e.g., **11 o'clock** = $+30^\circ$ leading for `Dyn11`; **1 o'clock** = $-30^\circ$ lagging for `Dyn1` / ANSI standard).

---

## 4. Interactive Calculator Layout (Target UX)

```text
+-------------------------------------------------------------------+
| [Topology: Δ-Y | Y-Δ | Δ-Δ | Y-Y | Open-Δ | High-Leg Δ]           |
+-----------------------------+-------------------------------------+
| INPUTS                      | LIVE RESULTS (Primary | Secondary)  |
|  - Rated kVA                |  - V_L / V_φ   (Volts)              |
|  - Primary V_L (H)          |  - I_L / I_φ   (Amps)               |
|  - Secondary V_L (X)        |  - Turns Ratio (a = V_φ1 / V_φ2)    |
|  - Impedance (%Z)           |  - Bolted I_sc (kA)                 |
|  - Tap Position (±2.5%)     |  - NEC 450.3(B) Max OCPD (Amps)     |
+-----------------------------+-------------------------------------+
| VISUALIZER: [Winding Schematic] | [Phasor Clock] | [Step-by-Step] |
+-------------------------------------------------------------------+
```

### Interaction Guardrails

- **Instant Formula Trace:** Clicking any calculated output reveals the substituted equation with live numbers and unit cancellations.
- **Boundary Warnings:** Highlight unsafe or non-standard inputs inline (e.g., paralleling `Dyn1` with `Dyn11`, exceeding Open-Delta 57.7% bank capacity, or applying 120V loads to the 208V high leg).
- **Offline-First & Terminal-Friendly:** Every interactive calculation must have a parity CLI representation so learners on Termux, SSH, or air-gapped job sites get identical answers.
