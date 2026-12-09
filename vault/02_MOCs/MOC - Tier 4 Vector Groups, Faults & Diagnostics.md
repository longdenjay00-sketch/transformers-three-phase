---
type: moc
tier: "Tier 4"
status: active
created: 2026-12-08
tags:
  - moc
  - theory/vector-groups
  - theory/per-unit
  - theory/harmonics
  - practice/commissioning
---

# MOC — Tier 4 Vector Groups, Faults & Diagnostics

> [!info] Purpose
> Deepen mastery into engineering analysis, utility/industrial diagnostics, and field commissioning: **IEC 60076 vector groups**, **per-unit impedance ($\%Z$)**, **bolted fault duty**, **tap changers**, **harmonic heating**, and **NETA/IEEE C57 acceptance testing**.

## Learning Objectives
- [ ] Decode any IEC 60076 vector group (`Dyn1`, `Dyn11`, `Yd1`, `Dd0`, `Yy0`) onto a 12-hour phasor clock and verify safe paralleling conditions.
- [ ] Calculate infinite-bus bolted short-circuit current ($I_{sc} = I_{FLA} / Z_{\text{pu}}$), base impedance ($Z_{\text{base}}$), and tap-changer output shifts (`±2.5%` FCAN/FCBN).
- [ ] Diagnose triplen harmonic neutral overheating, select K-factor transformers (`K-4`, `K-13`, `K-20`), compute core/copper efficiency, and run TTR/Megger commissioning checks.

## Core Concepts (`03_Concepts`)
1. [[IEC 60076 Vector Groups and 30-Degree Phase Shift]] — 12-hour clock convention, ANSI `Dyn1` vs. IEC `Dyn11`, and the four mandatory paralleling conditions.
2. [[Per-Unit Impedance, Bolted Fault Current, and Taps]] — $\%Z$ meaning, infinite-bus $I_{sc}$ vs. AIC rating (NEC 110.9), DETC/OLTC tap math, and voltage regulation.
3. [[Triplen Harmonics, K-Factor, Losses, and Commissioning]] — Zero-sequence triplen addition in Wye neutrals, core vs. copper losses, max efficiency point, and TTR $\pm 0.5\%$ limits.

## Sources & Standards (`04_Sources`)
- [[Source - IEEE C57 and IEC 60076 Standards Index]]
- [[Source - Core Textbooks and Field Handbooks]] *(Glover/Overbye/Sarma, Harlow, IEEE Red/Buff Books)*
- [[Source - Diagram Prompt Library and Visual Conventions]]

## Practice Drills (`06_Practice`)
- [[Drill - Vector Groups, Paralleling Checks, and Tap Adjustments]]
- [[Drill - 75 kVA Delta-Wye Nameplate, FLA, and Fault Current]]

---
← [[00_HOME]]
