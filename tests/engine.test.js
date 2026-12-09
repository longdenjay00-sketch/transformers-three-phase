import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SQRT3,
  solveAll,
  checkParallelCompatibility,
} from '../src/engine/transformerEngine.js';

test('Golden vector: 75 kVA 480V Delta -> 208Y/120V (%Z = 4.5%, Dyn11)', () => {
  const res = solveAll({
    connection: 'delta-wye',
    kva: 75,
    vPriLL: 480,
    vSecLL: 208,
    percentZ: 4.5,
    clockIndex: 11,
    tapPercent: 0,
    necScheme: 'primary-only',
  });

  // Dimensional invariant S_pri = S_sec = 75 kVA
  assert.equal(res.ratings.invariantOk, true);
  assert.ok(Math.abs(res.ratings.primary.iLine - 90.21) < 0.05);
  assert.ok(Math.abs(res.ratings.secondary.iLine - 208.18) < 0.05);
  assert.ok(Math.abs(res.ratings.primary.iLine / res.ratings.primary.iPhase - SQRT3) < 1e-6);
  assert.ok(Math.abs(res.ratings.secondary.vPhase - 120.09) < 0.05);

  // Infinite-bus bolted fault current: 208.18 / 0.045 ≈ 4.63 kA
  assert.ok(Math.abs(res.fault.iScInfiniteKa - 4.626) < 0.02);

  // NEC Table 450.3(B) primary-only >= 9A -> 125% (Note 1 next standard OCPD): 90.21 * 1.25 = 112.76 A -> 125 A
  assert.equal(res.nec.primary.multiplierPct, 125);
  assert.equal(res.nec.primary.standardOcpd.amps, 125);
  assert.equal(res.vectorGroup.designation, 'Dyn11');
  assert.equal(res.vectorGroup.parityValid, true);
});

test('Open-Delta (V-V) bank derate and utilization invariants', () => {
  const res = solveAll({
    connection: 'open-delta',
    kva: 50,
    vPriLL: 480,
    vSecLL: 240,
    percentZ: 3.5,
    clockIndex: 0,
    tapPercent: 0,
    necScheme: 'primary-and-secondary',
  });

  assert.ok(Math.abs(res.ratings.bankKva - 50 * SQRT3) < 1e-4);
  assert.equal(res.ratings.invariantOk, true);
});

test('High-Leg Delta flags NEC 110.15 hazard with 208V B-to-N leg', () => {
  const res = solveAll({
    connection: 'high-leg-delta',
    kva: 45,
    vPriLL: 480,
    vSecLL: 240,
    percentZ: 3.8,
    clockIndex: 0,
    tapPercent: 0,
    necScheme: 'primary-only',
  });

  assert.ok(Math.abs(res.ratings.secondary.highLegVoltages.vAN - 120) < 0.1);
  assert.ok(Math.abs(res.ratings.secondary.highLegVoltages.vBN - 207.85) < 0.2);
  assert.ok(res.warnings.some((w) => w.code === 'NEC-110.15-HIGH-LEG'));
});

test('IEC 60076 parallel compatibility rejects odd vs even clock groups', () => {
  const incompatible = checkParallelCompatibility(11, 0);
  assert.equal(incompatible.compatible, false);
  assert.equal(incompatible.severity, 'danger');

  const compatible = checkParallelCompatibility(11, 11);
  assert.equal(compatible.compatible, true);
});
