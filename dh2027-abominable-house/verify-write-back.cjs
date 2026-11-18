#!/usr/bin/env node
'use strict';

/**
 * Automated CLI Verifier for Tier 2 (blind-ballot.html) & Tier 3 (write-back.html)
 * Verifies:
 *   1. Inline JS syntax on blind-ballot.html and write-back.html;
 *   2. Exact agreement between write-back.html's custom BigInt clique counter and
 *      known closed-form counts:
 *      - Unconstrained ALL: 8,916,100,448,256 (Widow: life = 121/144)
 *      - ALL + FORBID IV Belindo->* (Rearview Mirror p. 4): 6,687,075,336,192
 *      - 5-Rule FILM baseline: 2,663,172,255,744 (Widow: life = 50/63)
 *   3. Dual-Statement Grammar Validator verdicts on #3399208098824 vs #1541585241617.
 */

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const DH_DIR = __dirname;
const LIVE_DIR = path.resolve(DH_DIR, '..', 'paeleo', 'abominable-house', 'live');

// 1. Syntax-check all inline scripts in blind-ballot.html & write-back.html
for (const file of ['blind-ballot.html', 'write-back.html']) {
  const html = fs.readFileSync(path.join(DH_DIR, file), 'utf8');
  const blocks = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
  assert(blocks.length >= 1, `Expected inline <script> in ${file}`);
  blocks.forEach((m, idx) => new vm.Script(m[1], { filename: `${file}#script${idx}` }));
}

// 2. Execute write-back.html's runtime logic against real frozen ledger/story/agents/crossed
const els = {};
const makeEl = (val = '') => ({
  value: val, innerHTML: '', textContent: '', href: '', checked: true,
  setAttribute() {}, getAttribute() { return 'light'; }, classList: { remove() {}, add() {} }
});
els.filmInput = makeEl('3399208098824');
els.baseRegimeSel = makeEl('ALL');
els.witnessSel = makeEl('I');
els.seamDeedSel = makeEl('3');

const ctx = {
  console, BigInt, Number, String, Boolean, Array, Object, Set, Map, Math, Date, RegExp, JSON,
  alert: msg => { throw new Error(msg); },
  document: {
    documentElement: makeEl(),
    getElementById: id => (els[id] || (els[id] = makeEl())),
    querySelectorAll: () => [],
    createElement: makeEl,
    body: { appendChild() {} }
  }
};
ctx.window = ctx;
vm.createContext(ctx);

for (const mod of ['ledger.js', 'story.js', 'agents.js', 'crossed.js']) {
  vm.runInContext(fs.readFileSync(path.join(LIVE_DIR, mod), 'utf8'), ctx, { filename: mod });
}

const wbHtml = fs.readFileSync(path.join(DH_DIR, 'write-back.html'), 'utf8');
const wbScripts = [...wbHtml.matchAll(/<script>([\s\S]*?)<\/script>/g)];
vm.runInContext(wbScripts[wbScripts.length - 1][1], ctx, { filename: 'write-back.html' });

// Check 2A: Unconstrained ALL = 12^12, Widow = 121/144
els.baseRegimeSel.value = 'ALL';
ctx.clearCustomRules();
let r = ctx.computeExactCustomSieve();
assert.equal(r.Z, 8916100448256n);
assert.equal(`${r.widowNum}/${r.widowDen}`, '121/144');

// Check 2B: Against the Rearview Mirror p. 4 — bar Belindo from Knifing (Deed IV, k=3) -> 6,687,075,336,192
els.cMode = makeEl('FORBID');
els.cDeed = makeEl('3');
els.cDoer = makeEl('B');
els.cVic = makeEl('*');
ctx.addCustomRule();
r = ctx.computeExactCustomSieve();
assert.equal(r.Z, 6687075336192n, 'Single-rule Belindo knife ban must equal 6,687,075,336,192');

// Check 2C: 5-Rule FILM = 2,663,172,255,744, Widow = 50/63
ctx.clearCustomRules();
els.baseRegimeSel.value = 'FILM';
r = ctx.computeExactCustomSieve();
assert.equal(r.Z, 2663172255744n);
assert.equal(`${r.widowNum}/${r.widowDen}`, '50/63');

// Check 3: Grammar validator checks on #3399208098824 vs #1541585241617
ctx.setFilm('3399208098824');
assert.equal(ctx.validateSingleClause('ASSERT present(I, IV, kitchen)').status, 'PASS');
assert.equal(ctx.validateSingleClause('ASSERT alive_after(R, IV)').status, 'FAIL'); // Roessler died at IV!
assert.equal(ctx.validateSingleClause('INSINUATE motive(O, void_widow_policy)').status, 'OPEN');

ctx.setFilm('1541585241617');
assert.equal(ctx.validateSingleClause('ASSERT alive_after(R, IV)').status, 'PASS'); // Syntactic false void: R survived IV!
assert.equal(ctx.validateSingleClause('ASSERT untied_at(R, IX)').status, 'FAIL'); // R is rope-bound at IX!

console.log('[PASS] verify-write-back.cjs: blind-ballot.html + write-back.html verified (ALL=8.916T, Belindo-cut=6.687T, FILM=2.663T [50/63], grammar cross-examiner PASS).');
