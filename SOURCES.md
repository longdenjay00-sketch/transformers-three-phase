# Authoritative Sources & Technical References

All formulas, code citations, vector group rules, and engineering guidance in `transformers-three-phase` are anchored to the standards and primary textbooks listed below.

---

## 1. Electrical Codes & Standards

| Standard | Title | Scope in This Repository |
| :--- | :--- | :--- |
| **NFPA 70 (NEC)** | *National Electrical Code* (2020 & 2023 Editions) | Article 450 (transformer protection & installation), Article 240.21(C) (secondary tap rules), Article 250.30 (separately derived systems), Articles 110, 310, 408 |
| **IEEE C57.12.00** | *Standard for General Requirements for Liquid-Immersed Distribution, Power, and Regulating Transformers* | Standard polarity, angular displacement ($30^\circ$ HV-leads-LV rule), impedance tolerances, nameplate requirements, TTR $\pm 0.5\%$ limits |
| **IEEE C57.12.01** | *Standard for General Requirements for Dry-Type Distribution and Power Transformers* | Temperature rise classes ($80^\circ\text{C}/115^\circ\text{C}/150^\circ\text{C}$), insulation classes, dry-type ratings |
| **IEEE C57.12.90 / C57.12.91** | *Standard Test Code for Liquid-Immersed / Dry-Type Transformers* | Turns-ratio (TTR), polarity, phase-relation, no-load loss, load-loss, and short-circuit impedance test procedures |
| **IEEE C57.110** | *Recommended Practice for Establishing Liquid-Filled and Dry-Type Power and Distribution Transformer Capability When Supplying Nonsinusoidal Load Currents* | Harmonic loss factor ($F_{HL}$), K-factor derating, eddy-current heating |
| **IEC 60076-1** | *Power Transformers — Part 1: General* | International vector group clock-hour nomenclature (`Dyn11`, `Yd1`, `Dd0`, `Yy0`, `Dz0`) |
| **IEEE Std 141 (Red Book) / IEEE Std 242 (Buff Book)** | *Electric Power Distribution & Protection for Industrial Plants* | Per-unit short-circuit calculations, fault duty, and transformer protection coordination |
| **NETA ATS / MTS** | *Acceptance & Maintenance Testing Specifications for Electrical Power Equipment* | Field commissioning checklists (insulation resistance, winding resistance, TTR, dielectric absorption) |

---

## 2. Core Electrical Engineering Textbooks

1. **Stephen J. Chapman**, *Electric Machinery Fundamentals* (5th Ed., McGraw-Hill) — Ideal & real transformer equivalent circuits, per-unit impedance, three-phase transformer banks, Open-Delta analysis, and voltage regulation.
2. **Theodore Wildi**, *Electrical Machines, Drives, and Power Systems* (6th Ed., Pearson) — Intuitive phasor analysis, polarity testing, paralleling conditions, and industrial distribution transformer applications.
3. **J. Duncan Glover, Thomas J. Overbye, Mulukutla S. Sarma**, *Power System Analysis and Design* (6th/7th Ed., Cengage) — Symmetrical components, zero-sequence networks of three-phase transformers, and bolted fault calculations.
4. **James H. Harlow (Ed.)**, *Electric Power Transformer Engineering* (3rd Ed., CRC Press) — Deep core construction (3-limb vs. 5-limb vs. shell), tap changers (DETC/OLTC), inrush phenomena, and thermal modeling.

---

## 3. Trade & Field Handbooks

- **Mike Holt**, *Understanding the National Electrical Code* (Vol. 1 & Vol. 2) — Visual breakdowns of NEC 450.3(B), 240.21(C) tap conductors, and 250.30 separately derived system grounding.
- **Ugly's Electrical References** (Charles R. Miller, Jones & Bartlett Learning) — Quick-reference full-load current tables, conduit fill, and standard three-phase connection schematics.
- **Square D / Schneider Electric & Eaton** *Transformer Engineering Data & Selection Guides* — Real-world dry-type nameplate values ($\%Z$, $X/R$, weight, dimensions, sound levels, and K-factor specifications).

---

## Citation Policy for Contributors

- Never fabricate NEC table values or IEEE tolerances from memory; cite the exact standard and edition.
- When North American (IEEE/ANSI) and IEC conventions differ (e.g., `Dyn1` ANSI standard vs. `Dyn11` IEC common utility standard), explicitly note both conventions.
