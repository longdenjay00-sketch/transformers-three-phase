---
type: moc
tier: "Tier 2"
status: active
created: 2026-12-08
tags:
  - moc
  - topology/delta-wye
  - topology/open-delta
  - topology/high-leg-delta
---

# MOC — Tier 2 Winding Topologies

> [!info] Purpose
> Analyze the four standard three-phase connection topologies ($\Delta\text{-}Y$, $Y\text{-}\Delta$, $\Delta\text{-}\Delta$, $Y\text{-}Y$) alongside two high-risk field configurations: **Open-Delta ($V\text{-}V$)** and **High-Leg Delta (240/120V)**.

## Learning Objectives
- [ ] Select the right three-phase winding topology for commercial step-down, utility step-up, and industrial motor loads.
- [ ] Compute Open-Delta ($V\text{-}V$) bank capacity ($57.7\%$ of closed $\Delta\text{-}\Delta$; $86.6\%$ per-unit utilization) and explain the $30^\circ$ internal phase shift behind it.
- [ ] Identify High-Leg Delta conductor voltages ($120\text{V}, 208\text{V}, 240\text{V}$) and enforce NEC 110.15 / 408.3(E) orange B-phase marking rules.

## Core Concepts (`03_Concepts`)
1. [[Delta-Wye Step-Down Transformers]] — The commercial building workhorse (`480V Δ → 208Y/120V`), harmonic trapping, and grounded neutral derivation.
2. [[Wye-Delta, Delta-Delta, and Wye-Wye Topologies]] — Tradeoffs, single-unit continuity in $\Delta\text{-}\Delta$, neutral shift in $Y\text{-}Y$, and tertiary windings.
3. [[Open-Delta (V-V) Banks and Capacity Derating]] — Emergency two-unit operation, $1/\sqrt{3} = 57.7\%$ rule, and voltage regulation risks.
4. [[High-Leg Delta (240-120V) Systems and Safety]] — Center-tapped 240V Delta geometry, 208V stinger leg hazard, and NEC panelboard placement.

## Sources & Standards (`04_Sources`)
- [[Source - Core Textbooks and Field Handbooks]]
- [[Source - Diagram Prompt Library and Visual Conventions]]

## Practice Drills (`06_Practice`)
- [[Drill - Open-Delta Emergency Sizing and High-Leg Delta Traps]]
- [[Drill - 75 kVA Delta-Wye Nameplate, FLA, and Fault Current]]

## Next Progression
→ Advance to [[MOC - Tier 3 NEC Protection & Grounding]]

---
← [[00_HOME]]
