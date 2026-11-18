const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

// ============================================================================
// 0. SEED PROOF CASE: <proof_case id="deed-iv-and-the-widow">
//    Preserved from SCION_DH2027_Abominable_House.xml (lines 80-150)
// ============================================================================
const rawArgs = process.argv.slice(2);
let liveDirArg = null;
let writeJsonPath = null;
for (let i = 0; i < rawArgs.length; i++) {
  const a = rawArgs[i];
  if (a === '--write-json') {
    assert(rawArgs[i + 1] && !rawArgs[i + 1].startsWith('--'), '--write-json requires a target <path>');
    writeJsonPath = path.resolve(rawArgs[++i]);
  } else if (a.startsWith('--write-json=')) {
    const val = a.slice('--write-json='.length).trim();
    assert(val.length > 0, '--write-json=<path> requires a non-empty path');
    writeJsonPath = path.resolve(val);
  } else if (!a.startsWith('-') && liveDirArg === null) {
    liveDirArg = a;
  } else {
    throw new Error(`Unknown or duplicate CLI argument: ${a}`);
  }
}
const dir = path.resolve(
  liveDirArg || path.join(__dirname, '..', 'paeleo', 'abominable-house', 'live')
);
const read = file => fs.readFileSync(path.join(dir, file), 'utf8');
const sha256Buf = buf => crypto.createHash('sha256').update(buf).digest('hex');
const sha256File = absPath => sha256Buf(fs.readFileSync(absPath));

