/**
 * Three-Phase Transformer Pure Calculation Engine
 * Stateless, UI-agnostic math and NEC/IEEE/IEC rule solvers.
 *
 * Modules (per ARCHITECTURE.md):
 *  - ratings
 *  - vectorGroup (with parallel compatibility check)
 *  - faultImpedance
 *  - taps
 *  - openDelta
 *  - nec450Ocp
 *
 * Works in browsers (window.TransformerEngine) and Node.js (module.exports).
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.TransformerEngine = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const SQRT3 = Math.sqrt(3);

  // NEC 240.6(A) Standard Ampere Ratings for Fuses and Inverse-Time Circuit Breakers
  const NEC_240_6_STANDARD_OCPD = [
    15, 20, 25, 30, 35, 40, 45, 50, 60, 70, 80, 90, 100, 110, 125, 150, 175,
    200, 225, 250, 300, 350, 400, 450, 500, 600, 700, 800, 1000, 1200, 1600,
    2000, 2500, 3000, 4000, 5000, 6000,
  ];

  // Additional fuse-only standard ratings below 15 A per NEC 240.6(A)
  const NEC_240_6_FUSE_LOW = [1, 3, 6, 10];

  const TOPOLOGY_META = {
    'delta-wye': {
      id: 'delta-wye',
      label: 'Δ–Y',
      fullName: 'Delta–Wye (Dyn)',
      primaryWinding: 'delta',
      secondaryWinding: 'wye',
      hasNeutral: true,
      isSeparatelyDerived: true,
      parity: 'odd',
      validClocks: [1, 5, 7, 11],
      defaultClock: 11,
      iecPrefix: 'Dyn',
    },
    'wye-delta': {
      id: 'wye-delta',
      label: 'Y–Δ',
      fullName: 'Wye–Delta (Yd)',
      primaryWinding: 'wye',
      secondaryWinding: 'delta',
      hasNeutral: false,
      isSeparatelyDerived: true,
      parity: 'odd',
      validClocks: [1, 5, 7, 11],
      defaultClock: 1,
      iecPrefix: 'Yd',
    },
    'delta-delta': {
      id: 'delta-delta',
      label: 'Δ–Δ',
      fullName: 'Delta–Delta (Dd)',
      primaryWinding: 'delta',
      secondaryWinding: 'delta',
      hasNeutral: false,
      isSeparatelyDerived: false,
      parity: 'even',
      validClocks: [0, 6],
      defaultClock: 0,
      iecPrefix: 'Dd',
    },
    'wye-wye': {
      id: 'wye-wye',
      label: 'Y–Y',
      fullName: 'Wye–Wye (YNyn)',
      primaryWinding: 'wye',
      secondaryWinding: 'wye',
      hasNeutral: true,
      isSeparatelyDerived: true,
      parity: 'even',
      validClocks: [0, 6],
      defaultClock: 0,
      iecPrefix: 'YNyn',
    },
    'open-delta': {
      id: 'open-delta',
      label: 'Open-Δ',
      fullName: 'Open-Delta (V–V)',
      primaryWinding: 'open-delta',
      secondaryWinding: 'open-delta',
      hasNeutral: false,
      isSeparatelyDerived: false,
      parity: 'even',
      validClocks: [0, 6],
      defaultClock: 0,
      iecPrefix: 'Dd (Open)',
    },
    'high-leg-delta': {
      id: 'high-leg-delta',
      label: 'High-Leg Δ',
      fullName: 'High-Leg Delta (4-Wire)',
      primaryWinding: 'delta',
      secondaryWinding: 'high-leg-delta',
      hasNeutral: true,
      isSeparatelyDerived: true,
      parity: 'even',
      validClocks: [0, 6],
      defaultClock: 0,
      iecPrefix: 'Dd',
    },
  };

  function assertPositive(value, name) {
    if (typeof value !== 'number' || !Number.isFinite(value) || value <= 0) {
      throw new RangeError(`${name} must be a finite number greater than 0.`);
    }
  }

  /**
   * 1. Ratings Module
   * Computes primary & secondary line/phase voltages, currents, turns ratio, and S check.
   */
  function calculateRatings({ kva, vPriLL, vSecLL, connection }) {
    assertPositive(kva, 'Rated kVA');
    assertPositive(vPriLL, 'Primary line-to-line voltage (V_L1)');
    assertPositive(vSecLL, 'Secondary line-to-line voltage (V_L2)');

    const meta = TOPOLOGY_META[connection];
    if (!meta) {
      throw new Error(`Unsupported connection topology: ${connection}`);
    }

    // For Open-Delta, caller supplies single-unit kVA; bank capacity is sqrt(3) * singleUnitKva
    let bankKva = kva;
    let openDeltaInfo = null;
    if (connection === 'open-delta') {
      openDeltaInfo = calculateOpenDelta({
        singleUnitKva: kva,
        vPriLL,
        vSecLL,
      });
      bankKva = openDeltaInfo.bankKva;
    }

    const sVA = bankKva * 1000;

    // Line currents (always S / (sqrt(3) * V_L) for balanced 3-phase)
    const iPriLine = sVA / (SQRT3 * vPriLL);
    const iSecLine = sVA / (SQRT3 * vSecLL);

    // Primary phase values
    const isPriWye = meta.primaryWinding === 'wye';
    const isPriOpen = meta.primaryWinding === 'open-delta';
    const vPriPhase = isPriWye ? vPriLL / SQRT3 : vPriLL;
    const iPriPhase = isPriWye || isPriOpen ? iPriLine : iPriLine / SQRT3;

    // Secondary phase values
    const isSecWye = meta.secondaryWinding === 'wye';
    const isSecOpen = meta.secondaryWinding === 'open-delta';
    const isHighLeg = meta.secondaryWinding === 'high-leg-delta';
    const vSecPhase = isSecWye ? vSecLL / SQRT3 : vSecLL;
    const iSecPhase = isSecWye || isSecOpen ? iSecLine : iSecLine / SQRT3;

    // Winding turns ratio (always ratio of phase/coil voltages)
    const turnsRatio = vPriPhase / vSecPhase;
    const lineVoltageRatio = vPriLL / vSecLL;

    // High-leg delta neutral-referenced voltages (center tap on A-C winding, B is high leg)
    let highLegVoltages = null;
    if (isHighLeg) {
      highLegVoltages = {
        vAN: vSecLL / 2,
        vCN: vSecLL / 2,
        vBN: (vSecLL * SQRT3) / 2,
      };
    }

    // Dimensional consistency invariant: sqrt(3) * V_L * I_L === S within 1e-6 relative error
    const sPriCheck = SQRT3 * vPriLL * iPriLine;
    const sSecCheck = SQRT3 * vSecLL * iSecLine;
    const invariantOk =
      Math.abs(sPriCheck - sVA) / sVA < 1e-6 &&
      Math.abs(sSecCheck - sVA) / sVA < 1e-6;

    return {
      connection,
      meta,
      inputKva: kva,
      bankKva,
      sVA,
      primary: {
        winding: meta.primaryWinding,
        vLine: vPriLL,
        vPhase: vPriPhase,
        iLine: iPriLine,
        iPhase: iPriPhase,
      },
      secondary: {
        winding: meta.secondaryWinding,
        vLine: vSecLL,
        vPhase: vSecPhase,
        iLine: iSecLine,
        iPhase: iSecPhase,
        vLineToNeutral: isSecWye ? vSecPhase : null,
        highLegVoltages,
      },
      turnsRatio,
      lineVoltageRatio,
      openDeltaInfo,
      invariantOk,
    };
  }

  /**
   * 2. Vector Group & Parallel Compatibility Module
   */
  function calculateVectorGroup({ connection, clockIndex }) {
    const meta = TOPOLOGY_META[connection];
    if (!meta) {
      throw new Error(`Unsupported connection topology: ${connection}`);
    }
    const idx = Number(clockIndex);
    if (!Number.isInteger(idx) || idx < 0 || idx > 11) {
      throw new RangeError('Clock index must be an integer between 0 and 11.');
    }

    const isEven = idx % 2 === 0;
    const parityValid =
      (meta.parity === 'even' && isEven) || (meta.parity === 'odd' && !isEven);

    // IEC 60076 convention: clock hour = lag of LV behind HV in multiples of 30 deg.
    // Positive mathematical angle (CCW lead): theta = -30 * idx, normalized to (-180, 180].
    const rawLagDeg = idx * 30;
    let phaseShiftDeg = -rawLagDeg;
    while (phaseShiftDeg <= -180) phaseShiftDeg += 360;
    while (phaseShiftDeg > 180) phaseShiftDeg -= 360;

    // Parallel group classification (IEC 60076 / IEEE standard compatibility groups)
    let parallelGroup;
    if (idx === 0) parallelGroup = 'Group I (0° — e.g., Dd0, Yy0, Dz0)';
    else if (idx === 6) parallelGroup = 'Group II (180° — e.g., Dd6, Yy6)';
    else if (idx === 1 || idx === 11) {
      parallelGroup = 'Group III/IV (±30° — e.g., Dyn1 / Dyn11, Yd1 / Yd11)';
    } else if (idx === 5 || idx === 7) {
      parallelGroup = 'Group (±150° — e.g., Dyn5 / Dyn7)';
    } else {
      parallelGroup = `Custom Shift (${phaseShiftDeg}°)`;
    }

    const designation = `${meta.iecPrefix}${idx}`;
    const leadLagText =
      phaseShiftDeg === 0
        ? '0° (In phase)'
        : phaseShiftDeg === 180
        ? '180° (Inverted polarity)'
        : phaseShiftDeg > 0
        ? `+${phaseShiftDeg}° (LV leads HV by ${phaseShiftDeg}°)`
        : `${phaseShiftDeg}° (LV lags HV by ${Math.abs(phaseShiftDeg)}°)`;

    return {
      designation,
      clockIndex: idx,
      parityValid,
      expectedParity: meta.parity,
      validClocks: meta.validClocks,
      phaseShiftDeg,
      lagDeg: rawLagDeg,
      leadLagText,
      parallelGroup,
    };
  }

  /**
   * Checks whether two vector group clock indices can be paralleled safely.
   */
  function checkParallelCompatibility(clockA, clockB) {
    const a = Number(clockA);
    const b = Number(clockB);
    if (a === b) {
      return {
        compatible: true,
        requiresRewiring: false,
        severity: 'ok',
        message: `Clock ${a} and Clock ${b} have identical phase displacement (0° angular difference). Direct paralleling is phase-compatible (verify identical turns ratio, polarity, and matching %Z within ±7.5%).`,
      };
    }

    const pair = [Math.min(a, b), Math.max(a, b)].join('-');
    // Standard IEC/IEEE rule: Group III (1, 5) and Group IV (11, 7) — 1 & 11 can only be paralleled by rolling/reversing external phase leads (non-direct!)
    if (pair === '1-11' || pair === '5-7') {
      return {
        compatible: false,
        requiresRewiring: true,
        severity: 'warning',
        message: `Clock ${a} and Clock ${b} differ by 60° (opposite ±30° shift). NEVER connect directly in parallel — creates a severe circulating fault current. Requires external phase transposition (swapping two phase leads on both HV and LV) to match phase sequence.`,
      };
    }

    return {
      compatible: false,
      requiresRewiring: false,
      severity: 'danger',
      message: `Clock ${a} and Clock ${b} are INCOMPATIBLE for parallel operation (angular mismatch = ${Math.abs(
        a - b
      ) * 30}°). Paralleling these transformers will cause an immediate phase-to-phase short circuit.`,
    };
  }

  /**
   * 3. Fault & Impedance Module
   */
  function calculateFaultImpedance({
    bankKva,
    vSecLL,
    percentZ,
    xrRatio = null,
    upstreamMvaSc = null,
  }) {
    assertPositive(bankKva, 'Bank kVA');
    assertPositive(vSecLL, 'Secondary V_LL');
    if (
      typeof percentZ !== 'number' ||
      !Number.isFinite(percentZ) ||
      percentZ <= 0 ||
      percentZ > 100
    ) {
      throw new RangeError('Impedance (%Z) must be bounded within (0, 100].');
    }

    const sVA = bankKva * 1000;
    const iSecFLA = sVA / (SQRT3 * vSecLL);
    const zPu = percentZ / 100;
    const zBaseOhms = (vSecLL * vSecLL) / sVA;
    const zXfmrOhms = zBaseOhms * zPu;

    // Infinite-bus bolted 3-phase symmetrical fault current
    const iScInfiniteAmps = iSecFLA / zPu;
    const iScInfiniteKa = iScInfiniteAmps / 1000;

    // Optional source-limited fault current
    let zSrcPu = 0;
    let iScSourceLimitedAmps = null;
    let iScSourceLimitedKa = null;
    if (
      upstreamMvaSc !== null &&
      upstreamMvaSc !== '' &&
      Number.isFinite(Number(upstreamMvaSc)) &&
      Number(upstreamMvaSc) > 0
    ) {
      const mvaSc = Number(upstreamMvaSc);
      const bankMva = bankKva / 1000;
      zSrcPu = bankMva / mvaSc;
      iScSourceLimitedAmps = iSecFLA / (zPu + zSrcPu);
      iScSourceLimitedKa = iScSourceLimitedAmps / 1000;
    }

    // Optional X/R decomposition & first-cycle asymmetrical RMS multiplier
    let rPu = null;
    let xPu = null;
    let asymMultiplier = null;
    let iScAsymKa = null;
    if (
      xrRatio !== null &&
      xrRatio !== '' &&
      Number.isFinite(Number(xrRatio)) &&
      Number(xrRatio) > 0
    ) {
      const xr = Number(xrRatio);
      rPu = zPu / Math.sqrt(1 + xr * xr);
      xPu = rPu * xr;
      // Half-cycle RMS asymmetrical factor (IEEE C37 / standard approximation)
      asymMultiplier = Math.sqrt(1 + 2 * Math.exp((-2 * Math.PI) / xr));
      const baseSymKa =
        iScSourceLimitedKa !== null ? iScSourceLimitedKa : iScInfiniteKa;
      iScAsymKa = baseSymKa * asymMultiplier;
    }

    return {
      iSecFLA,
      percentZ,
      zPu,
      zBaseOhms,
      zXfmrOhms,
      iScInfiniteAmps,
      iScInfiniteKa,
      zSrcPu,
      iScSourceLimitedAmps,
      iScSourceLimitedKa,
      rPu,
      xPu,
      asymMultiplier,
      iScAsymKa,
    };
  }

  /**
   * 4. Tap Changer Voltage Shift Module
   */
  function calculateTaps({
    vPriNom,
    vSecNom,
    tapPercent = 0,
    vPriApplied = null,
    connection = 'delta-wye',
  }) {
    assertPositive(vPriNom, 'Nominal primary voltage');
    assertPositive(vSecNom, 'Nominal secondary voltage');
    if (typeof tapPercent !== 'number' || !Number.isFinite(tapPercent)) {
      throw new RangeError('Tap percentage must be a finite number.');
    }

    const vIn =
      vPriApplied !== null && Number.isFinite(Number(vPriApplied)) && Number(vPriApplied) > 0
        ? Number(vPriApplied)
        : vPriNom;

    const tapFactor = 1 + tapPercent / 100;
    const vPriTapRating = vPriNom * tapFactor;

    const meta = TOPOLOGY_META[connection] || TOPOLOGY_META['delta-wye'];
    const vPriPhaseNom = meta.primaryWinding === 'wye' ? vPriNom / SQRT3 : vPriNom;
    const vSecPhaseNom = meta.secondaryWinding === 'wye' ? vSecNom / SQRT3 : vSecNom;

    const nominalTurnsRatio = vPriPhaseNom / vSecPhaseNom;
    const effectiveTurnsRatio = nominalTurnsRatio * tapFactor;

    // No-load secondary voltage under applied V_in and selected primary tap
    const vSecActualLL = vSecNom * (vIn / vPriTapRating);
    const vSecActualLN =
      meta.secondaryWinding === 'wye'
        ? vSecActualLL / SQRT3
        : meta.secondaryWinding === 'high-leg-delta'
        ? vSecActualLL / 2
        : null;

    const vSecDeviationPct = ((vSecActualLL - vSecNom) / vSecNom) * 100;
    const excitationRatio = vIn / vPriTapRating;

    const warnings = [];
    if (excitationRatio > 1.1) {
      warnings.push({
        severity: 'danger',
        code: 'IEEE-C57-OVEREXCITATION',
        message: `Applied voltage (${vIn.toFixed(1)} V) is ${(
          excitationRatio * 100
        ).toFixed(1)}% of selected tap rating (${vPriTapRating.toFixed(
          1
        )} V). Exceeds IEEE C57.12.00 110% no-load core saturation limit.`,
      });
    } else if (excitationRatio > 1.05) {
      warnings.push({
        severity: 'warning',
        code: 'IEEE-C57-OVERVOLTAGE',
        message: `Applied voltage (${vIn.toFixed(1)} V) is ${(
          excitationRatio * 100
        ).toFixed(1)}% of selected tap rating (${vPriTapRating.toFixed(
          1
        )} V). Exceeds IEEE C57.12.00 105% continuous rated-load limit.`,
      });
    }
    if (vIn > vPriNom * 1.1) {
      warnings.push({
        severity: 'danger',
        code: 'INSULATION-CLASS',
        message: `Applied input voltage exceeds 110% of nominal nameplate voltage (${vPriNom} V). Verify winding insulation class.`,
      });
    }

    return {
      vPriNom,
      vSecNom,
      tapPercent,
      tapFactor,
      vPriTapRating,
      vPriApplied: vIn,
      nominalTurnsRatio,
      effectiveTurnsRatio,
      vSecActualLL,
      vSecActualLN,
      vSecDeviationPct,
      excitationRatio,
      warnings,
    };
  }

  /**
   * 5. Open-Delta (V-V) Module
   */
  function calculateOpenDelta({ singleUnitKva, vPriLL, vSecLL }) {
    assertPositive(singleUnitKva, 'Single-unit kVA');
    assertPositive(vPriLL, 'Primary V_LL');
    assertPositive(vSecLL, 'Secondary V_LL');

    const closedDeltaBankKva = singleUnitKva * 3;
    const twoUnitNameplateSumKva = singleUnitKva * 2;
    const bankKva = SQRT3 * singleUnitKva; // ~1.732 * singleUnitKva
    const closedDeltaDeratePct = (bankKva / closedDeltaBankKva) * 100; // 57.735%
    const perUnitUtilizationPct = (bankKva / twoUnitNameplateSumKva) * 100; // 86.603%
    const unitPrimaryCurrent = (singleUnitKva * 1000) / vPriLL;
    const unitSecondaryCurrent = (singleUnitKva * 1000) / vSecLL;

    return {
      singleUnitKva,
      closedDeltaBankKva,
      twoUnitNameplateSumKva,
      bankKva,
      closedDeltaDeratePct,
      perUnitUtilizationPct,
      unitPrimaryCurrent,
      unitSecondaryCurrent,
      warnings: [
        {
          severity: 'warning',
          code: 'OPEN-DELTA-DERATE',
          message: `Open-Delta (V–V) bank delivers ${bankKva.toFixed(
            1
          )} kVA (${closedDeltaDeratePct.toFixed(
            1
          )}% of a 3-unit ${closedDeltaBankKva.toFixed(
            0
          )} kVA closed-delta bank). Each unit operates at ${perUnitUtilizationPct.toFixed(
            1
          )}% utilization (cos 30°) and carries full line current.`,
        },
        {
          severity: 'info',
          code: 'OPEN-DELTA-REGULATION',
          message:
            'Open-Delta banks exhibit asymmetrical phase impedance and poorer voltage regulation on the open phase under heavy motor or lagging loads.',
        },
      ],
    };
  }

  /**
   * Helper: NEC 240.6(A) Standard OCPD Size Selector
   * allowRoundUp = true  -> smallest standard size >= rawAmps (Table 450.3 Note 1)
   * allowRoundUp = false -> largest standard size <= rawAmps (strict ceiling)
   */
  function selectStandardOcpd(rawAmps, allowRoundUp) {
    const table =
      rawAmps < 15
        ? NEC_240_6_FUSE_LOW.concat(NEC_240_6_STANDARD_OCPD)
        : NEC_240_6_STANDARD_OCPD;

    if (allowRoundUp) {
      for (let i = 0; i < table.length; i++) {
        if (table[i] >= rawAmps - 1e-9) {
          return {
            amps: table[i],
            roundedUp: table[i] > rawAmps + 1e-9,
            isFuseOnlyLow: table[i] < 15,
            exceedsTable: false,
          };
        }
      }
      return {
        amps: null,
        roundedUp: false,
        isFuseOnlyLow: false,
        exceedsTable: true,
      };
    }

    // Strict ceiling (no rounding up)
    let best = null;
    for (let i = 0; i < table.length; i++) {
      if (table[i] <= rawAmps + 1e-9) {
        best = table[i];
      } else {
        break;
      }
    }
    return {
      amps: best,
      roundedUp: false,
      isFuseOnlyLow: best !== null && best < 15,
      exceedsTable: rawAmps > table[table.length - 1],
    };
  }

  /**
   * 6. NEC Article 450.3 Overcurrent Protection Module
   */
  function calculateNec450Ocp({
    iPriFLA,
    iSecFLA,
    vPriLL,
    vSecLL,
    percentZ = 4.5,
    scheme = 'primary-only',
    connection = 'delta-wye',
  }) {
    assertPositive(iPriFLA, 'Primary FLA');
    assertPositive(iSecFLA, 'Secondary FLA');
    assertPositive(vPriLL, 'Primary V_LL');
    assertPositive(vSecLL, 'Secondary V_LL');

    const isOver1000V = vPriLL > 1000 || vSecLL > 1000;
    const warnings = [];

    if (!isOver1000V) {
      // NEC Table 450.3(B) — Transformers 1000 Volts, Nominal, or Less
      let priMultiplierPct;
      let priAllowRoundUp;
      let priRuleNote;

      let secMultiplierPct = null;
      let secAllowRoundUp = false;
      let secRuleNote = null;

      if (scheme === 'primary-only') {
        if (iPriFLA >= 9) {
          priMultiplierPct = 125;
          priAllowRoundUp = true;
          priRuleNote =
            'Table 450.3(B), Primary Only (I_pri ≥ 9 A): 125% max; Note 1 permits next higher standard rating per 240.6(A).';
        } else if (iPriFLA >= 2) {
          priMultiplierPct = 167;
          priAllowRoundUp = false;
          priRuleNote =
            'Table 450.3(B), Primary Only (2 A ≤ I_pri < 9 A): 167% max (no rounding up permitted).';
        } else {
          priMultiplierPct = 300;
          priAllowRoundUp = false;
          priRuleNote =
            'Table 450.3(B), Primary Only (I_pri < 2 A): 300% max (no rounding up permitted).';
        }
        secRuleNote =
          'Not required for transformer winding protection under 450.3(B).';
      } else {
        // primary-and-secondary
        priMultiplierPct = 250;
        priAllowRoundUp = false;
        priRuleNote =
          'Table 450.3(B), Primary & Secondary: 250% max on primary (strict ceiling — no rounding up permitted).';

        if (iSecFLA >= 9) {
          secMultiplierPct = 125;
          secAllowRoundUp = true;
          secRuleNote =
            'Table 450.3(B), Primary & Secondary (I_sec ≥ 9 A): 125% max; Note 1 permits next higher standard rating per 240.6(A).';
        } else {
          secMultiplierPct = 167;
          secAllowRoundUp = false;
          secRuleNote =
            'Table 450.3(B), Primary & Secondary (I_sec < 9 A): 167% max (no rounding up permitted).';
        }
      }

      const priRawAmps = iPriFLA * (priMultiplierPct / 100);
      const priOcpd = selectStandardOcpd(priRawAmps, priAllowRoundUp);

      let secRawAmps = null;
      let secOcpd = null;
      if (secMultiplierPct !== null) {
        secRawAmps = iSecFLA * (secMultiplierPct / 100);
        secOcpd = selectStandardOcpd(secRawAmps, secAllowRoundUp);
      }

      // NEC 240.4(F) & 240.21(C) check
      if (scheme === 'primary-only' && connection !== 'delta-delta') {
        warnings.push({
          severity: 'warning',
          code: 'NEC-240.4(F)',
          message:
            'NEC 240.4(F) & 240.21(C): Primary-only OCPD does NOT protect secondary conductors on Δ–Y, Y–Δ, Y–Y, Open-Δ, or High-Leg Δ systems. Secondary conductors still require overcurrent protection per 240.21(C) (10 ft / 25 ft tap rules).',
        });
      }

      if (TOPOLOGY_META[connection] && TOPOLOGY_META[connection].isSeparatelyDerived) {
        warnings.push({
          severity: 'info',
          code: 'NEC-250.30',
          message:
            'NEC 250.30 (Separately Derived System): Bond X0 neutral with a single System Bonding Jumper (SBJ, Table 250.102(C)(1)) and connect Grounding Electrode Conductor (GEC, Table 250.66) at one point only.',
        });
      }

      return {
        table: 'NEC Table 450.3(B) (≤ 1000 V)',
        voltageClass: '<=1000V',
        scheme,
        primary: {
          multiplierPct: priMultiplierPct,
          rawAmps: priRawAmps,
          allowRoundUp: priAllowRoundUp,
          standardOcpd: priOcpd,
          citation: priRuleNote,
        },
        secondary: {
          required: secMultiplierPct !== null,
          multiplierPct: secMultiplierPct,
          rawAmps: secRawAmps,
          allowRoundUp: secAllowRoundUp,
          standardOcpd: secOcpd,
          citation: secRuleNote,
        },
        warnings,
      };
    }

    // NEC Table 450.3(A) — Transformers Over 1000 Volts, Nominal (Any Location)
    const lowZ = percentZ <= 6;
    const midZ = percentZ > 6 && percentZ <= 10;

    if (!lowZ && !midZ) {
      warnings.push({
        severity: 'warning',
        code: 'NEC-450.3(A)-HIGH-Z',
        message:
          'Impedance exceeds 10%. NEC Table 450.3(A) standard columns apply to ≤ 6% and > 6% to ≤ 10%; verify protection coordination with manufacturer and AHJ.',
      });
    }

    const priCbMult = lowZ ? 600 : 400;
    const priFuseMult = 300;
    const priRawCb = iPriFLA * (priCbMult / 100);
    const priRawFuse = iPriFLA * (priFuseMult / 100);

    const secOver1000 = vSecLL > 1000;
    const secCbMult = secOver1000 ? (lowZ ? 300 : 250) : 125;
    const secFuseMult = secOver1000 ? (lowZ ? 250 : 225) : 125;
    const secRawCb = iSecFLA * (secCbMult / 100);
    const secRawFuse = iSecFLA * (secFuseMult / 100);

    if (scheme === 'primary-only') {
      warnings.push({
        severity: 'warning',
        code: 'NEC-450.3(A)-ANY-LOC',
        message:
          'NEC Table 450.3(A) ("Any Location") requires BOTH primary and secondary protection. Primary-only protection above 1000 V is restricted to Supervised Locations only.',
      });
    }

    return {
      table: 'NEC Table 450.3(A) (> 1000 V, Any Location)',
      voltageClass: '>1000V',
      scheme: 'primary-and-secondary',
      primary: {
        multiplierPct: priCbMult,
        fuseMultiplierPct: priFuseMult,
        rawAmps: priRawCb,
        rawFuseAmps: priRawFuse,
        allowRoundUp: true,
        standardOcpd: selectStandardOcpd(priRawCb, true),
        standardFuse: selectStandardOcpd(priRawFuse, true),
        citation: `Table 450.3(A) (%Z ${lowZ ? '≤ 6%' : '6–10%'}): Primary CB max ${priCbMult}% / Fuse max ${priFuseMult}% (Note 1 next higher standard size permitted).`,
      },
      secondary: {
        required: true,
        multiplierPct: secCbMult,
        fuseMultiplierPct: secFuseMult,
        rawAmps: secRawCb,
        rawFuseAmps: secRawFuse,
        allowRoundUp: true,
        standardOcpd: selectStandardOcpd(secRawCb, true),
        standardFuse: selectStandardOcpd(secRawFuse, true),
        citation: secOver1000
          ? `Table 450.3(A) (Sec > 1000 V): Secondary CB max ${secCbMult}% / Fuse max ${secFuseMult}% (Note 1).`
          : 'Table 450.3(A) (Sec ≤ 1000 V): Secondary CB or Fuse max 125% (Note 1).',
      },
      warnings,
    };
  }

  /**
   * Unified facade solving all modules and aggregating boundary warnings.
   */
  function solveAll(input) {
    const ratings = calculateRatings({
      kva: input.kva,
      vPriLL: input.vPriLL,
      vSecLL: input.vSecLL,
      connection: input.connection,
    });

    const vectorGroup = calculateVectorGroup({
      connection: input.connection,
      clockIndex: input.clockIndex,
    });

    const fault = calculateFaultImpedance({
      bankKva: ratings.bankKva,
      vSecLL: input.vSecLL,
      percentZ: input.percentZ,
      xrRatio: input.xrRatio,
      upstreamMvaSc: input.upstreamMvaSc,
    });

    const taps = calculateTaps({
      vPriNom: input.vPriLL,
      vSecNom: input.vSecLL,
      tapPercent: input.tapPercent || 0,
      vPriApplied: input.vPriApplied,
      connection: input.connection,
    });

    const nec = calculateNec450Ocp({
      iPriFLA: ratings.primary.iLine,
      iSecFLA: ratings.secondary.iLine,
      vPriLL: input.vPriLL,
      vSecLL: input.vSecLL,
      percentZ: input.percentZ,
      scheme: input.necScheme || 'primary-only',
      connection: input.connection,
    });

    const warnings = [];

    if (!vectorGroup.parityValid) {
      warnings.push({
        severity: 'danger',
        code: 'VECTOR-PARITY',
        message: `Invalid clock index ${vectorGroup.clockIndex} for ${ratings.meta.label}. ${ratings.meta.label} requires an ${vectorGroup.expectedParity} clock hour (${vectorGroup.validClocks.join(', ')}).`,
      });
    }

    if (input.connection === 'high-leg-delta') {
      warnings.push({
        severity: 'danger',
        code: 'NEC-110.15-HIGH-LEG',
        message: `HIGH-LEG HAZARD (NEC 110.15 & 408.3(E)): Phase B measures ${ratings.secondary.highLegVoltages.vBN.toFixed(
          1
        )} V to neutral! Mark Phase B durably ORANGE, land on the center (B) busbar, and NEVER connect ${ratings.secondary.highLegVoltages.vAN.toFixed(
          0
        )} V line-to-neutral loads to B-phase.`,
      });
    }

    if (ratings.openDeltaInfo) {
      warnings.push(...ratings.openDeltaInfo.warnings);
    }

    warnings.push(...taps.warnings);
    warnings.push(...nec.warnings);

    return {
      ratings,
      vectorGroup,
      fault,
      taps,
      nec,
      warnings,
    };
  }

  return {
    SQRT3,
    NEC_240_6_STANDARD_OCPD,
    TOPOLOGY_META,
    calculateRatings,
    calculateVectorGroup,
    checkParallelCompatibility,
    calculateFaultImpedance,
    calculateTaps,
    calculateOpenDelta,
    selectStandardOcpd,
    calculateNec450Ocp,
    solveAll,
  };
});
