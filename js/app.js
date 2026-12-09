/**
 * Three-Phase Transformer Interactive Calculator — UI Controller & SVG Visualizers
 * Consumes window.TransformerEngine (js/engine.js) cleanly without duplicating math.
 */
(function () {
  'use strict';

  const E = window.TransformerEngine;
  if (!E) {
    throw new Error('TransformerEngine (js/engine.js) must be loaded before app.js.');
  }

  const PRESETS = {
    'commercial-75': {
      connection: 'delta-wye',
      kva: 75,
      vPriLL: 480,
      vSecLL: 208,
      percentZ: 4.5,
      clockIndex: 11,
      tapPercent: 0,
      vPriApplied: 480,
      necScheme: 'primary-and-secondary',
      upstreamMvaSc: '',
      xrRatio: '',
    },
    'industrial-500': {
      connection: 'delta-wye',
      kva: 500,
      vPriLL: 13800,
      vSecLL: 480,
      percentZ: 5.75,
      clockIndex: 1,
      tapPercent: 0,
      vPriApplied: 13800,
      necScheme: 'primary-and-secondary',
      upstreamMvaSc: 250,
      xrRatio: 6,
    },
    'high-leg-240': {
      connection: 'high-leg-delta',
      kva: 150,
      vPriLL: 480,
      vSecLL: 240,
      percentZ: 4.0,
      clockIndex: 0,
      tapPercent: 0,
      vPriApplied: 480,
      necScheme: 'primary-and-secondary',
      upstreamMvaSc: '',
      xrRatio: '',
    },
    'open-delta-50': {
      connection: 'open-delta',
      kva: 50,
      vPriLL: 480,
      vSecLL: 240,
      percentZ: 3.5,
      clockIndex: 0,
      tapPercent: 0,
      vPriApplied: 480,
      necScheme: 'primary-only',
      upstreamMvaSc: '',
      xrRatio: '',
    },
  };

  const state = {
    connection: 'delta-wye',
    activeViz: 'schematic',
    selectedTrace: null,
  };

  // DOM References
  const dom = {
    topoButtons: document.querySelectorAll('.topo-btn'),
    presetButtons: document.querySelectorAll('.preset-pill'),
    vizButtons: document.querySelectorAll('.tab-btn'),
    tabPanes: {
      schematic: document.getElementById('pane-schematic'),
      phasor: document.getElementById('pane-phasor'),
      trace: document.getElementById('pane-trace'),
    },
    btnReset: document.getElementById('btn-reset'),
    btnTheme: document.getElementById('btn-theme'),
    warningsStack: document.getElementById('warnings-stack'),

    // Inputs
    inputKva: document.getElementById('input-kva'),
    labelKvaText: document.getElementById('label-kva-text'),
    hintKva: document.getElementById('hint-kva'),
    inputZ: document.getElementById('input-z'),
    inputVpri: document.getElementById('input-vpri'),
    inputVsec: document.getElementById('input-vsec'),
    inputClock: document.getElementById('input-clock'),
    inputScheme: document.getElementById('input-scheme'),
    inputTap: document.getElementById('input-tap'),
    inputVin: document.getElementById('input-vin'),
    inputMvaSc: document.getElementById('input-mvasc'),
    inputXr: document.getElementById('input-xr'),

    // Outputs
    badgeVector: document.getElementById('badge-vector'),
    badgeBankKva: document.getElementById('badge-bank-kva'),
    priHeading: document.getElementById('pri-heading'),
    secHeading: document.getElementById('sec-heading'),
    secTerminals: document.getElementById('sec-terminals'),
    labelVsecP: document.getElementById('label-vsec-p'),

    outVpriL: document.getElementById('out-vpri-l'),
    outVpriP: document.getElementById('out-vpri-p'),
    outIpriL: document.getElementById('out-ipri-l'),
    outIpriP: document.getElementById('out-ipri-p'),
    outOcpPri: document.getElementById('out-ocp-pri'),

    outVsecL: document.getElementById('out-vsec-l'),
    outVsecP: document.getElementById('out-vsec-p'),
    outIsecL: document.getElementById('out-isec-l'),
    outIsecP: document.getElementById('out-isec-p'),
    outOcpSec: document.getElementById('out-ocp-sec'),

    outTurns: document.getElementById('out-turns'),
    outTurnsSub: document.getElementById('out-turns-sub'),
    outTapV: document.getElementById('out-tap-v'),
    outTapSub: document.getElementById('out-tap-sub'),
    outIsc: document.getElementById('out-isc'),
    outIscSub: document.getElementById('out-isc-sub'),
    outShift: document.getElementById('out-shift'),
    outShiftSub: document.getElementById('out-shift-sub'),
    invariantStatus: document.getElementById('invariant-status'),

    // Visualizers
    schematicStage: document.getElementById('schematic-stage'),
    colorLegend: document.getElementById('color-legend'),
    phasorStage: document.getElementById('phasor-stage'),
    phasorSummary: document.getElementById('phasor-summary'),
    parallelUnitA: document.getElementById('parallel-unit-a'),
    parallelUnitB: document.getElementById('parallel-unit-b'),
    parallelResult: document.getElementById('parallel-result'),
    traceGrid: document.getElementById('trace-grid'),
    traceTriggers: document.querySelectorAll('[data-trace]'),
  };

  /* ------------------------------------------------------------------------
   * Formatting & Color Helpers
   * ---------------------------------------------------------------------- */
  function fmtNum(val, decimals = 1) {
    if (val === null || val === undefined || !Number.isFinite(val)) return '—';
    return val.toLocaleString('en-US', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });
  }

  function fmtVolts(v) {
    if (v >= 1000) return `${fmtNum(v / 1000, 2)} kV (${fmtNum(v, 0)} V)`;
    return `${fmtNum(v, 1)} V`;
  }

  function fmtVoltsCompact(v) {
    if (v >= 10000) return `${fmtNum(v / 1000, 2)} kV`;
    return `${fmtNum(v, 1)} V`;
  }

  function fmtAmps(a) {
    return `${fmtNum(a, a >= 100 ? 1 : 2)} A`;
  }

  function getConductorPalette(connection, vSecLL) {
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    if (connection === 'high-leg-delta') {
      return {
        schemeName: 'High-Leg Delta (240/120V — NEC 110.15 Orange B-Phase)',
        A: { color: isLight ? '#1E293B' : '#94A3B8', name: 'Black (A)', dash: '' },
        B: { color: '#F97316', name: 'ORANGE High-Leg (B)', dash: '8 4' },
        C: { color: '#2563EB', name: 'Blue (C)', dash: '2 4' },
        N: { color: isLight ? '#64748B' : '#E2E8F0', name: 'White Neutral (N)' },
        G: { color: '#16A34A', name: 'Green GEC (⏚)' },
      };
    }
    if (vSecLL >= 400) {
      return {
        schemeName: '480Y/277V US Trade Convention (Brown / Orange / Yellow)',
        A: { color: isLight ? '#78350F' : '#D97706', name: 'Brown (A)', dash: '' },
        B: { color: '#EA580C', name: 'Orange (B)', dash: '8 4' },
        C: { color: isLight ? '#CA8A04' : '#FACC15', name: 'Yellow (C)', dash: '2 4' },
        N: { color: '#94A3B8', name: 'Gray Neutral (N)' },
        G: { color: '#16A34A', name: 'Green GEC (⏚)' },
      };
    }
    return {
      schemeName: '208Y/120V US Trade Convention (Black / Red / Blue)',
      A: { color: isLight ? '#1E293B' : '#94A3B8', name: 'Black (A)', dash: '' },
      B: { color: '#DC2626', name: 'Red (B)', dash: '8 4' },
      C: { color: '#2563EB', name: 'Blue (C)', dash: '2 4' },
      N: { color: isLight ? '#64748B' : '#E2E8F0', name: 'White Neutral (N)' },
      G: { color: '#16A34A', name: 'Green GEC (⏚)' },
    };
  }

  /* ------------------------------------------------------------------------
   * Clock Hour Dropdown Population (Enforces valid parity while showing note)
   * ---------------------------------------------------------------------- */
  function populateClockOptions(connection, preferredClock) {
    const meta = E.TOPOLOGY_META[connection];
    const valid = meta.validClocks;
    const allClocks = [0, 1, 5, 6, 7, 11];
    dom.inputClock.innerHTML = '';

    allClocks.forEach((h) => {
      const opt = document.createElement('option');
      const isValid = valid.includes(h);
      const shift = h === 0 ? '0°' : h === 6 ? '180°' : h <= 5 ? `-${h * 30}°` : `+${(12 - h) * 30}°`;
      opt.value = String(h);
      opt.textContent = `${h} o'clock (${shift})${isValid ? '' : ' — invalid parity'}`;
      dom.inputClock.appendChild(opt);
    });

    const target =
      preferredClock !== undefined && valid.includes(Number(preferredClock))
        ? Number(preferredClock)
        : meta.defaultClock;
    dom.inputClock.value = String(target);
  }

  /* ------------------------------------------------------------------------
   * State & Preset Loading
   * ---------------------------------------------------------------------- */
  function setTopology(connection, preferredClock) {
    state.connection = connection;
    dom.topoButtons.forEach((btn) => {
      const active = btn.dataset.topology === connection;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    if (connection === 'open-delta') {
      dom.labelKvaText.textContent = 'Single-Unit kVA';
      dom.hintKva.textContent = '2 units (bank = 1.732 × unit)';
    } else {
      dom.labelKvaText.textContent = 'Rated kVA';
      dom.hintKva.textContent = '3-phase bank nameplate';
    }

    populateClockOptions(connection, preferredClock);
  }

  function applyPreset(presetKey) {
    const p = PRESETS[presetKey];
    if (!p) return;
    setTopology(p.connection, p.clockIndex);
    dom.inputKva.value = p.kva;
    dom.inputVpri.value = p.vPriLL;
    dom.inputVsec.value = p.vSecLL;
    dom.inputZ.value = p.percentZ;
    dom.inputTap.value = String(p.tapPercent);
    dom.inputVin.value = p.vPriApplied;
    dom.inputScheme.value = p.necScheme;
    dom.inputMvaSc.value = p.upstreamMvaSc;
    dom.inputXr.value = p.xrRatio;
    recalculate();
  }

  function setActiveViz(vizName) {
    state.activeViz = vizName;
    dom.vizButtons.forEach((btn) => {
      const active = btn.dataset.viz === vizName;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    Object.keys(dom.tabPanes).forEach((k) => {
      dom.tabPanes[k].classList.toggle('active', k === vizName);
    });
  }

  /* ------------------------------------------------------------------------
   * Render: Warnings Stack
   * ---------------------------------------------------------------------- */
  function renderWarnings(warnings) {
    dom.warningsStack.innerHTML = '';
    warnings.forEach((w) => {
      const el = document.createElement('div');
      el.className = `alert ${w.severity || 'info'}`;
      el.innerHTML = `<span class="alert-badge">${escapeHtml(w.code)}</span><span>${escapeHtml(
        w.message
      )}</span>`;
      dom.warningsStack.appendChild(el);
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* ------------------------------------------------------------------------
   * Render: Winding Schematic SVG (All 6 Topologies + Polarity Dots + Colors)
   * ---------------------------------------------------------------------- */
  function renderSchematicSvg(res) {
    const { ratings, vectorGroup } = res;
    const pal = getConductorPalette(ratings.connection, ratings.secondary.vLine);
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    const textCol = isLight ? '#0f172a' : '#e6edf6';
    const mutedCol = isLight ? '#475569' : '#94a3b8';
    const coreCol = isLight ? '#64748b' : '#475569';
    const dotCol = '#f59e0b';

    function drawDelta(cx, cy, r, sidePrefix, isPrimary, isOpen, isHighLeg) {
      // Triangle vertices: A (top), B (bottom-right), C (bottom-left)
      const ax = cx;
      const ay = cy - r;
      const bx = cx + r * 0.92;
      const by = cy + r * 0.65;
      const cxp = cx - r * 0.92;
      const cyp = cy + r * 0.65;
      const leadDir = isPrimary ? -1 : 1;
      const leadX = isPrimary ? 52 : 768;

      const labelA = isPrimary ? 'H1 (A)' : 'X1 (A)';
      const labelB = isPrimary ? 'H2 (B)' : isHighLeg ? 'X2 (B HIGH LEG)' : 'X2 (B)';
      const labelC = isPrimary ? 'H3 (C)' : 'X3 (C)';

      let svg = '';

      // Leg A-B (Phase 1 winding)
      svg += `<line x1="${ax}" y1="${ay}" x2="${bx}" y2="${by}" stroke="${pal.A.color}" stroke-width="3.2" />`;
      // Leg B-C (Phase 2 winding — omitted in Open-Delta!)
      if (isOpen) {
        svg += `<line x1="${bx}" y1="${by}" x2="${cxp}" y2="${cyp}" stroke="${mutedCol}" stroke-width="2" stroke-dasharray="6 6" opacity="0.55" />`;
        svg += `<text x="${cx}" y="${by + 18}" fill="${mutedCol}" font-size="11" text-anchor="middle" font-family="monospace">Open Phase (No 3rd Unit)</text>`;
      } else {
        svg += `<line x1="${bx}" y1="${by}" x2="${cxp}" y2="${cyp}" stroke="${pal.B.color}" stroke-width="3.2" stroke-dasharray="${pal.B.dash}" />`;
      }
      // Leg C-A (Phase 3 winding — center-tapped in High-Leg Delta)
      svg += `<line x1="${cxp}" y1="${cyp}" x2="${ax}" y2="${ay}" stroke="${pal.C.color}" stroke-width="3.2" stroke-dasharray="${pal.C.dash}" />`;

      // Subtractive polarity dots at winding starts (H1/X1 alignment)
      svg += `<circle cx="${ax + 12}" cy="${ay + 18}" r="4.5" fill="${dotCol}" />`;
      svg += `<circle cx="${bx - 16}" cy="${by - 6}" r="4.5" fill="${dotCol}" />`;
      svg += `<circle cx="${cxp + 8}" cy="${cyp - 16}" r="4.5" fill="${dotCol}" />`;

      // External terminal leads
      // A lead
      svg += `<polyline points="${ax},${ay} ${ax + leadDir * 30},${ay - 22} ${leadX},${ay - 22}" fill="none" stroke="${pal.A.color}" stroke-width="2.6" />`;
      svg += `<circle cx="${ax}" cy="${ay}" r="4" fill="${pal.A.color}" />`;
      svg += `<text x="${leadX + (isPrimary ? -6 : 6)}" y="${ay - 18}" fill="${textCol}" font-size="12" font-weight="700" font-family="monospace" text-anchor="${isPrimary ? 'end' : 'start'}">${labelA}</text>`;

      // B lead
      const bY = isPrimary ? cy : by;
      svg += `<polyline points="${bx},${by} ${bx + leadDir * 22},${bY} ${leadX},${bY}" fill="none" stroke="${pal.B.color}" stroke-width="${isHighLeg ? '3.4' : '2.6'}" stroke-dasharray="${pal.B.dash}" />`;
      svg += `<circle cx="${bx}" cy="${by}" r="${isHighLeg ? '5.5' : '4'}" fill="${pal.B.color}" />`;
      svg += `<text x="${leadX + (isPrimary ? -6 : 6)}" y="${bY + 4}" fill="${isHighLeg ? '#F97316' : textCol}" font-size="12" font-weight="700" font-family="monospace" text-anchor="${isPrimary ? 'end' : 'start'}">${labelB}</text>`;

      // C lead
      const cY = by + 34;
      svg += `<polyline points="${cxp},${cyp} ${cxp + leadDir * 16},${cY} ${leadX},${cY}" fill="none" stroke="${pal.C.color}" stroke-width="2.6" stroke-dasharray="${pal.C.dash}" />`;
      svg += `<circle cx="${cxp}" cy="${cyp}" r="4" fill="${pal.C.color}" />`;
      svg += `<text x="${leadX + (isPrimary ? -6 : 6)}" y="${cY + 4}" fill="${textCol}" font-size="12" font-weight="700" font-family="monospace" text-anchor="${isPrimary ? 'end' : 'start'}">${labelC}</text>`;

      // Center tap on A-C winding for High-Leg Delta (X0 Neutral + Ground)
      if (isHighLeg && !isPrimary) {
        const nx = (ax + cxp) / 2;
        const ny = (ay + cyp) / 2;
        svg += `<circle cx="${nx}" cy="${ny}" r="5" fill="${pal.N.color}" stroke="${textCol}" stroke-width="1.5" />`;
        svg += `<polyline points="${nx},${ny} ${nx - 26},${ny} ${nx - 26},${by + 58} ${leadX},${by + 58}" fill="none" stroke="${pal.N.color}" stroke-width="2.4" />`;
        svg += `<text x="${leadX + 6}" y="${by + 62}" fill="${textCol}" font-size="12" font-weight="700" font-family="monospace">X0 (N, Grounded)</text>`;
        // Ground symbol at X0 tap
        const gx = nx - 26;
        const gy = by + 58;
        svg += `<line x1="${gx}" y1="${gy}" x2="${gx}" y2="${gy + 16}" stroke="${pal.G.color}" stroke-width="2.4" />`;
        svg += `<line x1="${gx - 11}" y1="${gy + 16}" x2="${gx + 11}" y2="${gy + 16}" stroke="${pal.G.color}" stroke-width="2.4" />`;
        svg += `<line x1="${gx - 7}" y1="${gy + 21}" x2="${gx + 7}" y2="${gy + 21}" stroke="${pal.G.color}" stroke-width="2.2" />`;
        svg += `<line x1="${gx - 3}" y1="${gy + 26}" x2="${gx + 3}" y2="${gy + 26}" stroke="${pal.G.color}" stroke-width="2" />`;
        // Voltage callouts
        const hl = ratings.secondary.highLegVoltages;
        svg += `<text x="${cx}" y="${cy + 14}" fill="#F97316" font-size="11.5" font-weight="700" font-family="monospace" text-anchor="middle">B–N: ${fmtNum(hl.vBN, 1)} V</text>`;
        svg += `<text x="${cx}" y="${cy + 29}" fill="${mutedCol}" font-size="10.5" font-family="monospace" text-anchor="middle">A–N / C–N: ${fmtNum(hl.vAN, 0)} V</text>`;
      }

      return svg;
    }

    function drawWye(cx, cy, r, isPrimary) {
      const ax = cx;
      const ay = cy - r;
      const bx = cx + r * 0.88;
      const by = cy + r * 0.56;
      const cxp = cx - r * 0.88;
      const cyp = cy + r * 0.56;
      const leadX = isPrimary ? 52 : 768;

      const labelA = isPrimary ? 'H1 (A)' : 'X1 (A)';
      const labelB = isPrimary ? 'H2 (B)' : 'X2 (B)';
      const labelC = isPrimary ? 'H3 (C)' : 'X3 (C)';

      let svg = '';
      // Star legs from neutral center (cx, cy)
      svg += `<line x1="${cx}" y1="${cy}" x2="${ax}" y2="${ay}" stroke="${pal.A.color}" stroke-width="3.2" />`;
      svg += `<line x1="${cx}" y1="${cy}" x2="${bx}" y2="${by}" stroke="${pal.B.color}" stroke-width="3.2" stroke-dasharray="${pal.B.dash}" />`;
      svg += `<line x1="${cx}" y1="${cy}" x2="${cxp}" y2="${cyp}" stroke="${pal.C.color}" stroke-width="3.2" stroke-dasharray="${pal.C.dash}" />`;

      // Polarity dots at outer winding ends (H1/X1)
      svg += `<circle cx="${ax + 10}" cy="${ay + 14}" r="4.5" fill="${dotCol}" />`;
      svg += `<circle cx="${bx - 8}" cy="${by - 14}" r="4.5" fill="${dotCol}" />`;
      svg += `<circle cx="${cxp + 8}" cy="${cyp - 14}" r="4.5" fill="${dotCol}" />`;

      // External leads
      svg += `<polyline points="${ax},${ay} ${ax},${ay - 18} ${leadX},${ay - 18}" fill="none" stroke="${pal.A.color}" stroke-width="2.6" />`;
      svg += `<text x="${leadX + (isPrimary ? -6 : 6)}" y="${ay - 14}" fill="${textCol}" font-size="12" font-weight="700" font-family="monospace" text-anchor="${isPrimary ? 'end' : 'start'}">${labelA}</text>`;

      svg += `<polyline points="${bx},${by} ${leadX},${by}" fill="none" stroke="${pal.B.color}" stroke-width="2.6" stroke-dasharray="${pal.B.dash}" />`;
      svg += `<text x="${leadX + (isPrimary ? -6 : 6)}" y="${by + 4}" fill="${textCol}" font-size="12" font-weight="700" font-family="monospace" text-anchor="${isPrimary ? 'end' : 'start'}">${labelB}</text>`;

      const cY = by + 34;
      svg += `<polyline points="${cxp},${cyp} ${cxp},${cY} ${leadX},${cY}" fill="none" stroke="${pal.C.color}" stroke-width="2.6" stroke-dasharray="${pal.C.dash}" />`;
      svg += `<text x="${leadX + (isPrimary ? -6 : 6)}" y="${cY + 4}" fill="${textCol}" font-size="12" font-weight="700" font-family="monospace" text-anchor="${isPrimary ? 'end' : 'start'}">${labelC}</text>`;

      // Neutral point & X0 grounded lead (on secondary)
      svg += `<circle cx="${cx}" cy="${cy}" r="5.5" fill="${pal.N.color}" stroke="${textCol}" stroke-width="1.5" />`;
      if (!isPrimary) {
        const nY = by + 62;
        svg += `<polyline points="${cx},${cy} ${cx},${nY} ${leadX},${nY}" fill="none" stroke="${pal.N.color}" stroke-width="2.4" />`;
        svg += `<text x="${leadX + 6}" y="${nY + 4}" fill="${textCol}" font-size="12" font-weight="700" font-family="monospace">X0 (N / Grounded)</text>`;
        // Grounding Electrode / SBJ symbol per NEC 250.30
        svg += `<line x1="${cx}" y1="${nY}" x2="${cx}" y2="${nY + 16}" stroke="${pal.G.color}" stroke-width="2.4" />`;
        svg += `<line x1="${cx - 12}" y1="${nY + 16}" x2="${cx + 12}" y2="${nY + 16}" stroke="${pal.G.color}" stroke-width="2.4" />`;
        svg += `<line x1="${cx - 7}" y1="${nY + 21}" x2="${cx + 7}" y2="${nY + 21}" stroke="${pal.G.color}" stroke-width="2.2" />`;
        svg += `<line x1="${cx - 3}" y1="${nY + 26}" x2="${cx + 3}" y2="${nY + 26}" stroke="${pal.G.color}" stroke-width="2" />`;
      } else {
        svg += `<text x="${cx}" y="${cy + 20}" fill="${mutedCol}" font-size="11" font-family="monospace" text-anchor="middle">H0 (Star)</text>`;
      }

      return svg;
    }

    const priWinding = ratings.primary.winding;
    const secWinding = ratings.secondary.winding;

    const priSvg =
      priWinding === 'wye'
        ? drawWye(225, 165, 76, true)
        : drawDelta(225, 165, 78, 'H', true, priWinding === 'open-delta', false);

    const secSvg =
      secWinding === 'wye'
        ? drawWye(595, 165, 76, false)
        : drawDelta(
            595,
            165,
            78,
            'X',
            false,
            secWinding === 'open-delta',
            secWinding === 'high-leg-delta'
          );

    const svgHtml = `
      <svg viewBox="0 0 880 330" width="880" height="330" role="img" aria-label="${escapeHtml(
        ratings.meta.fullName
      )} winding schematic">
        <!-- Titles -->
        <text x="225" y="26" fill="#f59e0b" font-size="13" font-weight="700" font-family="monospace" text-anchor="middle">
          PRIMARY (${priWinding.toUpperCase()}) &middot; ${fmtVoltsCompact(ratings.primary.vLine)} L-L
        </text>
        <text x="225" y="44" fill="${mutedCol}" font-size="11" font-family="monospace" text-anchor="middle">
          I_L1 = ${fmtAmps(ratings.primary.iLine)} &nbsp;|&nbsp; I_φ1 = ${fmtAmps(ratings.primary.iPhase)}
        </text>

        <text x="595" y="26" fill="#22d3ee" font-size="13" font-weight="700" font-family="monospace" text-anchor="middle">
          SECONDARY (${secWinding.toUpperCase()}) &middot; ${fmtVoltsCompact(ratings.secondary.vLine)} L-L
        </text>
        <text x="595" y="44" fill="${mutedCol}" font-size="11" font-family="monospace" text-anchor="middle">
          I_L2 = ${fmtAmps(ratings.secondary.iLine)} &nbsp;|&nbsp; I_φ2 = ${fmtAmps(ratings.secondary.iPhase)}
        </text>

        <!-- Laminated Magnetic Core -->
        <line x1="402" y1="78" x2="402" y2="255" stroke="${coreCol}" stroke-width="4" stroke-linecap="round" />
        <line x1="418" y1="78" x2="418" y2="255" stroke="${coreCol}" stroke-width="4" stroke-linecap="round" />
        <rect x="356" y="132" width="108" height="62" rx="8" fill="${isLight ? '#ffffff' : '#0b111a'}" stroke="${coreCol}" stroke-width="1.4" />
        <text x="410" y="154" fill="${textCol}" font-size="12" font-weight="700" font-family="monospace" text-anchor="middle">${escapeHtml(vectorGroup.designation)}</text>
        <text x="410" y="170" fill="${mutedCol}" font-size="11" font-family="monospace" text-anchor="middle">a = ${fmtNum(ratings.turnsRatio, 3)}:1</text>
        <text x="410" y="185" fill="${mutedCol}" font-size="10.5" font-family="monospace" text-anchor="middle">${fmtNum(ratings.bankKva, 1)} kVA</text>

        <!-- Windings -->
        ${priSvg}
        ${secSvg}

        <!-- Polarity Dot Key -->
        <circle cx="354" cy="306" r="4.5" fill="${dotCol}" />
        <text x="365" y="310" fill="${mutedCol}" font-size="11" font-family="monospace">Subtractive Polarity Dot (H1/X1)</text>
      </svg>
    `;

    dom.schematicStage.innerHTML = svgHtml;

    // Color & Pattern Legend (DESIGN.md Section 2)
    dom.colorLegend.innerHTML = `
      <span class="legend-item"><strong>Palette:</strong> ${escapeHtml(pal.schemeName)}</span>
      <span class="legend-item"><span class="swatch" style="background:${pal.A.color}"></span>${escapeHtml(pal.A.name)} Solid</span>
      <span class="legend-item"><span class="swatch dashed" style="color:${pal.B.color}"></span>${escapeHtml(pal.B.name)} Dashed</span>
      <span class="legend-item"><span class="swatch dotted" style="color:${pal.C.color}"></span>${escapeHtml(pal.C.name)} Dotted</span>
      <span class="legend-item"><span class="swatch" style="background:${pal.N.color};border:1px solid #64748b"></span>${escapeHtml(pal.N.name)}</span>
      <span class="legend-item"><span class="swatch" style="background:${pal.G.color}"></span>${escapeHtml(pal.G.name)}</span>
    `;
  }

  /* ------------------------------------------------------------------------
   * Render: 12-Hour IEC Phasor Clock SVG & Parallel Checker
   * ---------------------------------------------------------------------- */
  function renderPhasorClock(res) {
    const { vectorGroup, ratings } = res;
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    const textCol = isLight ? '#0f172a' : '#e6edf6';
    const mutedCol = isLight ? '#64748b' : '#94a3b8';
    const ringCol = isLight ? '#cbd5e1' : '#2c3d55';
    const hvColor = '#f59e0b';
    const lvColor = '#22d3ee';

    const cx = 190;
    const cy = 190;
    const outerR = 148;
    const hvR = 112;
    const lvR = 84;

    // Helper: clockHour (0..12, where 0=12 o'clock top, increasing clockwise) -> SVG (x,y)
    function clockXY(hourFloat, radius) {
      const rad = ((hourFloat * 30 - 90) * Math.PI) / 180;
      return {
        x: cx + radius * Math.cos(rad),
        y: cy + radius * Math.sin(rad),
      };
    }

    function drawArrow(x1, y1, x2, y2, color, width, dash = '') {
      const angle = Math.atan2(y2 - y1, x2 - x1);
      const headLen = 10;
      const ax = x2 - headLen * Math.cos(angle - Math.PI / 6);
      const ay = y2 - headLen * Math.sin(angle - Math.PI / 6);
      const bx = x2 - headLen * Math.cos(angle + Math.PI / 6);
      const by = y2 - headLen * Math.sin(angle + Math.PI / 6);
      return `
        <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${width}" ${
        dash ? `stroke-dasharray="${dash}"` : ''
      } stroke-linecap="round" />
        <polygon points="${x2},${y2} ${ax},${ay} ${bx},${by}" fill="${color}" />
      `;
    }

    let ticks = '';
    for (let h = 0; h < 12; h++) {
      const pOuter = clockXY(h, outerR);
      const pInner = clockXY(h, outerR - (h % 3 === 0 ? 11 : 6));
      const pNum = clockXY(h, outerR + 18);
      const label = h === 0 ? '12' : String(h);
      ticks += `<line x1="${pInner.x}" y1="${pInner.y}" x2="${pOuter.x}" y2="${pOuter.y}" stroke="${ringCol}" stroke-width="${
        h % 3 === 0 ? 2 : 1.2
      }" />`;
      ticks += `<text x="${pNum.x}" y="${pNum.y + 4}" fill="${
        h === 0 ? hvColor : h === vectorGroup.clockIndex ? lvColor : mutedCol
      }" font-size="12" font-weight="${
        h === 0 || h === vectorGroup.clockIndex ? '700' : '500'
      }" font-family="monospace" text-anchor="middle">${label}</text>`;
    }

    // HV 3-phase reference phasors (CCW positive sequence A=12, B=4, C=8)
    const hvA = clockXY(0, hvR);
    const hvB = clockXY(4, hvR * 0.85);
    const hvC = clockXY(8, hvR * 0.85);

    // LV 3-phase phasors shifted to clockIndex
    const lvHourA = vectorGroup.clockIndex;
    const lvHourB = (lvHourA + 4) % 12;
    const lvHourC = (lvHourA + 8) % 12;

    const lvA = clockXY(lvHourA, lvR);
    const lvB = clockXY(lvHourB, lvR * 0.78);
    const lvC = clockXY(lvHourC, lvR * 0.78);

    const hvALabel = clockXY(0, hvR + 14);
    const lvALabel = clockXY(lvHourA, lvR + 15);

    dom.phasorStage.innerHTML = `
      <svg viewBox="0 0 380 390" width="380" height="390" role="img" aria-label="IEC 60076 12-hour phasor clock for ${escapeHtml(
        vectorGroup.designation
      )}">
        <circle cx="${cx}" cy="${cy}" r="${outerR}" fill="none" stroke="${ringCol}" stroke-width="2" />
        <circle cx="${cx}" cy="${cy}" r="${lvR}" fill="none" stroke="${ringCol}" stroke-width="1" stroke-dasharray="3 4" opacity="0.7" />
        ${ticks}

        <!-- HV Reference Triad (A=12, B=4, C=8) -->
        ${drawArrow(cx, cy, hvB.x, hvB.y, hvColor, 2, '5 4')}
        ${drawArrow(cx, cy, hvC.x, hvC.y, hvColor, 2, '2 4')}
        ${drawArrow(cx, cy, hvA.x, hvA.y, hvColor, 3.4)}
        <text x="${hvALabel.x + 16}" y="${hvALabel.y + 4}" fill="${hvColor}" font-size="11.5" font-weight="700" font-family="monospace">H1 (A)</text>

        <!-- LV Shifted Triad -->
        ${drawArrow(cx, cy, lvB.x, lvB.y, lvColor, 1.8, '5 4')}
        ${drawArrow(cx, cy, lvC.x, lvC.y, lvColor, 1.8, '2 4')}
        ${drawArrow(cx, cy, lvA.x, lvA.y, lvColor, 3.2)}
        <text x="${lvALabel.x}" y="${lvALabel.y + 4}" fill="${lvColor}" font-size="11.5" font-weight="700" font-family="monospace" text-anchor="middle">X1 (a)</text>

        <!-- Center Pin -->
        <circle cx="${cx}" cy="${cy}" r="5" fill="${textCol}" />

        <!-- Footer Legend inside SVG -->
        <text x="${cx}" y="376" fill="${mutedCol}" font-size="11" font-family="monospace" text-anchor="middle">
          ↺ CCW Rotation (+ω) &middot; ${escapeHtml(vectorGroup.designation)} &middot; ${escapeHtml(
      vectorGroup.leadLagText
    )}
        </text>
      </svg>
    `;

    dom.phasorSummary.textContent = `${vectorGroup.designation} (${ratings.meta.fullName}): ${vectorGroup.leadLagText}. ${vectorGroup.parallelGroup}.`;
    dom.parallelUnitA.value = `${vectorGroup.designation} (Clock ${vectorGroup.clockIndex})`;

    updateParallelCheck(vectorGroup.clockIndex);
  }

  function updateParallelCheck(clockA) {
    const clockB = Number(dom.parallelUnitB.value);
    const check = E.checkParallelCompatibility(clockA, clockB);
    const badgeText = check.compatible
      ? 'COMPATIBLE'
      : check.requiresRewiring
      ? 'ROLL PHASES ONLY'
      : 'SHORT CIRCUIT RISK';

    dom.parallelResult.innerHTML = `
      <div class="alert ${check.severity}">
        <span class="alert-badge">${badgeText}</span>
        <span>${escapeHtml(check.message)}</span>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
   * Render: Step-by-Step Substituted Formula Traces
   * ---------------------------------------------------------------------- */
  function renderFormulaTraces(res) {
    const { ratings, vectorGroup, fault, taps, nec } = res;
    const pri = ratings.primary;
    const sec = ratings.secondary;

    const cards = [
      {
        id: 'ratings-v',
        title: 'Line vs. Phase Voltages',
        badge: ratings.meta.label,
        formula:
          'Wye: V_φ = V_L / √3   |   Delta: V_φ = V_L' +
          (sec.highLegVoltages ? '   |   High-Leg: V_BN = V_L × (√3 / 2)' : ''),
        subst:
          `Pri (${pri.winding}): V_L1 = ${fmtNum(pri.vLine, 1)} V → V_φ1 = ${fmtNum(
            pri.vPhase,
            1
          )} V\n` +
          `Sec (${sec.winding}): V_L2 = ${fmtNum(sec.vLine, 1)} V → V_φ2 = ${fmtNum(
            sec.vPhase,
            1
          )} V` +
          (sec.highLegVoltages
            ? `\nHigh-Leg B–N = ${fmtNum(sec.vLine, 1)} × 0.8660 = ${fmtNum(
                sec.highLegVoltages.vBN,
                1
              )} V (A–N = C–N = ${fmtNum(sec.highLegVoltages.vAN, 1)} V)`
            : ''),
        cite: 'IEEE C57.12.00 · Balanced three-phase phasor geometry',
      },
      {
        id: 'ratings-i',
        title: 'Full-Load Line & Phase Currents',
        badge: `${fmtNum(ratings.bankKva, 1)} kVA`,
        formula: 'I_L = (kVA × 1000) / (√3 × V_L)   |   Δ: I_φ = I_L / √3   |   Y or Open-Δ: I_φ = I_L',
        subst:
          `I_L1 = (${fmtNum(ratings.bankKva, 2)} × 1000) / (1.7321 × ${fmtNum(
            pri.vLine,
            1
          )}) = ${fmtAmps(pri.iLine)}  (I_φ1 = ${fmtAmps(pri.iPhase)})\n` +
          `I_L2 = (${fmtNum(ratings.bankKva, 2)} × 1000) / (1.7321 × ${fmtNum(
            sec.vLine,
            1
          )}) = ${fmtAmps(sec.iLine)}  (I_φ2 = ${fmtAmps(sec.iPhase)})`,
        cite: ratings.openDeltaInfo
          ? `Open-Δ: S_bank = √3 × ${ratings.openDeltaInfo.singleUnitKva} kVA = ${fmtNum(
              ratings.bankKva,
              2
            )} kVA (57.7% of 3-unit bank, 86.6% unit utilization).`
          : 'Invariant verified: √3 × V_L1 × I_L1 = √3 × V_L2 × I_L2 = S (within 10⁻⁶).',
      },
      {
        id: 'turns',
        title: 'Winding Turns Ratio (a)',
        badge: `${fmtNum(ratings.turnsRatio, 3)} : 1`,
        formula: 'a = N_1 / N_2 = V_φ1 / V_φ2',
        subst: `a = ${fmtNum(pri.vPhase, 2)} V / ${fmtNum(sec.vPhase, 2)} V = ${fmtNum(
          ratings.turnsRatio,
          4
        )}   (Line ratio V_L1/V_L2 = ${fmtNum(ratings.lineVoltageRatio, 4)})`,
        cite: 'Turns ratio always uses winding (phase) voltages—differs by √3 on Δ–Y and Y–Δ banks.',
      },
      {
        id: 'taps',
        title: 'Primary Tap Adjustment',
        badge: `${taps.tapPercent >= 0 ? '+' : ''}${taps.tapPercent}%`,
        formula: 'V_tap = V_L1,nom × (1 + tap%)   |   V_L2,actual = V_L2,nom × (V_in / V_tap)',
        subst: `V_tap = ${fmtNum(taps.vPriNom, 1)} × ${taps.tapFactor.toFixed(
          4
        )} = ${fmtNum(taps.vPriTapRating, 1)} V\nV_L2,actual = ${fmtNum(
          taps.vSecNom,
          1
        )} × (${fmtNum(taps.vPriApplied, 1)} / ${fmtNum(
          taps.vPriTapRating,
          1
        )}) = ${fmtNum(taps.vSecActualLL, 2)} V (${
          taps.vSecDeviationPct >= 0 ? '+' : ''
        }${fmtNum(taps.vSecDeviationPct, 2)}%)`,
        cite: `Effective turns ratio a_eff = ${fmtNum(
          taps.effectiveTurnsRatio,
          4
        )}. Volts/turn excitation = ${fmtNum(taps.excitationRatio * 100, 1)}%.`,
      },
      {
        id: 'fault',
        title: 'Bolted 3-Phase Short-Circuit Current (I_sc)',
        badge: `${fmtNum(fault.percentZ, 2)}% Z`,
        formula: 'Z_base = V_L2² / S   |   I_sc,inf = I_FLA2 / (Z% / 100)',
        subst:
          `Z_base = ${fmtNum(sec.vLine, 1)}² / ${fmtNum(ratings.sVA, 0)} = ${fmtNum(
            fault.zBaseOhms,
            4
          )} Ω  (Z_xfmr = ${fmtNum(fault.zXfmrOhms, 4)} Ω)\n` +
          `I_sc (Infinite Bus) = ${fmtNum(fault.iSecFLA, 2)} A / ${fault.zPu.toFixed(
            4
          )} = ${fmtNum(fault.iScInfiniteKa, 2)} kA (${fmtNum(fault.iScInfiniteAmps, 0)} A)` +
          (fault.iScSourceLimitedKa !== null
            ? `\nI_sc (Source-Limited) = ${fmtNum(fault.iSecFLA, 2)} / (${fault.zPu.toFixed(
                4
              )} + ${fault.zSrcPu.toFixed(4)}) = ${fmtNum(fault.iScSourceLimitedKa, 2)} kA`
            : '') +
          (fault.iScAsymKa !== null
            ? `\nAsymmetrical 1st-cycle RMS (X/R): ${fmtNum(fault.iScAsymKa, 2)} kA (×${fmtNum(
                fault.asymMultiplier,
                3
              )})`
            : ''),
        cite: 'NEC 110.9 & 110.10: Verify downstream OCPD interrupting rating (AIC) exceeds available I_sc.',
      },
      {
        id: 'nec-ocp',
        title: 'NEC Article 450.3 Overcurrent Protection',
        badge: nec.table,
        formula: 'I_OCPD,max = I_FLA × Table_Multiplier → NEC 240.6(A) standard size',
        subst:
          `Primary: ${fmtNum(pri.iLine, 2)} A × ${nec.primary.multiplierPct}% = ${fmtNum(
            nec.primary.rawAmps,
            2
          )} A → ${
            nec.primary.standardOcpd.amps
              ? `${nec.primary.standardOcpd.amps} A`
              : 'Custom (>6000 A)'
          } (${nec.primary.allowRoundUp ? 'Note 1 round-up' : 'strict ceiling, no round-up'})` +
          (nec.secondary.required
            ? `\nSecondary: ${fmtNum(sec.iLine, 2)} A × ${nec.secondary.multiplierPct}% = ${fmtNum(
                nec.secondary.rawAmps,
                2
              )} A → ${
                nec.secondary.standardOcpd.amps
                  ? `${nec.secondary.standardOcpd.amps} A`
                  : 'Custom'
              } (${nec.secondary.allowRoundUp ? 'Note 1 round-up' : 'strict ceiling'})`
            : '\nSecondary OCPD: Not required for transformer windings under 450.3(B); check 240.21(C) for conductors.'),
        cite: `${nec.primary.citation} ${nec.secondary.citation}`,
      },
      {
        id: 'vector',
        title: 'IEC 60076 Vector Group & Phase Displacement',
        badge: vectorGroup.designation,
        formula: 'θ = -30° × Clock_Index (normalized to -180° < θ ≤ +180°)',
        subst: `Clock ${vectorGroup.clockIndex} → θ = ${vectorGroup.phaseShiftDeg}° (${vectorGroup.leadLagText})`,
        cite: `${vectorGroup.parallelGroup}. Parity rule: ${ratings.meta.label} requires ${vectorGroup.expectedParity} clock index.`,
      },
    ];

    dom.traceGrid.innerHTML = cards
      .map(
        (c) => `
        <article class="trace-card ${
          state.selectedTrace === c.id ? 'highlighted' : ''
        }" data-trace-card="${c.id}">
          <h4><span>${escapeHtml(c.title)}</span><span class="mono">${escapeHtml(c.badge)}</span></h4>
          <div class="trace-formula">${escapeHtml(c.formula)}</div>
          <pre class="trace-subst">${escapeHtml(c.subst)}</pre>
          <div class="trace-cite">${escapeHtml(c.cite)}</div>
        </article>
      `
      )
      .join('');
  }

  /* ------------------------------------------------------------------------
   * Main Recalculation Loop
   * ---------------------------------------------------------------------- */
  function recalculate() {
    const kva = parseFloat(dom.inputKva.value);
    const vPriLL = parseFloat(dom.inputVpri.value);
    const vSecLL = parseFloat(dom.inputVsec.value);
    const percentZ = parseFloat(dom.inputZ.value);
    const clockIndex = parseInt(dom.inputClock.value, 10);
    const tapPercent = parseFloat(dom.inputTap.value);
    const vPriAppliedRaw = parseFloat(dom.inputVin.value);
    const upstreamMvaSc = dom.inputMvaSc.value.trim();
    const xrRatio = dom.inputXr.value.trim();
    const necScheme = dom.inputScheme.value;

    try {
      const res = E.solveAll({
        kva,
        vPriLL,
        vSecLL,
        connection: state.connection,
        clockIndex,
        percentZ,
        tapPercent,
        vPriApplied: Number.isFinite(vPriAppliedRaw) && vPriAppliedRaw > 0 ? vPriAppliedRaw : vPriLL,
        upstreamMvaSc: upstreamMvaSc === '' ? null : parseFloat(upstreamMvaSc),
        xrRatio: xrRatio === '' ? null : parseFloat(xrRatio),
        necScheme,
      });

      const { ratings, vectorGroup, fault, taps, nec, warnings } = res;
      const pri = ratings.primary;
      const sec = ratings.secondary;

      // Badges & Side Headers
      dom.badgeVector.textContent = vectorGroup.designation;
      dom.badgeBankKva.textContent = ratings.openDeltaInfo
        ? `${fmtNum(ratings.bankKva, 1)} kVA Open-Δ (57.7%)`
        : `${fmtNum(ratings.bankKva, 1)} kVA Bank`;

      dom.priHeading.textContent = `PRIMARY (${pri.winding.toUpperCase()})`;
      dom.secHeading.textContent = `SECONDARY (${sec.winding.toUpperCase()})`;
      dom.secTerminals.textContent = ratings.meta.hasNeutral ? 'X0–X1–X2–X3' : 'X1–X2–X3';

      // Primary Metrics
      dom.outVpriL.textContent = fmtVolts(pri.vLine);
      dom.outVpriP.textContent = fmtVolts(pri.vPhase);
      dom.outIpriL.textContent = fmtAmps(pri.iLine);
      dom.outIpriP.textContent = fmtAmps(pri.iPhase);

      if (nec.voltageClass === '>1000V') {
        dom.outOcpPri.textContent = `CB ${nec.primary.standardOcpd.amps || '—'} A / Fuse ${
          nec.primary.standardFuse.amps || '—'
        } A`;
      } else {
        dom.outOcpPri.textContent = nec.primary.standardOcpd.amps
          ? `${nec.primary.standardOcpd.amps} A (${nec.primary.multiplierPct}%)`
          : `${fmtNum(nec.primary.rawAmps, 1)} A max`;
      }

      // Secondary Metrics
      dom.outVsecL.textContent = fmtVolts(sec.vLine);
      if (sec.highLegVoltages) {
        dom.labelVsecP.innerHTML = 'High-Leg B–N / A–N';
        dom.outVsecP.textContent = `${fmtNum(sec.highLegVoltages.vBN, 1)} V / ${fmtNum(
          sec.highLegVoltages.vAN,
          0
        )} V`;
      } else {
        dom.labelVsecP.innerHTML =
          sec.winding === 'wye' ? 'Line-to-Neutral (V<sub>φ2</sub>)' : 'Phase Voltage (V<sub>φ2</sub>)';
        dom.outVsecP.textContent = fmtVolts(sec.vPhase);
      }
      dom.outIsecL.textContent = fmtAmps(sec.iLine);
      dom.outIsecP.textContent = fmtAmps(sec.iPhase);

      if (nec.secondary.required) {
        dom.outOcpSec.textContent = nec.secondary.standardOcpd.amps
          ? `${nec.secondary.standardOcpd.amps} A (${nec.secondary.multiplierPct}%)`
          : `${fmtNum(nec.secondary.rawAmps, 1)} A max`;
      } else {
        dom.outOcpSec.textContent = 'Per 240.21(C)';
      }

      // Engineering Summary Cards
      dom.outTurns.textContent = `${fmtNum(ratings.turnsRatio, 3)} : 1`;
      dom.outTurnsSub.textContent = `Line ratio ${fmtNum(ratings.lineVoltageRatio, 3)} : 1`;

      dom.outTapV.textContent = `${fmtNum(taps.vSecActualLL, 1)} V`;
      dom.outTapSub.textContent = `${taps.tapPercent >= 0 ? '+' : ''}${taps.tapPercent}% tap (${
        taps.vSecDeviationPct >= 0 ? '+' : ''
      }${fmtNum(taps.vSecDeviationPct, 2)}%)`;

      if (fault.iScSourceLimitedKa !== null) {
        dom.outIsc.textContent = `${fmtNum(fault.iScSourceLimitedKa, 2)} kA`;
        dom.outIscSub.textContent = `Source-limited (∞ bus: ${fmtNum(fault.iScInfiniteKa, 2)} kA)`;
      } else {
        dom.outIsc.textContent = `${fmtNum(fault.iScInfiniteKa, 2)} kA`;
        dom.outIscSub.textContent = `Infinite bus · Z = ${fmtNum(fault.zXfmrOhms, 4)} Ω`;
      }

      dom.outShift.textContent = `${vectorGroup.phaseShiftDeg > 0 ? '+' : ''}${
        vectorGroup.phaseShiftDeg
      }°`;
      dom.outShiftSub.textContent = `${vectorGroup.designation} (Clock ${vectorGroup.clockIndex})`;

      dom.invariantStatus.textContent = ratings.invariantOk
        ? `S_pri = S_sec = ${fmtNum(ratings.bankKva, 2)} kVA ✓`
        : 'Dimensional check warning';

      renderWarnings(warnings);
      renderSchematicSvg(res);
      renderPhasorClock(res);
      renderFormulaTraces(res);
    } catch (err) {
      renderWarnings([
        {
          severity: 'danger',
          code: 'INPUT-BOUNDARY',
          message: err.message,
        },
      ]);
    }
  }

  /* ------------------------------------------------------------------------
   * Event Listeners
   * ---------------------------------------------------------------------- */
  dom.topoButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const conn = btn.dataset.topology;
      setTopology(conn);
      // Apply sensible default voltages if switching to High-Leg Delta
      if (conn === 'high-leg-delta' && parseFloat(dom.inputVsec.value) === 208) {
        dom.inputVsec.value = 240;
      }
      recalculate();
    });
  });

  dom.presetButtons.forEach((btn) => {
    btn.addEventListener('click', () => applyPreset(btn.dataset.preset));
  });

  dom.vizButtons.forEach((btn) => {
    btn.addEventListener('click', () => setActiveViz(btn.dataset.viz));
  });

  [
    dom.inputKva,
    dom.inputZ,
    dom.inputVpri,
    dom.inputVsec,
    dom.inputClock,
    dom.inputScheme,
    dom.inputTap,
    dom.inputVin,
    dom.inputMvaSc,
    dom.inputXr,
  ].forEach((el) => {
    el.addEventListener('input', recalculate);
    el.addEventListener('change', recalculate);
  });

  // Sync applied V_in when nominal V_pri changes if they previously matched
  let lastNominalVpri = parseFloat(dom.inputVpri.value);
  dom.inputVpri.addEventListener('input', () => {
    const curVpri = parseFloat(dom.inputVpri.value);
    const curVin = parseFloat(dom.inputVin.value);
    if (Number.isFinite(curVpri) && Math.abs(curVin - lastNominalVpri) < 1e-6) {
      dom.inputVin.value = curVpri;
    }
    if (Number.isFinite(curVpri)) lastNominalVpri = curVpri;
  });

  dom.parallelUnitB.addEventListener('change', () => {
    updateParallelCheck(parseInt(dom.inputClock.value, 10));
  });

  // Click any live metric card -> jump to Step-by-Step Formula Trace and highlight it
  dom.traceTriggers.forEach((el) => {
    el.addEventListener('click', () => {
      const traceId = el.dataset.trace;
      state.selectedTrace = traceId;
      dom.traceTriggers.forEach((t) =>
        t.classList.toggle('selected', t.dataset.trace === traceId)
      );
      setActiveViz('trace');
      recalculate();
      const targetCard = dom.traceGrid.querySelector(`[data-trace-card="${traceId}"]`);
      if (targetCard) {
        targetCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  });

  dom.btnReset.addEventListener('click', () => applyPreset('commercial-75'));

  dom.btnTheme.addEventListener('click', () => {
    const root = document.documentElement;
    const isDark = root.getAttribute('data-theme') !== 'light';
    root.setAttribute('data-theme', isDark ? 'light' : 'dark');
    dom.btnTheme.textContent = isDark ? 'Dark Mode' : 'Light Mode';
    recalculate();
  });

  // Boot with textbook 75 kVA 480V Δ → 208Y/120V baseline (NEC_ARTICLES.md & ARCHITECTURE.md)
  applyPreset('commercial-75');
})();
