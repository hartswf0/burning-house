'use strict'

const assert = require('node:assert/strict')
const { readFileSync } = require('node:fs')
const { createHash } = require('node:crypto')
const { join } = require('node:path')
const { runInNewContext } = require('node:vm')

const live = process.argv[2]
assert.ok(live, 'Pass the pinned local paeleo/abominable-house/live directory')
const read = name => readFileSync(join(live, name), 'utf8')
const sources = Object.fromEntries(
  ['kit.js', 'ledger.js', 'story.js', 'agents.js', 'crossed.js', 'policies.html', 'deeds/09-seduction.js'].map(name => [name, read(name)])
)
const hashes = Object.fromEntries(Object.entries(sources).map(([name, body]) =>
  [name, createHash('sha256').update(body).digest('hex')]))
const window = {}
for (const name of ['kit.js', 'ledger.js', 'story.js', 'agents.js', 'crossed.js']) {
  runInNewContext(sources[name], { window }, { timeout: 2000 })
}

const decode = address => Array.from({ length: 12 }, (_, slot) =>
  Number(BigInt(address) / (12n ** BigInt(11 - slot)) % 12n))
const encode = digits => digits.reduce((address, digit) => address * 12n + BigInt(digit), 0n).toString()
const originalAddress = '1541585241617'
const original = decode(originalAddress)
const edited = original.slice()
edited[8] = 11
const editedAddress = encode(edited)
const before = window.STORY.score(original)
const after = window.STORY.score(edited)
const prefix = window.LEDGER.run(original.slice(0, 8))
const prefixJson = JSON.stringify(prefix.states)
assert.equal(encode(original), originalAddress)
assert.equal(editedAddress, '1541585260625')
assert.equal(JSON.stringify(before.L.states.slice(0, 9)), prefixJson)
assert.equal(JSON.stringify(after.L.states.slice(0, 9)), prefixJson)
assert.equal(before.L.states[8].tiedUntil.R, 9)
assert.equal(before.L.states[12].impossible.length, 1)
assert.equal(before.L.states[12].impossible[0].k, 8)
assert.equal(before.L.states[12].impossible[0].why, 'tied')
assert.equal(after.L.states[12].impossible.length, 0)

// Verify Deed XI (index 10) downstream knowledge propagation for Ogiva
assert.equal(before.L.states[9].know.O.includes(7), false)
assert.equal(before.L.states[9].know.O.includes(8), false)
assert.equal(before.L.states[11].know.O.includes(7), true)
assert.equal(before.L.states[11].know.O.includes(8), true)
assert.equal(after.L.states[9].know.O.includes(7), true)
assert.equal(after.L.states[9].know.O.includes(8), true)

// Verify local PIE proposal weights (fanDist) at IX under defaults P=0.50, I=0.50, E=0.40
let stPie = window.LEDGER.init()
const mindPie = window.AGENTS.newMind()
for (let k = 0; k < 8; k++) stPie = window.CROSSED.agentStep(stPie, mindPie, k, original[k])
const pie = { P: 0.5, I: 0.5, E: 0.4 }
const temp = 0.08 + pie.E * 1.6
const rawW = window.LEDGER.PAIRS.map(([A, V]) => Math.pow(Math.max(1e-6, window.AGENTS.utility(stPie, 8, A, V, mindPie, pie)), 1 / temp))
const sumW = rawW.reduce((a, b) => a + b, 0)
const maskIX = window.LEDGER.PAIRS.map(([A]) => (A === 'R' ? 0 : 1))
const sumMasked = rawW.reduce((a, b, i) => a + b * maskIX[i], 0)
const fanDistIX = {
  roesslerBelindoBefore: rawW[0] / sumW,
  threeTiedPairsBefore: (rawW[0] + rawW[1] + rawW[2]) / sumW,
  ogivaInigoBefore: rawW[11] / sumW,
  ogivaInigoAfter: (rawW[11] * maskIX[11]) / sumMasked
}

function trace(address, score) {
  return {
    address,
    tying: score.L.ev[6],
    beforeIX: { tiedUntil: score.L.states[8].tiedUntil, Roessler: score.L.states[8].body.R },
    deedIX: score.L.ev[8],
    frameIX: score.L.states[9].frames[8],
    ogivaKnowAfterIX: score.L.states[9].know.O,
    ogivaKnowAfterXI: score.L.states[11].know.O,
    flags: score.L.states[12].impossible,
    modelBelievability: score.believ
  }
}

const source = sources['policies.html']
const core = source.split('//CORE')[1]?.split('//UI')[0]
const filmVector = source.match(/const FILM=\[[^\]]+\]/)?.[0]
assert.ok(core && filmVector, 'Locate the policy core and named rule vector in the pinned source')
const { compute, payouts, filmRules, pid, TS, D, wA, wB, wC, isVoid } = runInNewContext(
  core + '\n' + filmVector + ';({ compute, payouts, filmRules: FILM, pid, TS, D, wA, wB, wC, isVoid })',
  {}, { timeout: 1000 })
