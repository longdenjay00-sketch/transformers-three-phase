# Project Milestones & Roadmap

Phased delivery plan for evolving `transformers-three-phase` from a foundational engineering knowledge base into a fully tested interactive calculator and field study lab.

---

## Milestone M1 — Foundational Documentation & Reference Base (`v0.1.0`)

**Status:** In Progress (Active)

- [x] Establish repository overview and core three-phase formula reference (`README.md`)
- [x] Define structured repository metadata and controlled tag taxonomy (`META-DATA.md`, `TAGS.md`)
- [x] Specify system architecture and pedagogical UX conventions (`ARCHITECTURE.md`, `DESIGN.md`)
- [x] Author engineering glossary, NEC field reference, and bibliography (`GLOSSARY_OF_TERMS.md`, `NEC_ARTICLES.md`, `SOURCES.md`)
- [x] Publish headless learning diagram prompt templates (`TXT_TO_IMAGE_PROMPTS_HEADLESS_LEARNING_DIAGRAMS.md`)
- [x] Add governance, roadmap, and release tracking (`MILESTONES.md`, `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `CHANGELOG.md`)

---

## Milestone M2 — Pure Calculation Engine & Golden Test Suite (`v0.2.0`)

**Status:** Planned

- [ ] Implement stateless solver modules for `ratings`, `vector_group`, `fault_impedance`, `taps`, `open_delta`, and `nec_450_ocp`
- [ ] Enforce strict SI normalization, input boundary validation, and inline NEC/IEEE rule citations
- [ ] Verify against golden textbook test vectors (Chapman, Wildi, and standard 45–500 kVA commercial nameplates)
- [ ] Deliver zero-dependency CLI wrapper + UNIX manpage for offline Termux / Linux field lookup

---

## Milestone M3 — Interactive Web Calculator & Phasor Visualizer (`v0.3.0`)

**Status:** Planned

- [ ] Build side-by-side Primary (`H1-H3`) vs. Secondary (`X0-X3`) topology calculator
- [ ] Render interactive 12-hour IEC phasor clock and live winding schematic synced to vector group selection
- [ ] Add tap-changer voltage shift simulator (`±2.5%` / `±5%` FCAN/FCBN) and bolted fault-current estimator
- [ ] Include clickable formula traces showing step-by-step substituted values and unit cancellations

---

## Milestone M4 — Active-Recall Drills & Troubleshooting Lab (`v0.4.0`)

**Status:** Planned

- [ ] Add graded practice problems covering kVA sizing, Open-Delta emergencies, High-Leg Delta hazards, and NEC 450.3(B) / 240.21(C) / 250.30 sizing
- [ ] Create commissioning & field fault scenarios (wrong vector group paralleling, lost neutral, tap mismatch, harmonic neutral overheating)
- [ ] Generate and QA visual learning diagrams from `TXT_TO_IMAGE_PROMPTS_HEADLESS_LEARNING_DIAGRAMS.md`

---

## Milestone M5 — Packaging & Offline Distribution (`v1.0.0`)

**Status:** Planned

- [ ] Package static offline web bundle and Obsidian-ready vault export
- [ ] Complete end-to-end NEC 2023 and IEEE C57 technical audit
- [ ] Tag `v1.0.0` stable release with verified checksums and release notes
