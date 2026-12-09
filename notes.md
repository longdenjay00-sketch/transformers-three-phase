Three.js is now wired into the construct as the primary interactive **3D Transformer Lab**, synced in real time with the calculation engine and NEC/IEC rules.

### What Was Added & Upgraded

1. **Interactive Three.js 3D Transformer Lab — [scene3d.js](file:///data/data/com.termux/files/home/epic/transformers-three-phase/js/scene3d.js)**
   - **3-Limb Core & Concentric Windings:** Laminated silicon-steel core, inner LV / outer HV copper coils with NEC trade phase color bands, ribbed porcelain HV/LV bushings (`H1–H3`, `X0–X3`), subtractive polarity dots, and movable tap-changer bridges (`−10%` to `+5%`).
   - **Dynamic Topologies:** Live 3D busbars for `Δ–Y` (with `X0` neutral + green NEC 250.30 SBJ), `Y–Δ`, `Δ–Δ`, `Y–Y`, `Open-Δ` (ghosted 3rd limb at 57.7%), and `High-Leg Δ` (pulsing orange Phase B hazard ring + A–C center-tap neutral).
   - **Exploded Assembly View:** Smoothly separates the top yoke, clamping channels, bushings, outer HV coils, inner LV coils, and tap rails so you can inspect the concentric winding stack.
   - **Click-to-Inspect Raycaster:** Click any 3D part (core limb, HV/LV coil, tap bridge, porcelain bushing, or `X0`/SBJ) to inspect live solved telemetry (`V_φ`, `I_φ`, turns ratio, NEC max OCPD, `I_sc`) right on the viewport.
   - **Magnetic Flux & 3D Phasor Helix:** Animated 3-phase magnetic flux particles (`120°` apart) with core flux-loop rails, **X-Ray Cutaway** mode, **3D Phasor Helix** propagating sine waves honoring IEC 60076 clock shifts, **Auto-Orbit**, and **Bolted Fault Surge (`I_sc`)** with arc-flash lighting and electromagnetic coil vibration.
   - **Resource Safety Fixes:** Preserved shared procedural textures across topology rebuilds (preventing texture disposal leaks), synced HUD updates on mode/fault triggers, and yielded camera presets immediately when dragging with `OrbitControls`.

2. **HTML, Controller & Styling Integration**
   - [index.html](file:///data/data/com.termux/files/home/epic/transformers-three-phase/index.html): Added the Three.js `importmap` (`three@0.169.0`), `<script type="module" src="js/scene3d.js">`, `js/svg.js`, aligned all 46 DOM IDs/presets/topologies, and made **3D Transformer Lab (Three.js)** the default active tab with full toolbar controls and WebGL fallback notice.
   - [app.js](file:///data/data/com.termux/files/home/epic/transformers-three-phase/js/app.js): Unified live state syncing into `window.Transformer3D` alongside the 2D SVG schematics, IEC phasor clock, and step-by-step formula traces, plus wired **Explode**, **Auto-Orbit**, **Mode**, **Camera**, **Play/Pause**, **ωt speed**, **Fault Surge**, and **Theme** controls.
   - [styles.css](file:///data/data/com.termux/files/home/epic/transformers-three-phase/styles.css): Added dark/light styling for the floating `#three-inspector` raycast telemetry card.

### Verification
- Verified syntax across [engine.js](file:///data/data/com.termux/files/home/epic/transformers-three-phase/js/engine.js), [svg.js](file:///data/data/com.termux/files/home/epic/transformers-three-phase/js/svg.js), [app.js](file:///data/data/com.termux/files/home/epic/transformers-three-phase/js/app.js), and [scene3d.js](file:///data/data/com.termux/files/home/epic/transformers-three-phase/js/scene3d.js).
- Verified all 46 `app.js` IDs, 4 `scene3d.js` IDs, 4 tabs, 6 topologies, and 5 presets against [index.html](file:///data/data/com.termux/files/home/epic/transformers-three-phase/index.html).

### Run Locally
ES module imports require HTTP rather than `file://`:
```bash
python3 -m http.server 8000
```
Then open `http://localhost:8000` in your browser.
