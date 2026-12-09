---
type: source
source_type: repo
status: active
tier: "Tier 2"
author: "transformers-three-phase"
location: "../TXT_TO_IMAGE_PROMPTS_HEADLESS_LEARNING_DIAGRAMS.md"
created: 2026-12-08
tags:
  - source
  - practice/diagrams
  - theory/phasors
---

# Source — Diagram Prompt Library and Visual Conventions

## Metadata
- **Standard / Edition / Repo Path:** `../DESIGN.md` & `../TXT_TO_IMAGE_PROMPTS_HEADLESS_LEARNING_DIAGRAMS.md`
- **Scope:** Reproducible headless diagram prompts, North American phase color codes, polarity dot standards, and IEC 12-hour phasor clock conventions.
- **Related MOC(s):** [[MOC - Tier 1 Fundamentals & Ratings]], [[MOC - Tier 2 Winding Topologies]], [[MOC - Tier 4 Vector Groups, Faults & Diagnostics]]

## Summary (Own Words)
- Keeps visual mental models consistent across text notes, Mermaid schematics, and generated images saved into `99_Assets/`.
- Always pair color with explicit phase labels (`A/B/C`, `H1-H3`, `X0-X3`) and line styles (solid/dashed/dotted) so diagrams remain readable on monochrome prints and for colorblind learners.

## Key Anchors & Citations
1. **208Y/120V Trade Colors (`DESIGN.md`):** Phase A = Black, Phase B = Red, Phase C = Blue, Neutral = White, Ground = Green.
2. **480Y/277V Trade Colors (`DESIGN.md`):** Phase A = Brown, Phase B = Orange, Phase C = Yellow, Neutral = Gray, Ground = Green.
3. **High-Leg Delta (`NEC 110.15 / 408.3(E)`):** Phase B (`208V` to ground) strictly **Orange** on center B-bus; A = Black (`120V`), C = Blue (`120V`).
4. **Phasor & Polarity Conventions:** CCW positive rotation (`A → B → C` at $0^\circ, -120^\circ, +120^\circ$); subtractive polarity dots (`H1` aligned with `X1`); HV pinned at 12 o'clock on IEC vector clock.
5. **Asset Workflow:** Render diagrams from `../TXT_TO_IMAGE_PROMPTS_HEADLESS_LEARNING_DIAGRAMS.md`, save verified PNG/SVGs into `99_Assets/`, and embed them into the corresponding `03_Concepts/` note using Obsidian image embeds.

## Atomic Concepts Extracted (`03_Concepts`)
- [x] [[Wye vs Delta Winding Relationships]]
- [x] [[Delta-Wye Step-Down Transformers]]
- [x] [[High-Leg Delta (240-120V) Systems and Safety]]
- [x] [[IEC 60076 Vector Groups and 30-Degree Phase Shift]]

## Follow-Up Drills (`06_Practice`)
- [[Drill - Vector Groups, Paralleling Checks, and Tap Adjustments]]

---
← [[00_HOME]]
