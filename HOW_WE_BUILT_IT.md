# How We Built `transformers-three-phase` — Architecture Review & Repeatable Build Playbook

> End-to-end engineering blueprint, technical review, and repeatable build guide for taking a domain-heavy technical reference from zero to a tested Vite + Three.js 3D interactive lab, Obsidian learning vault, automated CI/CD pipeline, and investor package.

---

## 1. What We Built (Construct Overview)

`transformers-three-phase` combines **four synchronized layers** built around a single deterministic engineering source of truth:

```mermaid
flowchart TD
    A["Layer 1: Spec-First Docs\n(README, ARCHITECTURE, DESIGN, NEC, Glossary)"] --> B["Layer 2: Pure Stateless Engine\nsrc/engine/transformerEngine.js"]
    A --> C["Layer 3: Obsidian Learning Vault\nvault/ (41 notes, MOCs, drills)"]
    B --> D["Native Node Test Suite\ntests/engine.test.js (4/4 passing)"]
    B --> E["2D SVG Visualizers\nsrc/svg/visualizers.js"]
    B --> F["3D Three.js Transformer Lab\nsrc/scene/transformer3d.js (lazy-loaded)"]
    E --> G["App Controller & UI\nsrc/app/controller.js + index.html"]
    F --> G
    G --> H["Vite 6 Production Bundle\ndist/ (chunk-split & offline-ready)"]
    H --> I["GitHub Actions CI/CD\nCI Gate, Pages, Releases, CodeQL"]
```

### Final Codebase Footprint

| Component | Path | Size / Scale | Role |
| :--- | :--- | ---: | :--- |
| **App Entry** | [src/main.js](src/main.js) | 8 lines | Bootstraps styles and mounts `initApp()` |
| **Calculation Engine** | [src/engine/transformerEngine.js](src/engine/transformerEngine.js) | 870 lines | Pure stateless math: ratings, vector groups, fault impedance, taps, open-delta, NEC 450 OCPD |
| **2D Visualizers** | [src/svg/visualizers.js](src/svg/visualizers.js) | 286 lines | Live SVG winding schematics + 12-hour IEC 60076 phasor clock |
| **3D Transformer Lab** | [src/scene/transformer3d.js](src/scene/transformer3d.js) | 1,524 lines | Interactive Three.js 3-limb core, concentric coils, busbars, flux, exploded view, raycast HUD, fault surge |
| **UI Controller** | [src/app/controller.js](src/app/controller.js) | 620 lines | Syncs 6 topologies, 5 presets, inputs, traces, SVG views, and lazy-loaded 3D lab |
| **Design System** | [src/styles/main.css](src/styles/main.css) | 1,196 lines | Dark/light themes, NEC phase-color tokens, responsive engineering layout |
| **HTML Shell** | [index.html](index.html) | 414 lines | Semantic dashboard with pinned primary/secondary telemetry and tabbed visualizers |
| **Unit Tests** | [tests/engine.test.js](tests/engine.test.js) | 78 lines | Zero-dependency `node:test` golden vector suite |
| **Obsidian Vault** | [vault/00_HOME.md](vault/00_HOME.md) | 41 files | 4-tier MOCs, 13 concept notes, 4 source maps, 4 practice drills, 5 templates |
| **CI/CD & Governance** | `.github/` & `.githooks/` | 12 files | CI matrix, GitHub Pages deploy, tagged offline releases, CodeQL, ruleset & pre-push hook |
| **Investor Package** | `investor-package/` | 3 files | Financial/technical `.xlsx` model, `.docx` blueprint memo, `.pptx` pitch deck |

---

## 2. Step-by-Step: How We Built It