const settings = { q: 0, ars: [1, 1, 1, 1, 1], broad: false }
function policyCheck(address, score) {
  const slots = score.L.ev.map(({ A, V }) => pid(TS.indexOf(A), TS.indexOf(V)))
  assert.ok(slots.every(pair => pair >= 0))
  const weight = wA(slots[D.INC], slots[D.KNF], slots[D.GUN], slots[D.TIE], slots[D.STR], filmRules) *
    wB(slots[D.PRO], slots[D.ASL], slots[D.SED], filmRules) *
    wC(slots[D.BLK], slots[D.SLA], slots[D.SNO], filmRules)
  const widowVoidSlots = [D.KNF, D.STR].filter(slot => isVoid(slot, slots[slot], settings.broad))
  const widowAliveAfterIV = score.L.states[4].alive.R
  assert.equal(weight, 1)
  assert.deepEqual(widowVoidSlots, [D.KNF])
  assert.equal(widowAliveAfterIV, true)
  assert.ok(score.L.states[4].survived.includes(3))
  return { address, filmRuleWeight: weight, widowVoidDeedsAtF1: widowVoidSlots.map(slot => slot + 1), widowAliveAfterIV }
}
const branchesAtIX = window.LEDGER.PAIRS.map(([actor, victim], pairDigit) => {
  const branch = original.slice()
  branch[8] = pairDigit
  const address = encode(branch)
  const score = window.STORY.score(branch)
  const flags = score.L.states[12].impossible
  assert.equal(JSON.stringify(score.L.states.slice(0, 9)), prefixJson)
  assert.equal(flags.length, actor === 'R' ? 1 : 0)
  for (const flag of flags) {
    assert.equal(flag.k, 8)
    assert.equal(flag.why, 'tied')
  }
  const slots = score.L.ev.map(({ A, V }) => pid(TS.indexOf(A), TS.indexOf(V)))
  const weight = wA(slots[D.INC], slots[D.KNF], slots[D.GUN], slots[D.TIE], slots[D.STR], filmRules) *
    wB(slots[D.PRO], slots[D.ASL], slots[D.SED], filmRules) *
    wC(slots[D.BLK], slots[D.SLA], slots[D.SNO], filmRules)
  const widowVoidSlots = [D.KNF, D.STR].filter(slot => isVoid(slot, slots[slot], settings.broad))
  assert.equal(weight, 1)
  assert.deepEqual(widowVoidSlots, [D.KNF])
  assert.equal(score.L.states[4].alive.R, true)
  return { pairDigit, actor, victim, flags, address, filmRuleWeight: weight, widowVoidDeedsAtF1: [4], widowAliveAfterIV: true }
})
const raw = 12n ** 12n
const all = compute(Array(9).fill(1), 1)
const screened = compute(filmRules, 1)

// Ablation of Rule 8 (no stabbing and strangling same victim)
const onlySameVictim = Array(9).fill(1); onlySameVictim[8] = 0
const fourRulesWithoutSameVictim = filmRules.slice(); fourRulesWithoutSameVictim[8] = 1
const paySameVictimAlone = payouts(compute(onlySameVictim, 1), settings)[1]
const payFourRulesWithoutSameVictim = payouts(compute(fourRulesWithoutSameVictim, 1), settings)[1]
assert.ok(Math.abs(paySameVictimAlone - 5 / 6) < 1e-12) // 110/132 = 5/6 = 83.3333%
assert.ok(Math.abs(payFourRulesWithoutSameVictim - 64 / 81) < 1e-12) // 64/81 = 79.0123%

// Enumerate exactly the affected slots independently of the site's grouped counter.
const pairs = window.LEDGER.PAIRS
const killers = pairs.filter(([actor]) => actor !== 'B')
const stranglings = pairs.filter(([, victim]) => victim !== 'B')
let allowed = 0
let voided = 0
for (const knife of killers) {
  for (const strangle of stranglings) {
    if (knife[1] === strangle[1]) continue
    const voidsWidow = [knife, strangle].some(([actor, victim]) => actor === 'O' && victim === 'R')
    for (const gun of pairs) {
      for (const tie of pairs) {
        if (tie[1] === 'B' && gun[1] !== 'B') continue
        for (const slander of pairs) {
          for (const blackmail of pairs) {
            for (const snoop of pairs) {
              if (slander === blackmail || slander === snoop) continue
              allowed += 1
              if (voidsWidow) voided += 1
            }
          }
        }
      }
    }
  }
}
const factor = 12n ** 5n
const denominator = BigInt(allowed) * factor
const numerator = BigInt(allowed - voided) * factor
const baselineNumerator = raw * 121n / 144n
assert.equal(all.Z, Number(raw))
assert.equal(screened.Z, Number(denominator))
assert.equal(denominator, 2663172255744n)
assert.equal(numerator * 63n, denominator * 50n)
assert.ok(Math.abs(payouts(all, settings)[1] - Number(baselineNumerator) / Number(raw)) < 1e-12)
assert.ok(Math.abs(payouts(screened, settings)[1] - Number(numerator) / Number(denominator)) < 1e-12)

console.log(JSON.stringify({
  runtime: process.version,
  hashes,
  fanDistIX,
  replay: [trace(originalAddress, before), trace(editedAddress, after)],
  branchesAtIX,
  policy: {
    settings: { ...settings, f: 1, allWeights: Array(9).fill(1), filmRules },
    all: { numerator: String(baselineNumerator), denominator: String(raw), ratio: '121/144', pay: payouts(all, settings)[1] },
    sameVictimRuleAlone: { ratio: '5/6 (110/132)', pay: paySameVictimAlone },
    otherFourRulesOnly: { ratio: '64/81', pay: payFourRulesWithoutSameVictim },
    fiveRules: { numerator: String(numerator), denominator: String(denominator), ratio: '50/63', pay: payouts(screened, settings)[1] },
    independentSevenSlotCount: { allowed, voided }
  }
}, null, 2))
