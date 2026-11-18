#!/usr/bin/env node
'use strict';

/**
 * Aggregator & Integrity Verifier for Committed Human Blind Ballots (C13 / CL-14)
 * Scans dh2027-abominable-house/ballots/*.jsonl, verifies SHA-256 signatures,
 * and computes exact two-sided binomial p-values (null p = 0.5) per trial.
 * Never fabricates synthetic human responses: reports 0 honestly when empty.
 */

const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const BALLOTS_DIR = path.join(__dirname, 'ballots');
if (!fs.existsSync(BALLOTS_DIR)) fs.mkdirSync(BALLOTS_DIR, { recursive: true });

const files = fs.readdirSync(BALLOTS_DIR).filter(f => f.endsWith('.jsonl')).sort();

function binomPValueTwoSided(k, n) {
  if (n === 0) return 1.0;
  function logChoose(n0, k0) {
    let s = 0;
    for (let i = 1; i <= k0; i++) s += Math.log(n0 - k0 + i) - Math.log(i);
    return s;
  }
  const ln2 = Math.LN2;
  const pObs = Math.exp(logChoose(n, k) - n * ln2);
  let pSum = 0;
  for (let x = 0; x <= n; x++) {
    const px = Math.exp(logChoose(n, x) - n * ln2);
    if (px <= pObs + 1e-12) pSum += px;
  }
  return Math.min(1.0, pSum);
}

if (files.length === 0) {
  console.log('========================================================================');
  console.log('BLIND SPECTATOR BALLOT LEDGER (C13 / CL-14)');
  console.log('========================================================================');
  console.log('Committed human ballot files in ballots/: 0');
  console.log('Status: OPEN_PROTOCOL_READY (0 human ballots — zero synthetic claims)');
  console.log('To collect ballots: open dh2027-abominable-house/blind-ballot.html,');
  console.log('complete the 3 caption-free trials, save ballot-*.jsonl into ballots/,');
  console.log('and re-run: node dh2027-abominable-house/aggregate-ballots.cjs');
  console.log('========================================================================');
  process.exit(0);
}

const stats = new Map();
let totalBallots = 0;
let invalidSignatures = 0;

for (const fname of files) {
  const lines = fs.readFileSync(path.join(BALLOTS_DIR, fname), 'utf8').split('\n').filter(Boolean);
  for (const line of lines) {
    const rec = JSON.parse(line);
    const { sha256, ...unsigned } = rec;
    const expected = crypto.createHash('sha256').update(JSON.stringify(unsigned)).digest('hex');
    if (sha256 !== expected) {
      invalidSignatures++;
      console.error(`[TAMPER/HASH MISMATCH] ${fname}: expected ${expected}, got ${sha256}`);
      continue;
    }
    totalBallots++;
    for (const t of rec.trials || []) {
      const cur = stats.get(t.id) || { n: 0, decided: 0, correct: 0, abstained: 0 };
      cur.n++;
      if (t.choice === 'indistinguishable') cur.abstained++;
      else {
        cur.decided++;
        if (t.correct) cur.correct++;
      }
      stats.set(t.id, cur);
    }
  }
}

console.log(`Verified human ballots: ${totalBallots} (invalid signatures: ${invalidSignatures})`);
for (const [tid, s] of stats.entries()) {
  const p = binomPValueTwoSided(s.correct, s.decided);
  const acc = s.decided ? ((100 * s.correct) / s.decided).toFixed(1) + '%' : 'N/A';
  console.log(`  - ${tid}: ${s.correct}/${s.decided} decided correct (${acc}, abstained=${s.abstained}, two-sided p=${p.toFixed(4)})`);
}
process.exit(invalidSignatures > 0 ? 1 : 0);