### Phase 1 — Spec-First Knowledge Foundation (`v0.1.0`, `81c71e8` → `2ef49e3`)
Before writing a single line of JavaScript, we locked the engineering domain and governance rules across 13 atomic, single-file Git commits on `main`:
1. **Core formulas & metadata:** `README.md`, `META-DATA.md`, `TAGS.md`.
2. **System boundaries & UX contract:** `ARCHITECTURE.md` (defined the 6 engine modules, SI unit normalization, and golden test vectors) and `DESIGN.md` (locked NEC conductor colors, phasor clock rules, and layout).
3. **Domain references:** `GLOSSARY_OF_TERMS.md`, `NEC_ARTICLES.md`, `SOURCES.md`, and `TXT_TO_IMAGE_PROMPTS_HEADLESS_LEARNING_DIAGRAMS.md`.
4. **Governance & roadmap:** `MILESTONES.md`, `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `CHANGELOG.md`.

**Why this worked:** Locking formulas, edge cases (NEC 450.3(B) Note 1 rounding ceilings, High-Leg Delta 208 V B-to-N hazard, Open-Delta 57.7% / 86.6% derating, IEC odd/even clock parity) up front eliminated rework when building the engine, SVG, and 3D layers.

---

### Phase 2 — Obsidian Knowledge Graph (`767d751`)
We translated the reference specifications into a standalone 41-file Obsidian vault inside `vault/`:
- Configured `.obsidian/` plugins, graph color groups, bookmarks, templates, and daily notes.
- Organized learning into four progressive tiers via Maps of Content (`02_MOCs/`):
  1. Fundamentals & Ratings
  2. Winding Topologies
  3. NEC Protection & Grounding
  4. Vector Groups, Faults & Diagnostics
- Added 4 worked practice drills (`06_Practice_Drills/`) matching real commercial/industrial field scenarios.

---

### Phase 3 — Zero-Dependency Web Prototype (`95a5678` → `7464700`)
We proved the math and UI loop first with plain browser files (`js/engine.js`, `styles.css`, `index.html`, `js/app.js`) before adding build tooling:
- Built the stateless engine first and verified it with Node against textbook golden vectors (`75 kVA, 480V Δ → 208Y/120V, %Z = 4.5%, Dyn11`).
- Built the side-by-side Primary (`H1–H3`) / Secondary (`X0–X3`) layout, 6 topologies (`Δ–Y`, `Y–Δ`, `Δ–Δ`, `Y–Y`, `Open-Δ`, `High-Leg Δ`), SVG winding diagrams, 12-hour IEC phasor clock, and click-to-trace substituted equations.

---

### Phase 4 — Three.js 3D Transformer Lab & Vite ESM Migration
Once the 2D calculator and engine were solid, we upgraded the architecture into a modern ES Module + Vite 6 application (`package.json`, `vite.config.js`, `src/`):
- **Single Runtime Dependency:** Only `three@^0.169.0` in `dependencies` and `vite@^6.3.5` in `devDependencies`.
- **3D Engineering Visualization (`src/scene/transformer3d.js`):**
  - 3-limb laminated silicon-steel core with inner LV and outer HV copper concentric coils, ribbed porcelain bushings, polarity dots, and movable tap bridges (`-10%` to `+5%`).
  - Dynamic 3D busbars per topology — including `X0` neutral + green NEC 250.30 SBJ for `Δ–Y`, ghosted 3rd limb for `Open-Δ`, and pulsing orange Phase-B hazard ring for `High-Leg Δ`.
  - Interactive controls: **Exploded Assembly**, **X-Ray Cutaway**, **3D Phasor Helix**, **Magnetic Flux Particles**, **Auto-Orbit**, **Bolted Fault Surge (`I_sc`)**, and **Click-to-Inspect Raycaster HUD**.
- **Smart Code Splitting (`vite.config.js`):**
  - `base: './'` so production output runs anywhere (GitHub Pages subpath, Vercel, or local static server).
  - `manualChunks` isolates `node_modules/three` into `three-vendor` while `controller.js` dynamically imports `transformer3d.js`, keeping initial app code lean.

---

### Phase 5 — Automated Testing, CI/CD & Branch Protection
We hardened the repo for production delivery:
- **Zero-dependency Unit Tests (`tests/engine.test.js`):** Uses Node's built-in `node:test` and `node:assert/strict` to guard golden vectors, Open-Delta invariants, High-Leg NEC 110.15 warnings, and IEC parallel compatibility.
- **GitHub Actions Workflows (`.github/workflows/`):**
  - `ci.yml`: Node 20 & 22 matrix syntax check (`node --check`), unit tests (`npm test`), Vite production build (`npm run build`), Markdown relative link checker, zero-secret file audit, and unified `CI Gate`.
  - `deploy-pages.yml`: Automatic GitHub Pages deployment on pushes to `main`.
  - `release.yml`: Tag-driven (`v*.*.*`) offline `.tar.gz` web + vault archives with `SHA256SUMS.txt`.
  - `security.yml`: Weekly and PR `npm audit` + GitHub CodeQL JavaScript analysis.
  - `branch-guard.yml` + `.github/rulesets/main-protection.json` + `.githooks/pre-push`: Protects `main` against force pushes, deletions, and unreviewed merges while keeping solo-maintainer PR merges unblocked.

---

### Phase 6 — Commercial & Investor Deliverables
Added executive artifacts in `investor-package/`:
- `ThreePhase_API_Investor_Financial_and_Technical_Model.xlsx`
- `ThreePhase_API_Investor_Memo_and_Technical_Blueprint.docx`
- `ThreePhase_API_Investor_Pitch_Deck.pptx`

---

## 3. How to Build, Test & Deploy (Commands)

### Prerequisites
- Node.js `>= 18.0.0` (CI verifies Node `20` and `22`)
- `npm`

### Local Development & Verification

```bash
# 1. Install dependencies (reproducible lockfile install)
npm ci

