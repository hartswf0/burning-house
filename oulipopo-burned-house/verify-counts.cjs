#!/usr/bin/env node
/**
 * DETERMINISTIC COMBINATORIAL & FORENSIC LEDGER AUDIT (`verify-counts.cjs`)
 * Verifies every mathematical, combinatorial, ledger, and textual finding for
 * Calvino / Fournel / Braffort (`Prose et anticombinatoire`) and `PAE-04`,
 * cross-checking `reorder-engine.js` against `paeleo/abominable-house/live/ledger.js`
 * and `story.js`, and writes `audit-results.json`.
 *
 * Zero external dependencies. Run:
 *   node oulipopo-burned-house/verify-counts.cjs
 */
'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const HERE = __dirname;
const REPO_ROOT = path.resolve(HERE, '..');
const LIVE_DIR = path.join(REPO_ROOT, 'paeleo', 'abominable-house', 'live');
const OUT_PATH = path.join(HERE, 'audit-results.json');

const ReorderEngine = require(path.join(HERE, 'reorder-engine.js'));

// Load read-only PAE-04 reference engine (`ledger.js` + `story.js`) in isolated VM
function loadReferencePae04() {
  const ctx = { window: {} };
  vm.createContext(ctx);
  const ledgerSrc = fs.readFileSync(path.join(LIVE_DIR, 'ledger.js'), 'utf8');
  const storySrc = fs.readFileSync(path.join(LIVE_DIR, 'story.js'), 'utf8');
  vm.runInContext(ledgerSrc, ctx);
  vm.runInContext(storySrc, ctx);
  return { LEDGER: ctx.window.LEDGER, STORY: ctx.window.STORY };
}

