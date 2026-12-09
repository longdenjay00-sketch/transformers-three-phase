# Headless Text-to-Image Prompt Library — Learning Diagrams

Reproducible, headless prompt templates designed to generate crisp, textbook-grade electrical engineering illustrations for `transformers-three-phase`. Every prompt enforces high-contrast vector clarity, unambiguous polarity markings, and consistent color coding (see `DESIGN.md`).

---

## Global Style Directives

Prepend or append these parameters to every headless image generation job:

- **Visual Style:** Clean flat technical vector engineering diagram on a crisp off-white drafting background (`#F8FAFC`), crisp dark slate linework (`#0F172A`), sans-serif technical typography, ISO/IEEE schematic aesthetics, zero photorealistic clutter, zero lens flare, zero watermarks.
- **Aspect Ratio:** `16:9` (slides/web docs) or `4:3` (study flashcards).
- **Negative Prompt:** `blurry text, garbled labels, 3d render, messy sketch, neon glow, photorealistic background, misspelled electrical symbols, overlapping wires without jump arcs, watermark`.

---

## Prompt 01 — Delta-Wye (`Dyn1` / `Dyn11`) Winding & 30° Phasor Clock

**Target Concept:** Relationship between Delta primary (`480V`), Wye grounded secondary (`208Y/120V`), polarity dots, and the 30° angular displacement.

```text
Clean technical electrical engineering vector diagram, split-panel layout on off-white drafting paper (#F8FAFC).
Left panel: Three-phase Delta-Wye step-down transformer schematic (480V Delta primary to 208Y/120V Wye secondary). Left side shows closed equilateral Delta winding with terminals H1 (brown), H2 (orange), H3 (yellow) and polarity dots. Vertical laminated iron core lines in center. Right side shows Wye (star) winding with common neutral point X0 connected to green ground symbol and terminals X1 (black), X2 (red), X3 (blue), labeled 208V line-to-line and 120V line-to-neutral.
Right panel: Precision 12-hour IEC phasor clock diagram showing high-voltage phasor H1 pinned at 12 o'clock and low-voltage phasor X1 shifted by 30 degrees, clearly annotated "30 deg Phase Shift".
Crisp flat vector graphics, high-contrast sans-serif engineering labels, blueprint grid subtly faded in background.
```

---

## Prompt 02 — Open-Delta (`V-V`) Bank & 57.7% / 86.6% Derating

**Target Concept:** Visualizing how two single-phase transformers maintain three-phase voltage with reduced capacity when the third unit is removed.

```text
Clean flat technical vector engineering diagram on off-white background (#F8FAFC) comparing Closed-Delta vs Open-Delta (V-V) three-phase transformer banks.
Left side: Three-unit Closed-Delta triangle with three transformer coils labeled 100% Bank Capacity (3 x Unit kVA).
Right side: Two-unit Open-Delta "V" configuration with the third coil shown as a faded dashed outline labeled "Removed Unit", remaining two coils highlighted in bold blue and slate with clear callout boxes: "Bank Capacity = 57.7% of Closed Delta" and "Per-Unit Utilization = 86.6% (cos 30 deg)".
Minimalist IEEE textbook schematic style, crisp vector arrows, legible sans-serif typography, clean margin spacing.
```

---

## Prompt 03 — High-Leg Delta (240/120V with 208V Orange Stinger Leg)

**Target Concept:** Showing why Phase B measures 208V to ground while Phases A and C measure 120V to ground on a center-tapped Delta bank.

```text
Clean technical electrical engineering schematic on off-white background (#F8FAFC) illustrating a 3-phase 4-wire High-Leg Delta (240V/120V) transformer secondary.
Equilateral triangle of three windings: bottom winding between Phase A (black) and Phase C (blue) is center-tapped at midpoint N (white neutral connected to green ground symbol), with 120V labeled on each half and 240V across A-C.
Top apex labeled Phase B (High Leg / Wild Leg) rendered in bold safety orange (#F97316) with a vertical dashed measurement arrow down to Neutral N labeled "208V to Neutral (120 x sqrt(3)) — NEC 110.15 Orange Identification — NO 120V LOADS".
Crisp vector textbook style, clear geometric triangle proportions, sharp labels, high contrast.
```