# 2. Run the golden engineering unit test suite
npm test

# 3. Start local Vite dev server (default http://localhost:5173)
npm run dev

# 4. Build production bundle into dist/
npm run build

# 5. Preview the compiled production bundle locally (default http://localhost:4173)
npm run preview
```

### Verified Production Build Output

Running `npm test && npm run build` produces:
- **Tests:** `4/4 passed` (`0 failed`, ~1.25s)
- **Production Bundle (`dist/`):**
  - `dist/index.html` — `22.13 kB` (`5.19 kB` gzip)
  - `dist/assets/index-*.css` — `17.53 kB` (`3.91 kB` gzip)
  - `dist/assets/transformer3d-*.js` — `29.90 kB` (`9.70 kB` gzip, lazy-loaded)
  - `dist/assets/index-*.js` — `39.57 kB` (`12.59 kB` gzip)
  - `dist/assets/three-vendor-*.js` — `516.92 kB` (`128.87 kB` gzip, vendor-split)

### Optional Local Pre-Push Guard & GitHub Ruleset

```bash
# Enable local hook blocking direct pushes to main
git config core.hooksPath .githooks

# Preview and apply GitHub branch protection ruleset
.github/scripts/apply-branch-protection.sh --dry-run
.github/scripts/apply-branch-protection.sh
```

---

## 4. Technical Review & Pre-Merge Checklist

### What Passed Cleanly
- **Engine Purity:** `src/engine/transformerEngine.js` has zero DOM coupling and runs identically in Node tests and the browser.
- **Build & Chunking:** Vite 6 compiles cleanly with zero errors, isolated `three-vendor` caching, and relative `./` paths.
- **Test Verification:** All 4 golden engineering vectors pass (`75 kVA Dyn11`, `Open-Delta` derate/utilization, `High-Leg Delta` 208 V B-N hazard, `IEC 60076` odd/even clock parity).
- **CI Hygiene:** Workflows enforce Node matrix checks, relative Markdown link integrity, zero-secret tracking, and CodeQL.

### Cleanup Items Before Merging to `main`
1. **Fix Line 1 of [CHANGELOG.md](CHANGELOG.md):** A stray line of pasted session summary text sits above `# Changelog`. Move the Vite/3D Lab/CI milestones into a clean `## [1.0.0]` Keep a Changelog entry.
2. **Clean Up Scratch Notes:** `notes.md`, `notes2.md`, and `notes3.md` in the repository root are temporary work logs referencing legacy `js/` paths. Remove or archive them outside the repo before merging.
3. **Sync Status Docs:** Update [MILESTONES.md](MILESTONES.md) and [ARCHITECTURE.md](ARCHITECTURE.md) so M2 (Engine + Tests), M3 (Interactive Calculator + 3D Lab), and M5 (CI/CD + Packaging) reflect their completed status.
4. **Consolidate Branch & Atomic Commits:** The Vite migration (`src/`, `tests/`, `package.json`, `vite.config.js`), `.github/` workflows, `.githooks/`, and `investor-package/` are currently uncommitted on branch `special-thanks-to-god` while `main` is still at `2ef49e3`. Commit them in clean atomic slices (Engine/App/Vite → Tests → CI/Branch Protection → Docs/Changelog → Investor Package) and merge via PR into `main`.
5. **Next Test Expansion (Optional):** Add unit tests in [tests/engine.test.js](tests/engine.test.js) covering tap voltage shifts (`calculateTaps`), source-limited fault current (`upstreamMvaSc`), and NEC Table 450.3(A) medium-voltage (`> 1000 V`) rules.

---

## 5. Repeatable Blueprint (For Your Next Project)

To replicate this exact build quality on future engineering or educational apps:
1. **Write the spec before the code** (`README`, `ARCHITECTURE`, `DESIGN`, domain formulas, and golden test vectors).
2. **Keep the math engine pure ESM** with zero browser/DOM imports so `node --test` verifies every formula directly.
3. **Ship 2D/UI first, then layer 3D lazily** via dynamic `import()` + Vite `manualChunks` so heavy libraries (`three`) never block first paint.
4. **Pair the app with an Obsidian vault** generated from the same canonical taxonomy (`TAGS.md`, `META-DATA.md`).
5. **Bake CI, secret hygiene, relative-link checks, and offline release packaging in early** so every tag ships verified, reproducible artifacts.

---

## Special Thanks

Special thanks to God, to **Gemini**, and special thanks to my two turtles Turbo and Sneaky and their mom Precious.