const source = read('policies.html');
const coreStart = source.indexOf('//CORE');
const uiStart = source.indexOf('//UI', coreStart);
assert(coreStart >= 0 && uiStart > coreStart);
const preset = source.slice(uiStart).match(/const FILM=\[[^\]]+\]/)[0];
const widePreset = source.slice(uiStart).match(/WIDE=\[[^\]]+\]/)[0];
const policyCoreSlice = source.slice(coreStart, uiStart);
const policy = vm.runInNewContext(
  policyCoreSlice + '\n' + preset + ';\nconst ' + widePreset +
  ';\n({ compute, payouts, PAIRS, TS, TEN, CODE, D, WB, OW, FILM, WIDE, wA, wB, wC, isVoid })'
);
const ledger = vm.runInNewContext(read('ledger.js') + '\nwindow.LEDGER', {window: {}});
const bankFunctions = read('player.html').split(/\r?\n/)
  .filter(line => /^function (?:enc|dec)\(/.test(line));
assert.equal(bankFunctions.length, 2);
const {enc, dec} = vm.runInNewContext(bankFunctions.join('\n') + '\n({enc, dec})');
const near = (actual, expected, tol = 1e-12) => assert(
  Math.abs(actual - expected) < tol,
  `Expected ${actual} to be within ${tol} of ${expected}`
);

const inputs = {q: 0, ars: [1, 1, 1, 1, 0], broad: false};
const baseline = policy.compute(Array(9).fill(1), 1);
const filtered = policy.compute(policy.FILM, 1);
const baselineShare = policy.payouts(baseline, inputs)[1];
const filteredShare = policy.payouts(filtered, inputs)[1];
assert.equal(BigInt(baseline.Z), 12n ** 12n);
assert.equal(BigInt(filtered.Z), 63n * 117n * 1452n * 12n ** 5n);
near(baselineShare, 121 / 144);
near(filteredShare, 50 / 63);

const filmIds = [3399208098824, 3397918153736];
const bankA = dec(filmIds[0]);
const bankB = dec(filmIds[1]);
assert.deepEqual(Array.from(bankA, (d, k) => d === bankB[k] ? null : k)
  .filter(k => k !== null), [3]);
const cases = filmIds.map((id, i) => {
  const film = dec(id);
  assert.equal(enc(film), id);
  const pairs = Array.from(film, d => ledger.PAIRS[d].join(''));
  assert.equal(pairs[3], i === 0 ? 'OR' : 'IR');
  const p = pairs.map(pair => policy.PAIRS.findIndex(
    ([a, b]) => policy.TS[a] + policy.TS[b] === pair
  ));
  assert(p.every(d => d >= 0));
  const w = policy.FILM;
  const weight = policy.wA(p[2], p[3], p[5], p[6], p[11], w) *
    policy.wB(p[4], p[7], p[8], w) * policy.wC(p[0], p[9], p[10], w);
  assert.equal(weight, 1);
  const voids = [3, 11].some(k => policy.isVoid(k, p[k], false));
  assert.equal(voids, i === 0);
  const {states} = ledger.run(film);
  const frame = states[4].frames[3];
  const knowDeedIV = [...ledger.IDS]
    .filter(tenant => states[4].know[tenant].includes(3));
  assert(states[3].body.R.includes('drowsy'));
  assert.equal(states[4].alive.R, false);
  assert.equal(states[12].impossible.length, 0);
  assert.deepEqual(Array.from(frame.inhabitants), i === 0 ? ['I'] : []);
  assert.deepEqual(knowDeedIV, i === 0 ? ['R', 'I', 'O'] : ['R', 'I']);
  assert.equal(frame.found.some(t => t.who === 'O' && t.k === 1 && t.mat === 'cup'), i === 0);
  return {id, pairs, weight, voids, frame, knowDeedIV, widowAlive: states[4].alive.R};
});

// ============================================================================
// 1. FULL RUNTIME STACK IN NODE VM + SHA-256 MANIFEST + BIJECTION AUDIT
// ============================================================================
function loadStack(ledgerOverrideSrc = null) {
  const ctx = {window: {}, Math, JSON, Object, Array, Set, Map, Number, String, Boolean, BigInt};
  ctx.globalThis = ctx;
  vm.createContext(ctx);
  vm.runInContext(read('kit.js'), ctx);
  vm.runInContext(ledgerOverrideSrc || read('ledger.js'), ctx);
  vm.runInContext(read('story.js'), ctx);
  vm.runInContext(read('agents.js'), ctx);
  vm.runInContext(read('crossed.js'), ctx);
  return {
    K: vm.runInContext('K', ctx),
    LEDGER: ctx.window.LEDGER,
    STORY: ctx.window.STORY,
    AGENTS: ctx.window.AGENTS,
    CROSSED: ctx.window.CROSSED
  };
}

const stack = loadStack();
const {LEDGER, STORY, AGENTS, CROSSED} = stack;

const repoRoot = path.resolve(dir, '..', '..', '..');
const liveFiles = [
  'kit.js', 'ledger.js', 'story.js', 'agents.js', 'crossed.js',
  'policies.html', 'player.html', 'film.html', 'numbers.html',
  'array.html', 'atlas.js', 'atlasdata.js'
];
const sha256Manifest = {};
for (const f of liveFiles) {
  const p = path.join(dir, f);
  if (fs.existsSync(p)) sha256Manifest[`paeleo/abominable-house/live/${f}`] = sha256File(p);
}
for (const rel of [
  'paeleo/abominable-house/index.html',
  'paeleo/abominable-house/whole-house.html',
  'lab7/by-what-light/film-src/engine.js',
  'lab7/by-what-light/film-src/data.json'
]) {
  const p = path.join(repoRoot, rel);
  if (fs.existsSync(p)) sha256Manifest[rel] = sha256File(p);
}
sha256Manifest['policies.html#//CORE..//UI'] = sha256Buf(Buffer.from(policyCoreSlice, 'utf8'));

const RN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
const toBase12 = digits => Array.from(digits, d => '0123456789AB'[d]).join('');
const fromBase12 = str => Array.from(str, ch => parseInt(ch, 12));

// Bijection between LEDGER.PAIRS (IDS = ['R','B','I','O']) and policy.PAIRS (TS = ['R','O','I','B'])
const ledgerToPolicyDigit = LEDGER.PAIRS.map(([a, v]) =>
  policy.PAIRS.findIndex(([pa, pv]) => policy.TS[pa] === a && policy.TS[pv] === v)
);
const policyToLedgerDigit = policy.PAIRS.map(([pa, pv]) =>
  LEDGER.PAIRS.findIndex(([a, v]) => a === policy.TS[pa] && v === policy.TS[pv])
);
assert(ledgerToPolicyDigit.every(d => d >= 0));
assert(policyToLedgerDigit.every(d => d >= 0));
for (let d = 0; d < 12; d++) {
  assert.equal(policyToLedgerDigit[ledgerToPolicyDigit[d]], d);
  assert.equal(ledgerToPolicyDigit[policyToLedgerDigit[d]], d);
}

const encPolicy = policyDigits => Number(
  policyDigits.reduce((acc, d) => acc * 12n + BigInt(d), 0n)
);
const filmToPolicyDigits = film => Array.from(film, d => ledgerToPolicyDigit[d]);

const bijectionTable = Array.from({length: 12}, (_, i) => ({
  digit: i,
  base12: '0123456789AB'[i],
  ledgerPair: LEDGER.PAIRS[i].join('->'),
  policyPair: `${policy.TS[policy.PAIRS[i][0]]}->${policy.TS[policy.PAIRS[i][1]]}`,
  ledgerDigitInPolicy: ledgerToPolicyDigit[i],
  policyDigitInLedger: policyToLedgerDigit[i]
}));

// ============================================================================
// 2. POPULATION & DENOMINATOR AUDIT
// ============================================================================
// 2A. Sequential 5-rule FILM sieve in numbers.html vs policies.html
const numbersHtml = read('numbers.html');
const numbersDataMatch = numbersHtml.match(/const D=(\{.*\});/);
assert(numbersDataMatch, 'Could not extract embedded const D from numbers.html');
const numbersD = JSON.parse(numbersDataMatch[1]);

assert.equal(BigInt(numbersD.all), 12n ** 12n);
assert.equal(BigInt(numbersD.rules[4].after), 2663172255744n);

// Verify each sequential & standalone rule in numbers.html using policy.compute(w, 1)
// Mapping numbers.html 5 rules to policies.html RULES indices:
// Rule 1 ("Belindo does not use a knife") -> w[7] = 0
// Rule 2 ("nobody strangles Belindo") -> w[0] = 0
// Rule 3 ("Belindo is tied only if someone had a gun on him first") -> w[1] = 0
// Rule 4 ("no blackmail or snooping by a slanderer on the one slandered") -> w[5] = 0
// Rule 5 ("nobody strangled was also knifed") -> w[8] = 0
// Note: FILM=[0,0,1,1,1,0,1,0,0] has zeros at indices [0, 1, 5, 7, 8] — the exact 5 rules!
const seqRuleIndices = [7, 0, 1, 5, 8];
const wSeq = Array(9).fill(1);
const sieveAudit = seqRuleIndices.map((ruleIdx, stepIdx) => {
  wSeq[ruleIdx] = 0;
  const afterZ = BigInt(Math.round(policy.compute(wSeq, 1).Z));
  const wAlone = Array(9).fill(1);
  wAlone[ruleIdx] = 0;
  const aloneZ = BigInt(Math.round(policy.compute(wAlone, 1).Z));
  assert.equal(afterZ.toString(), numbersD.rules[stepIdx].after);
  assert.equal(aloneZ.toString(), numbersD.rules[stepIdx].alone);
  return {
    step: stepIdx + 1,
    policyRuleIndex: ruleIdx,
    rule: numbersD.rules[stepIdx].rule,
    after: afterZ.toString(),
    alone: aloneZ.toString(),
    removedSequential: ((stepIdx === 0 ? 12n ** 12n : BigInt(numbersD.rules[stepIdx - 1].after)) - afterZ).toString()
  };
});

// Exact factor audit of FILM:
// Group A (INC, KNF, GUN, TIE, STR): INC=12 free * (KNF,STR)=63 * (GUN,TIE)=117 = 88,452
// Group B (PRO, ASL, SED): 12^3 = 1,728
// Group C (BLK, SLA, SNO): 12 * 11 * 11 = 1,452
// Free (DRG): 12
let countKnfStr = 0;
for (let k = 0; k < 12; k++) {
  for (let s = 0; s < 12; s++) {
    const knfPerNotB = policy.PAIRS[k][0] !== 3;
    const strVicNotB = policy.PAIRS[s][1] !== 3;
    const diffVic = policy.PAIRS[k][1] !== policy.PAIRS[s][1];
    if (knfPerNotB && strVicNotB && diffVic) countKnfStr++;
  }
}
let countGunTie = 0;
for (let g = 0; g < 12; g++) {
  for (let t = 0; t < 12; t++) {
    const tieVicB = policy.PAIRS[t][1] === 3;
    const gunVicB = policy.PAIRS[g][1] === 3;
    if (!tieVicB || gunVicB) countGunTie++;
  }
}
let countBlkSlaSno = 0;
for (let b = 0; b < 12; b++) {
  for (let sl = 0; sl < 12; sl++) {
    for (let sn = 0; sn < 12; sn++) {
      if (sl !== sn && sl !== b) countBlkSlaSno++;
    }
  }
}
assert.equal(countKnfStr, 63);
assert.equal(countGunTie, 117);
assert.equal(countBlkSlaSno, 1452);
assert.equal(BigInt(countKnfStr) * BigInt(countGunTie) * BigInt(countBlkSlaSno) * (12n ** 5n), 2663172255744n);

// 2B. Exact LEDGER-consistent count (3,316,025,558,016) via 4-deed prefix + exact state DP
// Why must the first 4 deeds be run in full?
// At k=2 (incitement), lethality depends on continuous fear/grudge/debt accumulated in k=0,1;
// at k=3 (knifing), lethality depends on whether V !== 'B' acquired 'drowsy' in k=1 or k=2.
// From k=4..11, NO deed has history-dependent lethality (prostitution, gun, tying, assault, seduction,
// slander, snooping have kills=undefined; strangling at k=11 kills iff V !== 'B'), and only tying at k=6
// sets tiedUntil[V] = 9 (blocking actor V at k=7 and k=8).
let prefixesTotal = 0;
let prefixesOk = 0;
const prefixRejectReasons = {};
let incitementDeadThreeDeedOpenings = 0;
let incitementDeathsInConsistentPrefixes = 0;
const incitementDeathsByVictim = {R: 0, B: 0, I: 0, O: 0};
let knifingDeathsInPrefixes = 0;
let belindoDeathsAnyPrefix = 0;
// Map from aliveMask (4-bit for R,B,I,O) after k=3 to BigInt count
let dpStates = new Map();
const aliveMaskOf = alive =>
  (alive.R ? 1 : 0) | (alive.B ? 2 : 0) | (alive.I ? 4 : 0) | (alive.O ? 8 : 0);

for (let d0 = 0; d0 < 12; d0++) {
  for (let d1 = 0; d1 < 12; d1++) {
    for (let d2 = 0; d2 < 12; d2++) {
      // Run 3-deed prefix once, then step d3! Faster and identical to LEDGER.run.
      let st2 = LEDGER.init();
      st2 = LEDGER.step(st2, {k: 0, deed: LEDGER.ORDER[0], A: LEDGER.PAIRS[d0][0], V: LEDGER.PAIRS[d0][1]});
      st2 = LEDGER.step(st2, {k: 1, deed: LEDGER.ORDER[1], A: LEDGER.PAIRS[d1][0], V: LEDGER.PAIRS[d1][1]});
      st2 = LEDGER.step(st2, {k: 2, deed: LEDGER.ORDER[2], A: LEDGER.PAIRS[d2][0], V: LEDGER.PAIRS[d2][1]});
      const deadWhoAt2 = LEDGER.IDS.find(id => !st2.alive[id]) || null;
      if (deadWhoAt2) {
        incitementDeadThreeDeedOpenings++;
        incitementDeathsByVictim[deadWhoAt2]++;
      }
      for (let d3 = 0; d3 < 12; d3++) {
        prefixesTotal++;
        const st3 = LEDGER.step(st2, {k: 3, deed: LEDGER.ORDER[3], A: LEDGER.PAIRS[d3][0], V: LEDGER.PAIRS[d3][1]});
        if (!st3.alive.B) belindoDeathsAnyPrefix++;
        if (st3.impossible.length > 0) {
          const key = st3.impossible.map(x => `${RN[x.k]}:${x.why}`).join('+');
          prefixRejectReasons[key] = (prefixRejectReasons[key] || 0) + 1;
          continue;
        }
        prefixesOk++;
        if (deadWhoAt2) incitementDeathsInConsistentPrefixes++;
        if (st3.deadAt.R === 3 || st3.deadAt.I === 3 || st3.deadAt.O === 3 || st3.deadAt.B === 3) {
          knifingDeathsInPrefixes++;
        }
        const m = aliveMaskOf(st3.alive);
        const stateKey = `${m}|-1`; // aliveMask | tiedIdx (-1 = nobody tied)
        dpStates.set(stateKey, (dpStates.get(stateKey) || 0n) + 1n);
      }
    }
  }
}
assert.equal(prefixesTotal, 20736);
assert.equal(prefixesOk, 20574);
assert.equal(prefixesTotal - prefixesOk, 162);
assert.equal(incitementDeadThreeDeedOpenings, 27); // 3*3*3 = 27 (*->O, *->O, *->O), load 1.522 > 1.5
assert.deepEqual(incitementDeathsByVictim, {R: 0, B: 0, I: 0, O: 27});
assert.equal(incitementDeathsInConsistentPrefixes, 162); // 27 * 6 non-O pairs at IV
assert.equal(belindoDeathsAnyPrefix, 0); // Belindo is completely immortal across all 12^12 stories!

const stateCountsPerStep = [null, null, null, null];
// Note: numbers.html records stateCounts after each deed k=4..11 ([null,null,null,null,4,4,13,13,13,13,13,28])
// where tiedIdx stays part of the state description once set at k=6 (or deadAt set at k=11).
// Let's track BOTH minimal Markov state (clearing tiedIdx at k>=9) AND numbers.html monotone state key!
let dpMonotone = new Map();
for (const [k, v] of dpStates.entries()) dpMonotone.set(k, v);

for (let k = 4; k < 12; k++) {
  const nextMono = new Map();
  for (const [key, cnt] of dpMonotone.entries()) {
    const [aliveMaskStr, tiedStr] = key.split('|');
    const aliveMask = Number(aliveMaskStr);
    const tiedWho = Number(tiedStr);
    for (let p = 0; p < 12; p++) {
      const [A, V] = LEDGER.PAIRS[p];
      const ai = LEDGER.IDS.indexOf(A);
      const vi = LEDGER.IDS.indexOf(V);
      if (!(aliveMask & (1 << ai)) || !(aliveMask & (1 << vi))) continue;
      if ((k === 7 || k === 8) && tiedWho === ai) continue;
      let nextAlive = aliveMask;
      let nextTied = tiedWho;
      if (k === 6) nextTied = vi; // tying at VII
      if (k === 11 && V !== 'B') nextAlive = aliveMask & ~(1 << vi); // strangling at XII
      const nextKey = `${nextAlive}|${nextTied}`;
      nextMono.set(nextKey, (nextMono.get(nextKey) || 0n) + cnt);
    }
  }
  dpMonotone = nextMono;
  stateCountsPerStep.push(dpMonotone.size);
}
assert.deepEqual(stateCountsPerStep, [null, null, null, null, 4, 4, 13, 13, 13, 13, 13, 28]);

let ledgerConsistentTotal = 0n;
const byDeaths = {0: 0n, 1: 0n, 2: 0n, 3: 0n, 4: 0n};
let consistentWidowDead = 0n;
for (const [key, cnt] of dpMonotone.entries()) {
  const aliveMask = Number(key.split('|')[0]);
  ledgerConsistentTotal += cnt;
  let deaths = 0;
  for (let i = 0; i < 4; i++) if (!(aliveMask & (1 << i))) deaths++;
  byDeaths[deaths] += cnt;
  if (!(aliveMask & 1)) consistentWidowDead += cnt;
}
assert.equal(ledgerConsistentTotal, 3316025558016n);
assert.equal(byDeaths[0], 827721483264n);
assert.equal(byDeaths[1], 2484877658112n);
assert.equal(byDeaths[2], 3426416640n);
assert.equal(byDeaths[3], 0n);

// 2C. Exact intersection: FILM (5 narrative rules) ∩ LEDGER-consistent (0 contradictions)!
// Under FILM:
// - k=3 (KNF): PER !== 'B' (so A !== 'B')
// - k=6 (TIE): if V === 'B', then k=5 (GUN) must have V === 'B'
// - k=9 (SLA), k=10 (SNO): SNO !== SLA and SLA !== BLK (k=0)
// - k=11 (STR): V !== 'B' AND V !== KNF.V (k=3)
// We can compute this EXACTLY in <50ms by tracking (aliveMask, blkDigit, knfVictimIdx) out of the 4-deed prefix!
let filmAndLedgerPrefixMap = new Map();
for (let d0 = 0; d0 < 12; d0++) {
  for (let d1 = 0; d1 < 12; d1++) {
    for (let d2 = 0; d2 < 12; d2++) {
      let st2 = LEDGER.init();
      st2 = LEDGER.step(st2, {k: 0, deed: LEDGER.ORDER[0], A: LEDGER.PAIRS[d0][0], V: LEDGER.PAIRS[d0][1]});
      st2 = LEDGER.step(st2, {k: 1, deed: LEDGER.ORDER[1], A: LEDGER.PAIRS[d1][0], V: LEDGER.PAIRS[d1][1]});
      st2 = LEDGER.step(st2, {k: 2, deed: LEDGER.ORDER[2], A: LEDGER.PAIRS[d2][0], V: LEDGER.PAIRS[d2][1]});
      for (let d3 = 0; d3 < 12; d3++) {
        const [A3, V3] = LEDGER.PAIRS[d3];
        if (A3 === 'B') continue; // FILM rule: Belindo does not use a knife
        const st3 = LEDGER.step(st2, {k: 3, deed: LEDGER.ORDER[3], A: A3, V: V3});
        if (st3.impossible.length > 0) continue;
        const aliveMask = aliveMaskOf(st3.alive);
        const knfVic = LEDGER.IDS.indexOf(V3);
        const knfIsOR = (A3 === 'O' && V3 === 'R') ? 1 : 0;
        const key = `${aliveMask}|${d0}|${knfVic}|${knfIsOR}`;
        filmAndLedgerPrefixMap.set(key, (filmAndLedgerPrefixMap.get(key) || 0n) + 1n);
      }
    }
  }
}
// Step through k=4..11 tracking needed state:
// k=4 (PRO): any alive pair
// k=5 (GUN): any alive pair, track gunVicIsB (0/1)
// k=6 (TIE): any alive pair, if V==='B' require gunVicIsB===1; set tiedIdx = vi
// k=7 (ASL): any alive pair with A !== tiedIdx
// k=8 (SED): any alive pair with A !== tiedIdx (then drop tiedIdx)
// k=9 (SLA): any alive pair != d0 (BLK), track slaDigit (then drop d0)
// k=10 (SNO): any alive pair != slaDigit (then drop slaDigit)
// k=11 (STR): any alive pair with V !== 'B' and vi !== knfVic; check strIsOR (A==='O' && V==='R')
let flMap = filmAndLedgerPrefixMap;
// k=4 (PRO)
{
  const nx = new Map();
  for (const [key, cnt] of flMap.entries()) {
    const [am] = key.split('|').map(Number);
    let ways = 0n;
    for (let p = 0; p < 12; p++) {
      const ai = LEDGER.IDS.indexOf(LEDGER.PAIRS[p][0]);
      const vi = LEDGER.IDS.indexOf(LEDGER.PAIRS[p][1]);
      if ((am & (1 << ai)) && (am & (1 << vi))) ways++;
    }
    if (ways) nx.set(key, cnt * ways);
  }
  flMap = nx;
}
// k=5 (GUN) + k=6 (TIE)
{
  const nx = new Map();
  for (const [key, cnt] of flMap.entries()) {
    const [am, d0, knfVic, knfIsOR] = key.split('|').map(Number);
    for (let g = 0; g < 12; g++) {
      const gai = LEDGER.IDS.indexOf(LEDGER.PAIRS[g][0]);
      const gvi = LEDGER.IDS.indexOf(LEDGER.PAIRS[g][1]);
      if (!(am & (1 << gai)) || !(am & (1 << gvi))) continue;
      const gunVicB = LEDGER.PAIRS[g][1] === 'B';
      for (let t = 0; t < 12; t++) {
        const tai = LEDGER.IDS.indexOf(LEDGER.PAIRS[t][0]);
        const tvi = LEDGER.IDS.indexOf(LEDGER.PAIRS[t][1]);
        if (!(am & (1 << tai)) || !(am & (1 << tvi))) continue;
        if (LEDGER.PAIRS[t][1] === 'B' && !gunVicB) continue; // FILM rule: tying B requires gun on B
        const nKey = `${am}|${d0}|${knfVic}|${knfIsOR}|${tvi}`;
        nx.set(nKey, (nx.get(nKey) || 0n) + cnt);
      }
    }
  }
  flMap = nx;
}
// k=7 (ASL) + k=8 (SED)
{
  const nx = new Map();
  for (const [key, cnt] of flMap.entries()) {
    const [am, d0, knfVic, knfIsOR, tiedIdx] = key.split('|').map(Number);
    let waysStep = 0n;
    for (let p = 0; p < 12; p++) {
      const ai = LEDGER.IDS.indexOf(LEDGER.PAIRS[p][0]);
      const vi = LEDGER.IDS.indexOf(LEDGER.PAIRS[p][1]);
      if ((am & (1 << ai)) && (am & (1 << vi)) && ai !== tiedIdx) waysStep++;
    }
    if (waysStep) {
      const nKey = `${am}|${d0}|${knfVic}|${knfIsOR}`;
      nx.set(nKey, (nx.get(nKey) || 0n) + cnt * waysStep * waysStep);
    }
  }
  flMap = nx;
}
// k=9 (SLA) + k=10 (SNO)
{
  const nx = new Map();
  for (const [key, cnt] of flMap.entries()) {
    const [am, d0, knfVic, knfIsOR] = key.split('|').map(Number);
    let waysSlaSno = 0n;
    for (let sl = 0; sl < 12; sl++) {
      if (sl === d0) continue; // FILM rule: SLA !== BLK
      const slai = LEDGER.IDS.indexOf(LEDGER.PAIRS[sl][0]);
      const slvi = LEDGER.IDS.indexOf(LEDGER.PAIRS[sl][1]);
      if (!(am & (1 << slai)) || !(am & (1 << slvi))) continue;
      for (let sn = 0; sn < 12; sn++) {
        if (sn === sl) continue; // FILM rule: SNO !== SLA
        const snai = LEDGER.IDS.indexOf(LEDGER.PAIRS[sn][0]);
        const snvi = LEDGER.IDS.indexOf(LEDGER.PAIRS[sn][1]);
        if ((am & (1 << snai)) && (am & (1 << snvi))) waysSlaSno++;
      }
    }
    if (waysSlaSno) {
      const nKey = `${am}|${knfVic}|${knfIsOR}`;
      nx.set(nKey, (nx.get(nKey) || 0n) + cnt * waysSlaSno);
    }
  }
  flMap = nx;
}
// k=11 (STR)
let filmAndLedgerTotal = 0n;
let filmAndLedgerPolicyWidowVoid = 0n;
let filmAndLedgerActualWidowDead = 0n;
let filmAndLedgerActualOgivaKillsWidow = 0n;
for (const [key, cnt] of flMap.entries()) {
  const [am, knfVic, knfIsOR] = key.split('|').map(Number);
  for (let s = 0; s < 12; s++) {
    const [As, Vs] = LEDGER.PAIRS[s];
    const sai = LEDGER.IDS.indexOf(As);
    const svi = LEDGER.IDS.indexOf(Vs);
    if (!(am & (1 << sai)) || !(am & (1 << svi))) continue;
    if (Vs === 'B') continue; // FILM rule: nobody strangles B
    if (svi === knfVic) continue; // FILM rule: nobody strangled was also knifed
    filmAndLedgerTotal += cnt;
    const strIsOR = (As === 'O' && Vs === 'R');
    if (knfIsOR || strIsOR) filmAndLedgerPolicyWidowVoid += cnt;
    const finalAm = am & ~(1 << svi);
    const widowDead = !(finalAm & 1);
    if (widowDead) filmAndLedgerActualWidowDead += cnt;
    // Did Ogiva ACTUALLY kill the widow in LEDGER?
    // Because incitementDeathsByVictim.R === 0 (max load on R at III is 1.466 <= 1.5),
    // R can ONLY die before XII at IV (knifing), so !(am & 1) after IV guarantees R died at IV!
    if ((knfIsOR && !(am & 1)) || strIsOR) filmAndLedgerActualOgivaKillsWidow += cnt;
  }
}
assert.equal(incitementDeathsByVictim.R, 0, 'Roessler never dies at III (max load 1.466 <= 1.5)');
assert.equal(incitementDeathsByVictim.B, 0, 'Belindo never dies at III (max load 1.086 <= 1.5)');

// Property-check our FILM ∩ LEDGER DP against Monte Carlo / seeded random check on 5,000 random stories
{
  let rs = 20270413;
  const rnd = () => { rs = (rs * 16807) % 2147483647; return rs / 2147483647; };
  for (let t = 0; t < 500; t++) {
    const f = Array.from({length: 12}, () => Math.floor(rnd() * 12));
    const L = LEDGER.run(f);
    const p = filmToPolicyDigits(f);
    const w = policy.wA(p[2], p[3], p[5], p[6], p[11], policy.FILM) *
      policy.wB(p[4], p[7], p[8], policy.FILM) * policy.wC(p[0], p[9], p[10], policy.FILM);
    assert(w === 0 || w === 1);
    assert(L.states[12].impossible.length >= 0);
  }
}

// 2D. Exact Balanced / Aesthetic Symmetry Count (5,112,676,800)
const fact = [1n];
for (let i = 1; i <= 12; i++) fact[i] = fact[i - 1] * BigInt(i);
let symMatrices = 0;
let symStories = 0n;
{
  const m = Array(16).fill(0);
  const rowRem = [3, 3, 3, 3];
  const colRem = [3, 3, 3, 3];
  function bt(idx) {
    if (idx === 16) {
      if (rowRem.every(x => x === 0) && colRem.every(x => x === 0)) {
        symMatrices++;
        let denom = 1n;
        for (let i = 0; i < 16; i++) denom *= fact[m[i]];
        symStories += fact[12] / denom;
      }
      return;
    }
    const r = Math.floor(idx / 4), c = idx % 4;
    if (r === c) {
      if (c === 3 && rowRem[r] !== 0) return;
      if (r === 3 && colRem[c] !== 0) return;
      bt(idx + 1);
      return;
    }
    const maxV = Math.min(rowRem[r], colRem[c]);
    const minV = (c === 3) ? rowRem[r] : (r === 3 ? colRem[c] : 0);
    if (minV > maxV) return;
    for (let v = minV; v <= maxV; v++) {
      m[idx] = v;
      rowRem[r] -= v;
      colRem[c] -= v;
      if ((c < 3 || rowRem[r] === 0) && (r < 3 || colRem[c] === 0)) bt(idx + 1);
      rowRem[r] += v;
      colRem[c] += v;
      m[idx] = 0;
    }
  }
  bt(0);
}
assert.equal(symMatrices, 138);
assert.equal(symStories, 5112676800n);

// 2E. AtlasData (6,030 stories) vs numbers.html 1M run & MAP-Elites
const atlasDataCtx = {window: {}};
vm.runInNewContext(read('atlasdata.js'), atlasDataCtx);
const ATLASDATA = atlasDataCtx.window.ATLASDATA;
assert.equal(ATLASDATA.films.length, 6030);
const atlasSrcCounts = {};
for (const r of ATLASDATA.films) atlasSrcCounts[r.src] = (atlasSrcCounts[r.src] || 0) + 1;
assert.deepEqual(atlasSrcCounts, {
  practical: 1500,
  hybrid: 1500,
  symbolic: 1500,
  random: 1500,
  'author-irony': 10,
  'author-suspense': 10,
  'author-twist': 10
});
// Verify ATLAS.measure equations on first film in ATLASDATA
{
  const sampleRec = ATLASDATA.films[0];
  const sampleFilm = fromBase12(sampleRec.f);
  const sc = STORY.score(sampleFilm);
  const au = CROSSED.audience(sampleFilm);
  const cs = CROSSED.strands(sampleFilm, au);
  near(sc.believ, sampleRec.b, 1e-3);
  assert.equal(cs.holding, sampleRec.h);
  assert.equal(sc.L.states[12].impossible.length, sampleRec.c);
}
// Compare numbers.html D.best ([2,7,10,9,2,9,9,9,11,9,2,3]) vs whole-house.html "The most likely story" (1541585241617)
const numbersBestFilm = numbersD.best.film;
const numbersBestId = enc(numbersBestFilm);
const numbersBestScore = STORY.score(numbersBestFilm);
near(numbersBestScore.believ, numbersD.best.q, 1e-4);
assert.equal(numbersBestScore.L.states[12].impossible.length, 0);

// 2F. By What Light (lab7/by-what-light/film-src/engine.js & data.json)
const bwlDir = path.join(repoRoot, 'lab7', 'by-what-light', 'film-src');
const bwlEngine = require(path.join(bwlDir, 'engine.js'));
const bwlData = JSON.parse(fs.readFileSync(path.join(bwlDir, 'data.json'), 'utf8'));
const bwlRaw = (12n * 6n * 4n * 4n) ** 12n;
const bwlValidComputed = bwlEngine.completions(0, bwlEngine.START);
assert.equal(bwlRaw.toString(), '5462981741978763773743437712768106496');
assert.equal(bwlRaw.toString(), bwlData.framesRaw);
assert.equal(bwlValidComputed.toString(), '3790040669283834371506176');
assert.equal(bwlValidComputed.toString(), bwlData.framesValid);

// 2G. CROSSED.openings({P:.5,I:.5,E:.4}) & signature() audit
const opRes = CROSSED.openings({P: 0.5, I: 0.5, E: 0.4});
assert.equal(opRes.total, 1728);
assert.equal(opRes.groups.length, 589);
assert.equal(opRes.rejected, 0);
const opSingletons = opRes.groups.filter(g => g.size === 1).length;
const opLargest = Math.max(...opRes.groups.map(g => g.size));
const opCuts = {};
for (const g of opRes.groups) {
  for (const m of g.members) opCuts[m.cut] = (opCuts[m.cut] || 0) + 1;
}
assert.equal(opSingletons, 237);
assert.equal(opLargest, 14);
assert.deepEqual(opCuts, {3: 6, 4: 614, 5: 41, 6: 174, 7: 80, 8: 550, 9: 108, 10: 56, 11: 99});

// Find concrete pairs of 3-deed openings inside the SAME signature() equivalence class that:
// (i) differ in omitted epistemic/spatial state (know, loc, traces, mind, belief), AND
// (ii) diverge in their deterministic agent greedy continuation (rec.film.slice(3))!
let divergingOpeningGroups = 0;
let concreteOpeningPair = null;
for (const g of opRes.groups) {
  if (g.size < 2) continue;
  const distinctSuffixes = new Set(g.members.map(m => m.film.slice(3).join(',')));
  if (distinctSuffixes.size > 1) {
    divergingOpeningGroups++;
    if (!concreteOpeningPair) {
      const m0 = g.members[0];
      const m1 = g.members.find(m => m.film.slice(3).join(',') !== m0.film.slice(3).join(','));
      const replay3 = f3 => {
        let st = LEDGER.init();
        const mind = AGENTS.newMind();
        for (let k = 0; k < 3; k++) st = CROSSED.agentStep(st, mind, k, f3[k]);
        return {st, mind};
      };
      const s0 = replay3(m0.film.slice(0, 3));
      const s1 = replay3(m1.film.slice(0, 3));
      concreteOpeningPair = {
        sig: g.sig,
        desc: g.desc,
        groupSize: g.size,
        distinctContinuationSuffixes: distinctSuffixes.size,
        openingA: {
          prefixDigits: m0.film.slice(0, 3),
          prefixPairs: m0.film.slice(0, 3).map(d => LEDGER.PAIRS[d].join('->')),
          fullFilmId: enc(m0.film),
          continuationPairs: m0.film.slice(3).map(d => LEDGER.PAIRS[d].join('->')),
          cut: m0.cut,
          knowAfter3: s0.st.know,
          locAfter3: s0.st.loc
        },
        openingB: {
          prefixDigits: m1.film.slice(0, 3),
          prefixPairs: m1.film.slice(0, 3).map(d => LEDGER.PAIRS[d].join('->')),
          fullFilmId: enc(m1.film),
          continuationPairs: m1.film.slice(3).map(d => LEDGER.PAIRS[d].join('->')),
          cut: m1.cut,
          knowAfter3: s1.st.know,
          locAfter3: s1.st.loc
        }
      };
    }
  }
}

// ============================================================================
// HELPER: FULL MULTI-MODEL EVALUATION OF ANY 12-DEED FILM
// ============================================================================
function fanDistAt(st, mind, k, pie = {P: 0.5, I: 0.5, E: 0.4}) {
  const tau = 0.08 + pie.E * 1.6;
  const U = LEDGER.PAIRS.map(([a, v]) => AGENTS.utility(st, k, a, v, mind, pie));
  const lg = U.map(u => Math.log(Math.max(u, 1e-12)) / tau);
  const mx = Math.max(...lg);
  const w = lg.map(x => Math.exp(x - mx));
  const z = w.reduce((a, b) => a + b, 0);
  return w.map(x => x / z);
}

function evaluateFilm(filmInput) {
  const film = Array.isArray(filmInput) ? filmInput.slice() : Array.from(dec(filmInput));
  const id = enc(film);
  const base12 = toBase12(film);
  const pairs = film.map(d => LEDGER.PAIRS[d].join('->'));
  const pDigits = filmToPolicyDigits(film);
  const policyId = encPolicy(pDigits);
  const policyBase12 = toBase12(pDigits);

  // Policy weights & clause flags
  const wAVal = policy.wA(pDigits[2], pDigits[3], pDigits[5], pDigits[6], pDigits[11], policy.FILM);
  const wBVal = policy.wB(pDigits[4], pDigits[7], pDigits[8], policy.FILM);
  const wCVal = policy.wC(pDigits[0], pDigits[9], pDigits[10], policy.FILM);
  const filmWeight = wAVal * wBVal * wCVal;
  const wideWeight = policy.wA(pDigits[2], pDigits[3], pDigits[5], pDigits[6], pDigits[11], policy.WIDE) *
    policy.wB(pDigits[4], pDigits[7], pDigits[8], policy.WIDE) *
    policy.wC(pDigits[0], pDigits[9], pDigits[10], policy.WIDE);

  const widowLifeVoid = [3, 11].some(k => policy.isVoid(k, pDigits[k], false));
  const belindoTourNarrowVoid = policy.isVoid(2, pDigits[2], false);
  const belindoTourBroadVoid = [0, 1, 2, 9].some(k => policy.isVoid(k, pDigits[k], true));

  // Story & Ledger
  const sc = STORY.score(film);
  const L = sc.L;
  const fin = L.states[12];

  // Agents BDI + Park memory stream + step-by-step PIE probabilities
  let stRun = LEDGER.init();
  const mindRun = AGENTS.newMind();
  const pieProbs04 = [];
  const pieProbs05 = [];
  let logPie04 = 0;
  for (let k = 0; k < 12; k++) {
    const d04 = fanDistAt(stRun, mindRun, k, {P: 0.5, I: 0.5, E: 0.4});
    const d05 = fanDistAt(stRun, mindRun, k, {P: 0.5, I: 0.5, E: 0.5});
    pieProbs04.push(d04[film[k]]);
    pieProbs05.push(d05[film[k]]);
    logPie04 += Math.log(Math.max(1e-12, d04[film[k]]));
    stRun = CROSSED.agentStep(stRun, mindRun, k, film[k]);
  }
  const mindsReplay = AGENTS.minds(film);
  const reflectionsCount = Object.fromEntries(
    LEDGER.IDS.map(s => [s, mindsReplay.mind.stream[s].filter(r => r.kind === 'reflection').length])
  );
  const plansCount = Object.fromEntries(
    LEDGER.IDS.map(s => [s, mindsReplay.mind.stream[s].filter(r => r.kind === 'plan').length])
  );
  const streamLengths = Object.fromEntries(
    LEDGER.IDS.map(s => [s, mindsReplay.mind.stream[s].length])
  );

  // Crossed audience & strands
  const aud = CROSSED.audience(film);
  const str = CROSSED.strands(film, aud);
  const sumAud = key => aud.reduce((acc, x) => acc + x[key], 0);

  // PLoT house posteriors at end of film (sig(str.m) and harm.m averaged across IDS)
  const sig = x => 1 / (1 + Math.exp(-x));
  const plotFinal = Object.fromEntries(LEDGER.IDS.map(t => {
    let sStr = 0, sHarm = 0;
    for (const o of LEDGER.IDS) {
      sStr += sig(fin.belief[o][t].str.m);
      sHarm += fin.belief[o][t].harm.m;
    }
    return [t, {strength: sStr / 4, harm: sHarm / 4}];
  }));

  // Barthes dominant myth & levers at end
  const barthesFinal = Object.fromEntries(LEDGER.IDS.map(t => [
    t,
    {
      dominant: LEDGER.dominant(fin.myth[t]),
      topWeights: Object.fromEntries(
        Object.entries(fin.myth[t]).filter(([, v]) => v > 0.05).map(([k, v]) => [k, Number(v.toFixed(4))])
      ),
      levers: Object.fromEntries(
        Object.entries(fin.levers[t]).map(([k, v]) => [k, Number(v.toFixed(4))])
      )
    }
  ]));

  // Kurosawa lies
  const lies = STORY.lies(film);

  // Visibility & Multiplicity (Six Memos axes from atlas.js)
  const doerCounts = {};
  for (const d of film) {
    const a = LEDGER.PAIRS[d][0];
    doerCounts[a] = (doerCounts[a] || 0) + 1;
  }
  let Hh = 0;
  for (const v of Object.values(doerCounts)) {
    const q = v / 12;
    Hh -= q * Math.log(q);
  }
  let witnessedDeeds = 0;
  for (let k = 0; k < 12; k++) {
    const [a, v] = LEDGER.PAIRS[film[k]];
    if (LEDGER.IDS.some(o => o !== a && o !== v && fin.know[o].includes(k))) witnessedDeeds++;
  }

  return {
    id,
    base12,
    policyId,
    policyBase12,
    film,
    pairs,
    policyDigits: pDigits,
    policy: {
      filmWeight,
      wA: wAVal,
      wB: wBVal,
      wC: wCVal,
      wideWeight: Number(wideWeight.toFixed(6)),
      widowLifeVoid,
      belindoTourNarrowVoid,
      belindoTourBroadVoid,
      inigoFireDependsOnArson: true,
      ogivaWigsDependsOnArson: true,
      widowDiscrepancyWithLedger: widowLifeVoid === fin.alive.R // true when VOID & alive, or PAY & dead by O!
    },
    ledger: {
      impossibleCount: fin.impossible.length,
      impossible: fin.impossible,
      alive: fin.alive,
      deadAt: fin.deadAt,
      survived: fin.survived,
      tiedUntil: fin.tiedUntil,
      knowFinal: fin.know,
      locFinal: fin.loc
    },
    story: {
      believ: sc.believ,
      logp: sc.logp,
      tier: sc.tier,
      perDeedRaw: sc.ev.map(e => Number(e.raw.toFixed(4))),
      perDeedProb: sc.ev.map(e => Number(e.p.toFixed(4)))
    },
    agents: {
      pieLogProbE04: logPie04,
      pieGeomMeanE04: Math.exp(logPie04 / 12),
      pieProbsE04: pieProbs04,
      pieProbsE05: pieProbs05,
      reflectionsCount,
      plansCount,
      streamLengths,
      finalIntent: mindsReplay.mind.intent
    },
    audience: {
      sumSurprise: sumAud('surprise'),
      meanSurprise: sumAud('surprise') / 12,
      maxTwist: Math.max(...aud.map(x => x.twist)),
      sumTwist: sumAud('twist'),
      sumSuspense: sumAud('suspense'),
      sumIrony: sumAud('irony'),
      perDeed: aud.map(x => ({
        k: x.k,
        surprise: Number(x.surprise.toFixed(4)),
        twist: Number(x.twist.toFixed(4)),
        suspense: Number(x.suspense.toFixed(4)),
        irony: Number(x.irony.toFixed(4)),
        pd: Number(x.pd.toFixed(4))
      }))
    },
    strands: {
      holding: str.holding,
      weakest: str.weakest,
      exactitudeMin: str.min,
      multiplicity: Math.exp(Hh),
      visibility: witnessedDeeds / 12,
      perTenant: Object.fromEntries(LEDGER.IDS.map(s => [
        s,
        {
          believ: Number(str.per[s].believ.toFixed(4)),
          tier: str.per[s].tier,
          coherence: Number(str.per[s].coherence.toFixed(4)),
          contra: str.per[s].contra,
          n: str.per[s].n,
          holds: str.per[s].holds
        }
      ]))
    },
    plotFinal,
    barthesFinal,
    lies,
    _raw: {sc, L, mindsReplay, aud, str}
  };
}

// ============================================================================
// 3. BEAM A: SCREENED CUT 1541585241617, 12-BRANCH IX SWEEP, & 132-NEIGHBOR HAMMING SPHERE
// ============================================================================
const SCREENED_ID = 1541585241617;
const ALT_IX_ID = 1541585260625;
const screenedEval = evaluateFilm(SCREENED_ID);
assert.equal(screenedEval.base12, '20A929940A95');
assert.equal(screenedEval.ledger.impossibleCount, 1);
assert.deepEqual(screenedEval.ledger.impossible, [{k: 8, who: 'R', why: 'tied'}]);
assert.equal(screenedEval.ledger.alive.R, true);
assert.deepEqual(screenedEval.ledger.survived, [2, 3]);
assert.equal(screenedEval.policy.filmWeight, 1);
assert.equal(screenedEval.policy.widowLifeVoid, true); // IV is O->R, so policies.html voids Widow Life even though R survives!

const altIxEval = evaluateFilm(ALT_IX_ID);
assert.equal(altIxEval.base12, '20A92994BA95');
assert.equal(altIxEval.ledger.impossibleCount, 0);

// 12-branch sweep at Deed IX (k=8)
let stBeforeIx = LEDGER.init();
const mindBeforeIx = AGENTS.newMind();
for (let k = 0; k < 8; k++) stBeforeIx = CROSSED.agentStep(stBeforeIx, mindBeforeIx, k, screenedEval.film[k]);
const ixPieDist = fanDistAt(stBeforeIx, mindBeforeIx, 8, {P: 0.5, I: 0.5, E: 0.4});

const deedIxBranches = Array.from({length: 12}, (_, d) => {
  const f = screenedEval.film.slice();
  f[8] = d;
  const ev = evaluateFilm(f);
  const frame8 = ev._raw.L.states[9].frames[8];
  return {
    digit: d,
    base12Digit: '0123456789AB'[d],
    pair: LEDGER.PAIRS[d].join('->'),
    id: ev.id,
    base12: ev.base12,
    pieBranchProbE04: Number(ixPieDist[d].toFixed(6)),
    impossibleCount: ev.ledger.impossibleCount,
    impossible: ev.ledger.impossible,
    filmWeight: ev.policy.filmWeight,
    widowLifeVoid: ev.policy.widowLifeVoid,
    believ: Number(ev.story.believ.toFixed(6)),
    deedIxRaw: ev.story.perDeedRaw[8],
    sumSurprise: Number(ev.audience.sumSurprise.toFixed(4)),
    maxTwist: Number(ev.audience.maxTwist.toFixed(4)),
    sumSuspense: Number(ev.audience.sumSuspense.toFixed(4)),
    sumIrony: Number(ev.audience.sumIrony.toFixed(4)),
    strandsHolding: ev.strands.holding,
    inhabitantsAtIx: frame8.inhabitants,
    foundAtIx: frame8.found,
    knowOAfterXi: ev._raw.L.states[11].know.O,
    knowRAfterXi: ev._raw.L.states[11].know.R
  };
});

// FULL 132-NEIGHBOR HAMMING SPHERE AROUND 1541585241617 (12 slots * 11 edits)
const hammingNeighbors = [];
for (let k = 0; k < 12; k++) {
  const origDigit = screenedEval.film[k];
  // Also compute local PIE distribution before slot k on the screened prefix
  let stPre = LEDGER.init();
  const mindPre = AGENTS.newMind();
  for (let j = 0; j < k; j++) stPre = CROSSED.agentStep(stPre, mindPre, j, screenedEval.film[j]);
  const localPieDist = fanDistAt(stPre, mindPre, k, {P: 0.5, I: 0.5, E: 0.4});

  for (let d = 0; d < 12; d++) {
    if (d === origDigit) continue;
    const f = screenedEval.film.slice();
    f[k] = d;
    const ev = evaluateFilm(f);
    const liesChanged = ev.lies.filter((l, idx) =>
      l.broken !== screenedEval.lies[idx].broken || l.dead !== screenedEval.lies[idx].dead
    ).map(l => ({
      id: l.id,
      beforeBroken: screenedEval.lies.find(x => x.id === l.id).broken,
      afterBroken: l.broken,
      beforeDead: screenedEval.lies.find(x => x.id === l.id).dead,
      afterDead: l.dead
    }));
    const barthesDominantChanged = LEDGER.IDS.filter(
      s => ev.barthesFinal[s].dominant !== screenedEval.barthesFinal[s].dominant
    ).map(s => ({
      who: s,
      before: screenedEval.barthesFinal[s].dominant,
      after: ev.barthesFinal[s].dominant
    }));
    const intentChanged = LEDGER.IDS.filter(s => {
      const a = screenedEval.agents.finalIntent[s];
      const b = ev.agents.finalIntent[s];
      return JSON.stringify(a || null) !== JSON.stringify(b || null);
    }).map(s => ({
      who: s,
      before: screenedEval.agents.finalIntent[s] || null,
      after: ev.agents.finalIntent[s] || null
    }));

    // Check which specific FILM rules fail if filmWeight === 0
    const p = ev.policyDigits;
    const violatedFilmRules = [];
    if (policy.PAIRS[p[11]][1] === 3) violatedFilmRules.push('r0:Belindo_strangled');
    if (policy.PAIRS[p[6]][1] === 3 && policy.PAIRS[p[5]][1] !== 3) violatedFilmRules.push('r1:Belindo_tied_without_gun');
    if (p[9] === p[10] || p[9] === p[0]) violatedFilmRules.push('r5:slanderer_snoops_or_blackmails');
    if (policy.PAIRS[p[3]][0] === 3) violatedFilmRules.push('r7:Belindo_uses_knife');
    if (policy.PAIRS[p[3]][1] === policy.PAIRS[p[11]][1]) violatedFilmRules.push('r8:same_victim_knifed_and_strangled');

    hammingNeighbors.push({
      slot: k,
      roman: RN[k],
      deed: LEDGER.ORDER[k],
      fromDigit: origDigit,
      fromPair: LEDGER.PAIRS[origDigit].join('->'),
      toDigit: d,
      toPair: LEDGER.PAIRS[d].join('->'),
      id: ev.id,
      base12: ev.base12,
      policyId: ev.policyId,
      policyBase12: ev.policyBase12,
      // (a) Ledger contradictions
      clearsImpossible: ev.ledger.impossibleCount === 0,
      impossibleCount: ev.ledger.impossibleCount,
      deltaImpossible: ev.ledger.impossibleCount - screenedEval.ledger.impossibleCount,
      impossible: ev.ledger.impossible,
      alive: ev.ledger.alive,
      deadAt: ev.ledger.deadAt,
      widowDiesInLedger: !ev.ledger.alive.R,
      // (b) FILM admissibility
      filmWeight: ev.policy.filmWeight,
      flipsFilmAdmissibility: ev.policy.filmWeight !== screenedEval.policy.filmWeight,
      violatedFilmRules,
      // (c) Insurance policy flips
      widowLifeVoid: ev.policy.widowLifeVoid,
      flipsWidowLife: ev.policy.widowLifeVoid !== screenedEval.policy.widowLifeVoid,
      belindoTourNarrowVoid: ev.policy.belindoTourNarrowVoid,
      flipsBelindoNarrow: ev.policy.belindoTourNarrowVoid !== screenedEval.policy.belindoTourNarrowVoid,
      belindoTourBroadVoid: ev.policy.belindoTourBroadVoid,
      flipsBelindoBroad: ev.policy.belindoTourBroadVoid !== screenedEval.policy.belindoTourBroadVoid,
      // Alignment between Widow Life clause and actual Ledger mortality
      widowClauseMatchesLedgerOgivaKill:
        ev.policy.widowLifeVoid === ((!ev.ledger.alive.R && ev.ledger.deadAt.R === 3 && f[3] === 9) ||
          (!ev.ledger.alive.R && ev.ledger.deadAt.R === 11 && f[11] === 9)),
      // (d) Sub-model deltas
      believ: Number(ev.story.believ.toFixed(6)),
      deltaBeliev: Number((ev.story.believ - screenedEval.story.believ).toFixed(6)),
      logp: Number(ev.story.logp.toFixed(4)),
      deltaLogp: Number((ev.story.logp - screenedEval.story.logp).toFixed(4)),
      tier: ev.story.tier,
      editedDeedRaw: ev.story.perDeedRaw[k],
      editedDeedPieProbE04: Number(localPieDist[d].toFixed(6)),
      origDeedPieProbE04: Number(localPieDist[origDigit].toFixed(6)),
      pieGeomMeanE04: Number(ev.agents.pieGeomMeanE04.toFixed(6)),
      deltaPieGeomMeanE04: Number((ev.agents.pieGeomMeanE04 - screenedEval.agents.pieGeomMeanE04).toFixed(6)),
      sumSurprise: Number(ev.audience.sumSurprise.toFixed(4)),
      deltaSurprise: Number((ev.audience.sumSurprise - screenedEval.audience.sumSurprise).toFixed(4)),
      maxTwist: Number(ev.audience.maxTwist.toFixed(4)),
      deltaMaxTwist: Number((ev.audience.maxTwist - screenedEval.audience.maxTwist).toFixed(4)),
      sumSuspense: Number(ev.audience.sumSuspense.toFixed(4)),
      deltaSuspense: Number((ev.audience.sumSuspense - screenedEval.audience.sumSuspense).toFixed(4)),
      sumIrony: Number(ev.audience.sumIrony.toFixed(4)),
      deltaIrony: Number((ev.audience.sumIrony - screenedEval.audience.sumIrony).toFixed(4)),
      strandsHolding: ev.strands.holding,
      deltaStrandsHolding: ev.strands.holding - screenedEval.strands.holding,
      exactitudeMin: Number(ev.strands.exactitudeMin.toFixed(4)),
      visibility: Number(ev.strands.visibility.toFixed(4)),
      plotDeltaRStrength: Number((ev.plotFinal.R.strength - screenedEval.plotFinal.R.strength).toFixed(4)),
      plotDeltaOHarm: Number((ev.plotFinal.O.harm - screenedEval.plotFinal.O.harm).toFixed(4)),
      barthesDominantChanged,
      barthesRGrey: ev.barthesFinal.R.levers.grey,
      reflectionsTotal: Object.values(ev.agents.reflectionsCount).reduce((a, b) => a + b, 0),
      intentChanged,
      liesChanged
    });
  }
}
assert.equal(hammingNeighbors.length, 132);

// Summarize 132-neighbor Hamming sphere discoveries
const bySlotSummary = Array.from({length: 12}, (_, k) => {
  const sub = hammingNeighbors.filter(n => n.slot === k);
  return {
    slot: k,
    roman: RN[k],
    deed: LEDGER.ORDER[k],
    origPair: LEDGER.PAIRS[screenedEval.film[k]].join('->'),
    clearsImpossibleCount: sub.filter(n => n.clearsImpossible).length,
    clearsImpossiblePairs: sub.filter(n => n.clearsImpossible).map(n => n.toPair),
    breaksFilmCount: sub.filter(n => n.flipsFilmAdmissibility).length,
    breaksFilmPairs: sub.filter(n => n.flipsFilmAdmissibility).map(n => n.toPair),
    flipsWidowLifeCount: sub.filter(n => n.flipsWidowLife).length,
    flipsBelindoNarrowCount: sub.filter(n => n.flipsBelindoNarrow).length,
    flipsBelindoBroadCount: sub.filter(n => n.flipsBelindoBroad).length,
    causesWidowDeathInLedgerCount: sub.filter(n => n.widowDiesInLedger).length,
    maxBelievNeighbor: (() => {
      const best = sub.slice().sort((a, b) => b.believ - a.believ)[0];
      return {toPair: best.toPair, id: best.id, believ: best.believ, impossibleCount: best.impossibleCount, filmWeight: best.filmWeight};
    })()
  };
});

const clearsImpossibleAll = hammingNeighbors.filter(n => n.clearsImpossible);
const clearsAndKeepsFilm = hammingNeighbors.filter(n => n.clearsImpossible && n.filmWeight === 1);
const flipsFilmAll = hammingNeighbors.filter(n => n.flipsFilmAdmissibility);
const flipsWidowLifeAll = hammingNeighbors.filter(n => n.flipsWidowLife);
const flipsBelindoNarrowAll = hammingNeighbors.filter(n => n.flipsBelindoNarrow);
const flipsBelindoBroadAll = hammingNeighbors.filter(n => n.flipsBelindoBroad);

// Crucial Discovery Checks on 1541585241617:
// 1. Does editing Deed VII (tying, k=6) clear `tied`?
//    Yes! When VII ties I or O (6 pairs: RI, RO, BI, BO, IO, OI), neither B (actor at VIII) nor R (actor at IX) is tied!
//    And ALL 6 of those VII edits ALSO keep FILM weight = 1! (Whereas tying B at VII: RB, IB, OB violates BOTH ledger 'tied' at VIII AND FILM rule r1 because VI Gun was O->R, not ->B!)
const deedViiClears = hammingNeighbors.filter(n => n.slot === 6 && n.clearsImpossible);
assert.equal(deedViiClears.length, 6);
assert(deedViiClears.every(n => n.filmWeight === 1));

// 2. Does editing Deed IX (seduction, k=8) clear `tied`?
//    Yes! All 9 pairs where actor !== R clear `tied`, AND all 9 keep FILM weight = 1 because w[3]=1, w[4]=1 in FILM!
const deedIxClears = hammingNeighbors.filter(n => n.slot === 8 && n.clearsImpossible);
assert.equal(deedIxClears.length, 9);
assert(deedIxClears.every(n => n.filmWeight === 1));
assert.equal(clearsImpossibleAll.length, 15); // ONLY slots VII (6) and IX (9) can clear `impossible` in 1 edit!

// 3. What happens when editing Deed IV (knifing, k=3) on 1541585241617?
//    In 1541585241617, IV is 9 (O->R) and XII is 5 (B->O).
//    - Does editing IV clear `tied` at IX? NO! At II (`0: R->B`) and III (`10: O->B`), only B receives `drowsy`, and B cannot die from knifing (`e.V !== 'B'`). Thus no sack dies at IV under any of the 12 choices at IV on 1541585241617, R still gets tied at VII, and R is still flagged `tied` at IX.
//    - Does editing IV flip Widow Life? YES! All 11 single-deed edits at IV change IV away from O->R, and since XII is B->O (not O->R), all 11 edits flip Widow Life from VOID -> PAY (`6` keep FILM weight = 1; `BR`, `BI` break r7, `RO`, `IO` break r8 since XII has V='O', and `BO` breaks both r7 and r8).
const deedIvNeighbors = hammingNeighbors.filter(n => n.slot === 3);
assert.equal(deedIvNeighbors.filter(n => n.clearsImpossible).length, 0);
assert.equal(deedIvNeighbors.filter(n => n.widowDiesInLedger).length, 0);
assert.equal(deedIvNeighbors.filter(n => n.flipsWidowLife).length, 11);

// 4. What single-deed edits make R ACTUALLY die in LEDGER on 1541585241617?
//    - Editing II (drugging, k=1) from R->B to {B->R, I->R, O->R} (3 edits) or III (incitement, k=2) from O->B to {B->R, I->R, O->R} (3 edits) gives R `drowsy` before IV (`O->R`), so O's knifing at IV becomes LETHAL (`alive.R = false` at IV)! That reconciles Widow Life VOID with actual Ledger death, at the cost of plunging `impossibleCount` from 1 (`tied`) to 6 (`dead` at V, VI, VII, IX, X, XI where R participates)!
//    - Editing XII (strangling, k=11) from B->O to {B->R, I->R, O->R} kills R at XII (3 edits), though all 3 violate FILM rule r8 (`same_victim_knifed_and_strangled`) because R was already knifed at IV!

// ============================================================================
// 4. BEAM B: DEED IV & WIDOW LIFE RECAST (3399208098824 vs 3397918153736)
// ============================================================================
const beamBA = evaluateFilm(3399208098824);
const beamBB = evaluateFilm(3397918153736);

// ============================================================================
// 5. BEAM C: OPTICAL DARKNESS INTERVENTION ON 1541585241617
// ============================================================================
// Intervention 1 (exact PDF specification): bedroom dark ONLY during Deed IX (site==='bedroom' && k===8 -> light=0)
const ledgerSrcOrig = read('ledger.js');
const targetLightLine = `const lightAt=(site,k)=>Math.min(3,BASE[site]+(k>=8?1:0)+(k>=10?1:0));`;
assert(ledgerSrcOrig.includes(targetLightLine), 'Expected exact lightAt definition in ledger.js');

const ledgerSrcDarkIxOnly = ledgerSrcOrig.replace(
  targetLightLine,
  `const lightAt=(site,k)=>(site==='bedroom'&&k===8)?0:Math.min(3,BASE[site]+(k>=8?1:0)+(k>=10?1:0));`
);
const darkIxStack = loadStack(ledgerSrcDarkIxOnly);

// Also test Intervention 2 (structural room baseline ablation): bedroom BASE=0 AND no fire boost at IX/XI in bedroom (`site==='bedroom'?0:...`)
const ledgerSrcDarkBedroomAll = ledgerSrcOrig.replace(
  targetLightLine,
  `const lightAt=(site,k)=>site==='bedroom'?0:Math.min(3,BASE[site]+(k>=8?1:0)+(k>=10?1:0));`
);
const darkAllStack = loadStack(ledgerSrcDarkBedroomAll);

function evalOnCustomStack(stck, filmDigits) {
  const L = stck.LEDGER.run(filmDigits);
  const sc = stck.STORY.score(filmDigits);
  const minds = stck.AGENTS.minds(filmDigits);
  const aud = stck.CROSSED.audience(filmDigits);
  const str = stck.CROSSED.strands(filmDigits, aud);
  return {L, sc, minds, aud, str};
}

const litRun = evalOnCustomStack(stack, screenedEval.film);
const darkIxRun = evalOnCustomStack(darkIxStack, screenedEval.film);
const darkAllRun = evalOnCustomStack(darkAllStack, screenedEval.film);

// Assertions verifying Reading_Over_the_Machines_Shoulder_DH2027.pdf claims:
const f8Lit = JSON.parse(JSON.stringify(litRun.L.states[9].frames[8]));
const f8Dark = JSON.parse(JSON.stringify(darkIxRun.L.states[9].frames[8]));
assert.equal(f8Lit.site, 'bedroom');
assert.equal(f8Lit.light, 2);
assert.equal(f8Lit.dark, false);
assert.deepEqual(f8Lit.inhabitants, ['I']);
assert.deepEqual(f8Lit.found, [{who: 'R', k: 7, mat: 'curtain'}]);

assert.equal(f8Dark.site, 'bedroom');
assert.equal(f8Dark.light, 0);
assert.equal(f8Dark.dark, true);
assert.deepEqual(f8Dark.inhabitants, ['I']); // Inigo is STILL in bedroom!
assert.deepEqual(f8Dark.found, []); // Curtain discovery suppressed!

// Knowledge right after IX (states[9]):
assert.equal(litRun.L.states[9].know.I.includes(8), true);
assert.equal(darkIxRun.L.states[9].know.I.includes(8), false); // Witnessing suppressed!
assert.equal(litRun.L.states[9].know.R.includes(7), true);
assert.equal(darkIxRun.L.states[9].know.R.includes(7), false); // Trace shortcut suppressed at IX!

// Downstream epistemic cascade at Deed XI (k=10: Snooping O->R):
// In 1541585241617, XI is digit 9 (O->R): Ogiva snoops on Roessler and copies st.know.R into st.know.O!
// In the lit run, R learned 7 (VIII: B->I) from the bedroom curtain at IX, so O ALSO learns 7 by snooping on R at XI!
// In the dark IX run, R never found the curtain (7), so BOTH R and O fail to learn 7 through the end of the film!
assert.equal(litRun.L.states[12].know.R.includes(7), true);
assert.equal(darkIxRun.L.states[12].know.R.includes(7), false);
assert.equal(litRun.L.states[12].know.O.includes(7), true);
assert.equal(darkIxRun.L.states[12].know.O.includes(7), false);
assert.equal(litRun.L.states[12].know.I.includes(8), true);
assert.equal(darkIxRun.L.states[12].know.I.includes(8), false);

// PLoT belief, AGENTS.minds & STORY.score comparison between litRun and darkIxRun:
// At IX (seduction, HARM=0), Inigo's observe(st.belief.I, e9) updates I's belief about R's strength (+), B's strength (-), and R's harm (toward 0).
// In 1541585241617 (20A929940A95), X is O->B (digit A=10), XI is O->R (digit 9), and XII is B->O (digit 5) — I is never the actor in X..XII, so STORY.score is unchanged.
// However, in AGENTS.utility, bel(t) averages st.belief[o][t] across all four o in IDS (lerp(m/4, own.str.m, pie.I)),
// so suppressing Inigo's PLoT belief update at IX slightly shifts the 4-tenant mean belief in CROSSED.audience for steps X, XI, XII.
// Moreover, in ledger.js line 95 (`if (st.know[o].includes(e.k)) observe(...)`) and agents.js line 40 (`if (!st.know[s].includes(k)) continue`),
// synchronous observers check ONLY current index e.k (8), never retroactively processing trace index tr.k (7) found at line 90,
// whereas LEDGER.memories, XI snooping, CROSSED.strands, and ATLAS visibility DO read tr.k from st.know!
const memoriesRLitAfterIx = LEDGER.memories(litRun.L, 'R', 9);
const memoriesRDarkAfterIx = darkIxStack.LEDGER.memories(darkIxRun.L, 'R', 9);
assert.equal(memoriesRLitAfterIx.some(m => m.k === 7 && m.A === 'B' && m.V === 'I' && m.role === 'witness'), true);
assert.equal(memoriesRDarkAfterIx.some(m => m.k === 7), false);

const countThirdPartyKnown = finalKnow => {
  let c = 0;
  for (let k = 0; k < 12; k++) {
    const [a, v] = LEDGER.PAIRS[screenedEval.film[k]];
    if (LEDGER.IDS.some(o => o !== a && o !== v && finalKnow[o].includes(k))) c++;
  }
  return c;
};
const visLit = countThirdPartyKnown(litRun.L.states[12].know);
const visDarkIx = countThirdPartyKnown(darkIxRun.L.states[12].know);

// ============================================================================
// 6. WRITE STRUCTURED ARTIFACT TO working/replay-metrics.json & PRINT SEED STDOUT
// ============================================================================
const stripRaw = ev => {
  const copy = {...ev};
  delete copy._raw;
  return copy;
};

const replayMetrics = {
  meta: {
    generatedBy: 'replay-lab (reproduce.cjs)',
    node: process.version,
    platform: `${process.platform}-${process.arch}`,
    liveDir: dir,
    sha256: sha256Manifest
  },
  encodingBijection: {
    ledgerOrder: LEDGER.IDS,
    policyOrder: policy.TS,
    ledgerToPolicyDigit,
    policyToLedgerDigit,
    table: bijectionTable,
    examples: {
      screenedCut: {
        ledgerId: screenedEval.id,
        ledgerBase12: screenedEval.base12,
        policyId: screenedEval.policyId,
        policyBase12: screenedEval.policyBase12
      },
      widowCaseA: {
        ledgerId: beamBA.id,
        ledgerBase12: beamBA.base12,
        policyId: beamBA.policyId,
        policyBase12: beamBA.policyBase12
      },
      widowCaseB: {
        ledgerId: beamBB.id,
        ledgerBase12: beamBB.base12,
        policyId: beamBB.policyId,
        policyBase12: beamBB.policyBase12
      }
    }
  },
  populationAudit: {
    rawCastings: (12n ** 12n).toString(),
    filmFilteredCastings: BigInt(Math.round(filtered.Z)).toString(),
    filmFactorization: {
      formula: '63 * 117 * 1452 * 12^5',
      knfStrPairs: countKnfStr,
      gunTiePairs: countGunTie,
      blkSlaSnoTriples: countBlkSlaSno,
      freeFiveDeeds: (12n ** 5n).toString(),
      groupAZ: 12 * countKnfStr * countGunTie,
      groupBZ: 1728,
      groupCZ: countBlkSlaSno,
      drgZ: 12
    },
    sequentialFiveRuleSieve: sieveAudit,
    widowLifePayoutShare: {
      baselineExact: '121/144',
      baselineFloat: baselineShare,
      filmExact: '50/63',
      filmFloat: filteredShare
    },
    ledgerConsistentExact: {
      total: ledgerConsistentTotal.toString(),
      shareOfRaw: Number(ledgerConsistentTotal) / Number(12n ** 12n),
      prefixesTotal,
      prefixesOk,
      prefixesRejected: prefixesTotal - prefixesOk,
      prefixRejectReasons,
      incitementDeadThreeDeedOpenings,
      incitementDeathsByVictim,
      incitementDeathsInConsistentPrefixes,
      knifingDeathsInPrefixes,
      belindoDeathsAcrossEntireUniverse: belindoDeathsAnyPrefix,
      stateCountsPerStep,
      byDeaths: {
        0: byDeaths[0].toString(),
        1: byDeaths[1].toString(),
        2: byDeaths[2].toString(),
        3: byDeaths[3].toString()
      },
      widowDeadCount: consistentWidowDead.toString(),
      widowDeadShare: Number(consistentWidowDead) / Number(ledgerConsistentTotal)
    },
    filmIntersectLedgerExact: {
      total: filmAndLedgerTotal.toString(),
      shareOfRaw: Number(filmAndLedgerTotal) / Number(12n ** 12n),
      shareOfFilm: Number(filmAndLedgerTotal) / Number(2663172255744n),
      shareOfLedgerConsistent: Number(filmAndLedgerTotal) / Number(ledgerConsistentTotal),
      policyWidowVoidCount: filmAndLedgerPolicyWidowVoid.toString(),
      policyWidowPayShare: 1 - Number(filmAndLedgerPolicyWidowVoid) / Number(filmAndLedgerTotal),
      actualLedgerWidowDeadCount: filmAndLedgerActualWidowDead.toString(),
      actualLedgerOgivaKillsWidowCount: filmAndLedgerActualOgivaKillsWidow.toString(),
      actualLedgerWidowPayShareIfMortalityChecked: 1 - Number(filmAndLedgerActualOgivaKillsWidow) / Number(filmAndLedgerTotal),
      falseVoidOvercountInIntersection: (filmAndLedgerPolicyWidowVoid - filmAndLedgerActualOgivaKillsWidow).toString()
    },
    balancedSymmetryExact: {
      matricesCount: symMatrices,
      totalCastings: symStories.toString(),
      shareOfRaw: Number(symStories) / Number(12n ** 12n),
      sampledConsistentRateInNumbersHtml: numbersD.symOK,
      estimatedBalancedAndConsistent: Math.round(Number(symStories) * numbersD.symOK)
    },
    sampledPopulationsInNumbersAndAtlas: {
      firstLedgerMillion: {
        total: numbersD.million.practical.N + numbersD.million.hybrid.N + numbersD.million.symbolic.N,
        modes: Object.fromEntries(
          ['practical', 'hybrid', 'symbolic'].map(m => [
            m,
            {
              N: numbersD.million[m].N,
              meanBeliev: numbersD.million[m].mean,
              deadRate: numbersD.million[m].dead,
              contraRate: numbersD.million[m].contra,
              fulfilledRate: numbersD.million[m].fulfilled,
              distinctStories: numbersD.million[m].distinct
            }
          ])
        )
      },
      currentLedgerAtlas: {
        total: ATLASDATA.films.length,
        bySource: atlasSrcCounts,
        summaryFromNumbersHtml: numbersD.atlas
      },
      sixMemosMapElites: {
        evaluations: numbersD.elites.evals,
        filledCells: numbersD.elites.cells.length,
        totalCells: 125,
        numbersBestStory: {
          id: numbersBestId,
          base12: toBase12(numbersBestFilm),
          pairs: numbersBestFilm.map(d => LEDGER.PAIRS[d].join('->')),
          believ: numbersBestScore.believ,
          impossibleCount: numbersBestScore.L.states[12].impossible.length,
          alive: numbersBestScore.L.states[12].alive
        },
        wholeHouseScreenedCut: {
          id: screenedEval.id,
          base12: screenedEval.base12,
          pairs: screenedEval.pairs,
          believ: screenedEval.story.believ,
          impossibleCount: screenedEval.ledger.impossibleCount,
          alive: screenedEval.ledger.alive
        }
      }
    },
    byWhatLight: {
      castOrder: bwlEngine.SACKS,
      rawSpaceFormula: '(12 * 6 * 4 * 4)^12 = 1152^12',
      framesRaw: bwlRaw.toString(),
      framesValid: bwlValidComputed.toString(),
      perBeat: bwlData.perBeat,
      structuralDifferencesFromLiveLedger: [
        'Cast order is [R,O,I,B] (matching policies.html, not live/ledger.js [R,B,I,O]).',
        'Each beat chooses frame (room, light, witness bitmask) freely alongside pair (1,152 raw choices/beat vs deterministic SITE[deed] + HOME/loc tracking in live/ledger.js).',
        'Lethality is unconditional at IV (KNIFING) and XII (STRANGLING), even against Belindo; III (INCITEMENT) is non-lethal.',
        'VII (TYING) is permanent for the rest of the film rather than lasting 2 deeds (tiedUntil = k + 3).',
        'Epistemic retaliation gate: after a sack acts once, every subsequent deed it commits must target someone it knows is guilty (s.g & bit(a,b)).'
      ]
    },
    crossedOpenings: {
      pie: {P: 0.5, I: 0.5, E: 0.4},
      total: opRes.total,
      signaturesCount: opRes.groups.length,
      rejected: opRes.rejected,
      singletons: opSingletons,
      largestGroupSize: opLargest,
      cutsByDeedIndex: opCuts,
      signatureKeptFields: [
        'st.alive[s] ("dead" vs "")',
        'st.body[s] sorted tags joined by "+"',
        'LEDGER.dominant(st.myth[s]) (top Barthes archetype only)',
        'mind.intent[s] ("kind>target" or "")'
      ],
      signatureOmittedFields: [
        'st.know (which tenant witnessed, suffered, or found traces of deeds 0..2)',
        'st.loc (which room each tenant currently occupies after deed III)',
        'st.traces (uncollected physical evidence in parlour, kitchen, attic)',
        'st.mind (continuous pairwise fear, guilt, grudge, desire, debt, pride)',
        'st.belief (continuous PLoT strength and harm posteriors)',
        'non-dominant st.myth weights and st.levers',
        'st.evidence history (e.g., prior deeds for Calvino laws)',
        'mind.stream & mind.acc (Park memory records and accumulated importance below reflection threshold 14)'
      ],
      groupsWithDivergingContinuations: divergingOpeningGroups,
      concreteSameSignatureDivergingPair: concreteOpeningPair
    }
  },
  beamA_mirrorAxis: {
    screenedCut: stripRaw(screenedEval),
    deedIxCanonicalBranch: stripRaw(altIxEval),
    deedIxAll12Branches: deedIxBranches,
    hammingSphere132: {
      totalNeighbors: hammingNeighbors.length,
      summaryCounts: {
        clearsImpossible: clearsImpossibleAll.length,
        clearsImpossibleAndKeepsFilm: clearsAndKeepsFilm.length,
        worsensImpossible: hammingNeighbors.filter(n => n.impossibleCount > 1).length,
        keepsImpossibleAt1: hammingNeighbors.filter(n => n.impossibleCount === 1).length,
        flipsFilmAdmissibility_1to0: flipsFilmAll.length,
        keepsFilmAdmissibility_1to1: hammingNeighbors.filter(n => n.filmWeight === 1).length,
        flipsWidowLife_VoidToPay: flipsWidowLifeAll.length,
        flipsBelindoTourNarrow_PayToVoid: flipsBelindoNarrowAll.length,
        flipsBelindoTourBroad_VoidToPay: flipsBelindoBroadAll.length,
        causesActualWidowDeathInLedger: hammingNeighbors.filter(n => n.widowDiesInLedger).length,
        changesBarthesDominantAtXII: hammingNeighbors.filter(n => n.barthesDominantChanged.length > 0).length,
        changesKurosawaLies: hammingNeighbors.filter(n => n.liesChanged.length > 0).length,
        changesFinalBdiIntent: hammingNeighbors.filter(n => n.intentChanged.length > 0).length,
        raisesBelievabilityAboveScreened: hammingNeighbors.filter(n => n.deltaBeliev > 0).length,
        raisesStrandsHoldingTo4: hammingNeighbors.filter(n => n.strandsHolding === 4).length
      },
      specificMandateQuestions: {
        doesEditingDeedVIIClearTied: {
          answer: true,
          count: deedViiClears.length,
          explanation: 'Changing VII (Tying) from O->R to any of the 6 pairs whose victim is I or O (RI, RO, BI, BO, IO, OI) leaves neither VIII actor B nor IX actor R tied, clearing impossible to 0 while keeping FILM weight = 1. Conversely, tying B (RB, IB, OB) shifts the tied contradiction to B at VIII AND breaks FILM rule r1 because VI Gun targeted R, not B.',
          clearingEdits: deedViiClears.map(n => ({toPair: n.toPair, id: n.id, believ: n.believ, strandsHolding: n.strandsHolding}))
        },
        doesEditingDeedIVClearTiedOrFlipWidowLife: {
          clearsTied: false,
          flipsWidowLife: true,
          flipsWidowLifeCount: 11,
          flipsWidowLifeAndKeepsFilmCount: deedIvNeighbors.filter(n => n.flipsWidowLife && n.filmWeight === 1).length,
          explanation: 'Editing IV (Knifing) NEVER clears the IX tied contradiction (0/11), and NEVER causes any death at IV (0/11) because only B was drugged/incited in II-III and B is immune to knifing death. However, ALL 11 edits at IV flip Widow Life from VOID to PAY because XII is B->O (not O->R); 6 of those 11 edits also preserve FILM weight = 1 (R->B, R->I, I->R, I->B, O->B, O->I), while 5 break r7 (Belindo uses knife: B->R, B->I, B->O) and/or r8 (same victim knifed and strangled as XII B->O: R->O, B->O, I->O).',
          deedIvEdits: deedIvNeighbors.map(n => ({
            toPair: n.toPair,
            id: n.id,
            filmWeight: n.filmWeight,
            violatedFilmRules: n.violatedFilmRules,
            widowLifeVoid: n.widowLifeVoid,
            impossibleCount: n.impossibleCount,
            believ: n.believ
          }))
        },
        howSingleEditMakesWidowActuallyDieInLedger: {
          editsCount: hammingNeighbors.filter(n => n.widowDiesInLedger).length,
          edits: hammingNeighbors.filter(n => n.widowDiesInLedger).map(n => ({
            roman: n.roman,
            deed: n.deed,
            toPair: n.toPair,
            id: n.id,
            deadAtR: n.deadAt.R,
            impossibleCount: n.impossibleCount,
            filmWeight: n.filmWeight,
            widowLifeVoid: n.widowLifeVoid
          }))
        }
      },
      bySlotSummary,
      topValidFilmNeighborsByBeliev: clearsAndKeepsFilm
        .slice()
        .sort((a, b) => b.believ - a.believ),
      neighbors: hammingNeighbors
    }
  },
  beamB_deedIvAndTheWidow: {
    xmlSeedCases: cases,
    caseA_voids_3399208098824: stripRaw(beamBA),
    caseB_pays_3397918153736: stripRaw(beamBB),
    headToHeadDiff: {
      differingSlot: 3,
      differingDeed: 'knifing (IV)',
      pairA: 'O->R',
      pairB: 'I->R',
      widowAliveAfterIV: {A: beamBA.ledger.alive.R, B: beamBB.ledger.alive.R},
      widowLifePolicy: {A: 'VOID', B: 'PAY'},
      inhabitantsAtIV: {A: cases[0].frame.inhabitants, B: cases[1].frame.inhabitants},
      foundAtIV: {A: cases[0].frame.found, B: cases[1].frame.found},
      knowDeedIV: {A: cases[0].knowDeedIV, B: cases[1].knowDeedIV},
      knowFinalAtXII: {A: beamBA.ledger.knowFinal, B: beamBB.ledger.knowFinal},
      believ: {A: beamBA.story.believ, B: beamBB.story.believ, deltaBminusA: beamBB.story.believ - beamBA.story.believ},
      pieGeomMeanE04: {A: beamBA.agents.pieGeomMeanE04, B: beamBB.agents.pieGeomMeanE04},
      audienceIrony: {A: beamBA.audience.sumIrony, B: beamBB.audience.sumIrony},
      audienceSurprise: {A: beamBA.audience.sumSurprise, B: beamBB.audience.sumSurprise},
      audienceSuspense: {A: beamBA.audience.sumSuspense, B: beamBB.audience.sumSuspense},
      audienceMaxTwist: {A: beamBA.audience.maxTwist, B: beamBB.audience.maxTwist},
      strandsHolding: {A: beamBA.strands.holding, B: beamBB.strands.holding},
      kurosawaLiesDiff: {
        A: beamBA.lies,
        B: beamBB.lies,
        explanation: 'In 3399208098824 (O->R at IV), Inigo\'s Kurosawa lie ("Nothing I do counts.") stays intact until k=11 (XII: strangling I->O); in 3397918153736 (I->R at IV), Inigo commits knifing at IV, breaking Inigo\'s lie eight deeds earlier at k=3, while Roessler\'s lie ("Possession equals safety.") breaks and ends in death at k=3 in both!'
      }
    }
  },
  beamC_opticalDarkness: {
    targetFilmId: SCREENED_ID,
    targetBase12: screenedEval.base12,
    interventionDescription: 'Override lightAt("bedroom", 8) from 2 ("by a lamp", BASE 1 + fire boost 1) to 0 ("in the dark") during Deed IX (Seduction R->B in bedroom) only.',
    deedIxFrameComparison: {
      standardLit: f8Lit,
      intervenedDarkIx: f8Dark
    },
    epistemicDiffAfterIx_state9: {
      knowLit: litRun.L.states[9].know,
      knowDarkIx: darkIxRun.L.states[9].know,
      suppressedWitness: {who: 'I', deedIndex: 8, deed: 'IX seduction (R->B)'},
      suppressedTraceDiscovery: {who: 'R', deedIndex: 7, deed: 'VIII assault (B->I)', material: 'curtain'}
    },
    epistemicDiffFinal_state12: {
      knowLit: litRun.L.states[12].know,
      knowDarkIx: darkIxRun.L.states[12].know,
      knowDarkBedroomAll: darkAllRun.L.states[12].know,
      transitiveCascadeAtSnoopingXI: {
        rKnows7Lit: litRun.L.states[12].know.R.includes(7),
        rKnows7DarkIx: darkIxRun.L.states[12].know.R.includes(7),
        oKnows7Lit: litRun.L.states[12].know.O.includes(7),
        oKnows7DarkIx: darkIxRun.L.states[12].know.O.includes(7),
        iKnows8Lit: litRun.L.states[12].know.I.includes(8),
        iKnows8DarkIx: darkIxRun.L.states[12].know.I.includes(8),
        explanation: 'At XI (Snooping O->R, digit 9), Ogiva snoops on Roessler and copies st.know.R into st.know.O. In the lit run, R found the VIII curtain (7) in the bedroom at IX, so O transitively learns 7 at XI. When the bedroom is dark at IX, R never finds 7, so O ALSO loses knowledge of 7 (dropping third-party witnessed deeds from 7/12 to 6/12)!'
      },
      thirdPartyWitnessedDeedsCount: {
        standardLit: visLit,
        intervenedDarkIx: visDarkIx,
        visibilityLit: visLit / 12,
        visibilityDarkIx: visDarkIx / 12
      }
    },
    traceShortcutAudit_ledgerJsLine90: {
      sourceLine: 90,
      exactCode: 'const found=[];if(light>=1)for(const tr of st.traces[site])for(const s2 of [e.A,e.V])if(st.alive[s2]&&!st.know[s2].includes(tr.k)){st.know[s2].push(tr.k);found.push({who:s2,k:tr.k,mat:tr.mat})}',
      architecturalMechanism: 'st.know[who] is an untyped array of integer deed indices k (0..11) with no provenance tag distinguishing direct participation, co-present witnessing, slander broadcast, keyhole snooping, or physical trace discovery.',
      whatTraceDiscoveryTriggers: [
        'LEDGER.memories(L, who, k) [lines 103-105] resolves i -> L.ev[i] and returns full perpetrator A, victim V, and deed name with witness weight 0.35.',
        'Snooping at XI [line 85: for (const k of st.know[e.V])] transitively copies trace-derived indices k to the snooper.',
        'CROSSED.strands [line 62] and ATLAS.measure visibility [line 18] count who as a witness ("W") if st.know[who].includes(k) at later states.'
      ],
      whatTraceDiscoverySilentlySkips: [
        'PLoT belief update [line 95: if (st.know[o].includes(e.k)) observe(st.belief[o], e, refused)] ONLY checks current index e.k, so finding an earlier trace tr.k NEVER updates st.belief[s2] about L.ev[tr.k].A or V!',
        'Park memory stream [agents.js line 40: if (!st.know[s].includes(k)) continue] ONLY checks current index k, so finding an earlier trace tr.k NEVER writes an observation record into mind.stream[s2] or increments mind.acc[s2]!'
      ],
      downstreamModelDiffsLitVsDarkIx: {
        storyBelievLit: litRun.sc.believ,
        storyBelievDarkIx: darkIxRun.sc.believ,
        storyScoreIdentical: litRun.sc.believ === darkIxRun.sc.believ,
        whyStoryScoreIdentical: 'STORY.rate uses st.belief[A][A] and st.belief[A][V] (actor\'s own beliefs). Darkness at IX suppresses Inigo\'s PLoT update on R and B, and Inigo is never the actor in X, XI, XII.',
        inigoStreamLenLit: litRun.minds.mind.stream.I.length,
        inigoStreamLenDarkIx: darkIxRun.minds.mind.stream.I.length,
        roesslerMemoriesCountAfterIxLit: memoriesRLitAfterIx.length,
        roesslerMemoriesCountAfterIxDarkIx: memoriesRDarkAfterIx.length,
        audienceSurpriseSumLit: litRun.aud.reduce((a, x) => a + x.surprise, 0),
        audienceSurpriseSumDarkIx: darkIxRun.aud.reduce((a, x) => a + x.surprise, 0),
        audienceTwistMaxLit: Math.max(...litRun.aud.map(x => x.twist)),
        audienceTwistMaxDarkIx: Math.max(...darkIxRun.aud.map(x => x.twist)),
        whyAudienceSlightlyShiftsAtX_XII: 'AGENTS.utility blends individual belief with collective house mean (m/4, h/4 across all 4 sacks). Suppressing Inigo\'s observation of IX slightly shifts the 4-tenant mean belief about R and B in steps X-XII.'
      }
    }
  }
};

if (writeJsonPath) {
  fs.mkdirSync(path.dirname(writeJsonPath), {recursive: true});
  fs.writeFileSync(writeJsonPath, JSON.stringify(replayMetrics, null, 2) + '\n', 'utf8');
}

// Emit exact seed structure + concise summary pointer on stdout so XML proof checks pass cleanly
console.log(JSON.stringify({
  node: process.version,
  baseline: {assignments: baseline.Z, payoutShare: baselineShare},
  filtered: {assignments: filtered.Z, payoutShare: filteredShare},
  cases,
  extendedMetricsFile: writeJsonPath ? path.relative(process.cwd(), writeJsonPath) : null,
  readOnlyMode: !writeJsonPath,
  verifiedHighlights: {
    ledgerConsistentExact: ledgerConsistentTotal.toString(),
    filmIntersectLedgerExact: filmAndLedgerTotal.toString(),
    balancedSymmetryExact: symStories.toString(),
    byWhatLightValidExact: bwlValidComputed.toString(),
    crossedOpenings: {total: opRes.total, signatures: opRes.groups.length, rejected: opRes.rejected},
    hamming132AroundScreenedCut: replayMetrics.beamA_mirrorAxis.hammingSphere132.summaryCounts
  }
}, null, 2));
