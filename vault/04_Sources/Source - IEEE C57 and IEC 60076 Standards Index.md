---
type: source
source_type: standard
status: active
tier: "Tier 4"
author: "IEEE / IEC / NETA"
location: "../SOURCES.md"
created: 2026-12-08
tags:
  - source
  - ieee/c57
  - theory/vector-groups
  - practice/commissioning
---

# Source — IEEE C57 and IEC 60076 Standards Index

## Metadata
- **Standard / Edition / Repo Path:** IEEE C57 Series, IEC 60076-1, IEEE Red/Buff Books, NETA ATS/MTS · Repository source: `../SOURCES.md`
- **Scope:** Manufacturing tolerances, polarity, angular displacement, dry-type temperature classes, harmonic K-factor derating, fault-duty studies, and acceptance testing.
- **Related MOC(s):** [[MOC - Tier 4 Vector Groups, Faults & Diagnostics]], [[MOC - Tier 1 Fundamentals & Ratings]]

## Summary (Own Words)
- North American transformers follow **IEEE C57** (HV leads LV by $30^\circ$ = `Dyn1`/`Yd1`, subtractive polarity above 200 kVA/HV classes, $\pm 0.5\%$ TTR tolerance, $\pm 7.5\%$ impedance tolerance).
- International equipment follows **IEC 60076-1** clock-hour notation (commonly `Dyn11`, where LV leads HV by $30^\circ$). Always compare both conventions before paralleling or commissioning mixed-origin gear.

## Key Anchors & Citations
1. **IEEE C57.12.00:** Liquid-immersed general requirements—standard polarity, $30^\circ$ HV-leads-LV rule, `%Z` tolerance ($\pm 7.5\%$), TTR tolerance ($\pm 0.5\%$).
2. **IEEE C57.12.01:** Dry-type distribution requirements—$80^\circ\text{C} / 115^\circ\text{C} / 150^\circ\text{C}$ temperature rise classes above $40^\circ\text{C}$ ambient.
3. **IEEE C57.12.90 / C57.12.91:** Standardized test procedures for TTR, polarity, phase-relation, core/copper loss, and short-circuit impedance.
4. **IEEE C57.110:** Harmonic loss factor ($F_{HL}$) and K-factor rating (`K-1`, `K-4`, `K-13`, `K-20`) for non-linear loads.
5. **IEC 60076-1:** International clock-hour vector group standard (`Dyn11`, `Dyn1`, `Yd1`, `Dd0`, `Yy0`, `Dz0`).
6. **IEEE Std 141 (Red Book) & Std 242 (Buff Book):** Per-unit short-circuit calculations and industrial protection coordination.
7. **NETA ATS / MTS:** Acceptance and maintenance testing protocols (Megger, DAR/PI, TTR, winding resistance).

## Atomic Concepts Extracted (`03_Concepts`)
- [x] [[IEC 60076 Vector Groups and 30-Degree Phase Shift]]
- [x] [[Per-Unit Impedance, Bolted Fault Current, and Taps]]
- [x] [[Triplen Harmonics, K-Factor, Losses, and Commissioning]]
- [x] [[Turns Ratio vs Line Voltage Ratio]]

## Follow-Up Drills (`06_Practice`)
- [[Drill - Vector Groups, Paralleling Checks, and Tap Adjustments]]
- [[Drill - 75 kVA Delta-Wye Nameplate, FLA, and Fault Current]]

---
← [[00_HOME]]
