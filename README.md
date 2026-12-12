# Three-Phase Transformers — Interactive Reference & Learning Repository

[![CI](https://github.com/longdenjay00-sketch/transformers-three-phase/actions/workflows/ci.yml/badge.svg)](https://github.com/longdenjay00-sketch/transformers-three-phase/actions/workflows/ci.yml)
[![Deploy GitHub Pages](https://github.com/longdenjay00-sketch/transformers-three-phase/actions/workflows/deploy-pages.yml/badge.svg)](https://github.com/longdenjay00-sketch/transformers-three-phase/actions/workflows/deploy-pages.yml)
[![Live app](https://img.shields.io/badge/live%20app-GitHub%20Pages-2ea44f?logo=github)](https://longdenjay00-sketch.github.io/transformers-three-phase/)
![Node](https://img.shields.io/badge/node-20%20%7C%2022-339933?logo=node.js&logoColor=white)
![Vite](https://img.shields.io/badge/built%20with-Vite-646CFF?logo=vite&logoColor=white)
![Three.js](https://img.shields.io/badge/3D-Three.js-000000?logo=three.js&logoColor=white)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE)
[![Contributions welcome](https://img.shields.io/badge/contributions-welcome-brightgreen)](CONTRIBUTING.md)

> A structured, code-aligned learning repository and calculation reference for three-phase power and distribution transformers.

**Live app:** [longdenjay00-sketch.github.io/transformers-three-phase](https://longdenjay00-sketch.github.io/transformers-three-phase/)

---

## Overview

This repository serves as a living engineering reference, study guide, and specification base for an **interactive three-phase transformer reference and calculator**. It bridges electrical theory (winding configurations, phasor shifts, per-unit impedance, and fault calculations) with field installation practice (NEC Articles 450, 240, and 250).

### Learning Objectives

- Master line-to-line ($V_L$) vs. line-to-neutral ($V_\phi$) and line current ($I_L$) vs. phase current ($I_\phi$) relationships across **Delta ($\Delta$)** and **Wye ($Y$)** windings.
- Analyze the four primary three-phase connection topologies ($\Delta\text{-}Y$, $Y\text{-}\Delta$, $\Delta\text{-}\Delta$, $Y\text{-}Y$) plus **Open-Delta ($V\text{-}V$)** and **High-Leg Delta** banks.
- Interpret **IEC 60076 vector groups** (e.g., `Dyn11`, `Dd0`, `Yd1`) and IEEE/ANSI 30° phase displacement rules.
- Compute nameplate full-load current (FLC), bolted three-phase short-circuit current ($I_{sc}$), tap voltage adjustments, losses, and efficiency.
- Apply **NEC Article 450** overcurrent protection rules, **NEC 240.21(C)** secondary tap rules, and **NEC 250.30** grounding requirements for separately derived systems.

---

## Core Three-Phase Formulas

| Quantity | Formula | Notes |
| :--- | :--- | :--- |
| **Apparent Power (3-Phase)** | $S = \sqrt{3} \cdot V_L \cdot I_L$ | Units in VA; divide by $1000$ for kVA |
| **Full-Load Line Current** | $I_{FLA} = \dfrac{\text{kVA} \times 1000}{\sqrt{3} \cdot V_L}$ | Applies to primary or secondary using respective $V_L$ |
| **Wye ($Y$) Winding Relations** | $V_L = \sqrt{3} \cdot V_\phi, \quad I_L = I_\phi$ | Neutral point available for $V_{L-N}$ loads and grounding |
| **Delta ($\Delta$) Winding Relations** | $V_L = V_\phi, \quad I_L = \sqrt{3} \cdot I_\phi$ | Circulating path traps 3rd-order (triplen) harmonics |
| **Winding Turns Ratio** | $a = \dfrac{N_1}{N_2} = \dfrac{V_{\phi 1}}{V_{\phi 2}}$ | Line voltage ratio differs by $\sqrt{3}$ in $\Delta\text{-}Y$ and $Y\text{-}\Delta$ |
| **Bolted 3-Phase Fault Current** | $I_{sc} = \dfrac{I_{FLA}}{Z_{\text{pu}}} = \dfrac{I_{FLA} \times 100}{\%Z}$ | Infinite-bus upper-bound estimate at secondary terminals |
| **Open-Delta ($V\text{-}V$) Capacity** | $S_{\text{open}} = \dfrac{1}{\sqrt{3}} S_{\Delta\text{-}\Delta} \approx 0.577 \cdot S_{3\text{-unit}}$ | Each of the 2 units operates at $86.6\%$ ($\cos 30^\circ$) of nameplate kVA |

---

## Repository Map

| Document | Purpose |
| :--- | :--- |
| [ARCHITECTURE.md](ARCHITECTURE.md) | System structure, calculation engine boundaries, and content pipeline |
| [DESIGN.md](DESIGN.md) | Instructional design, phasor conventions, and interactive UX specification |
| [GLOSSARY_OF_TERMS.md](GLOSSARY_OF_TERMS.md) | Authoritative definitions for transformer theory, nameplates, and faults |
| [NEC_ARTICLES.md](NEC_ARTICLES.md) | Field reference for NEC Articles 450, 240, 250, 110, and 310 |
| [SOURCES.md](SOURCES.md) | Standards (NFPA, IEEE, IEC) and electrical engineering textbooks |
| [TXT_TO_IMAGE_PROMPTS_HEADLESS_LEARNING_DIAGRAMS.md](TXT_TO_IMAGE_PROMPTS_HEADLESS_LEARNING_DIAGRAMS.md) | Headless prompt templates for generating technical learning diagrams |
| [META-DATA.md](META-DATA.md) | Structured repository taxonomy, curriculum metadata, and versioning |
| [TAGS.md](TAGS.md) | Controlled tag registry for cross-referencing notes and Obsidian graphs |
| [MILESTONES.md](MILESTONES.md) | Development and curriculum roadmap |
| [CONTRIBUTING.md](CONTRIBUTING.md) | Contribution workflow, technical verification rules, and commit discipline |
| [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) | Community standards and electrical safety disclaimer |
| [SECURITY.md](SECURITY.md) | Supported versions and how to report a vulnerability privately |
| [CHANGELOG.md](CHANGELOG.md) | Chronological release log |
| [HOW_WE_BUILT_IT.md](HOW_WE_BUILT_IT.md) | End-to-end build playbook, engineering review, and repeatable blueprint |
| [vault/00_HOME.md](vault/00_HOME.md) | Standalone Obsidian Learning Vault (open `vault/` directly in Obsidian) |

---

## Safety Notice

All formulas, NEC summaries, and example calculations in this repository are for **educational and reference purposes only**. Always verify installations against the adopted edition of NFPA 70 (NEC), local Authority Having Jurisdiction (AHJ) amendments, and manufacturer nameplate documentation.

---

## Special Thanks

Special thanks to God, to **Gemini**, and special thanks to my two turtles Turbo and Sneaky and their mom Precious.

---

## License

The code is released under the [MIT License](LICENSE). The license does not replace the [Safety Notice](#safety-notice): verify all calculations against the current NEC and local codes.
