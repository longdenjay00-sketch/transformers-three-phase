---
type: dashboard
status: active
created: 2026-12-08
updated: 2026-12-08
tags:
  - dashboard
  - home
  - theory/three-phase
---

# Three-Phase Transformers — Obsidian Learning Vault

> *"There is a difference between knowing the path and walking the path."*

> [!summary] Operating Loop
> Capture field questions in `01_Inbox/`, distill atomic own-words explanations in `03_Concepts/`, organize progression in `02_MOCs/`, and prove mastery under closed-book exams in `06_Practice/`.

---

## Curriculum Maps of Content (`02_MOCs`)

1. [[MOC - Tier 1 Fundamentals & Ratings]] — Apparent power ($S$), FLA, Wye vs. Delta line/phase relations, turns ratio ($a$)
2. [[MOC - Tier 2 Winding Topologies]] — $\Delta\text{-}Y$, $Y\text{-}\Delta$, $\Delta\text{-}\Delta$, $Y\text{-}Y$, Open-Delta ($V\text{-}V$), and High-Leg Delta (240/120V)
3. [[MOC - Tier 3 NEC Protection & Grounding]] — NEC 450.3(B)/(A), 240.21(C) secondary taps, 250.30 separately derived systems, 110.15/110.26
4. [[MOC - Tier 4 Vector Groups, Faults & Diagnostics]] — IEC 60076 vector groups (`Dyn1`/`Dyn11`), $\%Z$ fault current, DETC/OLTC taps, harmonics, K-factor, TTR commissioning

---

## Quick Launch

- **Inbox Scratchpad:** [[Inbox - Capture Scratchpad]]
- **Today's Study Log:** [[2026-12-08]]
- **Code Anchor:** [[Source - NEC Articles 450, 240, and 250 Field Map]]
- **Standards Index:** [[Source - IEEE C57 and IEC 60076 Standards Index]]
- **Active Drills:**
  - [[Drill - 75 kVA Delta-Wye Nameplate, FLA, and Fault Current]]
  - [[Drill - Open-Delta Emergency Sizing and High-Leg Delta Traps]]
  - [[Drill - NEC 450.3(B), 240.21(C), and 250.30 Field Sizing]]
  - [[Drill - Vector Groups, Paralleling Checks, and Tap Adjustments]]

---

## Pocket Formula Card

| Quantity | Formula | Key Check |
| :--- | :--- | :--- |
| **3-Phase Apparent Power** | $S = \sqrt{3} \cdot V_L \cdot I_L$ | Units in VA; divide by $1000$ for kVA |
| **Full-Load Line Current** | $I_{FLA} = \dfrac{\text{kVA} \times 1000}{\sqrt{3} \cdot V_L}$ | Use primary $V_L$ for $I_1$, secondary $V_L$ for $I_2$ |
| **Wye ($Y$) Winding** | $V_L = \sqrt{3} \cdot V_\phi,\quad I_L = I_\phi$ | Neutral (`X0`) available for $V_{L-N}$ and grounding |
| **Delta ($\Delta$) Winding** | $V_L = V_\phi,\quad I_L = \sqrt{3} \cdot I_\phi$ | Traps triplen (3rd, 9th, 15th) harmonics |
| **Bolted 3-Phase Fault** | $I_{sc} = \dfrac{I_{FLA} \times 100}{\%Z}$ | Infinite-bus upper-bound estimate at secondary terminals |
| **Open-Delta Capacity** | $S_{\text{open}} = 0.577 \cdot S_{\Delta\text{-}\Delta} = 1.732 \cdot \text{kVA}_{\text{unit}}$ | Each unit runs at $86.6\%$ ($\cos 30^\circ$) rating |

---

## Vault Architecture

| Folder | Role | Graph Color |
| :--- | :--- | :--- |
| `01_Inbox/` | Fast capture & unsorted field questions (default new-note folder) | Uncolored |
| `02_MOCs/` | Tiered curriculum navigation hubs | Red |
| `03_Concepts/` | Atomic Feynman-style concept notes | Green |
| `04_Sources/` | NEC, IEEE C57, IEC 60076, textbooks, and diagram prompt sources | Yellow |
| `05_Daily/` | Daily study logs (`YYYY-MM-DD`) | Blue |
| `06_Practice/` | Closed-book calculation drills, code lookups, mistake logs | Purple |
| `90_Templates/` | Core Obsidian note templates | Excluded |
| `99_Assets/` | Rendered diagrams, nameplate photos, PDFs | Excluded |

---

## Live Vault Queries *(Native Obsidian Search)*

### Inbox Triage (`01_Inbox`)
```query
path:"01_Inbox"
```

### Concepts Still at `seedling` Maturity
```query
path:"03_Concepts" "status: seedling"
```

### Concepts at `budding` (Ready for Closed-Book Verification)
```query
path:"03_Concepts" "status: budding"
```

### Drills Not Yet Passed
```query
path:"06_Practice" "passed: false"
```

---

## Maturity & Confidence Scale

- **Lifecycle:** `seedling` (first draft) → `budding` (linked + worked example) → `evergreen` (passed closed-book recall)
- **Confidence (`1–5`):**
  1. First exposure; cannot explain without notes
  2. Understand while reading; shaky from memory
  3. Can derive core rule; miss NEC notes or edge cases
  4. Can teach cleanly and spot inspection/commissioning traps
  5. Automatic recall under exam or jobsite pressure
