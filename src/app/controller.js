/**
 * Three-Phase Transformer Interactive Reference & Calculator — App Controller
 * Coordinates DOM inputs, TransformerEngine, 2D SVG views, Step-by-Step Traces,
 * and the lazy-loaded Three.js 3D Transformer Lab.
 */
import * as Engine from '../engine/transformerEngine.js';
import * as SVG from '../svg/visualizers.js';

export function initApp() {
  let scene3d = null;

  const PRESETS = {
    commercial75: {
      connection: 'delta-wye',
      kva: 75,
      vPriLL: 480,
      vSecLL: 208,
      percentZ: 4.5,
      clockIndex: 11,
      tapPercent: 0,
      vPriApplied: '',
      necScheme: 'primary-only',
      upstreamMvaSc: '',
      xrRatio: 3.5,
    },
    mv500: {
      connection: 'delta-wye',
      kva: 500,
      vPriLL: 13800,
      vSecLL: 480,
      percentZ: 5.75,
      clockIndex: 1,
      tapPercent: 0,
      vPriApplied: '',
      necScheme: 'primary-and-secondary',
      upstreamMvaSc: 250,
      xrRatio: 6.0,
    },
    highleg45: {
      connection: 'high-leg-delta',
      kva: 45,
      vPriLL: 480,
      vSecLL: 240,
      percentZ: 3.8,
      clockIndex: 0,
      tapPercent: 0,
      vPriApplied: '',
      necScheme: 'primary-only',
      upstreamMvaSc: '',
      xrRatio: 2.5,
    },
    opendelta50: {
      connection: 'open-delta',
      kva: 50,
      vPriLL: 480,
      vSecLL: 240,
      percentZ: 3.5,
      clockIndex: 0,
      tapPercent: 0,
      vPriApplied: '',
      necScheme: 'primary-and-secondary',
      upstreamMvaSc: '',
      xrRatio: 2.8,
    },
    wyedelta150: {
      connection: 'wye-delta',
      kva: 150,
      vPriLL: 480,
      vSecLL: 208,
      percentZ: 4.8,
      clockIndex: 1,
      tapPercent: -2.5,
      vPriApplied: 470,
      necScheme: 'primary-and-secondary',
      upstreamMvaSc: '',
      xrRatio: 4.2,
    },
  };

  let state = { ...PRESETS.commercial75 };
  let lastSolved = null;
  let selectedTraceKey = 'fla';

  const $ = (id) => document.getElementById(id);

  function fmt(val, digits = 2) {
    if (val === null || val === undefined || !Number.isFinite(val)) return '—';
    return val.toLocaleString(undefined, {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
    });
  }

  function readInputsFromDom() {
    const kva = parseFloat($('inp-kva').value);
    const vPriLL = parseFloat($('inp-vpri').value);
    const vSecLL = parseFloat($('inp-vsec').value);
    const percentZ = parseFloat($('inp-z').value);
    const clockIndex = parseInt($('inp-clock').value, 10);
    const tapPercent = parseFloat($('inp-tap').value);
    const vPriAppliedRaw = $('inp-vapp').value.trim();
    const upstreamRaw = $('inp-mvasc').value.trim();
    const xrRaw = $('inp-xr').value.trim();
    const necScheme = $('inp-nec').value;

    state = {
      ...state,
      kva,
      vPriLL,
      vSecLL,
      percentZ,
      clockIndex,
      tapPercent,
      vPriApplied: vPriAppliedRaw === '' ? null : parseFloat(vPriAppliedRaw),
      upstreamMvaSc: upstreamRaw === '' ? null : parseFloat(upstreamRaw),
      xrRatio: xrRaw === '' ? null : parseFloat(xrRaw),
      necScheme,
    };
  }

  function writeStateToDom() {
    $('inp-kva').value = state.kva;
    $('inp-vpri').value = state.vPriLL;
    $('inp-vsec').value = state.vSecLL;
    $('inp-z').value = state.percentZ;
    $('inp-clock').value = state.clockIndex;
    $('inp-tap').value = state.tapPercent;
    $('inp-vapp').value = state.vPriApplied ?? '';
    $('inp-mvasc').value = state.upstreamMvaSc ?? '';
    $('inp-xr').value = state.xrRatio ?? '';
    $('inp-nec').value = state.necScheme;

    document.querySelectorAll('.topo-btn').forEach((btn) => {
      const active = btn.dataset.topo === state.connection;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    const kvaLabel = $('lbl-kva-text');
    const kvaHint = $('hint-kva');
    if (state.connection === 'open-delta') {
      kvaLabel.textContent = 'Single-Unit Rated kVA';
      kvaHint.textContent = '2-unit bank delivers √3 × unit kVA (57.7% of closed Δ)';
    } else {
      kvaLabel.textContent = '3-Phase Rated kVA';
      kvaHint.textContent = 'Nameplate apparent power S = √3 · V_L · I_L';
    }
  }

  function renderWarnings(warnings) {
    const stack = $('warnings-stack');
    if (!warnings || warnings.length === 0) {
      stack.innerHTML = '';
      return;
    }
    stack.innerHTML = warnings
      .map(
        (w) => `
      <div class="alert ${w.severity}">
        <span class="alert-badge">${w.code}</span>
        <span>${w.message}</span>
      </div>
    `
      )
      .join('');
  }

  function renderResults(solved) {
    const { ratings, vectorGroup, fault, taps, nec } = solved;

    $('res-topo-tag').textContent = `${ratings.meta.fullName} · ${vectorGroup.designation}`;
    $('pri-winding-pill').textContent = `${ratings.primary.winding.toUpperCase()} · H1–H3`;
    $('sec-winding-pill').textContent = ratings.meta.hasNeutral
      ? `${ratings.secondary.winding.toUpperCase()} · X0–X3`
      : `${ratings.secondary.winding.toUpperCase()} · X1–X3`;

    // Primary side metrics
    $('val-pri-vl').textContent = `${fmt(ratings.primary.vLine, 1)} V`;
    $('val-pri-vp').textContent = `${fmt(ratings.primary.vPhase, 1)} V`;
    $('val-pri-il').textContent = `${fmt(ratings.primary.iLine, 2)} A`;
    $('val-pri-ip').textContent = `${fmt(ratings.primary.iPhase, 2)} A`;

    // Secondary side metrics
    $('val-sec-vl').textContent = `${fmt(ratings.secondary.vLine, 1)} V`;
    $('val-sec-vp').textContent = ratings.secondary.highLegVoltages
      ? `${fmt(ratings.secondary.highLegVoltages.vAN, 0)} / ${fmt(
          ratings.secondary.highLegVoltages.vBN,
          1
        )} V (HL)`
      : `${fmt(ratings.secondary.vPhase, 1)} V`;
    $('val-sec-il').textContent = `${fmt(ratings.secondary.iLine, 2)} A`;
    $('val-sec-ip').textContent = `${fmt(ratings.secondary.iPhase, 2)} A`;

    // Summary engineering cards
    $('val-turns').textContent = `${fmt(ratings.turnsRatio, 3)} : 1`;
    $('sub-turns').textContent = `Line ratio ${fmt(ratings.lineVoltageRatio, 3)}:1 · Bank ${fmt(
      ratings.bankKva,
      1
    )} kVA`;

    $('val-tap-out').textContent = `${fmt(taps.vSecActualLL, 1)} V`;
    const devSign = taps.vSecDeviationPct >= 0 ? '+' : '';
    $('sub-tap-out').textContent = `${devSign}${fmt(taps.vSecDeviationPct, 2)}% vs nom${
      taps.vSecActualLN ? ` (${fmt(taps.vSecActualLN, 1)} V L-N)` : ''
    }`;

    const iscDisplay =
      fault.iScSourceLimitedKa !== null ? fault.iScSourceLimitedKa : fault.iScInfiniteKa;
    $('val-isc').textContent = `${fmt(iscDisplay, 2)} kA`;
    $('sub-isc').textContent =
      fault.iScSourceLimitedKa !== null
        ? `Source-limited (Inf: ${fmt(fault.iScInfiniteKa, 2)} kA)`
        : `Infinite-bus upper bound (%Z=${fault.percentZ}%)`;

    const priOcpdA = nec.primary.standardOcpd.amps;
    const secOcpdA =
      nec.secondary.required && nec.secondary.standardOcpd ? nec.secondary.standardOcpd.amps : null;
    $('val-ocpd').textContent = priOcpdA ? `${priOcpdA} A` : '>6000 A';
    $('sub-ocpd').textContent = secOcpdA
      ? `Pri ${nec.primary.multiplierPct}% · Sec ${secOcpdA} A (${nec.secondary.multiplierPct}%)`
      : `Pri ${nec.primary.multiplierPct}% (${nec.table.replace('NEC Table ', '')})`;
  }

  function renderTraces(solved) {
    const { ratings, vectorGroup, fault, taps, nec } = solved;
    const cards = [
      {
        key: 'fla',
        title: '1. Full-Load Line Currents (I_FLA)',
        tag: 'S = √3 · V_L · I_L',
        formula: 'I_L = (kVA × 1000) / (√3 × V_L)',
        subst: `I_pri = (${fmt(ratings.bankKva, 1)} × 1000) / (1.7321 × ${ratings.primary.vLine}) = ${fmt(
          ratings.primary.iLine,
          2
        )} A\nI_sec = (${fmt(ratings.bankKva, 1)} × 1000) / (1.7321 × ${ratings.secondary.vLine}) = ${fmt(
          ratings.secondary.iLine,
          2
        )} A`,
        cite: `Dimensional check S_pri = S_sec = ${fmt(ratings.sVA / 1000, 2)} kVA (${
          ratings.invariantOk ? 'PASS' : 'FAIL'
        }).`,
      },
      {
        key: 'winding',
        title: '2. Phase Values & Turns Ratio (a)',
        tag: ratings.meta.label,
        formula: 'a = N_1 / N_2 = V_φ1 / V_φ2',
        subst: `a = ${fmt(ratings.primary.vPhase, 2)} V / ${fmt(
          ratings.secondary.vPhase,
          2
        )} V = ${fmt(ratings.turnsRatio, 4)} : 1 (Line ratio = ${fmt(
          ratings.lineVoltageRatio,
          4
        )}:1)`,
        cite: `Primary ${ratings.primary.winding.toUpperCase()} (I_φ1 = ${fmt(
          ratings.primary.iPhase,
          2
        )} A) · Secondary ${ratings.secondary.winding.toUpperCase()} (I_φ2 = ${fmt(
          ratings.secondary.iPhase,
          2
        )} A).`,
      },
      {
        key: 'taps',
        title: '3. Tap Changer & No-Load Output',
        tag: `Tap ${taps.tapPercent > 0 ? '+' : ''}${taps.tapPercent}%`,
        formula: 'V_sec,actual = V_sec,nom × (V_in / V_pri,tap)',
        subst: `V_sec,actual = ${taps.vSecNom} × (${fmt(taps.vPriApplied, 1)} / ${fmt(
          taps.vPriTapRating,
          1
        )}) = ${fmt(taps.vSecActualLL, 2)} V L-L`,
        cite: `Effective turns ratio a_eff = ${fmt(
          taps.effectiveTurnsRatio,
          4
        )} · Core excitation = ${fmt(taps.excitationRatio * 100, 1)}% of tap rating.`,
      },
      {
        key: 'fault',
        title: '4. Bolted 3-Phase Short-Circuit Current',
        tag: `%Z = ${fault.percentZ}%`,
        formula: 'I_sc = I_sec,FLA / Z_pu  (Z_base = V_L2² / S)',
        subst: `I_sc(inf) = ${fmt(fault.iSecFLA, 2)} / ${fault.zPu.toFixed(4)} = ${fmt(
          fault.iScInfiniteAmps,
          0
        )} A (${fmt(fault.iScInfiniteKa, 2)} kA)${
          fault.iScSourceLimitedKa !== null
            ? ` | Source-limited: ${fmt(fault.iScSourceLimitedKa, 2)} kA`
            : ''
        }${fault.iScAsymKa !== null ? ` | 1st-cycle Asym: ${fmt(fault.iScAsymKa, 2)} kA` : ''}`,
        cite: `Z_base = ${fmt(fault.zBaseOhms, 4)} Ω · Z_xfmr = ${fmt(
          fault.zXfmrOhms,
          5
        )} Ω (IEEE C57 / C37).`,
      },
      {
        key: 'nec',
        title: '5. NEC 450.3 Overcurrent Protection',
        tag: nec.table,
        formula: 'I_max = I_FLA × Multiplier → NEC 240.6(A) standard size',
        subst: `Primary: ${fmt(ratings.primary.iLine, 2)} A × ${nec.primary.multiplierPct}% = ${fmt(
          nec.primary.rawAmps,
          2
        )} A → ${nec.primary.standardOcpd.amps || '>6000'} A${
          nec.secondary.required
            ? ` | Secondary: ${fmt(ratings.secondary.iLine, 2)} A × ${
                nec.secondary.multiplierPct
              }% = ${fmt(nec.secondary.rawAmps, 2)} A → ${
                nec.secondary.standardOcpd.amps || '>6000'
              } A`
            : ''
        }`,
        cite: nec.primary.citation,
      },
      {
        key: 'vector',
        title: '6. IEC 60076 Vector Group Displacement',
        tag: vectorGroup.designation,
        formula: 'θ = −30° × Clock Index (CCW positive)',
        subst: `Clock ${vectorGroup.clockIndex} → ${vectorGroup.leadLagText}`,
        cite: `${vectorGroup.parallelGroup}.`,
      },
    ];

    $('trace-grid').innerHTML = cards
      .map(
        (c) => `
      <article class="trace-card ${selectedTraceKey === c.key ? 'highlighted' : ''}" data-trace-card="${c.key}">
        <h4><span>${c.title}</span><span class="panel-tag">${c.tag}</span></h4>
        <div class="trace-formula">${c.formula}</div>
        <div class="trace-subst">${c.subst.replace(/\n/g, '<br>')}</div>
        <div class="trace-cite">${c.cite}</div>
      </article>
    `
      )
      .join('');
  }

  function updateParallelChecker() {
    const a = parseInt($('par-clock-a').value, 10);
    const b = parseInt($('par-clock-b').value, 10);
    const res = Engine.checkParallelCompatibility(a, b);
    const box = $('par-result');
    box.innerHTML = `
      <div class="alert ${res.severity}">
        <span class="alert-badge">${
          res.compatible ? 'PARALLEL OK' : res.requiresRewiring ? 'ROLL PHASES' : 'SHORT CIRCUIT'
        }</span>
        <span>${res.message}</span>
      </div>
    `;
  }

  function recalculate() {
    try {
      const solved = Engine.solveAll(state);
      lastSolved = solved;
      renderWarnings(solved.warnings);
      renderResults(solved);
      renderTraces(solved);

      // Update 2D SVG canvases
      $('svg-schematic-stage').innerHTML = SVG.renderWindingSchematic(solved);
      $('svg-phasor-stage').innerHTML = SVG.renderPhasorClock(solved);

      // Keep parallel checker Clock A synced to active vector group
      const parA = $('par-clock-a');
      if (parA && Array.from(parA.options).some((o) => o.value === String(solved.vectorGroup.clockIndex))) {
        parA.value = String(solved.vectorGroup.clockIndex);
      }
      updateParallelChecker();

      // Push live solved state into Three.js 3D Lab
      if (scene3d) {
        scene3d.updateState(solved);
      }
    } catch (err) {
      renderWarnings([
        {
          severity: 'danger',
          code: 'INPUT-RANGE',
          message: err.message,
        },
      ]);
    }
  }

  function switchTab(tabId) {
    document.querySelectorAll('.tab-btn').forEach((btn) => {
      const active = btn.dataset.tab === tabId;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    document.querySelectorAll('.tab-pane').forEach((pane) => {
      pane.classList.toggle('active', pane.id === `pane-${tabId}`);
    });
    if (tabId === '3d' && scene3d) {
      requestAnimationFrame(() => scene3d.resize());
    }
  }

  function bindEvents() {
    // Topology buttons
    document.querySelectorAll('.topo-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const topo = btn.dataset.topo;
        state.connection = topo;
        const meta = Engine.TOPOLOGY_META[topo];
        if (meta && !meta.validClocks.includes(state.clockIndex)) {
          state.clockIndex = meta.defaultClock;
        }
        if (topo === 'high-leg-delta' && state.vSecLL === 208) {
          state.vSecLL = 240;
        }
        writeStateToDom();
        recalculate();
      });
    });

    // Quick preset pills
    document.querySelectorAll('.preset-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        const preset = PRESETS[pill.dataset.preset];
        if (!preset) return;
        state = { ...preset };
        writeStateToDom();
        recalculate();
      });
    });

    // Live input listeners
    [
      'inp-kva',
      'inp-vpri',
      'inp-vsec',
      'inp-z',
      'inp-clock',
      'inp-tap',
      'inp-vapp',
      'inp-mvasc',
      'inp-xr',
      'inp-nec',
    ].forEach((id) => {
      const el = $(id);
      el.addEventListener('input', () => {
        readInputsFromDom();
        recalculate();
      });
      el.addEventListener('change', () => {
        readInputsFromDom();
        recalculate();
      });
    });

    // Visualizer tabs
    document.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    // Clickable metrics & summary cards → jump to Step-by-Step Formula Trace
    document.querySelectorAll('[data-trace]').forEach((el) => {
      el.addEventListener('click', () => {
        selectedTraceKey = el.dataset.trace;
        document.querySelectorAll('[data-trace]').forEach((n) => n.classList.remove('selected'));
        el.classList.add('selected');
        if (lastSolved) renderTraces(lastSolved);
        switchTab('trace');
      });
    });

    // Parallel compatibility checker selectors
    $('par-clock-a').addEventListener('change', updateParallelChecker);
    $('par-clock-b').addEventListener('change', updateParallelChecker);

    // Theme toggle (syncs CSS + Three.js lighting)
    $('btn-theme').addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') || 'dark';
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      $('btn-theme').textContent = next === 'dark' ? '☀ Light Theme' : '☾ Dark Theme';
      if (scene3d) {
        scene3d.setTheme(next);
      }
    });

    // Three.js 3D Toolbar Controls
    let isExploded = false;
    let isAutoRotate = false;
    let isPlaying = true;

    // Reset button
    $('btn-reset').addEventListener('click', () => {
      state = { ...PRESETS.commercial75 };
      writeStateToDom();
      recalculate();
      isExploded = false;
      isAutoRotate = false;
      isPlaying = true;
      $('btn-3d-explode').classList.remove('active');
      $('btn-3d-orbit').classList.remove('active');
      $('btn-3d-play').textContent = '⏸ Pause';
      $('inp-3d-speed').value = '1.0';
      $('val-3d-speed').textContent = '1.0×';
      document.querySelectorAll('[data-3d-mode]').forEach((b) =>
        b.classList.toggle('active', b.dataset['3dMode'] === 'core')
      );
      if (scene3d) {
        scene3d.setExploded(false);
        scene3d.setAutoRotate(false);
        scene3d.setPlaying(true);
        scene3d.setSpeed(1.0);
        scene3d.setMode('core');
        scene3d.setCameraPreset('iso');
      }
    });

    document.querySelectorAll('[data-3d-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.dataset['3dMode'];
        document.querySelectorAll('[data-3d-mode]').forEach((b) =>
          b.classList.toggle('active', b === btn)
        );
        if (mode === 'phasor' && isExploded) {
          isExploded = false;
          $('btn-3d-explode').classList.remove('active');
          if (scene3d) scene3d.setExploded(false);
        }
        if (scene3d) {
          scene3d.setMode(mode);
        }
      });
    });

    $('btn-3d-explode').addEventListener('click', () => {
      isExploded = !isExploded;
      $('btn-3d-explode').classList.toggle('active', isExploded);
      if (isExploded) {
        document.querySelectorAll('[data-3d-mode]').forEach((b) => {
          if (b.dataset['3dMode'] === 'phasor') b.classList.remove('active');
        });
      }
      if (scene3d) {
        scene3d.setExploded(isExploded);
      }
    });

    $('btn-3d-orbit').addEventListener('click', () => {
      isAutoRotate = !isAutoRotate;
      $('btn-3d-orbit').classList.toggle('active', isAutoRotate);
      if (scene3d) {
        scene3d.setAutoRotate(isAutoRotate);
      }
    });

    document.querySelectorAll('[data-3d-cam]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (scene3d) {
          scene3d.setCameraPreset(btn.dataset['3dCam']);
        }
      });
    });

    $('btn-3d-play').addEventListener('click', () => {
      isPlaying = !isPlaying;
      $('btn-3d-play').textContent = isPlaying ? '⏸ Pause' : '▶ Play';
      if (scene3d) {
        scene3d.setPlaying(isPlaying);
      }
    });

    $('inp-3d-speed').addEventListener('input', (e) => {
      const sp = parseFloat(e.target.value);
      $('val-3d-speed').textContent = `${sp.toFixed(1)}×`;
      if (scene3d) {
        scene3d.setSpeed(sp);
      }
    });

    $('btn-3d-fault').addEventListener('click', () => {
      const btn = $('btn-3d-fault');
      btn.classList.add('pulsing');
      setTimeout(() => btn.classList.remove('pulsing'), 2600);
      if (scene3d) {
        scene3d.triggerFaultSurge();
        document.querySelectorAll('[data-3d-mode]').forEach((b) =>
          b.classList.toggle('active', b.dataset['3dMode'] === 'core')
        );
      }
    });
  }

  writeStateToDom();
  bindEvents();
  recalculate();

  // Expose engine for console diagnostics
  window.TransformerEngine = Engine;

  // Lazy-load Three.js 3D Lab chunk after initial solver paint
  import('../scene/transformer3d.js')
    .then(({ bootTransformer3D }) => {
      scene3d = bootTransformer3D();
      if (!scene3d) return;
      const theme = document.documentElement.getAttribute('data-theme') || 'dark';
      scene3d.setTheme(theme);
      if (lastSolved) {
        scene3d.updateState(lastSolved);
      }
    })
    .catch((err) => {
      const fallback = $('three-fallback');
      if (fallback) {
        fallback.hidden = false;
        fallback.innerHTML = `
          <strong>3D Module Failed to Load</strong>
          <span>${err.message || 'Unable to load Three.js 3D viewport.'}</span>
          <span>All calculator metrics, 2D SVG schematics, and phasor clocks remain 100% active.</span>
        `;
      }
    });
}
