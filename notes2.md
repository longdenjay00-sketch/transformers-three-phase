Before I stage and push, two catches from inspecting the construct:

### 1. Files for the Vercel static build
Only these 6 web assets are needed (leaving out the modified [README.md](file:///data/data/com.termux/files/home/epic/transformers-three-phase/README.md) and the empty `notes.md`, `notes2.md`, `notes3.md`):
- [index.html](file:///data/data/com.termux/files/home/epic/transformers-three-phase/index.html)
- [styles.css](file:///data/data/com.termux/files/home/epic/transformers-three-phase/styles.css)
- [js/engine.js](file:///data/data/com.termux/files/home/epic/transformers-three-phase/js/engine.js)
- [js/svg.js](file:///data/data/com.termux/files/home/epic/transformers-three-phase/js/svg.js)
- [js/scene3d.js](file:///data/data/com.termux/files/home/epic/transformers-three-phase/js/scene3d.js)
- [js/app.js](file:///data/data/com.termux/files/home/epic/transformers-three-phase/js/app.js)

### 2. Two blockers to confirm
1. **[index.html](file:///data/data/com.termux/files/home/epic/transformers-three-phase/index.html) will crash on load in Vercel:** It is out of sync with [js/app.js](file:///data/data/com.termux/files/home/epic/transformers-three-phase/js/app.js), [js/svg.js](file:///data/data/com.termux/files/home/epic/transformers-three-phase/js/svg.js), [js/scene3d.js](file:///data/data/com.termux/files/home/epic/transformers-three-phase/js/scene3d.js), and [styles.css](file:///data/data/com.termux/files/home/epic/transformers-three-phase/styles.css) — it omits `js/svg.js`, the Three.js importmap, `js/scene3d.js`, and the 3D Lab pane, and uses mismatched DOM IDs (`input-kva` vs `inp-kva`, `out-vpri-l` vs `val-pri-vl`, `data-topology` vs `data-topo`, etc.).
2. **Branch target:** `HEAD` is currently on `feature/api-request`, while `feature/vercel-build` also exists locally at the same commit (`767d751`).

Confirm how you want to proceed:
- **Branch:** switch to `feature/vercel-build`, stay on `feature/api-request`, or target `main`?
- **HTML fix:** repair [index.html](file:///data/data/com.termux/files/home/epic/transformers-three-phase/index.html) first so the Vercel build runs cleanly, or commit the 6 files as-is?
