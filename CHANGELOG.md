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
