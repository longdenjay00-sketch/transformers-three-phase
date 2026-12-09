/**
 * Three-Phase Transformer Interactive 3D Lab (Three.js ESM)
 *
 * Visualizes:
 *  - 3-limb laminated silicon-steel core (or ghosted 3rd limb in Open-Delta V-V)
 *  - Concentric HV primary & LV secondary copper windings with NEC trade phase bands
 *  - Dynamic 3D Delta, Wye (+ X0 & NEC 250.30 SBJ), Open-Delta, & High-Leg Delta busbars
 *  - Movable primary tap-changer bridges (-10% to +5%) & core over-excitation glow
 *  - Live 3-phase magnetic flux particles (120 deg apart) & magnetic flux loop guides
 *  - Smooth Exploded Assembly view to inspect concentric HV-over-LV construction
 *  - Interactive Raycasting Component Inspector (click any 3D part for live telemetry)
 *  - 3D Rotating Phasor Clock + propagating 3-phase sine-wave helix mode
 *  - Interactive Bolted Short-Circuit (I_sc) electromagnetic fault surge simulation
 */
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const DEG2RAD = Math.PI / 180;
const PHASE_OFFSETS = [0, -120 * DEG2RAD, 120 * DEG2RAD];
const LIMB_X = [-2.35, 0, 2.35];

// NEC / US Trade Conductor Colors per DESIGN.md Section 2
function getPhasePalette(vLine, isHighLegSecondary) {
  if (isHighLegSecondary) {
    return [0x334155, 0xf97316, 0x2563eb]; // Black, Mandatory Orange High-Leg, Blue
  }
  if (vLine >= 400) {
    return [0x92400e, 0xea580c, 0xeab308]; // 480V: Brown, Orange, Yellow
  }
  return [0x334155, 0xdc2626, 0x2563eb]; // 208V/240V: Black, Red, Blue
}

// Procedural texture for silicon-steel core laminations
function createLaminationTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#334155';
  ctx.fillRect(0, 0, 128, 128);
  for (let y = 0; y < 128; y += 4) {
    ctx.fillStyle = y % 8 === 0 ? '#475569' : '#1e293b';
    ctx.fillRect(0, y, 128, 2);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 6);
  return tex;
}

// Procedural texture for wound copper wire turns
function createCopperCoilTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createLinearGradient(0, 0, 128, 0);
  grad.addColorStop(0, '#9a4a1a');
  grad.addColorStop(0.5, '#d97736');
  grad.addColorStop(1, '#8c3f14');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);
  for (let y = 0; y < 128; y += 6) {
    ctx.fillStyle = 'rgba(255, 224, 178, 0.28)';
    ctx.fillRect(0, y, 128, 2);
    ctx.fillStyle = 'rgba(40, 14, 4, 0.45)';
    ctx.fillRect(0, y + 3, 128, 2);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 5);
  return tex;
}

// Crisp floating canvas-sprite label
function createLabelSprite(text, bgHex = 'rgba(11, 17, 26, 0.85)', fgHex = '#e6edf6', scale = 1.0) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 96;
  const ctx = canvas.getContext('2d');

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const padX = 18;
  const padY = 14;
  ctx.fillStyle = bgHex;
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.45)';
  ctx.lineWidth = 4;

  const r = 18;
  const x = padX;
  const y = padY;
  const w = canvas.width - padX * 2;
  const h = canvas.height - padY * 2;
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = fgHex;
  ctx.font = 'bold 34px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, canvas.width / 2, canvas.height / 2 + 2);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  const mat = new THREE.SpriteMaterial({ map: texture, transparent: true, depthTest: false });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(1.35 * scale, 0.5 * scale, 1);
  sprite.renderOrder = 20;
  return sprite;
}

// Create ribbed porcelain bushing mesh
function createBushing(height, radius, porcelainMat, capMat) {
  const group = new THREE.Group();
  const stalk = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 0.55, radius * 0.72, height, 18),
    porcelainMat
  );
  stalk.position.y = height / 2;
  group.add(stalk);

  const shedCount = Math.max(3, Math.round(height * 4.5));
  for (let i = 0; i < shedCount; i++) {
    const t = (i + 0.6) / (shedCount + 0.5);
    const shed = new THREE.Mesh(
      new THREE.CylinderGeometry(radius * 0.62, radius * 1.15, height * 0.08, 18),
      porcelainMat
    );
    shed.position.y = t * height * 0.85;
    group.add(shed);
  }

  const terminal = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 0.36, radius * 0.36, height * 0.24, 14),
    capMat
  );
  terminal.position.y = height + height * 0.1;
  group.add(terminal);

  return group;
}

// Create a smooth 3D tube busbar along waypoints
function createBusbar(points, radius, colorHex, emissiveHex = 0x000000) {
  const curve = new THREE.CatmullRomCurve3(points, false, 'catmullrom', 0.12);
  const geom = new THREE.TubeGeometry(curve, 24, radius, 10, false);
  const mat = new THREE.MeshStandardMaterial({
    color: colorHex,
    emissive: emissiveHex,
    emissiveIntensity: emissiveHex ? 0.35 : 0,
    metalness: 0.72,
    roughness: 0.28,
  });
  return new THREE.Mesh(geom, mat);
}

// Tag every mesh inside an object/group with inspector metadata
function tagPart(obj, partInfo) {
  obj.userData.partInfo = partInfo;
  obj.traverse((child) => {
    if (child.isMesh) {
      child.userData.partInfo = partInfo;
    }
  });
  return obj;
}

// Recursively dispose geometries and materials while preserving shared textures
function disposeGroup(group, sharedTextures = new Set()) {
  const disposedGeoms = new Set();
  const disposedMats = new Set();

  while (group.children.length > 0) {
    const child = group.children[0];
    group.remove(child);
    child.traverse((obj) => {
      if (obj.geometry && !disposedGeoms.has(obj.geometry)) {
        disposedGeoms.add(obj.geometry);
        obj.geometry.dispose();
      }
      if (obj.material) {
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        mats.forEach((m) => {
          if (disposedMats.has(m)) return;
          disposedMats.add(m);
          if (m.map && !sharedTextures.has(m.map) && m.map.dispose) {
            m.map.dispose();
          }
          m.dispose();
        });
      }
    });
  }
}

export class Transformer3DLab {
  constructor(containerEl, hudEl, inspectorEl) {
    this.container = containerEl;
    this.hudEl = hudEl;
    this.inspectorEl = inspectorEl;
    this.mode = 'core'; // 'core' | 'xray' | 'phasor'
    this.playing = true;
    this.speed = 1.0;
    this.exploded = false;
    this.explodeFactor = 0;
    this.autoRotate = false;
    this.simTime = 0;
    this.faultTimer = 0;
    this.state = null;
    this.selectedPartId = null;
    this.cameraTargetPos = null;
    this.cameraTargetLook = null;

    // Shared procedural textures (never disposed during topology rebuilds)
    this.lamTex = createLaminationTexture();
    this.copperTex = createCopperCoilTexture();
    this.sharedTextures = new Set([this.lamTex, this.copperTex]);

    // Scene setup
    this.scene = new THREE.Scene();
    this.clock = new THREE.Clock();

    const width = Math.max(containerEl.clientWidth, 320);
    const height = Math.max(containerEl.clientHeight, 360);

    this.camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 120);
    this.camera.position.set(7.6, 5.2, 9.2);

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(width, height);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.18;
    containerEl.appendChild(this.renderer.domElement);

    // Controls
    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.065;
    this.controls.minDistance = 4.0;
    this.controls.maxDistance = 26;
    this.controls.maxPolarAngle = Math.PI * 0.86;
    this.controls.autoRotate = false;
    this.controls.autoRotateSpeed = 1.1;
    this.controls.target.set(0, 0.6, 0);