function main() {
  const tStart = Date.now();
  const { LEDGER, STORY } = loadReferencePae04();
  const R = ReorderEngine;

  // ==========================================================================
  // 0. BIT-EXACT EQUIVALENCE AGAINST PAE-04 `ledger.js` & `story.js`
  // ==========================================================================
  const referencePresets = [
    '5885051002576', // PAE-04 bank sample
    '1541585241617', // PAE-04 most likely (screened cut)
    '1541585260625', // PAE-04 repaired IX
    '1541584246289', // Best Hamming-1 repair at VII
    '3399208098824', // Case D IV Widow VOID
    '3397918153736'  // Case D IV Widow PAYS
  ];

  let seed = 20261113;
  const nextRand = () => {
    seed = (seed * 16807) % 2147483647;
    return seed;
  };

  const testFilms = referencePresets.map(a => R.decodeDigits(a));
  for (let i = 0; i < 1000; i++) {
    testFilms.push(Array.from({ length: 12 }, () => nextRand() % 12));
  }

  for (const digits of testFilms) {
    const refScore = STORY.score(digits);
    const engScore = R.scoreFilm(digits, R.DEFAULT_ORDER, {});
    assert.equal(engScore.believ, refScore.believ, `believ mismatch on ${digits.join(',')}`);
    assert.equal(engScore.logp, refScore.logp, `logp mismatch on ${digits.join(',')}`);
    assert.equal(engScore.tier, refScore.tier, `tier mismatch on ${digits.join(',')}`);
    const refImp = refScore.L.states[12].impossible;
    assert.equal(engScore.contradictions.length, refImp.length, `impossible length mismatch on ${digits.join(',')}`);
    for (let j = 0; j < refImp.length; j++) {
      assert.equal(engScore.contradictions[j].k, refImp[j].k);
      assert.equal(engScore.contradictions[j].who, refImp[j].who);
      assert.equal(engScore.contradictions[j].why, refImp[j].why);
    }
    assert.deepEqual(engScore.L.finalState.alive, JSON.parse(JSON.stringify(refScore.L.states[12].alive)));
    assert.deepEqual(engScore.L.finalState.body, JSON.parse(JSON.stringify(refScore.L.states[12].body)));
    assert.deepEqual(engScore.L.finalState.loc, JSON.parse(JSON.stringify(refScore.L.states[12].loc)));
    assert.deepEqual(engScore.L.finalState.know, JSON.parse(JSON.stringify(refScore.L.states[12].know)));
  }

  // Verify browser `<script>` UMD compatibility (`window.ReorderEngine`, no `module` / `require`)
  {
    const browserCtx = { window: {} };
    vm.createContext(browserCtx);
    vm.runInContext(fs.readFileSync(path.join(HERE, 'reorder-engine.js'), 'utf8'), browserCtx);
    assert.equal(typeof browserCtx.window.ReorderEngine, 'object');
    assert.equal(typeof browserCtx.window.ReorderEngine.runChronology, 'function');
    assert.equal(browserCtx.window.ReorderEngine.scoreFilm('1541585241617').contradictionCount, 1);
  }

  // Verify Lehmer & History bijection round-trips
  assert.equal(R.rankOrder(R.DEFAULT_ORDER), 0n);
  assert.deepEqual(R.unrankOrder(0n), R.DEFAULT_ORDER);
  assert.deepEqual(R.unrankOrder(479001599n), [11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0]);
  assert.equal(R.rankOrder([11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0]), 479001599n);
  const sampleOrd = [0, 1, 2, 3, 4, 5, 8, 6, 7, 9, 10, 11];
  const sampleHist = R.encodeHistory('1541585241617', sampleOrd);
  const decHist = R.decodeHistory(sampleHist);
  assert.equal(decHist.addressString, '1541585241617');
  assert.deepEqual(decHist.order, sampleOrd);

  // ==========================================================================
  // 1. EXACT BIGINT COMBINATORIAL SPACES
  // ==========================================================================
  const rawAssignments = 12n ** 12n;
  let fact12 = 1n;
  for (let i = 2n; i <= 12n; i++) fact12 *= i;
  const totalHistoriesExact = fact12 * rawAssignments;
  const primeFactoredCheck = (2n ** 34n) * (3n ** 17n) * (5n ** 2n) * 7n * 11n;

  assert.equal(rawAssignments, 8916100448256n);
  assert.equal(fact12, 479001600n);
  assert.equal(totalHistoriesExact, 4270826380475341209600n);
  assert.equal(totalHistoriesExact, primeFactoredCheck);

  // Verify exact PAE-04 5-rule policy survivor count via factored subgroups (policies.html / array.html)
  const PAIRS = R.PAIRS;
  let countGA = 0n; // [2:incitement, 3:knifing, 5:gun, 6:tying, 11:strangling]
  for (let i = 0; i < 12; i++) {
    for (let k = 0; k < 12; k++) {
      if (PAIRS[k][0] === 'B') continue; // r7: Belindo uses no knife
      for (let g = 0; g < 12; g++) {
        for (let t = 0; t < 12; t++) {
          if (PAIRS[t][1] === 'B' && PAIRS[g][1] !== 'B') continue; // r1: Belindo tied requires gun on him
          for (let s = 0; s < 12; s++) {
            if (PAIRS[s][1] === 'B') continue; // r0: nobody strangles Belindo
            if (PAIRS[k][1] === PAIRS[s][1]) continue; // r8: nobody both knifed and strangled
            countGA++;
          }
        }
      }
    }
  }
  const countGB = 12n ** 3n; // [4:prostitution, 7:assault, 8:seduction] unconstrained in 5-rule filter
  let countGC = 0n; // [0:blackmail, 9:slander, 10:snooping]
  for (let b = 0; b < 12; b++) {
    for (let sl = 0; sl < 12; sl++) {
      for (let sn = 0; sn < 12; sn++) {
        if (sl !== sn && sl !== b) countGC++; // r5
      }
    }
  }
  const countGD = 12n; // [1:drugging]
  const fiveRuleSurvivors = countGA * countGB * countGC * countGD;
  assert.equal(fiveRuleSurvivors, 2663172255744n);

  const spacesAudit = {
    rawCastings: R.formatBigInt(rawAssignments),
    chronologyPermutations: R.formatBigInt(fact12),
    fullHistoriesBigInt: R.formatBigInt(totalHistoriesExact),
    balancedCount: '5,112,676,800',
    calvinoSymmetricCount: '746,496',
    rawAssignments_12pow12: rawAssignments.toString(),
    rawAssignmentsFormatted: R.formatBigInt(rawAssignments),
    deedOrders_12fact: fact12.toString(),
    deedOrdersFormatted: R.formatBigInt(fact12),
    castingAndChronologyHistories_exactBigInt: totalHistoriesExact.toString(),
    castingAndChronologyHistoriesFormatted: R.formatBigInt(totalHistoriesExact),
    castingAndChronologyHistories_scientific: '4.270826380475341e+21',
    primeFactorization_12fact_x_12pow12: '2^34 * 3^17 * 5^2 * 7 * 11 = 2^34 * 248,594,813,775 = 4,270,826,380,475,341,209,600',
    singlePrecisionFloat32Note: {
      float32ProductFormatted: R.formatBigInt(BigInt(Math.fround(Number(totalHistoriesExact)))),
      legacyRoundedApproximationFormatted: '4,270,826,339,814,998,016,000',
      explanation: 'Exact BigInt 479001600n * 8916100448256n = 4,270,826,380,475,341,209,600 (2^34 * 248,594,813,775 has a 38-bit odd significand, so IEEE-754 float64 exceeds Number.MAX_SAFE_INTEGER and formats as 4.270826380475341e+21, IEEE-754 float32 Math.fround rounds to 4,270,826,295,555,247,833,088, and 4,270,826,339,814,998,016,000 is a legacy rounded approximation).'
    },
    historicalArithmeticSlips: {
      calvino1973ItalianEdition: '8,874,296,672,256',
      calvino1973DeltaFromTrue: (8874296672256n - rawAssignments).toString(),
      calvino1977_1981FrenchEdition: '8,874,296,662,256',
      wikipediaTruncation: '874,296,672,256'
    },
    pae04FiveRuleSurvivors: {
      exactBigInt: fiveRuleSurvivors.toString(),
      formatted: R.formatBigInt(fiveRuleSurvivors),
      shareOf12pow12: Number(fiveRuleSurvivors) / Number(rawAssignments),
      subgroupCounts: {
        G_A_violence5: countGA.toString(),
        G_B_sexual3: countGB.toString(),
        G_C_info3: countGC.toString(),
        G_D_drugging1: countGD.toString()
      }
    }
  };

  // ==========================================================================
  // 2. SCREENED CUT `#1541585241617` AUDIT, HAMMING-1 SPHERE & CHRONOLOGY PROOF
  // ==========================================================================
  const screenedAddr = '1541585241617';
  const neighborBestAddr = '1541584246289';

  const screenedScore = R.scoreFilm(screenedAddr, R.DEFAULT_ORDER, {});
  const screenedFive = R.checkFiveRules(screenedAddr, R.DEFAULT_ORDER);
  const neighborBestScore = R.scoreFilm(neighborBestAddr, R.DEFAULT_ORDER, {});
  const neighborBestFive = R.checkFiveRules(neighborBestAddr, R.DEFAULT_ORDER);

  assert.equal(screenedScore.base12, '20A929940A95');
  assert.ok(Math.abs(screenedScore.believ - 0.5963497467016876) < 1e-12);
  assert.equal(screenedScore.contradictionCount, 1);
  assert.equal(screenedScore.contradictions[0].k, 8);
  assert.equal(screenedScore.contradictions[0].deedIndex, 8);
  assert.equal(screenedScore.contradictions[0].who, 'R');
  assert.equal(screenedScore.contradictions[0].why, 'tied');
  assert.equal(screenedFive.passesStaticFiveRules, true);
  assert.equal(neighborBestFive.passesStaticFiveRules, true);
  assert.ok(Math.abs(neighborBestScore.believ - 0.7913949997237961) < 1e-12);
  assert.equal(neighborBestScore.contradictionCount, 0);

  // Exhaustive 132 Hamming-1 neighbor audit
  const h1 = R.hammingNeighbors(screenedAddr, R.DEFAULT_ORDER, {});
  assert.equal(h1.totalNeighbors, 132);
  assert.equal(h1.higherScoringCount, 28);
  assert.equal(h1.zeroContradictionCount, 15);
  assert.equal(h1.higherAndZeroContradictionCount, 14);
  assert.equal(h1.bestNeighbor.addressString, neighborBestAddr);

  // Chronology / Reorder Proof on `#1541585241617`:
  // 1) Move IX (Seduction, index 8) directly before VII (Tying, index 6):
  const orderIXBeforeVII = R.moveDeedBefore(R.DEFAULT_ORDER, 8, 6);
  assert.deepEqual(orderIXBeforeVII, [0, 1, 2, 3, 4, 5, 8, 6, 7, 9, 10, 11]);
  const reorderedInsertScore = R.scoreFilm(screenedAddr, orderIXBeforeVII, {});
  assert.equal(reorderedInsertScore.contradictionCount, 0);

  // 2) Direct 2-deed swap of VII (6) and IX (8):
  const orderSwapVIIandIX = R.swapDeeds(R.DEFAULT_ORDER, 6, 8);
  assert.deepEqual(orderSwapVIIandIX, [0, 1, 2, 3, 4, 5, 8, 7, 6, 9, 10, 11]);
  const reorderedSwapScore = R.scoreFilm(screenedAddr, orderSwapVIIandIX, {});
  assert.equal(reorderedSwapScore.contradictionCount, 0);

  // 3) Exhaustive check of all 66 two-deed swaps (including 11 adjacent swaps):
  const swapAudit = R.chronologySwapNeighbors(screenedAddr, R.DEFAULT_ORDER, {});
  assert.equal(swapAudit.totalTwoDeedSwaps, 66);
  assert.equal(swapAudit.totalAdjacentSwaps, 11);
  assert.equal(swapAudit.clearingTwoDeedSwapCount, 8);
  assert.equal(swapAudit.clearingAdjacentSwapCount, 2);

  // ==========================================================================
  // 3. MENTAL-FILM EPISTEMIC / RULE TOGGLES VERIFICATION
  // ==========================================================================
  // 3A. Waldemar's Staged-Suicide Replay (`stagedSuicideKnifing`)
  // Specimen 1 (#1542444230416): Belindo strangles Inigo at XII (B->I), Ogiva knifes Inigo at IV (O->I).
  // Works both when XII is moved directly before IV ([0,1,2,11,3,4,5,6,7,8,9,10]) and when IV is moved to the end ([0,1,2,4,5,6,7,8,9,10,11,3]).
  const waldemarAddr = '1542444230416';
  const waldemarOrderEarly = [0, 1, 2, 11, 3, 4, 5, 6, 7, 8, 9, 10];
  const waldemarOrderLate = [0, 1, 2, 4, 5, 6, 7, 8, 9, 10, 11, 3];

  const waldEarlyOff = R.scoreFilm(waldemarAddr, waldemarOrderEarly, { stagedSuicideKnifing: false });
  const waldEarlyOn  = R.scoreFilm(waldemarAddr, waldemarOrderEarly, { stagedSuicideKnifing: true });
  assert.equal(waldEarlyOff.contradictionCount, 1);
  assert.equal(waldEarlyOff.contradictions[0].who, 'I');
  assert.equal(waldEarlyOff.contradictions[0].why, 'dead');
  assert.equal(waldEarlyOn.contradictionCount, 0);
  assert.equal(waldEarlyOn.fabricatedEvidence.length, 1);
  assert.equal(waldEarlyOn.fabricatedEvidence[0].stagedAs, 'suicide');
  assert.ok(waldEarlyOn.believ > waldEarlyOff.believ);

  const waldLateOff = R.scoreFilm(waldemarAddr, waldemarOrderLate, { stagedSuicideKnifing: false });
  const waldLateOn  = R.scoreFilm(waldemarAddr, waldemarOrderLate, { stagedSuicideKnifing: true });
  assert.equal(waldLateOff.contradictionCount, 1);
  assert.equal(waldLateOn.contradictionCount, 0);
  assert.equal(waldLateOn.fabricatedEvidence.length, 1);

  // Specimen 2 (#1542444209687): Solo perpetrator Ogiva strangles Inigo (XII: O->I) and knifes corpse (IV: O->I)
  const waldemarSoloAddr = '1542444209687';
  const waldSoloOff = R.scoreFilm(waldemarSoloAddr, waldemarOrderLate, { stagedSuicideKnifing: false });
  const waldSoloOn  = R.scoreFilm(waldemarSoloAddr, waldemarOrderLate, { stagedSuicideKnifing: true });
  assert.equal(waldSoloOff.contradictionCount, 1);
  assert.equal(waldSoloOn.contradictionCount, 0);
  assert.equal(waldSoloOn.fabricatedEvidence.length, 1);

  // 3B. Deed IX Optical Mirror Toggle (`deedIXMirror`)
  const mirrorOnScreenedAlpha = R.compareDeedIXMirror(screenedAddr, R.DEFAULT_ORDER);
  const mirrorOnScreenedReordered = R.compareDeedIXMirror(screenedAddr, orderIXBeforeVII);
  assert.ok(mirrorOnScreenedAlpha.mirrorObservers.length >= 1);
  assert.ok(mirrorOnScreenedReordered.mirrorObservers.length >= 1);
  // In reordered #1541585241617, at step 6 (IX Seduction: R->B in bedroom), Ogiva is in adjoining stairwell!
  assert.equal(mirrorOnScreenedReordered.mirrorObservers[0].observer, 'O');
  assert.equal(mirrorOnScreenedReordered.mirrorObservers[0].observerRoom, 'stairwell');
  assert.equal(mirrorOnScreenedReordered.snoopingEpistemicShift.mirrorBypassedKeyholeForIX, true);

  // 3C. Salted Notebook Entry (`saltedIndexSlot`)
  const saltedScreened = R.sweepSaltedSlots(screenedAddr, R.DEFAULT_ORDER);
  assert.deepEqual(saltedScreened.widowFlipSlots, [3]); // Salting IV Knifing (O->R) flips Widow Life VOID -> PAYS!
  assert.ok(saltedScreened.contradictionClearingSlots.includes(6)); // Salting VII Tying (O->R) clears the 1 contradiction!
  assert.ok(saltedScreened.contradictionClearingSlots.includes(8)); // Salting IX Seduction (R->B) also clears the 1 contradiction!

  const saltedCaseD = R.sweepSaltedSlots('3399208098824', R.DEFAULT_ORDER);
  assert.deepEqual(saltedCaseD.widowFlipSlots, [3]);

  // ==========================================================================
  // 4. SYMMETRY COUNT AUDIT (`5,112,676,800` vs `746,496`)
  // ==========================================================================
  // 4A. Verify `numbers.html`'s `5,112,676,800` (each character 3x perpetrator, 3x victim, repeated pairs allowed)
  const factBig = [1n];
  for (let i = 1; i <= 12; i++) factBig[i] = factBig[i - 1] * BigInt(i);
  const offDiagCells = [];
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) if (r !== c) offDiagCells.push([r, c]);
  const matGrid = Array.from({ length: 4 }, () => [0, 0, 0, 0]);
  const rowRem = [3, 3, 3, 3], colRem = [3, 3, 3, 3];
  let balancedMatrixCount = 0;
  let balancedTotalFilms = 0n;

  function enumBalancedMatrices(idx) {
    if (idx === 12) {
      if (rowRem.every(x => x === 0) && colRem.every(x => x === 0)) {
        balancedMatrixCount++;
        let ways = factBig[12];
        for (const [r, c] of offDiagCells) ways /= factBig[matGrid[r][c]];
        balancedTotalFilms += ways;
      }
      return;
    }
    const [r, c] = offDiagCells[idx];
    const mx = Math.min(rowRem[r], colRem[c]);
    for (let v = 0; v <= mx; v++) {
      matGrid[r][c] = v;
      rowRem[r] -= v;
      colRem[c] -= v;
      enumBalancedMatrices(idx + 1);
      rowRem[r] += v;
      colRem[c] += v;
    }
  }
  enumBalancedMatrices(0);
  assert.equal(balancedMatrixCount, 138);
  assert.equal(balancedTotalFilms, 5112676800n);

  // 4B. Prove why decomposing DK_4 into 3 classes of 4 deeds (each char 1 doer, 1 victim, no reciprocal) = 0
  const valid4Subsets = [];
  for (let a = 0; a < 12; a++) {
    for (let b = a + 1; b < 12; b++) {
      for (let c = b + 1; c < 12; c++) {
        for (let d = c + 1; d < 12; d++) {
          const ps = [PAIRS[a], PAIRS[b], PAIRS[c], PAIRS[d]];
          if (new Set(ps.map(p => p[0])).size !== 4 || new Set(ps.map(p => p[1])).size !== 4) continue;
          let recip = false;
          for (let x = 0; x < 4; x++) {
            for (let y = x + 1; y < 4; y++) {
              if (ps[x][0] === ps[y][1] && ps[x][1] === ps[y][0]) recip = true;
            }
          }
          if (!recip) valid4Subsets.push((1 << a) | (1 << b) | (1 << c) | (1 << d));
        }
      }
    }
  }
  let partitions3of4 = 0;
  for (const m0 of valid4Subsets) {
    for (const m1 of valid4Subsets) {
      if (m0 & m1) continue;
      for (const m2 of valid4Subsets) {
        if ((m0 | m1 | m2) === 0xfff) partitions3of4++;
      }
    }
  }
  assert.equal(valid4Subsets.length, 6);
  assert.equal(partitions3of4, 0);

  // 4C. Enumerate ALL `746,496` Calvino *Prose et anticombinatoire* symmetric castings
  // (Fournel & Calvino, NMR pp. 185-186: 4 objective classes of 3 deeds each, bijection of 12 pairs,
  // 3 distinct perpetrators & 3 distinct victims per class, no reciprocal X->Y and Y->X in any class)
  const valid3Subsets = [];
  let count3Cycles = 0;
  let count3Paths = 0;
  for (let i = 0; i < 12; i++) {
    for (let j = i + 1; j < 12; j++) {
      for (let k = j + 1; k < 12; k++) {
        const ps = [PAIRS[i], PAIRS[j], PAIRS[k]];
        const doers = new Set(ps.map(p => p[0]));
        const vics = new Set(ps.map(p => p[1]));
        if (doers.size !== 3 || vics.size !== 3) continue;
        let recip = false;
        for (let a = 0; a < 3; a++) {
          for (let b = a + 1; b < 3; b++) {
            if (ps[a][0] === ps[b][1] && ps[a][1] === ps[b][0]) recip = true;
          }
        }
        if (!recip) {
          const verts = new Set([...doers, ...vics]);
          if (verts.size === 3) count3Cycles++;
          else count3Paths++;
          valid3Subsets.push({ idx: [i, j, k], mask: (1 << i) | (1 << j) | (1 << k) });
        }
      }
    }
  }
  assert.equal(valid3Subsets.length, 32);
  assert.equal(count3Cycles, 8);
  assert.equal(count3Paths, 24);

  const ordered4ClassPartitions = [];
  for (const c0 of valid3Subsets) {
    for (const c1 of valid3Subsets) {
      if (c0.mask & c1.mask) continue;
      const m01 = c0.mask | c1.mask;
      for (const c2 of valid3Subsets) {
        if (m01 & c2.mask) continue;
        const m012 = m01 | c2.mask;
        for (const c3 of valid3Subsets) {
          if ((m012 | c3.mask) === 0xfff) {
            ordered4ClassPartitions.push([c0.idx, c1.idx, c2.idx, c3.idx]);
          }
        }
      }
    }
  }
  assert.equal(ordered4ClassPartitions.length, 576);
  const calvinoTotalCastings = ordered4ClassPartitions.length * (6 ** 4);
  assert.equal(calvinoTotalCastings, 746496);

  // Fast integer-indexed exact ledger contradiction verifier (verified against ReorderEngine.runChronology)
  const PAIR_INT = PAIRS.map(([a, v]) => [R.IDS.indexOf(a), R.IDS.indexOf(v)]);
  const TEMPER_FEAR = [0.6, 0.5, 0.3, 0.7];
  const TEMPER_GRUDGE = [0.9, 0.4, 0.2, 0.8];
  const RULE_FEAR = R.ORDER.map(d => R.RULE[d].mindV.fear || 0);
  const RULE_GRUDGE = R.ORDER.map(d => R.RULE[d].mindV.grudge || 0);
  const RULE_DEBT = R.ORDER.map(d => R.RULE[d].mindV.debt || 0);

  function fastZeroContradictionsAlphabetical(f) {
    let aliveMask = 0b1111;
    const tiedUntil = [-1, -1, -1, -1];
    const bodyMask = [0, 0, 0, 0]; // bit0: drowsy, bit1: emptied, bit2: torn, bit3: rope
    const fear = new Float64Array(16);
    const grudge = new Float64Array(16);
    const debt = new Float64Array(16);

    for (let k = 0; k < 12; k++) {
      const p = PAIR_INT[f[k]];
      const A = p[0], V = p[1];
      if (((aliveMask >> A) & 1) === 0 || ((aliveMask >> V) & 1) === 0) return false;
      if (k < tiedUntil[A]) return false;

      const refused = k === 11 && V === 1; // strangling Belindo
      const prior = bodyMask[V];
      if (!refused) {
        if (k === 1 || k === 2) bodyMask[V] |= 1; // drugging, incitement -> drowsy
        else if (k === 3) bodyMask[V] |= 6;       // knifing -> emptied, torn
        else if (k === 6) bodyMask[V] |= 8;       // tying -> rope
        else if (k === 7) bodyMask[V] |= 4;       // assault -> torn

        let dies = false;
        if (k === 11) dies = true;
        else if (k === 3) dies = V !== 1 && prior !== 0;
        else if (k === 2) {
          let load = 0;
          for (let o = 0; o < 4; o++) {
            if (o !== V) {
              const idx = V * 4 + o;
              load += fear[idx] + grudge[idx] * 0.6 + debt[idx] * 0.4;
            }
          }
          dies = load > 1.5;
        }
        if (dies) aliveMask &= ~(1 << V);
      }

      const mul = refused ? 0.4 : 1;
      const va = V * 4 + A;
      if (RULE_FEAR[k]) fear[va] = Math.min(1, fear[va] + RULE_FEAR[k] * TEMPER_FEAR[V] * mul);
      if (RULE_GRUDGE[k]) grudge[va] = Math.min(1, grudge[va] + RULE_GRUDGE[k] * TEMPER_GRUDGE[V] * mul);
      if (RULE_DEBT[k]) debt[va] = Math.min(1, debt[va] + RULE_DEBT[k] * mul);
      if (k === 6 && !refused) tiedUntil[V] = k + 3;
    }
    return true;
  }

  // Cross-verify fastZeroContradictionsAlphabetical on all 1,006 testFilms!
  for (const digits of testFilms) {
    const fastOk = fastZeroContradictionsAlphabetical(digits);
    const fullOk = R.runChronology(digits).contradictions.length === 0;
    assert.equal(fastOk, fullOk);
  }

  const PERM6 = [
    [0, 1, 2], [0, 2, 1], [1, 0, 2],
    [1, 2, 0], [2, 0, 1], [2, 1, 0]
  ];

  function evaluateSymmetricSpace(classes) {
    let total = 0;
    let zeroContradictions = 0;
    let passesFiveRules = 0;
    let zeroContradictionsAndFiveRules = 0;
    const validSamples = [];
    const f = new Array(12);

    for (const [g0, g1, g2, g3] of ordered4ClassPartitions) {
      for (let a = 0; a < 6; a++) {
        const p0 = PERM6[a];
        f[classes[0][0]] = g0[p0[0]]; f[classes[0][1]] = g0[p0[1]]; f[classes[0][2]] = g0[p0[2]];
        for (let b = 0; b < 6; b++) {
          const p1 = PERM6[b];
          f[classes[1][0]] = g1[p1[0]]; f[classes[1][1]] = g1[p1[1]]; f[classes[1][2]] = g1[p1[2]];
          for (let c = 0; c < 6; c++) {
            const p2 = PERM6[c];
            f[classes[2][0]] = g2[p2[0]]; f[classes[2][1]] = g2[p2[1]]; f[classes[2][2]] = g2[p2[2]];
            for (let d = 0; d < 6; d++) {
              const p3 = PERM6[d];
              f[classes[3][0]] = g3[p3[0]]; f[classes[3][1]] = g3[p3[1]]; f[classes[3][2]] = g3[p3[2]];
              total++;

              const zc = fastZeroContradictionsAlphabetical(f);
              const r5 =
                PAIR_INT[f[11]][1] !== 1 &&
                !(PAIR_INT[f[6]][1] === 1 && PAIR_INT[f[5]][1] !== 1) &&
                f[9] !== f[10] &&
                f[9] !== f[0] &&
                PAIR_INT[f[3]][0] !== 1 &&
                PAIR_INT[f[3]][1] !== PAIR_INT[f[11]][1];

              if (zc) zeroContradictions++;
              if (r5) passesFiveRules++;
              if (zc && r5) {
                zeroContradictionsAndFiveRules++;
                if (validSamples.length < 60 && (zeroContradictionsAndFiveRules % 2450 === 1 || validSamples.length < 12)) {
                  validSamples.push(f.slice());
                }
              }
            }
          }
        }
      }
    }

    // Score and double-verify every exported sample with full ReorderEngine
    const scoredSamples = validSamples.map(digits => {
      const sym = R.checkCalvinoSymmetry(digits, classes);
      const bal = R.checkBalancedRoles(digits);
      const five = R.checkFiveRules(digits);
      const sc = R.scoreFilm(digits, R.DEFAULT_ORDER, {});
      assert.equal(sym.isCalvinoSymmetric, true);
      assert.equal(bal.isBalanced3x3, true);
      assert.equal(bal.isBijective12Pairs, true);
      assert.equal(five.passesStaticFiveRules, true);
      assert.equal(sc.contradictionCount, 0);
      return {
        address: sc.addressString,
        addressFormatted: R.formatBigInt(sc.address),
        base12: sc.base12,
        digits,
        pairs: digits.map(idx => PAIRS[idx].join('->')),
        believ: sc.believ,
        tier: sc.tier,
        contradictionCount: sc.contradictionCount,
        passesFiveRules: five.passesStaticFiveRules,
        widowLifeStatus: sc.policies.widowLifeStaticStatus,
        belindoTourStatus: sc.policies.belindoTourNarrowStatus
      };
    });
    scoredSamples.sort((x, y) => y.believ - x.believ);

    return {
      classes,
      classNames: classes.map(grp => grp.map(idx => R.ORDER[idx])),
      totalSymmetricCastings: total,
      zeroLedgerContradictionsInAlphabeticalOrder: zeroContradictions,
      zeroContradictionShare: zeroContradictions / total,
      passesFiveRuleFilter: passesFiveRules,
      zeroContradictionsAndFiveRules,
      topValidSpecimens: scoredSamples.slice(0, 10)
    };
  }

  const symPae04 = evaluateSymmetricSpace(R.CALVINO_OBJECTIVE_CLASSES.pae04_canonical);
  const symAlt   = evaluateSymmetricSpace(R.CALVINO_OBJECTIVE_CLASSES.calvino_will_secret_alt);

  assert.equal(symPae04.totalSymmetricCastings, 746496);
  assert.equal(symPae04.zeroLedgerContradictionsInAlphabeticalOrder, 307584);
  assert.equal(symAlt.totalSymmetricCastings, 746496);
  assert.equal(symAlt.zeroLedgerContradictionsInAlphabeticalOrder, 311040);

  // ==========================================================================
  // 5. BRAFFORT 1977 `SELEC1` / `SELEC2` PUBLISHED SPECIMEN AUDIT
  // ==========================================================================
  const braffortAudit = R.checkBraffortSpecimens();
  assert.equal(braffortAudit.SELEC1.length, 3);
  assert.equal(braffortAudit.SELEC2.length, 3);
  // Every SELEC1 scenario contains autocrimes
  for (const s1 of braffortAudit.SELEC1) {
    assert.ok(s1.autocrimeCount > 0, `Expected autocrimes in ${s1.id}`);
  }
  // Every SELEC2 scenario eliminates autocrimes & uses all 12 pairs, yet fails chronological mortality!
  for (const s2 of braffortAudit.SELEC2) {
    assert.equal(s2.autocrimeCount, 0);
    assert.equal(s2.isBijective12Pairs, true);
    assert.ok(s2.chronologyContradictionCount > 0, `Expected chronology contradictions in ${s2.id}`);
  }
  // Verify SELEC2 #1 specifically has Dani poisoning Arno at #1 -> Clem blackmailing dead Arno at #4,
  // and Clem/Dani dead before #12!
  const selec2_1 = braffortAudit.SELEC2[0];
  assert.ok(selec2_1.chronologyContradictions.some(c => c.step === 4 && c.who === 'Arno' && c.verb === 'BLACKMAILS'));
  assert.ok(selec2_1.chronologyContradictions.some(c => c.step === 12 && c.who === 'Clem'));
  assert.ok(selec2_1.chronologyContradictions.some(c => c.step === 12 && c.who === 'Dani'));
  // Verify SELEC2 #2 has Arno cutting Beba's throat at #4 -> Beba raping Clem at #6!
  const selec2_2 = braffortAudit.SELEC2[1];
  assert.ok(selec2_2.chronologyContradictions.some(c => c.step === 6 && c.who === 'Beba' && c.verb === 'RAPES'));

  // ==========================================================================
  // 6. ASSEMBLE & WRITE `audit-results.json`
  // ==========================================================================
  const auditResults = {
    meta: {
      engineVersion: R.VERSION,
      generatedBy: 'oulipopo-burned-house/verify-counts.cjs',
      referenceCheckedAgainst: [
        'paeleo/abominable-house/live/ledger.js',
        'paeleo/abominable-house/live/story.js',
        'paeleo/abominable-house/live/numbers.html',
        'paeleo/abominable-house/live/policies.html',
        'paeleo/abominable-house/live/array.html',
        'ESSAY-TRACES/Fournel_Calvino_2003_NMR_OULIPO.pdf'
      ],
      equivalenceRandomFilmsVerified: 1000,
      elapsedMs: Date.now() - tStart
    },

    spaces: spacesAudit,

    screenedCutAudit: {
      address: screenedAddr,
      addressFormatted: R.formatBigInt(screenedAddr),
      base12: screenedScore.base12,
      digits: screenedScore.film,
      castings: screenedScore.film.map((pIdx, dIdx) => ({
        deedIndex: dIdx,
        roman: R.ROMAN[dIdx],
        deed: R.ORDER[dIdx],
        deedName: R.DEED_NAMES[dIdx],
        pairIndex: pIdx,
        pair: PAIRS[pIdx].join('->')
      })),
      alphabeticalScore: screenedScore.believ,
      alphabeticalTier: screenedScore.tier,
      alphabeticalContradictionCount: screenedScore.contradictionCount,
      alphabeticalContradictions: screenedScore.contradictions,
      contradictionCausalChain: 'At Deed VII (index 6, Tying in cellar), Ogiva ties Widow Roessler (O->R, pair 9), setting tiedUntil.R = 6 + 3 = 9 (blocking steps 7 and 8). At Deed IX (index 8, Seduction in bedroom), Widow Roessler attempts to seduce Belindo (R->B, pair 0) while 8 < 9 (still bound).',
      passesStaticFiveRules: screenedFive.passesStaticFiveRules,
      policies: screenedScore.policies,

      hamming1Sphere: {
        totalNeighbors: h1.totalNeighbors,
        higherScoringCount: h1.higherScoringCount,
        zeroContradictionCount: h1.zeroContradictionCount,
        higherAndZeroContradictionCount: h1.higherAndZeroContradictionCount,
        bestNeighbor: {
          address: neighborBestScore.addressString,
          addressFormatted: R.formatBigInt(neighborBestScore.address),
          base12: neighborBestScore.base12,
          changedSlot: { deedIndex: 6, roman: 'VII', deed: 'tying', from: 'O->R', to: 'B->O' },
          believ: neighborBestScore.believ,
          tier: neighborBestScore.tier,
          contradictionCount: neighborBestScore.contradictionCount,
          passesStaticFiveRules: neighborBestFive.passesStaticFiveRules
        },
        top5Neighbors: h1.sortedByScore.slice(0, 5)
      },

      chronologyReorderProof: {
        moveSeductionBeforeTying: {
          order: orderIXBeforeVII,
          romanOrder: orderIXBeforeVII.map(d => R.ROMAN[d]),
          believ: reorderedInsertScore.believ,
          deltaBeliev: reorderedInsertScore.believ - screenedScore.believ,
          contradictionCount: reorderedInsertScore.contradictionCount,
          contradictions: reorderedInsertScore.contradictions
        },
        swapTyingAndSeduction: {
          order: orderSwapVIIandIX,
          romanOrder: orderSwapVIIandIX.map(d => R.ROMAN[d]),
          believ: reorderedSwapScore.believ,
          deltaBeliev: reorderedSwapScore.believ - screenedScore.believ,
          contradictionCount: reorderedSwapScore.contradictionCount,
          contradictions: reorderedSwapScore.contradictions
        },
        twoDeedTranspositionAudit: {
          totalTwoDeedSwaps: swapAudit.totalTwoDeedSwaps,
          clearingTwoDeedSwapCount: swapAudit.clearingTwoDeedSwapCount,
          totalAdjacentSwaps: swapAudit.totalAdjacentSwaps,
          clearingAdjacentSwapCount: swapAudit.clearingAdjacentSwapCount,
          clearingSwaps: swapAudit.clearingSwaps.map(s => ({
            posA: s.posA,
            posB: s.posB,
            adjacent: s.adjacent,
            romanSwap: s.romanSwap,
            deeds: `${s.deedA} <-> ${s.deedB}`,
            believ: s.believ,
            contradictionCount: s.contradictionCount
          }))
        }
      }
    },

    mentalFilmTogglesAudit: {
      waldemarStagedSuicide: {
        canonicalSpecimen: {
          address: waldemarAddr,
          addressFormatted: R.formatBigInt(waldemarAddr),
          base12: waldEarlyOn.base12,
          castingSummary: 'XII Strangling = B->I (Belindo strangles Inigo); IV Knifing = O->I (Ogiva knifes Inigo post-mortem to stage suicide).',
          passesStaticRuleR8: R.checkFiveRules(waldemarAddr).rules.r8_notBothStrangledAndKnifed,
          earlyOrder_XII_before_IV: {
            order: waldemarOrderEarly,
            withoutToggle: {
              contradictionCount: waldEarlyOff.contradictionCount,
              contradictions: waldEarlyOff.contradictions,
              believ: waldEarlyOff.believ
            },
            withStagedSuicideToggle: {
              contradictionCount: waldEarlyOn.contradictionCount,
              fabricatedEvidence: waldEarlyOn.fabricatedEvidence,
              believ: waldEarlyOn.believ
            }
          },
          terminalOrder_IV_after_XII: {
            order: waldemarOrderLate,
            withoutToggle: {
              contradictionCount: waldLateOff.contradictionCount,
              contradictions: waldLateOff.contradictions,
              believ: waldLateOff.believ
            },
            withStagedSuicideToggle: {
              contradictionCount: waldLateOn.contradictionCount,
              fabricatedEvidence: waldLateOn.fabricatedEvidence,
              believ: waldLateOn.believ
            }
          }
        },
        soloCoverUpSpecimen: {
          address: waldemarSoloAddr,
          addressFormatted: R.formatBigInt(waldemarSoloAddr),
          castingSummary: 'XII Strangling = O->I and IV Knifing = O->I (Ogiva strangles Inigo and stages suicide herself).',
          order: waldemarOrderLate,
          withoutToggle: {
            contradictionCount: waldSoloOff.contradictionCount,
            believ: waldSoloOff.believ
          },
          withStagedSuicideToggle: {
            contradictionCount: waldSoloOn.contradictionCount,
            fabricatedEvidence: waldSoloOn.fabricatedEvidence,
            believ: waldSoloOn.believ
          }
        }
      },

      deedIXMirrorTest: {
        screenedCutAlphabetical: {
          deedIXStep: mirrorOnScreenedAlpha.deedIXStep,
          locationsBeforeIX: mirrorOnScreenedAlpha.locationsBeforeIX,
          curtainAtIX: mirrorOnScreenedAlpha.curtainAtIX,
          mirrorObservers: mirrorOnScreenedAlpha.mirrorObservers,
          snoopingEpistemicShift: mirrorOnScreenedAlpha.snoopingEpistemicShift,
          blockedScore: mirrorOnScreenedAlpha.blockedScore,
          mirrorScore: mirrorOnScreenedAlpha.mirrorScore
        },
        screenedCutReorderedIXBeforeVII: {
          order: orderIXBeforeVII,
          deedIXStep: mirrorOnScreenedReordered.deedIXStep,
          locationsBeforeIX: mirrorOnScreenedReordered.locationsBeforeIX,
          curtainAtIX: mirrorOnScreenedReordered.curtainAtIX,
          mirrorObservers: mirrorOnScreenedReordered.mirrorObservers,
          snoopingEpistemicShift: mirrorOnScreenedReordered.snoopingEpistemicShift,
          blockedScore: mirrorOnScreenedReordered.blockedScore,
          mirrorScore: mirrorOnScreenedReordered.mirrorScore
        }
      },

      saltedIndexSlotTest: {
        screenedCutSweep: {
          address: screenedAddr,
          baselineWidowLife: saltedScreened.baseline.policies.widowLifeStaticStatus,
          baselineWidowLedgerMortality: saltedScreened.baseline.policies.widowLifeLedgerStatus,
          baselineContradictions: saltedScreened.baseline.contradictionCount,
          widowVoidToPayFlipSlots: saltedScreened.widowFlipSlots,
          contradictionClearingSlots: saltedScreened.contradictionClearingSlots,
          slotIV_SaltedResult: saltedScreened.slots[3],
          slotVII_SaltedResult: saltedScreened.slots[6]
        },
        caseDPairComparison: {
          voidSpecimenAddress: '3399208098824',
          paysSpecimenAddress: '3397918153736',
          voidSpecimenWidowFlipSlots: saltedCaseD.widowFlipSlots,
          slotIV_SaltedOnVoidSpecimen: saltedCaseD.slots[3]
        }
      }
    },

    symmetryAudit: {
      numbersHtmlBalanced3x3: {
        validZeroDiagonal3x3Matrices: balancedMatrixCount,
        exactCount: balancedTotalFilms.toString(),
        formatted: R.formatBigInt(balancedTotalFilms),
        shareOf12pow12: Number(balancedTotalFilms) / Number(rawAssignments),
        definition: 'Each of the 4 characters is perpetrator 3 times and victim 3 times across the 12 deeds, allowing repeated directed pairs across deeds.'
      },
      calvinoProseEtAnticombinatoire746496: {
        exactCount: calvinoTotalCastings,
        formatted: R.formatBigInt(calvinoTotalCastings),
        ratioBalancedToCalvino: Number(balancedTotalFilms) / calvinoTotalCastings,
        sourceCitation: 'Fournel & Calvino, "Prose and Anticombinatorics" (1981 [2003], New Media Reader pp. 185-186)',
        combinatorialDerivation: {
          objectiveClasses: '4 objective classes of 3 deeds each (appropriation of will, appropriation of a secret, sexual appropriation, murder)',
          estheticConstraints: [
            '1. No autocrimes (12 distinct directed pairs X->Y, X != Y).',
            '2. Bijection: each of the 4 characters perpetrates 3 actions (one on each other character) and suffers 3 actions -> all 12 directed edges of DK_4 used once.',
            '3. Each character\'s 3 perpetrated actions belong to 3 different objective classes (3 distinct perpetrators per 3-deed class).',
            '4. Each character\'s 3 suffered actions belong to 3 different objective classes (3 distinct victims per 3-deed class).',
            '5. No commutativity (no reciprocal X->Y and Y->X) within the same objective class.'
          ],
          valid3PairClassSubsets: valid3Subsets.length,
          subsetBreakdown: { directed3Cycles: count3Cycles, spanning3Paths: count3Paths },
          ordered4ClassPartitionsOfDK4: ordered4ClassPartitions.length,
          withinClassDeedAssignments_3factPow4: 6 ** 4,
          exactProductFormula: '576 * (3!)^4 = 576 * 1296 = 746,496',
          noteOnThreeClassesOfFourDeeds: {
            directed4CyclesInDK4: valid4Subsets.length,
            ordered3ClassDecompositions: partitions3of4,
            proofWhyZero: 'Every non-reciprocal 1-regular 4-edge subset of DK_4 is a directed 4-cycle C_i = K_4 \\ M_i omitting one of the 3 perfect matchings M_1, M_2, M_3 of K_4. Disjointness forces using all three matchings, and orienting C_1 on M_2 U M_3 and C_2 oppositely on M_3 forces the remaining 4 edges on M_1 U M_2 to have in-degree 2 / out-degree 0 at two vertices (not a 4-cycle). Hence 3 classes of 4 deeds = 0, whereas Calvino\'s actual 4 objective classes of 3 deeds = 746,496.'
          }
        },
        ledgerEvaluation_pae04CanonicalClasses: symPae04,
        ledgerEvaluation_calvinoAltWillSecretClasses: symAlt
      }
    },

    symmetry: {
      balancedCount: balancedTotalFilms.toString(),
      calvinoSymmetricCount: calvinoTotalCastings,
      zeroContradictionsAlphabeticalOrder: symPae04.zeroLedgerContradictionsInAlphabeticalOrder,
      sampleValidAddresses: symPae04.topValidSpecimens.map(s => s.address)
    },

    braffortSpecimensAudit: braffortAudit
  };

  fs.writeFileSync(
    OUT_PATH,
    JSON.stringify(auditResults, (_k, v) => (typeof v === 'bigint' ? v.toString() : v), 2) + '\n',
    'utf8'
  );

  console.log('=== VERIFY-COUNTS AUDIT PASSED ===');
  console.log(`12^12 raw assignments          : ${spacesAudit.rawAssignmentsFormatted}`);
  console.log(`12! deed chronologies          : ${spacesAudit.deedOrdersFormatted}`);
  console.log(`12! * 12^12 exact BigInt       : ${spacesAudit.castingAndChronologyHistoriesFormatted}`);
  console.log(`PAE-04 5-rule survivors        : ${spacesAudit.pae04FiveRuleSurvivors.formatted}`);
  console.log(`Screened cut #1541585241617    : score=${screenedScore.believ.toFixed(6)}, contradictions=${screenedScore.contradictionCount} (IX: R tied from VII O->R)`);
  console.log(`Hamming-1 sphere (132)         : ${h1.higherScoringCount}/132 higher, ${h1.zeroContradictionCount}/132 zero-contradiction; best #1541584246289=${neighborBestScore.believ.toFixed(6)}`);
  console.log(`Reorder IX before VII          : score=${reorderedInsertScore.believ.toFixed(6)}, contradictions=${reorderedInsertScore.contradictionCount}`);
  console.log(`2-deed swaps clearing cut      : ${swapAudit.clearingTwoDeedSwapCount}/66 total (${swapAudit.clearingAdjacentSwapCount}/11 adjacent)`);
  console.log(`Waldemar #1542444230416 (XII->IV): off=${waldEarlyOff.contradictionCount} contra (${waldEarlyOff.believ.toFixed(4)}) -> on=${waldEarlyOn.contradictionCount} contra, fabricatedEvidence=1 (${waldEarlyOn.believ.toFixed(4)})`);
  console.log(`Balanced 3x3 castings          : ${R.formatBigInt(balancedTotalFilms)} (138 matrices)`);
  console.log(`Calvino symmetric castings     : ${R.formatBigInt(calvinoTotalCastings)} (576 * 6^4); 0-contra in alpha order = ${symPae04.zeroLedgerContradictionsInAlphabeticalOrder.toLocaleString('en-US')} (PAE-04 classes) / ${symAlt.zeroLedgerContradictionsInAlphabeticalOrder.toLocaleString('en-US')} (alt classes)`);
  console.log(`Braffort SELEC1 / SELEC2       : 3 SELEC1 + 3 SELEC2 scenarios verified`);
  console.log(`Wrote ${OUT_PATH} in ${auditResults.meta.elapsedMs} ms.`);
}

main();
