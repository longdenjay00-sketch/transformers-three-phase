ARCHITECTURE.md and DESIGN.md.                                                                                                                                                                                                                                              Files Committed                                                                                                                                                                                                                                                                 1. js/engine.js (95a5678) — Stateless calculation engine implementing all 6 modules: ratings, vectorGroup +                             checkParallelCompatibility, faultImpedance, taps, openDelta, and nec450Ocp (NEC Tables 450.3(B)/(A), Note 1 rounding rules, and         240.6(A) standard OCPD ratings).                                                                                                        2. styles.css (06d3882) — Zero-dependency responsive stylesheet with dark/light theme support, US/NEC phase conductor color tokens,     side-by-side primary/secondary telemetry cards, and SVG stage styling.                                                                  3. index.html (87e661a) — Interactive calculator shell (lowercase index.html so GitHub Pages and static HTTP servers auto-serve /)      with topology bar (Δ–Y, Y–Δ, Δ–Δ, Y–Y, Open-Δ, High-Leg Δ), commercial presets, nameplate inputs, pinned Primary/Secondary outputs,     and tabbed visualizers.                                                                                                                 4. js/app.js (7464700) — UI controller wiring live calculations to the SVG winding schematic (with polarity dots, grounded X0,          high-leg orange B-phase, and accessible stroke patterns), 12-hour IEC 60076 phasor clock + parallel checker, boundary warnings, and     click-to-trace substituted equations.                                                                                                                                                                                                                                           Verification & Git Sync                                                                                                                                                                                                                                                         • Math & Syntax: Passed node --check on js/engine.js and js/app.js plus golden test vectors (75 kVA 480V Δ → 208Y/120V, NEC 450.        3(B) 125%/250% rounding ceilings, Open-Delta 57.7% / 86.6% derating, High-Leg 208 V B–N, tap excitation, and vector-group               paralleling).                                                                                                                           • Branches Synced: HEAD switched to feature/api-request mid-session from outside this turn, so both feature/html,css,js and             feature/api-request were cleanly fast-forwarded and pushed to origin at 7464700 (with pre-existing unstaged/untracked workspace         files left untouched).                                                                                                                  • Run Locally: Open index.html directly offline or serve via python3 -m http.server 8080

# Changelog

All notable changes to `transformers-three-phase` are documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [Unreleased]

### Planned
- Pure stateless three-phase calculation engine (`ratings`, `vector_group`, `fault_impedance`, `taps`, `open_delta`, `nec_450_ocp`) with golden test suite (Milestone M2).
- Interactive phasor clock and topology calculator UI (Milestone M3).

---

## [0.1.0] - 2026-12-08

### Added
- `README.md`: Project overview, learning objectives, core three-phase transformer formulas, repository map, and safety notice.
- `META-DATA.md`: Structured YAML frontmatter, standards registry, voltage scope, and curriculum matrix.
- `TAGS.md`: Controlled hierarchical tag taxonomy (`#theory/*`, `#topology/*`, `#nec/*`, `#ieee/*`, `#practice/*`).
- `ARCHITECTURE.md`: System architecture, stateless calculation engine boundaries, SI normalization, and verification strategy.
- `DESIGN.md`: Pedagogical principles, phase color conventions, IEC phasor clock standards, and interactive calculator UX spec.
- `GLOSSARY_OF_TERMS.md`: Authoritative A–Z glossary covering winding topologies, vector groups, impedance, harmonics, taps, and SDS grounding.
- `NEC_ARTICLES.md`: Field reference for NEC Articles 450, 240.21(C), 250.30, 110, 310, and 408 with a worked 75 kVA example.
- `SOURCES.md`: Primary standards (NFPA 70, IEEE C57, IEC 60076-1, NETA) and power-systems textbook bibliography.
- `TXT_TO_IMAGE_PROMPTS_HEADLESS_LEARNING_DIAGRAMS.md`: Six headless text-to-image prompt templates for technical learning diagrams with QA checks.
- `MILESTONES.md`: Phased roadmap from M1 (Foundational Docs) through M5 (`v1.0.0` release).
- `CONTRIBUTING.md`: Atomic single-file Git commit workflow, technical verification rules, and PR checklist.
- `CODE_OF_CONDUCT.md`: Community participation standards and NFPA 70E electrical safety disclaimer.
- `CHANGELOG.md`: Release history log.