    // Yield camera preset transition immediately when user interacts
    this.controls.addEventListener('start', () => {
      this.cameraTargetPos = null;
      this.cameraTargetLook = null;
    });

    // Lighting
    this.setupLights();

    // Floor Grid
    this.gridHelper = new THREE.GridHelper(18, 18, 0x38bdf8, 0x1e293b);
    this.gridHelper.position.y = -2.35;
    this.gridHelper.material.transparent = true;
    this.gridHelper.material.opacity = 0.28;
    this.scene.add(this.gridHelper);

    // Dynamic Scene Groups
    this.transformerGroup = new THREE.Group();
    this.phasorGroup = new THREE.Group();
    this.phasorGroup.visible = false;
    this.scene.add(this.transformerGroup);
    this.scene.add(this.phasorGroup);

    // References updated each frame
    this.coreMeshes = [];
    this.hvCoilMats = [];
    this.lvCoilMats = [];
    this.tapMeshes = [];
    this.fluxParticles = [];
    this.faultRings = [];
    this.explodeTargets = [];
    this.inspectableMeshes = [];
    this.highLegRing = null;
    this.phasorActors = null;

    // Raycaster for click-to-inspect 3D parts
    this.raycaster = new THREE.Raycaster();
    this.pointer = new THREE.Vector2();
    this._pointerDownPos = { x: 0, y: 0 };
    this._onPointerDown = this.onPointerDown.bind(this);
    this._onPointerUp = this.onPointerUp.bind(this);
    this.renderer.domElement.addEventListener('pointerdown', this._onPointerDown);
    this.renderer.domElement.addEventListener('pointerup', this._onPointerUp);

    // ResizeObserver for responsive canvas & tab-switching visibility
    this.resizeObserver = new ResizeObserver(() => this.handleResize());
    this.resizeObserver.observe(containerEl);

    // Build initial 3D phasor stage
    this.buildPhasorStage();

