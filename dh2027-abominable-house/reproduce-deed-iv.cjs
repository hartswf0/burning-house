'use strict'

const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')

const dir = path.resolve(process.argv[2] || '.')
const read = file => fs.readFileSync(path.join(dir, file), 'utf8')
const source = read('policies.html')
const coreStart = source.indexOf('//CORE')
const uiStart = source.indexOf('//UI', coreStart)
assert(coreStart >= 0 && uiStart > coreStart)
const preset = source.slice(uiStart).match(/const FILM=\[[^\]]+\]/)[0]
const policy = vm.runInNewContext(
  source.slice(coreStart, uiStart) + '\n' + preset +
  ';\n({ compute, payouts, PAIRS, TS, FILM, wA, wB, wC, isVoid })'
)
const ledger = vm.runInNewContext(read('ledger.js') + '\nwindow.LEDGER', { window: {} })
const decode = id => Array.from({ length: 12 }, (_, k) => Number(BigInt(id) / (12n ** BigInt(11 - k)) % 12n))
const encode = digits => digits.reduce((a, d) => a * 12n + BigInt(d), 0n).toString()
const near = (actual, expected) => assert(Math.abs(actual - expected) < 1e-12)

const inputs = { q: 0, ars: [1, 1, 1, 1, 0], broad: false }
const baseline = policy.compute(Array(9).fill(1), 1)
const filtered = policy.compute(policy.FILM, 1)
const baselineShare = policy.payouts(baseline, inputs)[1]
const filteredShare = policy.payouts(filtered, inputs)[1]
assert.equal(BigInt(baseline.Z), 12n ** 12n)
assert.equal(BigInt(filtered.Z), 63n * 117n * 1452n * 12n ** 5n)
near(baselineShare, 121 / 144)
near(filteredShare, 50 / 63)

const filmIds = ['3399208098824', '3397918153736']
const bankA = decode(filmIds[0])
const bankB = decode(filmIds[1])
assert.deepEqual(Array.from(bankA, (d, k) => d === bankB[k] ? null : k).filter(k => k !== null), [3])

const cases = filmIds.map((id, i) => {
  const film = decode(id)
  assert.equal(encode(film), id)
  const pairs = Array.from(film, d => ledger.PAIRS[d].join(''))
  assert.equal(pairs[3], i === 0 ? 'OR' : 'IR')
  const p = pairs.map(pair => policy.PAIRS.findIndex(([a, b]) => policy.TS[a] + policy.TS[b] === pair))
  assert(p.every(d => d >= 0))
  const w = policy.FILM
  const weight = policy.wA(p[2], p[3], p[5], p[6], p[11], w) *
    policy.wB(p[4], p[7], p[8], w) * policy.wC(p[0], p[9], p[10], w)
  assert.equal(weight, 1)
  const voids = [3, 11].some(k => policy.isVoid(k, p[k], false))
  assert.equal(voids, i === 0)
  const { states } = ledger.run(film)
  const frame = states[4].frames[3]
  const knowDeedIV = [...ledger.IDS].filter(tenant => states[4].know[tenant].includes(3))
  assert(states[3].body.R.includes('drowsy'))
  assert.equal(states[4].alive.R, false)
  assert.equal(states[12].impossible.length, 0)
  assert.deepEqual(Array.from(frame.inhabitants), i === 0 ? ['I'] : [])
  assert.deepEqual(knowDeedIV, i === 0 ? ['R', 'I', 'O'] : ['R', 'I'])
  assert.equal(frame.found.some(t => t.who === 'O' && t.k === 1 && t.mat === 'cup'), i === 0)
  return { id, pairs, weight, voids, frame, knowDeedIV, widowAlive: states[4].alive.R }
})

console.log(JSON.stringify({
  node: process.version,
  baseline: { assignments: baseline.Z, payoutShare: baselineShare },
  filtered: { assignments: filtered.Z, payoutShare: filteredShare },
  cases
}, null, 2))

