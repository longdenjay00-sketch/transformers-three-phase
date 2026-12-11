# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A three-phase transformer learning repository with two halves:
- **Knowledge layer:** Markdown reference docs at the root (`GLOSSARY_OF_TERMS.md`, `NEC_ARTICLES.md`, `SOURCES.md`, `TAGS.md`, etc.) plus a standalone Obsidian vault in `vault/` (open `vault/` itself in Obsidian; `vault/00_HOME.md` is the entry point).
- **Interactive web app:** a Vite + Three.js single-page calculator/visualizer (`index.html` → `src/main.js`).

`notes.md`, `notes2.md`, `notes3.md` are pasted chat transcripts from an older `js/`-based layout (`js/app.js`, `js/scene3d.js`, …). Those paths no longer exist; don't treat the notes as current architecture.

## Commands

```bash
npm install
npm run dev        # Vite dev server (port 5173)
npm run build      # production bundle -> dist/ (three.js split into a "three-vendor" chunk)
npm run preview    # serve dist/ (port 4173)
npm test           # node --test tests/*.test.js
node --test --test-name-pattern="Golden vector" tests/engine.test.js   # single test
node --check src/engine/transformerEngine.js                           # CI runs node --check on every .js in src/ and tests/
```

No linter is configured. Tests use the built-in `node:test` + `node:assert/strict` — no test framework dependency.

## Architecture

```
src/main.js                    imports CSS, calls initApp()
src/app/controller.js          DOM wiring, state, re-solve on input; exposes window.TransformerEngine
src/engine/transformerEngine.js pure, DOM-free math + NEC rule solvers (the only module tests import)
src/svg/visualizers.js         2D winding schematic + IEC phasor clock (renderWindingSchematic, renderPhasorClock)
src/scene/transformer3d.js     Three.js 3D lab (Transformer3DLab); lazy-loaded by controller via dynamic import,
                               bootTransformer3D() registers window.Transformer3D
```

Data flow: controller reads inputs → `Engine.solveAll({ connection, kva, vPriLL, vSecLL, percentZ, clockIndex, tapPercent, necScheme })` → one result object (`ratings`, `vectorGroup`, `fault`, `taps`, `nec`, `warnings[]`) fans out to the SVG renderers, the 3D lab, and the formula-trace panels. Keep the engine pure and UI-agnostic; any new calculation goes there and is consumed by the presentation layers, never computed in the controller or scene.

Engine conventions (from `ARCHITECTURE.md`):
- Connections: `delta-wye`, `wye-delta`, `delta-delta`, `wye-wye`, `open-delta`, `high-leg-delta` (same strings used as `data-topo` attributes in `index.html`).
- Vector group clock index parity is enforced: odd for Δ-Y / Y-Δ, even for Δ-Δ / Y-Y.
- NEC results carry their code citation as data; warnings use codes like `NEC-110.15-HIGH-LEG`.
- NEC 450.3 OCPD selection must only round up to the next standard size (NEC 240.6(A)) where the table note permits it.
- Golden reference vector: 75 kVA, 480V Δ → 208Y/120V, %Z 4.5, Dyn11 → I_pri ≈ 90.21 A, I_sec ≈ 208.18 A, I_sc ≈ 4.63 kA, primary-only OCPD 125 A. CI also asserts open-delta (57.7% / 86.6%) and high-leg (B-N ≈ 207.8 V) vectors.

DOM IDs in `index.html` must stay in sync with `controller.js` and `transformer3d.js` — a past version broke from mismatched IDs.

## CI and repo rules

- `.github/workflows/ci.yml`: Node 20/22 syntax check + tests, Vite build, docs check (core docs must be non-empty; **relative Markdown links must resolve** — broken links fail CI), and a secret-file audit. `deploy-pages.yml` publishes `dist/` to GitHub Pages on pushes to `main`.
- `main` is protected (PR + code-owner review, linear history). Work on `feature/**` branches; `.githooks/pre-push` (enable with `git config core.hooksPath .githooks`) blocks direct pushes to `main`.
- `branch-guard.yml` fails PR commits whose subject starts with `wip`/`fixup!`/`squash!` and warns on subjects > 72 chars.
- `CONTRIBUTING.md`: atomic commits (stage specific files, not `git add -A`), imperative subject ≤ 72 chars + one-line body, never amend/force-push shared branches, update `CHANGELOG.md` under `[Unreleased]` for notable changes, cite exact NEC/IEEE/IEC sections and add new references to `SOURCES.md`, use tags from `TAGS.md`, preserve electrical safety disclaimers.