    // Start render loop
    this.rafId = null;
    this.animate = this.animate.bind(this);
    this.animate();
  }

  setupLights() {
    this.hemiLight = new THREE.HemisphereLight(0xdbeafe, 0x0f172a, 0.95);
    this.scene.add(this.hemiLight);

    this.keyLight = new THREE.DirectionalLight(0xffffff, 1.45);
    this.keyLight.position.set(8, 12, 9);
    this.scene.add(this.keyLight);

    this.rimLight = new THREE.DirectionalLight(0x38bdf8, 0.78);
    this.rimLight.position.set(-9, 6, -8);
    this.scene.add(this.rimLight);

    this.warmFill = new THREE.PointLight(0xf59e0b, 0.55, 25);
    this.warmFill.position.set(0, 2.5, 6.5);
    this.scene.add(this.warmFill);

    this.faultLight = new THREE.PointLight(0xef4444, 0, 18);
    this.faultLight.position.set(0, 3.0, 2.2);
    this.scene.add(this.faultLight);
  }

  setTheme(theme) {
    const isLight = theme === 'light';
    this.hemiLight.intensity = isLight ? 1.3 : 0.95;
    this.keyLight.intensity = isLight ? 1.55 : 1.45;
    this.gridHelper.material.opacity = isLight ? 0.22 : 0.28;
  }

  handleResize() {
    const w = this.container.clientWidth;
    const h = this.container.clientHeight;
    if (w < 10 || h < 10) return;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
  }

  setMode(mode) {
    this.mode = mode;
    const isPhasor = mode === 'phasor';
    this.transformerGroup.visible = !isPhasor;
    this.phasorGroup.visible = isPhasor;
    this.applyXrayMaterials();

    if (isPhasor) {
      this.setCameraPreset('phasor');
      this.clearInspector();
    }
    this.updateHud();
  }

  setPlaying(playing) {
    this.playing = Boolean(playing);
  }

  setSpeed(speed) {
    this.speed = Math.max(0.1, Math.min(3.0, Number(speed) || 1.0));
  }

  setExploded(exploded) {
    this.exploded = Boolean(exploded);
    if (this.exploded && this.mode === 'phasor') {
      this.setMode('core');
    }
    this.updateHud();
  }

  setAutoRotate(enabled) {
    this.autoRotate = Boolean(enabled);
    this.controls.autoRotate = this.autoRotate;
  }

  triggerFaultSurge() {
    this.faultTimer = 2.6;
    if (this.mode === 'phasor') {
      this.setMode('core');
    }
    this.updateHud();
  }

  setCameraPreset(preset) {
    const presets = {
      iso: { pos: new THREE.Vector3(7.6, 5.2, 9.2), look: new THREE.Vector3(0, 0.6, 0) },
      front: { pos: new THREE.Vector3(0, 1.4, 11.4), look: new THREE.Vector3(0, 0.6, 0) },
      top: { pos: new THREE.Vector3(0, 11.8, 2.6), look: new THREE.Vector3(0, 0.4, 0) },
      bushings: { pos: new THREE.Vector3(4.5, 5.1, 5.2), look: new THREE.Vector3(0, 2.2, 0) },
      phasor: { pos: new THREE.Vector3(6.8, 3.8, 9.6), look: new THREE.Vector3(0, 0.4, -1.2) },
    };
    const p = presets[preset] || presets.iso;
    this.cameraTargetPos = p.pos.clone();
    this.cameraTargetLook = p.look.clone();
  }

  onPointerDown(event) {
    this._pointerDownPos = { x: event.clientX, y: event.clientY };
  }

  onPointerUp(event) {
    // Only treat as a click if pointer barely moved (not an orbit drag)
    const dx = event.clientX - this._pointerDownPos.x;
    const dy = event.clientY - this._pointerDownPos.y;
    if (Math.hypot(dx, dy) > 6 || !this.transformerGroup.visible) return;

    const rect = this.renderer.domElement.getBoundingClientRect();
    this.pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    this.pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

    this.raycaster.setFromCamera(this.pointer, this.camera);
    const hits = this.raycaster.intersectObjects(this.inspectableMeshes, false);

    if (hits.length > 0 && hits[0].object.userData.partInfo) {
      this.selectedPartId = hits[0].object.userData.partInfo.id;
      this.renderInspector(hits[0].object.userData.partInfo);
    } else {
      this.clearInspector();
    }
  }

  clearInspector() {
    this.selectedPartId = null;
    if (this.inspectorEl) {
      this.inspectorEl.innerHTML = '';
      this.inspectorEl.hidden = true;
    }
  }

  renderInspector(partInfo) {
    if (!this.inspectorEl || !this.state || !partInfo) return;
    const { ratings, taps, fault, nec } = this.state;
    let detail = partInfo.summary;

    if (partInfo.kind === 'hv-coil') {
      detail = `Primary ${ratings.primary.winding.toUpperCase()} winding · V_φ1 = ${ratings.primary.vPhase.toFixed(
        1
      )} V · I_φ1 = ${ratings.primary.iPhase.toFixed(2)} A · Tap Rating = ${taps.vPriTapRating.toFixed(1)} V`;
    } else if (partInfo.kind === 'lv-coil') {
      detail = `Secondary ${ratings.secondary.winding.toUpperCase()} winding · V_φ2 = ${ratings.secondary.vPhase.toFixed(
        1
      )} V · I_φ2 = ${ratings.secondary.iPhase.toFixed(2)} A · Turns Ratio a = ${ratings.turnsRatio.toFixed(3)}:1`;
    } else if (partInfo.kind === 'core') {
      detail = `3-limb grain-oriented silicon steel · Core Excitation = ${(taps.excitationRatio * 100).toFixed(
        1
      )}% of tap · Bank = ${ratings.bankKva.toFixed(1)} kVA`;
    } else if (partInfo.kind === 'tap') {
      detail = `De-energized tap changer at ${taps.tapPercent > 0 ? '+' : ''}${taps.tapPercent.toFixed(
        1
      )}% · No-load V_L2 = ${taps.vSecActualLL.toFixed(1)} V (${taps.vSecDeviationPct >= 0 ? '+' : ''}${taps.vSecDeviationPct.toFixed(2)}%)`;
    } else if (partInfo.kind === 'hv-bushing') {
      detail = `Primary terminal · V_L1 = ${ratings.primary.vLine.toFixed(1)} V L-L · I_L1 = ${ratings.primary.iLine.toFixed(
        2
      )} A · NEC Max Pri OCPD = ${nec.primary.standardOcpd.amps || '>6000'} A`;
    } else if (partInfo.kind === 'lv-bushing') {
      const extra = partInfo.isHighLeg && ratings.secondary.highLegVoltages
        ? ` · ⚠ V_BN = ${ratings.secondary.highLegVoltages.vBN.toFixed(1)} V to N (NEC 110.15)`
        : '';
      detail = `Secondary terminal · V_L2 = ${ratings.secondary.vLine.toFixed(1)} V L-L · I_L2 = ${ratings.secondary.iLine.toFixed(
        2
      )} A · Bolted I_sc = ${fault.iScInfiniteKa.toFixed(2)} kA${extra}`;
    } else if (partInfo.kind === 'sbj') {
      detail = `NEC 250.30 Separately Derived System: Single System Bonding Jumper (SBJ) & GEC at X0 or first disconnect—never both.`;
    }

    this.inspectorEl.hidden = false;
    this.inspectorEl.innerHTML = `
      <div class="three-inspector-card">
        <div class="three-inspector-head">
          <span>${partInfo.title}</span>
          <button type="button" class="three-inspector-close" aria-label="Close inspector">×</button>
        </div>
        <div class="three-inspector-body">${detail}</div>
      </div>
    `;
    const closeBtn = this.inspectorEl.querySelector('.three-inspector-close');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => this.clearInspector());
    }
  }

  /**
   * Synchronizes the 3D scene with live calculation results from TransformerEngine.solveAll()
   */
  updateState(solved) {
    if (!solved || !solved.ratings) return;
    const prevConn = this.state ? this.state.ratings.connection : null;
    const prevPriV = this.state ? this.state.ratings.primary.vLine : null;
    const prevSecV = this.state ? this.state.ratings.secondary.vLine : null;
    this.state = solved;

    const needsRebuild =
      prevConn !== solved.ratings.connection ||
      prevPriV === null ||
      prevSecV === null ||
      Math.sign(prevPriV - 400) !== Math.sign(solved.ratings.primary.vLine - 400) ||
      Math.sign(prevSecV - 400) !== Math.sign(solved.ratings.secondary.vLine - 400);

    if (needsRebuild || this.transformerGroup.children.length === 0) {
      this.rebuildTransformer();
    }

    // Update tap bridge vertical position dynamically (-10% to +5%)
    const tapPct = solved.taps ? solved.taps.tapPercent : 0;
    const tapOffsetY = (tapPct / 10) * 0.72;
    this.tapMeshes.forEach((m) => {
      m.userData.baseY = 0.25 + tapOffsetY;
      m.position.y = m.userData.baseY;
    });

    // Update 3D phasor palette & labels
    this.syncPhasorColors();
    this.updateHud();

    // Refresh inspector telemetry if a component is currently selected
    if (this.selectedPartId) {
      const match = this.inspectableMeshes.find(
        (m) => m.userData.partInfo && m.userData.partInfo.id === this.selectedPartId
      );
      if (match) {
        this.renderInspector(match.userData.partInfo);
      } else {
        this.clearInspector();
      }
    }
  }

  registerExplodeTarget(obj, offsetVec) {
    this.explodeTargets.push({
      obj,
      basePos: obj.position.clone(),
      offset: offsetVec.clone(),
    });
  }

  registerInspectable(obj, partInfo) {
    tagPart(obj, partInfo);
    obj.traverse((child) => {
      if (child.isMesh) {
        this.inspectableMeshes.push(child);
      }
    });
  }

  rebuildTransformer() {
    disposeGroup(this.transformerGroup, this.sharedTextures);
    this.coreMeshes = [];
    this.hvCoilMats = [];
    this.lvCoilMats = [];
    this.tapMeshes = [];
    this.fluxParticles = [];
    this.faultRings = [];
    this.explodeTargets = [];
    this.inspectableMeshes = [];
    this.highLegRing = null;

    const { ratings, taps } = this.state;
    const conn = ratings.connection;
    const isOpenDelta = conn === 'open-delta';
    const isHighLeg = conn === 'high-leg-delta';
    const priPalette = getPhasePalette(ratings.primary.vLine, false);
    const secPalette = getPhasePalette(ratings.secondary.vLine, isHighLeg);

    // 1. Mounting Skid Base
    const skidMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      metalness: 0.75,
      roughness: 0.35,
    });
    const basePlate = new THREE.Mesh(new THREE.BoxGeometry(7.6, 0.24, 3.2), skidMat);
    basePlate.position.set(0, -2.22, 0);
    this.transformerGroup.add(basePlate);
    this.registerExplodeTarget(basePlate, new THREE.Vector3(0, -0.55, 0));

    // 2. Laminated Silicon-Steel Core (Top Yoke, Bottom Yoke, 3 Vertical Limbs)
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x64748b,
      map: this.lamTex,
      metalness: 0.82,
      roughness: 0.32,
      transparent: false,
      opacity: 1.0,
    });
    const ghostCoreMat = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      wireframe: true,
      transparent: true,
      opacity: 0.26,
    });

    const yokeWidth = isOpenDelta ? 4.3 : 6.1;
    const yokeX = isOpenDelta ? -1.175 : 0;

    const bottomYoke = new THREE.Mesh(new THREE.BoxGeometry(yokeWidth, 0.72, 0.92), coreMat);
    bottomYoke.position.set(yokeX, -1.72, 0);
    this.transformerGroup.add(bottomYoke);
    this.coreMeshes.push(bottomYoke);
    this.registerInspectable(bottomYoke, {
      id: 'core-yoke-bot',
      kind: 'core',
      title: 'Laminated Silicon-Steel Core (Bottom Yoke)',
    });
    this.registerExplodeTarget(bottomYoke, new THREE.Vector3(0, -0.35, 0));

    const topYoke = new THREE.Mesh(new THREE.BoxGeometry(yokeWidth, 0.72, 0.92), coreMat);
    topYoke.position.set(yokeX, 2.08, 0);
    this.transformerGroup.add(topYoke);
    this.coreMeshes.push(topYoke);
    this.registerInspectable(topYoke, {
      id: 'core-yoke-top',
      kind: 'core',
      title: 'Laminated Silicon-Steel Core (Top Yoke)',
    });
    this.registerExplodeTarget(topYoke, new THREE.Vector3(0, 1.35, 0));

    if (isOpenDelta) {
      const ghostYokeTop = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.72, 0.92), ghostCoreMat);
      ghostYokeTop.position.set(1.9, 2.08, 0);
      this.transformerGroup.add(ghostYokeTop);
      this.registerExplodeTarget(ghostYokeTop, new THREE.Vector3(0, 1.35, 0));

      const ghostYokeBot = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.72, 0.92), ghostCoreMat);
      ghostYokeBot.position.set(1.9, -1.72, 0);
      this.transformerGroup.add(ghostYokeBot);
      this.registerExplodeTarget(ghostYokeBot, new THREE.Vector3(0, -0.35, 0));
    }

    // Core clamping steel channels
    const clampMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      metalness: 0.65,
      roughness: 0.4,
    });
    [-0.54, 0.54].forEach((zOff) => {
      const topClamp = new THREE.Mesh(new THREE.BoxGeometry(6.5, 0.26, 0.14), clampMat);
      topClamp.position.set(0, 2.18, zOff);
      this.transformerGroup.add(topClamp);
      this.registerExplodeTarget(topClamp, new THREE.Vector3(0, 1.45, zOff * 0.4));

      const botClamp = new THREE.Mesh(new THREE.BoxGeometry(6.5, 0.26, 0.14), clampMat);
      botClamp.position.set(0, -1.82, zOff);
      this.transformerGroup.add(botClamp);
      this.registerExplodeTarget(botClamp, new THREE.Vector3(0, -0.4, zOff * 0.4));
    });

    // Shared bushing materials
    const hvPorcelain = new THREE.MeshStandardMaterial({
      color: 0x7c2d12, // Classic brown wet-process HV porcelain
      roughness: 0.2,
      metalness: 0.1,
    });
    const lvPorcelain = new THREE.MeshStandardMaterial({
      color: 0x64748b, // Slate-gray LV porcelain
      roughness: 0.22,
      metalness: 0.15,
    });
    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xfbbf24,
      metalness: 0.88,
      roughness: 0.22,
    });
    const dotMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.75,
      roughness: 0.2,
    });

    const phaseNames = ['A', 'B', 'C'];

    // 3. Build 3 Core Limbs + Concentric Windings + Bushings + Flux Particles
    for (let i = 0; i < 3; i++) {
      const x = LIMB_X[i];
      const ghostPhase = isOpenDelta && i === 2;

      // Vertical Core Limb
      const limb = new THREE.Mesh(
        new THREE.BoxGeometry(0.76, 3.1, 0.86),
        ghostPhase ? ghostCoreMat : coreMat
      );
      limb.position.set(x, 0.18, 0);
      this.transformerGroup.add(limb);
      if (!ghostPhase) {
        this.coreMeshes.push(limb);
        this.registerInspectable(limb, {
          id: `core-limb-${i}`,
          kind: 'core',
          title: `Core Limb ${phaseNames[i]} (Magnetic Flux Path)`,
        });
      }

      if (ghostPhase) {
        const ghostCoil = new THREE.Mesh(
          new THREE.CylinderGeometry(0.92, 0.92, 2.35, 24, 1, true),
          new THREE.MeshBasicMaterial({
            color: 0xf59e0b,
            wireframe: true,
            transparent: true,
            opacity: 0.22,
          })
        );
        ghostCoil.position.set(x, 0.18, 0);
        this.transformerGroup.add(ghostCoil);
        this.registerInspectable(ghostCoil, {
          id: 'open-delta-ghost',
          kind: 'custom',
          title: 'Open-Delta (V–V) Missing 3rd Unit',
          summary:
            '2-unit V–V bank operates at 57.7% of closed Δ–Δ bank rating (86.6% utilization of remaining 2 transformers).',
        });

        const openLbl = createLabelSprite('OPEN PHASE (57.7%)', 'rgba(245, 158, 11, 0.88)', '#0b111a', 1.15);
        openLbl.position.set(x, 0.25, 1.15);
        this.transformerGroup.add(openLbl);
        continue;
      }

      // Inner LV Secondary Winding
      const lvMat = new THREE.MeshStandardMaterial({
        color: 0xe69553,
        map: this.copperTex,
        emissive: new THREE.Color(secPalette[i]),
        emissiveIntensity: 0.22,
        metalness: 0.65,
        roughness: 0.32,
      });
      this.lvCoilMats.push({ mat: lvMat, phaseIndex: i });
      const lvCoil = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.68, 2.32, 28), lvMat);
      lvCoil.position.set(x, 0.18, 0);
      this.transformerGroup.add(lvCoil);
      this.registerInspectable(lvCoil, {
        id: `lv-coil-${i}`,
        kind: 'lv-coil',
        title: `LV Secondary Winding — Phase ${phaseNames[i]} (X${i + 1})`,
      });
      this.registerExplodeTarget(lvCoil, new THREE.Vector3(0, 0, 1.35));

      // Outer HV Primary Winding + Insulation Collars + Polarity Dot grouped so they explode together
      const hvGroup = new THREE.Group();
      hvGroup.position.set(x, 0.18, 0);

      const hvMat = new THREE.MeshStandardMaterial({
        color: 0xc26a2a,
        map: this.copperTex,
        emissive: new THREE.Color(priPalette[i]),
        emissiveIntensity: 0.22,
        metalness: 0.68,
        roughness: 0.34,
        transparent: false,
        opacity: 1.0,
      });
      this.hvCoilMats.push({ mat: hvMat, phaseIndex: i });
      const hvCoil = new THREE.Mesh(new THREE.CylinderGeometry(0.96, 0.96, 2.1, 32, 1, false), hvMat);
      hvGroup.add(hvCoil);

      // NEC Phase Color Insulation Collars (Top = HV color, Bottom = LV color)
      const hvCollar = new THREE.Mesh(
        new THREE.TorusGeometry(0.97, 0.065, 12, 32),
        new THREE.MeshStandardMaterial({
          color: priPalette[i],
          emissive: priPalette[i],
          emissiveIntensity: 0.25,
          roughness: 0.4,
        })
      );
      hvCollar.rotation.x = Math.PI / 2;
      hvCollar.position.set(0, 1.04, 0);
      hvGroup.add(hvCollar);

      const lvCollar = new THREE.Mesh(
        new THREE.TorusGeometry(0.97, 0.065, 12, 32),
        new THREE.MeshStandardMaterial({
          color: secPalette[i],
          emissive: secPalette[i],
          emissiveIntensity: isHighLeg && i === 1 ? 0.85 : 0.3,
          roughness: 0.35,
        })
      );
      lvCollar.rotation.x = Math.PI / 2;
      lvCollar.position.set(0, -1.04, 0);
      hvGroup.add(lvCollar);

      // Subtractive Polarity Dot (H1/X1 alignment marker)
      const polarityDot = new THREE.Mesh(new THREE.SphereGeometry(0.095, 14, 14), dotMat);
      polarityDot.position.set(-0.62, 0.87, 0.78);
      hvGroup.add(polarityDot);

      this.transformerGroup.add(hvGroup);
      this.registerInspectable(hvGroup, {
        id: `hv-coil-${i}`,
        kind: 'hv-coil',
        title: `HV Primary Winding — Phase ${phaseNames[i]} (H${i + 1})`,
      });
      this.registerExplodeTarget(hvGroup, new THREE.Vector3(0, 0.35, -1.45));

      // Primary Tap-Changer Bridge Block (moves with tapPercent)
      const tapRail = new THREE.Mesh(
        new THREE.BoxGeometry(0.12, 1.55, 0.12),
        new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.7, roughness: 0.3 })
      );
      tapRail.position.set(x, 0.22, -1.04);
      this.transformerGroup.add(tapRail);
      this.registerExplodeTarget(tapRail, new THREE.Vector3(0, 0.35, -2.15));

      const tapPct = taps ? taps.tapPercent : 0;
      const tapBridge = new THREE.Mesh(
        new THREE.BoxGeometry(0.32, 0.16, 0.22),
        new THREE.MeshStandardMaterial({
          color: 0xf59e0b,
          emissive: 0xf59e0b,
          emissiveIntensity: 0.45,
          metalness: 0.6,
          roughness: 0.25,
        })
      );
      const tapBaseY = 0.25 + (tapPct / 10) * 0.72;
      tapBridge.position.set(x, tapBaseY, -1.06);
      tapBridge.userData.baseY = tapBaseY;
      this.transformerGroup.add(tapBridge);
      this.tapMeshes.push(tapBridge);
      this.registerInspectable(tapBridge, {
        id: `tap-bridge-${i}`,
        kind: 'tap',
        title: `Primary Tap-Changer Bridge — Phase ${phaseNames[i]}`,
      });
      this.registerExplodeTarget(tapBridge, new THREE.Vector3(0, 0.35, -2.15));

      // HV Bushing (Rear Top: H1, H2, H3)
      const hvBush = createBushing(1.25, 0.21, hvPorcelain, brassMat);
      hvBush.position.set(x, 2.42, -0.58);
      this.transformerGroup.add(hvBush);
      this.registerInspectable(hvBush, {
        id: `hv-bush-${i}`,
        kind: 'hv-bushing',
        title: `HV Porcelain Bushing H${i + 1} (Phase ${phaseNames[i]})`,
      });
      this.registerExplodeTarget(hvBush, new THREE.Vector3(0, 1.95, -0.55));

      const hvLbl = createLabelSprite(`H${i + 1} (${phaseNames[i]})`, 'rgba(180, 83, 9, 0.88)', '#fffbeb', 0.82);
      hvLbl.position.set(x, 4.18, -0.58);
      this.transformerGroup.add(hvLbl);
      this.registerExplodeTarget(hvLbl, new THREE.Vector3(0, 1.95, -0.55));

      // LV Bushing (Front Top: X1, X2, X3)
      const lvBush = createBushing(0.85, 0.17, lvPorcelain, brassMat);
      lvBush.position.set(x, 2.42, 0.58);
      this.transformerGroup.add(lvBush);
      this.registerInspectable(lvBush, {
        id: `lv-bush-${i}`,
        kind: 'lv-bushing',
        isHighLeg: isHighLeg && i === 1,
        title:
          isHighLeg && i === 1
            ? 'LV High-Leg Bushing X2 (Orange — NEC 110.15)'
            : `LV Porcelain Bushing X${i + 1} (Phase ${phaseNames[i]})`,
      });
      this.registerExplodeTarget(lvBush, new THREE.Vector3(0, 1.95, 0.55));

      const lvText = isHighLeg && i === 1 ? 'X2 HIGH LEG' : `X${i + 1} (${phaseNames[i]})`;
      const lvBg = isHighLeg && i === 1 ? 'rgba(234, 88, 12, 0.94)' : 'rgba(14, 116, 144, 0.88)';
      const lvLbl = createLabelSprite(lvText, lvBg, '#f0f9ff', isHighLeg && i === 1 ? 0.96 : 0.82);
      lvLbl.position.set(x, 3.75, 0.58);
      this.transformerGroup.add(lvLbl);
      this.registerExplodeTarget(lvLbl, new THREE.Vector3(0, 1.95, 0.55));

      // High-Leg Hazard Pulsing Ring on Phase B
      if (isHighLeg && i === 1) {
        const hlRing = new THREE.Mesh(
          new THREE.TorusGeometry(1.16, 0.045, 12, 36),
          new THREE.MeshBasicMaterial({ color: 0xf97316, transparent: true, opacity: 0.9 })
        );
        hlRing.rotation.x = Math.PI / 2;
        hlRing.position.set(x, 0.18, 0);
        this.transformerGroup.add(hlRing);
        this.highLegRing = hlRing;
      }

      // Bolted Fault Surge Ring (hidden until fault simulation triggers)
      const faultRing = new THREE.Mesh(
        new THREE.TorusGeometry(1.12, 0.06, 12, 32),
        new THREE.MeshBasicMaterial({ color: 0xef4444, transparent: true, opacity: 0 })
      );
      faultRing.rotation.x = Math.PI / 2;
      faultRing.position.set(x, 2.6, 0.58);
      this.transformerGroup.add(faultRing);
      this.faultRings.push(faultRing);

      // Animated Magnetic Flux Particles traveling along this limb
      for (let p = 0; p < 6; p++) {
        const orb = new THREE.Mesh(
          new THREE.SphereGeometry(0.11, 10, 10),
          new THREE.MeshBasicMaterial({
            color: 0x38bdf8,
            transparent: true,
            opacity: 0.88,
          })
        );
        orb.position.set(x, -1.4 + p * 0.62, 0.48);
        this.transformerGroup.add(orb);
        this.fluxParticles.push({
          mesh: orb,
          limbIndex: i,
          baseT: p / 6,
        });
      }
    }

    // 4. Translucent Magnetic Flux Guide Rails linking limbs & yokes
    const fluxGuideMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.18,
    });
    const fluxRightX = isOpenDelta ? LIMB_X[1] : LIMB_X[2];
    const fluxLoopPoints = [
      new THREE.Vector3(LIMB_X[0], -1.72, 0.5),
      new THREE.Vector3(fluxRightX, -1.72, 0.5),
      new THREE.Vector3(fluxRightX, 2.08, 0.5),
      new THREE.Vector3(LIMB_X[0], 2.08, 0.5),
      new THREE.Vector3(LIMB_X[0], -1.72, 0.5),
    ];
    const fluxLoopCurve = new THREE.CatmullRomCurve3(fluxLoopPoints, false, 'catmullrom', 0.05);
    const fluxLoopMesh = new THREE.Mesh(
      new THREE.TubeGeometry(fluxLoopCurve, 48, 0.032, 8, false),
      fluxGuideMat
    );
    this.transformerGroup.add(fluxLoopMesh);

    // 5. Dynamic 3D Busbars (Primary & Secondary Interconnection Topology)
    this.buildTopologyBusbars(ratings, priPalette, secPalette, lvPorcelain, brassMat);

    // Re-apply X-Ray state if active
    this.applyXrayMaterials();
  }

  buildTopologyBusbars(ratings, priPalette, secPalette, lvPorcelain, brassMat) {
    const priType = ratings.primary.winding;
    const secType = ratings.secondary.winding;

    // Primary HV Interconnects (Rear side, z = -0.58 to -1.25)
    if (priType === 'delta') {
      const bus = createBusbar(
        [
          new THREE.Vector3(LIMB_X[0], 1.25, -0.82),
          new THREE.Vector3(LIMB_X[0], 1.55, -1.25),
          new THREE.Vector3(LIMB_X[1], 1.55, -1.25),
          new THREE.Vector3(LIMB_X[2], 1.55, -1.25),
          new THREE.Vector3(LIMB_X[2], -0.88, -1.25),
          new THREE.Vector3(LIMB_X[0], -0.88, -1.25),
          new THREE.Vector3(LIMB_X[0], 1.25, -0.82),
        ],
        0.045,
        0xf59e0b
      );
      this.transformerGroup.add(bus);
      this.registerExplodeTarget(bus, new THREE.Vector3(0, 0.35, -1.45));
    } else if (priType === 'wye') {
      const bus = createBusbar(
        [
          new THREE.Vector3(LIMB_X[0], -0.95, -0.85),
          new THREE.Vector3(LIMB_X[0], -1.15, -1.15),
          new THREE.Vector3(LIMB_X[2], -1.15, -1.15),
          new THREE.Vector3(LIMB_X[2], -0.95, -0.85),
        ],
        0.05,
        0xe2e8f0
      );
      this.transformerGroup.add(bus);
      this.registerExplodeTarget(bus, new THREE.Vector3(0, 0.35, -1.45));
    } else if (priType === 'open-delta') {
      const bus = createBusbar(
        [
          new THREE.Vector3(LIMB_X[0], 1.25, -0.85),
          new THREE.Vector3(LIMB_X[0], 1.5, -1.2),
          new THREE.Vector3(LIMB_X[1], 1.5, -1.2),
          new THREE.Vector3(LIMB_X[1], -0.85, -1.2),
        ],
        0.05,
        0xf59e0b
      );
      this.transformerGroup.add(bus);
      this.registerExplodeTarget(bus, new THREE.Vector3(0, 0.35, -1.45));
    }

    // Secondary LV Interconnects (Front side, z = +0.58 to +1.2)
    if (secType === 'wye') {
      const x0Pos = new THREE.Vector3(-3.55, 2.42, 0.58);
      const x0Bush = createBushing(0.75, 0.16, lvPorcelain, brassMat);
      x0Bush.position.copy(x0Pos);
      this.transformerGroup.add(x0Bush);
      this.registerInspectable(x0Bush, {
        id: 'x0-neutral',
        kind: 'sbj',
        title: 'X0 Grounded Neutral Bushing & NEC 250.30 SBJ',
      });
      this.registerExplodeTarget(x0Bush, new THREE.Vector3(-0.35, 1.95, 0.55));

      const x0Lbl = createLabelSprite('X0 (NEUTRAL)', 'rgba(226, 232, 240, 0.92)', '#0f172a', 0.85);
      x0Lbl.position.set(x0Pos.x, 3.65, x0Pos.z);
      this.transformerGroup.add(x0Lbl);
      this.registerExplodeTarget(x0Lbl, new THREE.Vector3(-0.35, 1.95, 0.55));

      const neutralBus = createBusbar(
        [
          new THREE.Vector3(LIMB_X[2], -0.9, 0.85),
          new THREE.Vector3(LIMB_X[2], -1.18, 1.15),
          new THREE.Vector3(LIMB_X[1], -1.18, 1.15),
          new THREE.Vector3(LIMB_X[0], -1.18, 1.15),
          new THREE.Vector3(x0Pos.x, -1.18, 1.15),
          new THREE.Vector3(x0Pos.x, 2.55, 0.58),
        ],
        0.055,
        0xe2e8f0
      );
      this.transformerGroup.add(neutralBus);
      this.registerExplodeTarget(neutralBus, new THREE.Vector3(0, 0, 1.35));

      const sbj = createBusbar(
        [
          new THREE.Vector3(x0Pos.x, 2.48, 0.58),
          new THREE.Vector3(x0Pos.x - 0.35, 1.8, 0.95),
          new THREE.Vector3(x0Pos.x - 0.35, -2.15, 0.95),
        ],
        0.055,
        0x16a34a,
        0x16a34a
      );
      this.transformerGroup.add(sbj);
      this.registerInspectable(sbj, {
        id: 'nec-sbj',
        kind: 'sbj',
        title: 'NEC 250.30 System Bonding Jumper (SBJ)',
      });
      this.registerExplodeTarget(sbj, new THREE.Vector3(-0.45, 0, 1.35));

      const gndLbl = createLabelSprite('NEC 250.30 SBJ ⏚', 'rgba(22, 163, 74, 0.9)', '#ffffff', 0.88);
      gndLbl.position.set(x0Pos.x - 0.35, -1.55, 1.35);
      this.transformerGroup.add(gndLbl);
      this.registerExplodeTarget(gndLbl, new THREE.Vector3(-0.45, 0, 1.35));
    } else if (secType === 'delta' || secType === 'high-leg-delta') {
      const secDeltaBus = createBusbar(
        [
          new THREE.Vector3(LIMB_X[0], 1.15, 0.85),
          new THREE.Vector3(LIMB_X[0], 1.48, 1.22),
          new THREE.Vector3(LIMB_X[2], 1.48, 1.22),
          new THREE.Vector3(LIMB_X[2], -0.95, 1.22),
          new THREE.Vector3(LIMB_X[0], -0.95, 1.22),
          new THREE.Vector3(LIMB_X[0], 1.15, 0.85),
        ],
        0.048,
        0x22d3ee
      );
      this.transformerGroup.add(secDeltaBus);
      this.registerExplodeTarget(secDeltaBus, new THREE.Vector3(0, 0, 1.35));

      if (secType === 'high-leg-delta') {
        const x0Pos = new THREE.Vector3(-3.55, 2.42, 0.58);
        const x0Bush = createBushing(0.75, 0.16, lvPorcelain, brassMat);
        x0Bush.position.copy(x0Pos);
        this.transformerGroup.add(x0Bush);
        this.registerInspectable(x0Bush, {
          id: 'x0-highleg-ct',
          kind: 'sbj',
          title: 'X0 Center-Tap Neutral (A–C Winding) & NEC 250.30 SBJ',
        });
        this.registerExplodeTarget(x0Bush, new THREE.Vector3(-0.35, 1.95, 0.55));

        const x0Lbl = createLabelSprite('X0 (A-C TAP)', 'rgba(226, 232, 240, 0.92)', '#0f172a', 0.85);
        x0Lbl.position.set(x0Pos.x, 3.65, x0Pos.z);
        this.transformerGroup.add(x0Lbl);
        this.registerExplodeTarget(x0Lbl, new THREE.Vector3(-0.35, 1.95, 0.55));

        const ctLead = createBusbar(
          [
            new THREE.Vector3(LIMB_X[0], 0.18, 1.02),
            new THREE.Vector3(x0Pos.x, 0.18, 1.12),
            new THREE.Vector3(x0Pos.x, 2.55, 0.58),
          ],
          0.05,
          0xe2e8f0
        );
        this.transformerGroup.add(ctLead);
        this.registerExplodeTarget(ctLead, new THREE.Vector3(0, 0, 1.35));

        const sbj = createBusbar(
          [
            new THREE.Vector3(x0Pos.x, 2.48, 0.58),
            new THREE.Vector3(x0Pos.x - 0.35, 1.6, 0.95),
            new THREE.Vector3(x0Pos.x - 0.35, -2.15, 0.95),
          ],
          0.05,
          0x16a34a,
          0x16a34a
        );
        this.transformerGroup.add(sbj);
        this.registerInspectable(sbj, {
          id: 'nec-sbj-hl',
          kind: 'sbj',
          title: 'NEC 250.30 Center-Tap System Bonding Jumper',
        });
        this.registerExplodeTarget(sbj, new THREE.Vector3(-0.45, 0, 1.35));
      }
    } else if (secType === 'open-delta') {
      const openSecBus = createBusbar(
        [
          new THREE.Vector3(LIMB_X[0], 1.15, 0.85),
          new THREE.Vector3(LIMB_X[0], 1.45, 1.18),
          new THREE.Vector3(LIMB_X[1], 1.45, 1.18),
          new THREE.Vector3(LIMB_X[1], -0.9, 1.18),
        ],
        0.05,
        0x22d3ee
      );
      this.transformerGroup.add(openSecBus);
      this.registerExplodeTarget(openSecBus, new THREE.Vector3(0, 0, 1.35));
    }

    // Vertical lead risers from coils to bushings
    const activeLimbs = priType === 'open-delta' ? 2 : 3;
    for (let i = 0; i < activeLimbs; i++) {
      const x = LIMB_X[i];
      const hvRiser = createBusbar(
        [new THREE.Vector3(x, 1.15, -0.58), new THREE.Vector3(x, 2.48, -0.58)],
        0.045,
        priPalette[i]
      );
      this.transformerGroup.add(hvRiser);
      this.registerExplodeTarget(hvRiser, new THREE.Vector3(0, 1.15, -0.95));

      const lvRiser = createBusbar(
        [new THREE.Vector3(x, 1.15, 0.58), new THREE.Vector3(x, 2.48, 0.58)],
        0.045,
        secPalette[i]
      );
      this.transformerGroup.add(lvRiser);
      this.registerExplodeTarget(lvRiser, new THREE.Vector3(0, 1.15, 0.95));
    }
  }

  applyXrayMaterials() {
    const isXray = this.mode === 'xray';
    this.coreMeshes.forEach((mesh) => {
      mesh.material.transparent = isXray;
      mesh.material.opacity = isXray ? 0.24 : 1.0;
      mesh.material.depthWrite = !isXray;
      mesh.material.needsUpdate = true;
    });
    this.hvCoilMats.forEach(({ mat }) => {
      mat.transparent = isXray;
      mat.opacity = isXray ? 0.3 : 1.0;
      mat.depthWrite = !isXray;
      mat.needsUpdate = true;
    });
  }

  /**
   * Builds the 3D Rotating Phasor Clock + Propagating 3-Phase Sine-Wave Helix
   */
  buildPhasorStage() {
    disposeGroup(this.phasorGroup, this.sharedTextures);

    const dialZ = 2.2;
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(2.65, 0.045, 12, 64),
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.4 })
    );
    ring.position.set(0, 0.6, dialZ);
    this.phasorGroup.add(ring);

    for (let h = 0; h < 12; h++) {
      const angle = Math.PI / 2 - h * (Math.PI / 6);
      const tick = new THREE.Mesh(
        new THREE.BoxGeometry(0.06, h % 3 === 0 ? 0.28 : 0.16, 0.06),
        new THREE.MeshBasicMaterial({ color: h === 0 ? 0xf59e0b : 0x94a3b8 })
      );
      tick.position.set(Math.cos(angle) * 2.52, 0.6 + Math.sin(angle) * 2.52, dialZ);
      tick.rotation.z = angle - Math.PI / 2;
      this.phasorGroup.add(tick);

      if (h % 3 === 0 || h === 1 || h === 11) {
        const hourNum = h === 0 ? '12' : String(h);
        const lbl = createLabelSprite(hourNum, 'rgba(15, 23, 42, 0.78)', h === 0 ? '#f59e0b' : '#cbd5e1', 0.5);
        lbl.position.set(Math.cos(angle) * 3.12, 0.6 + Math.sin(angle) * 3.12, dialZ);
        this.phasorGroup.add(lbl);
      }
    }

    // Time axis spine extending backward along -Z
    const axis = new THREE.Mesh(
      new THREE.CylinderGeometry(0.035, 0.035, 8.2, 10),
      new THREE.MeshBasicMaterial({ color: 0x475569 })
    );
    axis.rotation.x = Math.PI / 2;
    axis.position.set(0, 0.6, dialZ - 4.1);
    this.phasorGroup.add(axis);

    const hvArrows = [];
    const lvArrows = [];
    const hvWaveLines = [];
    const lvWaveLines = [];

    const segs = 80;
    const defaultColors = [0xf59e0b, 0xef4444, 0x3b82f6];
    const lvDefaultColors = [0x22d3ee, 0xf97316, 0x60a5fa];

    for (let i = 0; i < 3; i++) {
      const hvArrow = new THREE.ArrowHelper(
        new THREE.Vector3(0, 1, 0),
        new THREE.Vector3(0, 0.6, dialZ),
        2.35,
        defaultColors[i],
        0.38,
        0.22
      );
      this.phasorGroup.add(hvArrow);
      hvArrows.push(hvArrow);

      const lvArrow = new THREE.ArrowHelper(
        new THREE.Vector3(0, 1, 0),
        new THREE.Vector3(0, 0.6, dialZ + 0.14),
        1.72,
        lvDefaultColors[i],
        0.32,
        0.19
      );
      this.phasorGroup.add(lvArrow);
      lvArrows.push(lvArrow);

      const hvPos = new Float32Array((segs + 1) * 3);
      const hvGeom = new THREE.BufferGeometry();
      hvGeom.setAttribute('position', new THREE.BufferAttribute(hvPos, 3));
      const hvLine = new THREE.Line(
        hvGeom,
        new THREE.LineBasicMaterial({ color: defaultColors[i], transparent: true, opacity: 0.78 })
      );
      this.phasorGroup.add(hvLine);
      hvWaveLines.push(hvLine);

      const lvPos = new Float32Array((segs + 1) * 3);
      const lvGeom = new THREE.BufferGeometry();
      lvGeom.setAttribute('position', new THREE.BufferAttribute(lvPos, 3));
      const lvLine = new THREE.Line(
        lvGeom,
        new THREE.LineBasicMaterial({ color: lvDefaultColors[i], transparent: true, opacity: 0.92 })
      );
      this.phasorGroup.add(lvLine);
      lvWaveLines.push(lvLine);
    }

    const timeLbl = createLabelSprite('TIME AXIS (ωt →)', 'rgba(15, 23, 42, 0.8)', '#38bdf8', 0.9);
    timeLbl.position.set(0, -1.7, dialZ - 5.6);
    this.phasorGroup.add(timeLbl);

    this.phasorActors = {
      dialZ,
      segs,
      hvArrows,
      lvArrows,
      hvWaveLines,
      lvWaveLines,
    };
  }

  syncPhasorColors() {
    if (!this.phasorActors || !this.state) return;
    const { ratings } = this.state;
    const priPal = getPhasePalette(ratings.primary.vLine, false);
    const secPal = getPhasePalette(ratings.secondary.vLine, ratings.connection === 'high-leg-delta');

    for (let i = 0; i < 3; i++) {
      const hvCol = priPal[i] === 0x334155 ? 0xf59e0b : priPal[i];
      const lvCol = secPal[i] === 0x334155 ? 0x22d3ee : secPal[i];
      this.phasorActors.hvArrows[i].setColor(new THREE.Color(hvCol));
      this.phasorActors.hvWaveLines[i].material.color.setHex(hvCol);
      this.phasorActors.lvArrows[i].setColor(new THREE.Color(lvCol));
      this.phasorActors.lvWaveLines[i].material.color.setHex(lvCol);
    }
  }

  updateHud() {
    if (!this.hudEl || !this.state) return;
    const { ratings, vectorGroup, fault, taps } = this.state;
    const modeLabel =
      this.mode === 'core'
        ? this.exploded
          ? 'EXPLODED ASSEMBLY'
          : 'CORE & MAGNETIC FLUX'
        : this.mode === 'xray'
        ? 'X-RAY CUTAWAY'
        : '3D PHASOR HELIX';
    const faultAlert =
      this.faultTimer > 0
        ? `<div style="color:#ef4444;font-weight:700;margin-top:3px">⚡ BOLTED FAULT SURGE: I_sc = ${fault.iScInfiniteKa.toFixed(
            2
          )} kA (${fault.percentZ}% Z)</div>`
        : '';
    const exciteNote =
      taps.excitationRatio > 1.05
        ? `<div style="color:#f59e0b;margin-top:2px">⚠ CORE EXCITATION: ${(
            taps.excitationRatio * 100
          ).toFixed(1)}% OF TAP</div>`
        : '';

    this.hudEl.innerHTML = `
      <div class="three-hud-card">
        <div class="three-hud-title">${ratings.meta.fullName} · ${vectorGroup.designation} [${modeLabel}]</div>
        <div class="three-hud-row">
          <span>HV: ${ratings.primary.vLine.toFixed(0)}V (${ratings.primary.iLine.toFixed(1)}A)</span>
          <span>LV: ${ratings.secondary.vLine.toFixed(0)}V (${ratings.secondary.iLine.toFixed(1)}A)</span>
          <span>Shift: ${vectorGroup.phaseShiftDeg >= 0 ? '+' : ''}${vectorGroup.phaseShiftDeg}°</span>
          <span>Tap: ${taps.tapPercent > 0 ? '+' : ''}${taps.tapPercent.toFixed(1)}%</span>
        </div>
        ${exciteNote}
        ${faultAlert}
      </div>
    `;
  }

  animate() {
    this.rafId = requestAnimationFrame(this.animate);
    const dt = Math.min(this.clock.getDelta(), 0.05);

    if (this.playing) {
      this.simTime += dt * 1.85 * this.speed;
    }

    // Smooth camera preset transitions
    if (this.cameraTargetPos && this.cameraTargetLook) {
      this.camera.position.lerp(this.cameraTargetPos, 0.1);
      this.controls.target.lerp(this.cameraTargetLook, 0.1);
      if (this.camera.position.distanceTo(this.cameraTargetPos) < 0.06) {
        this.cameraTargetPos = null;
        this.cameraTargetLook = null;
      }
    }

    // Smooth Exploded Assembly interpolation
    const targetExplode = this.exploded ? 1 : 0;
    if (Math.abs(this.explodeFactor - targetExplode) > 0.002) {
      this.explodeFactor += (targetExplode - this.explodeFactor) * Math.min(1, dt * 7.5);
      this.explodeTargets.forEach(({ obj, basePos, offset }) => {
        const refY = obj.userData.baseY !== undefined ? obj.userData.baseY : basePos.y;
        obj.position.set(
          basePos.x + offset.x * this.explodeFactor,
          refY + offset.y * this.explodeFactor,
          basePos.z + offset.z * this.explodeFactor
        );
      });
    }

    const shiftRad = this.state ? this.state.vectorGroup.phaseShiftDeg * DEG2RAD : 0;
    const overExcited = this.state && this.state.taps.excitationRatio > 1.05;

    // 1. Update Fault Surge Timer + Electromagnetic Vibration & Arc Flash Light
    if (this.faultTimer > 0) {
      this.faultTimer = Math.max(0, this.faultTimer - dt);
      const decay = Math.min(1, this.faultTimer / 1.4);
      const pulse = 0.55 + 0.45 * Math.sin(this.simTime * 22);
      this.faultLight.intensity = decay * (2.5 + 3.0 * pulse);
      this.transformerGroup.position.x = Math.sin(this.simTime * 65) * 0.045 * decay;

      this.faultRings.forEach((ring, idx) => {
        ring.material.opacity = decay * pulse;
        const s = 1.0 + 0.4 * Math.sin(this.simTime * 16 + idx * 2.1);
        ring.scale.set(s, s, 1);
      });

      if (this.faultTimer === 0) {
        this.faultLight.intensity = 0;
        this.transformerGroup.position.x = 0;
        this.faultRings.forEach((ring) => {
          ring.material.opacity = 0;
        });
        this.updateHud();
      }
    }

    // 2. Animate HV & LV Coils (reflecting exact 120 deg spacing + IEC phase shift)
    this.hvCoilMats.forEach(({ mat, phaseIndex }) => {
      const wave = 0.5 + 0.5 * Math.cos(this.simTime + PHASE_OFFSETS[phaseIndex]);
      const baseGlow = overExcited ? 0.55 : 0.14;
      mat.emissiveIntensity = baseGlow + wave * 0.42;
    });

    this.lvCoilMats.forEach(({ mat, phaseIndex }) => {
      const wave = 0.5 + 0.5 * Math.cos(this.simTime + PHASE_OFFSETS[phaseIndex] + shiftRad);
      const faultBoost = this.faultTimer > 0 ? 0.85 : 0;
      mat.emissiveIntensity = 0.18 + wave * 0.48 + faultBoost;
    });

    // 3. Animate High-Leg Hazard Ring
    if (this.highLegRing) {
      const p = 0.55 + 0.45 * Math.sin(this.simTime * 4.5);
      this.highLegRing.material.opacity = p;
      const sc = 1 + 0.06 * Math.sin(this.simTime * 4.5);
      this.highLegRing.scale.set(sc, sc, 1);
    }

    // 4. Animate 3-Phase Magnetic Flux Particles inside the 3 limbs
    this.fluxParticles.forEach((fp) => {
      const phi = Math.cos(this.simTime + PHASE_OFFSETS[fp.limbIndex]);
      const yFrac = (fp.baseT + this.simTime * 0.22 * (phi >= 0 ? 1 : -1)) % 1;
      const normY = yFrac < 0 ? yFrac + 1 : yFrac;
      fp.mesh.position.y = -1.45 + normY * 3.3;
      const mag = Math.abs(phi);
      const scale = 0.55 + mag * 0.85;
      fp.mesh.scale.setScalar(scale);
      fp.mesh.material.color.setHex(
        this.faultTimer > 0 ? 0xef4444 : phi >= 0 ? 0x38bdf8 : 0xf59e0b
      );
      fp.mesh.material.opacity = 0.28 + mag * 0.72;
    });

    // 5. Animate 3D Phasor Clock & Propagating 3-Phase Sine Waves (when in phasor mode)
    if (this.phasorGroup.visible && this.phasorActors) {
      const { dialZ, segs, hvArrows, lvArrows, hvWaveLines, lvWaveLines } = this.phasorActors;
      const isOpenDelta = this.state && this.state.ratings.connection === 'open-delta';
      const isHighLeg = this.state && this.state.ratings.connection === 'high-leg-delta';

      for (let i = 0; i < 3; i++) {
        const hvAngle = Math.PI / 2 + this.simTime + PHASE_OFFSETS[i];
        const lvAngle = Math.PI / 2 + this.simTime + PHASE_OFFSETS[i] + shiftRad;
        const lvMag = isHighLeg && i === 1 ? 2.22 : 1.72;

        hvArrows[i].setDirection(new THREE.Vector3(Math.cos(hvAngle), Math.sin(hvAngle), 0).normalize());
        lvArrows[i].setDirection(new THREE.Vector3(Math.cos(lvAngle), Math.sin(lvAngle), 0).normalize());
        lvArrows[i].setLength(lvMag, 0.32, 0.19);
        hvArrows[i].visible = !(isOpenDelta && i === 2);
        lvArrows[i].visible = !(isOpenDelta && i === 2);
        hvWaveLines[i].visible = !(isOpenDelta && i === 2);
        lvWaveLines[i].visible = !(isOpenDelta && i === 2);

        const hvAttr = hvWaveLines[i].geometry.attributes.position;
        const lvAttr = lvWaveLines[i].geometry.attributes.position;
        for (let s = 0; s <= segs; s++) {
          const frac = s / segs;
          const z = dialZ - frac * 7.8;
          const tShift = frac * Math.PI * 3.0;
          const aH = hvAngle - tShift;
          const aL = lvAngle - tShift;
          hvAttr.setXYZ(s, Math.cos(aH) * 2.35, 0.6 + Math.sin(aH) * 2.35, z);
          lvAttr.setXYZ(s, Math.cos(aL) * lvMag, 0.6 + Math.sin(aL) * lvMag, z);
        }
        hvAttr.needsUpdate = true;
        lvAttr.needsUpdate = true;
      }
    }

    this.controls.update();
    this.renderer.render(this.scene, this.camera);
  }

  dispose() {
    if (this.rafId) cancelAnimationFrame(this.rafId);
    this.renderer.domElement.removeEventListener('pointerdown', this._onPointerDown);
    this.renderer.domElement.removeEventListener('pointerup', this._onPointerUp);
    this.resizeObserver.disconnect();
    this.controls.dispose();
    disposeGroup(this.transformerGroup, this.sharedTextures);
    disposeGroup(this.phasorGroup, this.sharedTextures);
    this.lamTex.dispose();
    this.copperTex.dispose();
    this.renderer.dispose();
  }
}

