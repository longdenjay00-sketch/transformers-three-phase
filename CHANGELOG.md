# Changelog

All notable changes to `transformers-three-phase` are documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [Unreleased]

### Added
- "Contributions welcome" badge in `README.md`, linking to `CONTRIBUTING.md`.
- Issue forms in `.github/ISSUE_TEMPLATE/`: calculation or code error, bug report, feature request, and documentation fix, plus contact links.
- `SECURITY.md` security policy: supported versions, private reporting through GitHub, scope, and response targets. Private vulnerability reporting is enabled on the repository, and the issue chooser links to it.

---

## [0.3.0] - 2026-12-12

### Added
- Stateless three-phase calculation engine (`src/engine/transformerEngine.js`): ratings, vector groups and parallel compatibility, fault impedance, taps, open-delta derating, and NEC 450.3 overcurrent protection sizing, with unit tests in `tests/engine.test.js` (Milestone M2).
- Interactive calculator UI: topology bar, commercial presets, SVG winding schematic, IEC 60076 phasor clock, and click-to-trace equations (Milestone M3).
- Vite build with a modular Three.js 3D transformer lab (`src/`, `package.json`).
- GitHub Actions workflows: CI, security scan, GitHub Pages deploy, release, and `branch-guard`.
- Repository governance: `CODEOWNERS`, pull request template, Dependabot config, the `main` protection ruleset (`.github/rulesets/main-protection.json`), its apply script, `.github/BRANCH_PROTECTION.md`, and an optional local `pre-push` hook.
- Obsidian study vault (`vault/`).
- Link to the live GitHub Pages app at the top of `README.md`.
- Status and tech badges (CI, Pages deploy, live app, Node, Vite, Three.js) at the top of `README.md`.
- MIT `LICENSE`, with a license badge and section in `README.md` and `"license": "MIT"` in `package.json`.
- Repository social preview image (`.github/social-preview.png`, 1280×640, rendered from `.github/social-preview.svg`).
- `HOW_WE_BUILT_IT.md` build write-up and the `investor-package/` memo, financial model, and pitch deck.

### Changed
- `README.md`: Special Thanks section and updated repository map.

### Removed
- `notes.md`, `notes2.md`, `notes3.md`: pasted AI session logs with local `file://` paths, not project docs.

### Fixed
- `CHANGELOG.md`: removed a pasted session summary that had been committed above the title.

### Security
- The `main` protection ruleset is now applied on GitHub. It was committed but never pushed to the API, so `main` had been unprotected.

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

[Unreleased]: https://github.com/longdenjay00-sketch/transformers-three-phase/compare/v0.3.0...HEAD
[0.3.0]: https://github.com/longdenjay00-sketch/transformers-three-phase/releases/tag/v0.3.0