---

## Prompt 04 — NEC 250.30 Separately Derived System Grounding

**Target Concept:** Exact placement of System Bonding Jumper (SBJ), Grounding Electrode Conductor (GEC), and Supply-Side Bonding Jumper (SSBJ) without creating parallel neutral paths.

```text
Clean architectural electrical riser diagram in flat vector style on off-white background (#F8FAFC) illustrating NEC 250.30 grounding for a three-phase 480V Delta to 208Y/120V Wye dry-type transformer.
Left: Transformer enclosure showing X0 neutral terminal bonded via a bold green-and-white jumper labeled "SBJ (250.30(A)(1))" to the enclosure ground bar, with a heavy copper line labeled "GEC (Table 250.66)" dropping down to a building steel I-beam and ground rod symbol.
Center: Metallic conduit run carrying X1, X2, X3, Neutral, and green SSBJ to a Main Distribution Panel on the right.
Right: Main panelboard showing Neutral bar strictly ISOLATED from Ground bar (annotated "Do NOT re-bond neutral downstream — prevents parallel paths").
Textbook electrical code illustration style, crisp color-coded conductors, unambiguous callout leaders.
```

---

## Prompt 05 — Three-Limb Magnetic Core & Flux Cancellation

**Target Concept:** Demonstrating how balanced three-phase fluxes ($\Phi_A + \Phi_B + \Phi_C = 0$) share a compact three-limb laminated core.

```text
Clean technical cutaway vector illustration of a three-phase three-limb laminated silicon-steel transformer core on off-white background (#F8FAFC).
Three vertical iron core legs wrapped with neat concentric copper primary (outer) and secondary (inner) windings for Phase A, Phase B, and Phase C.
Smooth color-coded directional magnetic flux flow lines inside the top and bottom yokes showing instantaneous flux vectors summing to zero (Phi_A + Phi_B + Phi_C = 0), accompanied by a small inset three-phase sine wave chart showing the 120-degree phase shift.
Precise isometric-flat hybrid engineering style, clean muted industrial palette (steel gray, copper amber, slate blue), zero photorealistic noise.
```

---

## Prompt 06 — Transformer Nameplate Anatomy & Tap Table

**Target Concept:** Teaching apprentices how to read a real 75 kVA dry-type nameplate (`%Z`, temp rise, kVA, tap table, vector diagram).

```text
Clean flat graphic design illustration of an industrial brushed-aluminum three-phase dry-type transformer nameplate mounted on a neutral drafting background (#F8FAFC), surrounded by numbered callout bubbles pointing to each key section:
(1) "75 kVA, 3-Phase, 60 Hz", (2) "HV: 480V Delta / LV: 208Y/120V", (3) "Impedance: 4.5% Z (Governs Fault Current)", (4) "Temp Rise: 115 deg C / Class 220 Insulation", (5) "Tap Table: 2x+2.5%, 4x-2.5% FCAN/FCBN", (6) "Vector & Connection Diagram (H1-H3, X0-X3)".
Sharp technical typography, structured layout, high legibility, clean vector callout lines.
```

---

## Post-Generation QA Checklist

Before committing any generated diagram asset into the repository:

1. Verify every terminal label (`H1/H2/H3`, `X0/X1/X2/X3`) and numeric value (`208V`, `120V`, `57.7%`, `86.6%`, `30°`) has zero AI-rendered gibberish.
2. Confirm Phase B High-Leg is unmistakably orange and Neutral (`X0`) is never double-bonded downstream in NEC 250.30 visuals.
3. Prefer deterministic SVG / Mermaid overlays for final typography whenever a diffusion model softens small engineering subscripts.