// Bootstrap the 3D lab on demand and return the controller API
export function bootTransformer3D() {
  const stage = document.getElementById('three-stage');
  const hud = document.getElementById('three-hud');
  const inspector = document.getElementById('three-inspector');
  const fallback = document.getElementById('three-fallback');
  if (!stage) return null;

  try {
    const lab = new Transformer3DLab(stage, hud, inspector);
    if (fallback) fallback.hidden = true;

    const api = {
      lab,
      updateState: (solved) => lab.updateState(solved),
      setMode: (mode) => lab.setMode(mode),
      setPlaying: (p) => lab.setPlaying(p),
      setSpeed: (s) => lab.setSpeed(s),
      setExploded: (e) => lab.setExploded(e),
      setAutoRotate: (r) => lab.setAutoRotate(r),
      setCameraPreset: (p) => lab.setCameraPreset(p),
      setTheme: (t) => lab.setTheme(t),
      triggerFaultSurge: () => lab.triggerFaultSurge(),
      resize: () => lab.handleResize(),
      dispose: () => lab.dispose(),
    };

    window.Transformer3D = api;
    return api;
  } catch (err) {
    if (fallback) {
      fallback.hidden = false;
      fallback.innerHTML = `
        <strong>WebGL / Three.js 3D Viewport Unavailable</strong>
        <span>${err.message || 'Unable to initialize WebGL context.'}</span>
        <span>All calculator metrics, 2D SVG schematics, and phasor clocks remain 100% active.</span>
      `;
    }
    return null;
  }
}
