---
type: source
source_type: standard
status: active
tier: "Tier 3"
author: "NFPA"
location: "../NEC_ARTICLES.md"
created: 2026-12-08
tags:
  - source
  - nec/450
  - nec/450-3
  - nec/240-21c
  - nec/250-30
---

# Source — NEC Articles 450, 240, and 250 Field Map

## Metadata
- **Standard / Edition / Repo Path:** NFPA 70 (NEC 2020 & 2023 Editions) · Repository source: `../NEC_ARTICLES.md`
- **Scope:** Transformer overcurrent protection, secondary conductor tap rules, separately derived system grounding, clearances, and High-Leg identification.
- **Related MOC(s):** [[MOC - Tier 3 NEC Protection & Grounding]], [[MOC - Tier 2 Winding Topologies]]

## Summary (Own Words)
- **Article 450** protects the **transformer windings** and governs physical installation (ventilation, accessibility, disconnecting means, dry-type room ratings).
- **Article 240** protects the **conductors**—specifically `240.4(F)` and `240.21(C)` govern secondary runs on $\Delta\text{-}Y$ and 4-wire systems where primary breakers cannot reliably see secondary single-phase overloads.
- **Article 250.30** establishes the single-point neutral-to-ground bond (SBJ), enclosure bonding (SSBJ), and earth reference (GEC) for every separately derived isolation transformer.

## Key Anchors & Citations
1. **NEC Table 450.3(B) & 450.3(A):** OCP sizing multipliers ($\le 1000\text{V}$ and $> 1000\text{V}$) and Note 1 rounding boundaries.
2. **NEC 450.9, 450.10, 450.11, 450.13, 450.14, 450.21:** Ventilation, enclosure grounding, nameplate data, accessibility, lockable/in-sight disconnects, and $>112.5\text{ kVA}$ dry-type fire separation.
3. **NEC 240.4(F) & 240.21(C)(2)/(4)/(6):** Secondary conductor protection exemption (3-wire $\Delta\text{-}\Delta$ only) and 10 ft, 25 ft, and outside tap rules.
4. **NEC 250.30(A)(1)–(6), Table 250.102(C)(1), Table 250.66:** SBJ, SSBJ, and GEC sizing and single-bond rule.
5. **NEC 110.9, 110.14(C), 110.15, 110.26, 240.85, 310.16, 408.3(E):** AIC fault duty, termination temperatures, High-Leg orange B-phase marking, straight-rated breakers, and working space.

## Atomic Concepts Extracted (`03_Concepts`)
- [x] [[NEC 450.3 Overcurrent Protection Sizing]]
- [x] [[NEC 240.21(C) Secondary Conductor Tap Rules]]
- [x] [[NEC 250.30 Grounding Separately Derived Systems]]
- [x] [[High-Leg Delta (240-120V) Systems and Safety]]

## Follow-Up Drills (`06_Practice`)
- [[Drill - NEC 450.3(B), 240.21(C), and 250.30 Field Sizing]]
- [[Drill - Open-Delta Emergency Sizing and High-Leg Delta Traps]]

---
← [[00_HOME]]
