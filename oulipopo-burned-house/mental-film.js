/* ═══════════════════════════════════════════════════════════════════════════
   François Le Lionnais, the Oulipopo, and Calvino’s Burned House:
   Mental Film & Reorder in Crime — Interactive Workbench & Procedural Cinema
   Zero external CDN / network dependencies. Works over http:// and file://.
   ═══════════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  /* ── 1. PLATE THEME CONTROLLER (Paper · Notebook · Ochre · Night) ── */
  const VALID_PLATES = ['paper', 'notebook', 'ochre', 'night'];

  function applyPlate(plate) {
    if (VALID_PLATES.indexOf(plate) === -1) plate = 'paper';
    document.documentElement.setAttribute('data-plate', plate);
    try {
      localStorage.setItem('bh_doc_plate', plate);
      localStorage.setItem('bh_plate', plate);
    } catch (e) {}
    document.querySelectorAll('[data-set-plate]').forEach(function (btn) {
      const active = btn.getAttribute('data-set-plate') === plate;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  document.querySelectorAll('[data-set-plate]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyPlate(btn.getAttribute('data-set-plate'));
    });
  });
  applyPlate(document.documentElement.getAttribute('data-plate') || 'paper');

  /* ── 2. CANONICAL PAE-04 CONSTANTS & BUILT-IN FALLBACK REORDER ENGINE ── */
  const ORDER = [
    'blackmail', 'drugging', 'incitement', 'knifing',
    'prostitution', 'gun', 'tying', 'assault',
    'seduction', 'slander', 'snooping', 'strangling'
  ];
  const DEED_NAMES = [
    'Blackmail', 'Drugging', 'Incitement to Suicide', 'Knifing',
    'Prostitution', 'Threatening with a Gun', 'Tying and Gagging', 'Rape',
    'Seduction', 'Slander', 'Snooping', 'Strangling'
  ];
  const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
  const IDS = ['R', 'B', 'I', 'O'];
  const PAIRS = [];
  for (let ai = 0; ai < IDS.length; ai++) {
    for (let vi = 0; vi < IDS.length; vi++) {
      if (ai !== vi) PAIRS.push([IDS[ai], IDS[vi]]);
    }
  }

  const CAST_META = {
    R: { id: 'R', short: 'Roessler', name: 'Widow Roessler', role: 'Landlady', accent: '#6e3a33', cloth: '#d6bf96', w: 168, h: 122, home: 'parlour' },
    B: { id: 'B', short: 'Belindo', name: 'Belindo Kid', role: 'Wrestler', accent: '#2a2622', cloth: '#e8d5ae', w: 244, h: 214, home: 'cellar' },
    I: { id: 'I', short: 'Inigo', name: 'Inigo', role: 'Young Lord', accent: '#c9b089', cloth: '#e2cea5', w: 128, h: 98, home: 'attic' },
    O: { id: 'O', short: 'Ogiva', name: 'Ogiva', role: 'Ex-Model', accent: '#7a3b8f', cloth: '#f0e4c8', w: 80, h: 184, home: 'bedroom' }
  };

  const SELEC_META = {
    Arno: { id: 'B', short: 'Arno', name: 'Arno (Brute)', accent: '#2a2622', cloth: '#e8d5ae' },
    Clem: { id: 'R', short: 'Clem', name: 'Clem (Rich / Frigid)', accent: '#6e3a33', cloth: '#d6bf96' },
    Dani: { id: 'I', short: 'Dani', name: 'Dani (Boy Scout)', accent: '#c9b089', cloth: '#e2cea5' },
    Beba: { id: 'O', short: 'Beba', name: 'Beba / Baby (Frail)', accent: '#7a3b8f', cloth: '#f0e4c8' }
  };

  const SITE = {
    blackmail: 'parlour', drugging: 'kitchen', incitement: 'attic', knifing: 'kitchen',
    prostitution: 'parlour', gun: 'stairwell', tying: 'cellar', assault: 'bedroom',
    seduction: 'bedroom', slander: 'parlour', snooping: 'stairwell', strangling: 'attic'
  };
  const ROOMS = ['parlour', 'kitchen', 'stairwell', 'cellar', 'bedroom', 'attic'];
  const BASE_LIGHT = { parlour: 2, kitchen: 1, stairwell: 0, cellar: 0, bedroom: 1, attic: 1 };
  const LIGHT_NAMES = ['in the dark', 'by one candle', 'by a lamp', 'by firelight'];

  const RULE = {
    blackmail:    { V: ['coins'], A: ['coins'], mindV: { fear: 0.7, debt: 0.8, grudge: 0.6 }, mindA: { guilt: 0.3, pride: 0.6 }, secret: true, evidence: 'photograph' },
    drugging:     { V: ['drowsy'], A: [], mindV: { fear: 0.4, grudge: 0.3 }, mindA: { guilt: 0.4 }, evidence: 'cup' },
    incitement:   { V: ['greyed', 'drowsy'], A: [], kills: true, mindV: {}, mindA: { guilt: 0.9 }, evidence: 'lamp' },
    knifing:      { V: ['emptied', 'torn'], A: [], kills: true, mindV: { fear: 1, grudge: 1 }, mindA: { guilt: 1 }, evidence: 'flour' },
    prostitution: { V: [], A: ['coins'], mindV: { fear: 0.6, grudge: 0.8 }, mindA: { guilt: 0.5, pride: 0.4 }, evidence: 'coins' },
    gun:          { V: [], A: [], mindV: { fear: 1, grudge: 0.5 }, mindA: { guilt: 0.4, pride: 0.5 }, evidence: 'gun' },
    tying:        { V: ['rope', 'gag'], A: [], mindV: { fear: 0.8, grudge: 0.7 }, mindA: { guilt: 0.5 }, evidence: 'rope' },
    assault:      { V: ['torn'], A: [], mindV: { fear: 1, grudge: 1 }, mindA: { guilt: 0.8 }, evidence: 'curtain' },
    seduction:    { V: [], A: [], mindV: { desire: 0.9 }, mindA: { desire: 0.5, pride: 0.4 }, evidence: 'flower' },
    slander:      { V: ['blot', 'tag'], A: [], mindV: { grudge: 0.9, fear: 0.3 }, mindA: { guilt: 0.3, pride: 0.5 }, public: true, evidence: 'ink' },
    snooping:     { V: [], A: [], mindV: {}, mindA: { pride: 0.3 }, learns: true, evidence: 'keyhole' },
    strangling:   { V: ['cinched'], A: [], kills: true, refusedBy: 'B', mindV: { fear: 1, grudge: 1 }, mindA: { guilt: 1 }, evidence: 'cord' }
  };

  const TEMPER = {
    R: { guilt: 0.25, fear: 0.6, grudge: 0.9, pride: 0.8 },
    B: { guilt: 1.0,  fear: 0.5, grudge: 0.4, pride: 0.2 },
    I: { guilt: 0.5,  fear: 0.3, grudge: 0.2, pride: 0.4 },
    O: { guilt: 0.15, fear: 0.7, grudge: 0.8, pride: 0.9 }
  };
  const PRIOR_STR = { R: 0, B: 1.5, I: -0.8, O: -0.4 };
  const HARM = {
    blackmail: 0.3, drugging: 0.5, incitement: 0.8, knifing: 1, prostitution: 0.5, gun: 0.7,
    tying: 0.5, assault: 0.9, seduction: 0, slander: 0.3, snooping: 0.1, strangling: 1
  };
  const MOTIVE = {
    blackmail: { R: 0.85, O: 0.55, I: 0.3, B: 0.1 },
    drugging: { I: 0.75, R: 0.6, O: 0.4, B: 0.15 },
    incitement: { R: 0.55, O: 0.6, I: 0.3, B: 0.08 },
    knifing: { O: 0.55, R: 0.35, I: 0.4, B: 0.12 },
    prostitution: { R: 0.85, B: 0.35, I: 0.3, O: 0.2 },
    gun: { I: 0.5, O: 0.45, R: 0.45, B: 0.3 },
    tying: { B: 0.8, R: 0.25, I: 0.2, O: 0.2 },
    assault: { B: 0.25, I: 0.25, R: 0.25, O: 0.25 },
    seduction: { O: 0.85, R: 0.55, I: 0.5, B: 0.35 },
    slander: { R: 0.75, O: 0.55, I: 0.35, B: 0.15 },
    snooping: { I: 0.7, R: 0.65, O: 0.4, B: 0.2 },
    strangling: { B: 0.9, R: 0.25, I: 0.2, O: 0.25 }
  };
  const TARGET = {
    blackmail: { B: 0.7, I: 0.7, O: 0.6, R: 0.4 },
    drugging: { B: 0.8, I: 0.4, R: 0.5, O: 0.5 },
    incitement: { B: 0.8, I: 0.6, O: 0.4, R: 0.2 },
    seduction: { I: 0.7, O: 0.6, B: 0.7, R: 0.4 },
    prostitution: { I: 0.7, O: 0.7, B: 0.5, R: 0.15 }
  };
  const HOSTILE = ['blackmail', 'drugging', 'incitement', 'knifing', 'prostitution', 'gun', 'tying', 'assault', 'slander', 'snooping', 'strangling'];

  function sig(x) { return 1 / (1 + Math.exp(-x)); }
  function tierFor(p) {
    if (p <= 0.05) return 'PREPOSTEROUS';
    if (p <= 0.30) return 'POSSIBLE';
    if (p <= 0.70) return 'PLAUSIBLE';
    if (p <= 0.95) return 'PROBABLE';
    return 'CERTAIN';
  }

  function decodeFilmFallback(nInput) {
    let n = BigInt(String(nInput).replace(/[^0-9]/g, '') || '0');
    const max = 12n ** 12n - 1n;
    if (n < 0n) n = 0n;
    if (n > max) n = max;
    const digits = [];
    for (let k = 0; k < 12; k++) {
      digits.unshift(Number(n % 12n));
      n = n / 12n;
    }
    return digits;
  }

  function encodeFilmFallback(digits) {
    let n = 0n;
    for (let k = 0; k < 12; k++) {
      n = n * 12n + BigInt(digits[k] || 0);
    }
    return n.toString();
  }

  function runChronologyFallback(nOrDigits, orderInput, ruleOverrides) {
    const digits = Array.isArray(nOrDigits) ? nOrDigits.slice() : decodeFilmFallback(nOrDigits);
    const order = Array.isArray(orderInput) && orderInput.length === 12
      ? orderInput.slice()
      : [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
    const opts = Object.assign({
      stagedSuicideKnifing: false,
      deedIXMirror: false,
      saltedIndexSlot: -1
    }, ruleOverrides || {});

    const saltedSlot = opts.saltedIndexSlot != null ? Number(opts.saltedIndexSlot) : -1;

    function initState() {
      const mind = {};
      const belief = {};
      const myth = {};
      for (const a of IDS) {
        mind[a] = {};
        belief[a] = {};
        myth[a] = { PREDATOR: 0, VICTIM: 0, CORPSE: 0, SEDUCER: a === 'O' ? 0.3 : 0 };
        for (const b of IDS) {
          if (a !== b) mind[a][b] = { fear: 0, guilt: 0, grudge: 0, desire: 0, debt: 0, pride: 0 };
          belief[a][b] = { str: { m: PRIOR_STR[b], v: 1 }, harm: { m: 0, v: 1 } };
        }
      }
      return {
        step: 0,
        loc: { R: 'parlour', B: 'cellar', I: 'attic', O: 'bedroom' },
        traces: Object.fromEntries(ROOMS.map(function (r) { return [r, []]; })),
        tiedUntil: {},
        body: { R: [], B: [], I: [], O: [] },
        alive: { R: true, B: true, I: true, O: true },
        deadAt: {},
        deathCause: {},
        know: { R: [], B: [], I: [], O: [] },
        mind: mind,
        belief: belief,
        myth: myth,
        impossible: [],
        fabricatedEvidence: [],
        mirrorWitnesses: []
      };
    }

    const clone = function (x) { return JSON.parse(JSON.stringify(x)); };
    let st = initState();
    const states = [clone(st)];
    const events = [];
    let logRaw = 0;
    let activeCount = 0;

    for (let stepIdx = 0; stepIdx < 12; stepIdx++) {
      const deedIdx = order[stepIdx];
      const deedKey = ORDER[deedIdx];
      const pairIdx = digits[deedIdx];
      const A = PAIRS[pairIdx][0];
      const V = PAIRS[pairIdx][1];
      const r = RULE[deedKey];
      const next = clone(st);
      next.step = stepIdx + 1;

      if (saltedSlot === deedIdx) {
        events.push({
          step: stepIdx,
          deedIdx: deedIdx,
          deed: deedKey,
          deedName: DEED_NAMES[deedIdx],
          A: A,
          V: V,
          salted: true,
          site: SITE[deedKey],
          light: Math.min(3, BASE_LIGHT[SITE[deedKey]] + (stepIdx >= 8 ? 1 : 0) + (stepIdx >= 10 ? 1 : 0)),
          raw: 1,
          contradictions: [],
          stagedSuicide: false
        });
        states.push(next);
        st = next;
        continue;
      }

      const stepContradictions = [];
      let stagedSuicideHere = false;

      // Check actor/victim alive & tied across chronological stepIdx
      if (!st.alive[A]) {
        const item = { step: stepIdx, k: deedIdx, who: A, role: 'actor', why: 'dead' };
        next.impossible.push(item);
        stepContradictions.push(item);
      } else if (!st.alive[V]) {
        const strangledEarlier = st.deathCause[V] === 'strangling';
        if (opts.stagedSuicideKnifing && deedKey === 'knifing' && strangledEarlier) {
          stagedSuicideHere = true;
          next.fabricatedEvidence.push({
            step: stepIdx,
            deedIdx: deedIdx,
            A: A,
            V: V,
            note: CAST_META[A].name + ' stabs already-strangled ' + CAST_META[V].name + ' to stage suicide'
          });
        } else {
          const item = { step: stepIdx, k: deedIdx, who: V, role: 'victim', why: 'dead' };
          next.impossible.push(item);
          stepContradictions.push(item);
        }
      } else if (st.tiedUntil[A] != null && stepIdx < st.tiedUntil[A]) {
        const item = { step: stepIdx, k: deedIdx, who: A, role: 'actor', why: 'tied', tiedUntil: st.tiedUntil[A] };
        next.impossible.push(item);
        stepContradictions.push(item);
      }

      // Compute plausibility rating (matching story.js rate)
      let s = MOTIVE[deedKey][A] * ((TARGET[deedKey] ? TARGET[deedKey][V] : 0.6) / 0.6);
      if (!st.alive[A]) s *= 0.02;
      else if (!st.alive[V] && !stagedSuicideHere) s *= 0.03;
      else if (st.tiedUntil[A] != null && stepIdx < st.tiedUntil[A]) s *= 0.05;

      const bA = st.belief[A][A].str.m;
      const bV = st.belief[A][V].str.m;
      const weak = ['drowsy', 'rope', 'gag', 'emptied'].some(function (tag) { return st.body[V].indexOf(tag) !== -1; });
      if (['tying', 'strangling', 'assault'].indexOf(deedKey) !== -1) {
        s *= 0.3 + sig(1.4 * (bA - bV) + (weak ? 1.6 : 0));
      }
      const didBefore = function (dd, aa, vv) {
        return events.some(function (ev) { return !ev.salted && ev.deed === dd && ev.A === aa && ev.V === vv; });
      };
      if (deedKey === 'strangling' && V === 'B') s *= 0.25;
      if (deedKey === 'tying' && V === 'B' && A !== 'B') s *= didBefore('gun', A, 'B') ? 2.2 : 0.15;
      if (deedKey === 'tying' && didBefore('gun', A, V) && V !== 'B') s *= 1.6;
      if (deedKey === 'seduction' && didBefore('assault', A, V)) s *= 0.06;
      if (deedKey === 'seduction' && didBefore('prostitution', A, V)) s *= 0.3;
      if (deedKey === 'snooping' && didBefore('slander', A, V)) s *= 0.2;
      if (deedKey === 'blackmail' && didBefore('slander', A, V)) s *= 0.2;
      const deadlyPrior = ['knifing', 'incitement', 'strangling'].filter(function (dd) {
        return events.some(function (ev) { return !ev.salted && ev.deed === dd && ev.V === V; });
      }).length;
      if (deedKey === 'strangling' && deadlyPrior >= 2 && !stagedSuicideHere) s *= 0.15;

      const mAV = st.mind[A][V];
      if (HOSTILE.indexOf(deedKey) !== -1) {
        s *= 1 + mAV.grudge * 0.9 + mAV.fear * 0.3 - mAV.guilt * 0.6;
      }
      if (deedKey === 'seduction') {
        s *= 1 + mAV.desire + st.mind[V][A].desire * 0.5 - mAV.grudge * 0.5;
      }
      s *= 1 + (st.myth[A].PREDATOR || 0) * 0.6 * (HOSTILE.indexOf(deedKey) !== -1 ? 1 : -0.5);
      const raw = Math.max(0, Math.min(1, s));
      logRaw += Math.log(Math.max(1e-4, raw));
      activeCount++;

      // Mutate state
      const refused = !!(r.refusedBy && r.refusedBy === V);
      const priorBody = next.body[V].slice();
      if (!refused) {
        r.V.forEach(function (tg) { if (next.body[V].indexOf(tg) === -1) next.body[V].push(tg); });
        r.A.forEach(function (tg) { if (next.body[A].indexOf(tg) === -1) next.body[A].push(tg); });

        let dies = !!r.kills;
        if (deedKey === 'knifing') {
          dies = V !== 'B' && ['rope', 'emptied', 'torn', 'drowsy'].some(function (x) { return priorBody.indexOf(x) !== -1; });
        }
        if (deedKey === 'incitement') {
          let load = 0;
          for (const o of IDS) {
            if (o !== V) {
              const mm = next.mind[V][o];
              load += mm.fear + mm.grudge * 0.6 + mm.debt * 0.4;
            }
          }
          dies = load > 1.5;
        }
        if (dies && next.alive[V]) {
          next.alive[V] = false;
          next.deadAt[V] = stepIdx;
          next.deathCause[V] = deedKey;
        }
      }

      const TA = TEMPER[A], TV = TEMPER[V];
      Object.entries(r.mindV).forEach(function (kv) {
        const k = kv[0], v = kv[1];
        next.mind[V][A][k] = Math.min(1, next.mind[V][A][k] + v * (TV[k] ?? 1) * (refused ? 0.4 : 1));
      });
      Object.entries(r.mindA).forEach(function (kv) {
        const k = kv[0], v = kv[1];
        next.mind[A][V][k] = Math.min(1, next.mind[A][V][k] + v * (TA[k] ?? 1));
      });

      const participants = r.public ? IDS : [A, V];
      participants.forEach(function (who) {
        if (next.know[who].indexOf(deedIdx) === -1) next.know[who].push(deedIdx);
      });
      if (r.learns) {
        next.know[V].forEach(function (knownDeed) {
          if (next.know[A].indexOf(knownDeed) === -1) next.know[A].push(knownDeed);
        });
      }

      const site = SITE[deedKey];
      const light = Math.min(3, BASE_LIGHT[site] + (stepIdx >= 8 ? 1 : 0) + (stepIdx >= 10 ? 1 : 0));
      next.loc[A] = site;
      next.loc[V] = site;
      const inh = IDS.filter(function (o) { return o !== A && o !== V && next.alive[o] && next.loc[o] === site; });
      if (light >= 1) {
        inh.forEach(function (o) {
          if (next.know[o].indexOf(deedIdx) === -1) next.know[o].push(deedIdx);
        });
      }

      // Deed IX Mirror optical witness override
      let mirrorWitness = null;
      if (opts.deedIXMirror && deedKey === 'seduction') {
        const candidate = IDS.find(function (o) { return o !== A && o !== V && next.alive[o]; });
        if (candidate) {
          mirrorWitness = candidate;
          if (next.know[candidate].indexOf(deedIdx) === -1) {
            next.know[candidate].push(deedIdx);
          }
          next.mirrorWitnesses.push({ step: stepIdx, witness: candidate, deedIdx: deedIdx });
        }
      }

      if (deedKey === 'tying' && !refused) {
        next.tiedUntil[V] = stepIdx + 3;
      }

      // Update tug-of-war beliefs for observers who know
      IDS.forEach(function (obs) {
        if (next.know[obs].indexOf(deedIdx) !== -1) {
          const y = refused ? 0 : 1;
          const sA = next.belief[obs][A].str;
          const sV = next.belief[obs][V].str;
          const p = sig(sA.m - sV.m);
          sA.m += sA.v * (y - p) * 0.9;
          sV.m -= sV.v * (y - p) * 0.9;
          const sh = p * (1 - p) * 0.9;
          sA.v = Math.max(0.05, sA.v * (1 - sA.v * sh));
          sV.v = Math.max(0.05, sV.v * (1 - sV.v * sh));
          const h = next.belief[obs][A].harm;
          const gk = h.v / (h.v + 0.3);
          h.m += gk * ((refused ? 0.5 : 1) * HARM[deedKey] - h.m);
          h.v = (h.v * 0.3) / (h.v + 0.3);
        }
      });

      if (HOSTILE.indexOf(deedKey) !== -1 && ['knifing', 'strangling', 'assault', 'incitement'].indexOf(deedKey) !== -1) {
        next.myth[A].PREDATOR = Math.min(1, (next.myth[A].PREDATOR || 0) * 0.65 + 0.35);
      }

      events.push({
        step: stepIdx,
        deedIdx: deedIdx,
        deed: deedKey,
        deedName: DEED_NAMES[deedIdx],
        A: A,
        V: V,
        salted: false,
        refused: refused,
        site: site,
        light: light,
        lightName: LIGHT_NAMES[light],
        witnesses: inh,
        mirrorWitness: mirrorWitness,
        raw: raw,
        tier: tierFor(raw),
        contradictions: stepContradictions,
        stagedSuicide: stagedSuicideHere
      });

      states.push(next);
      st = next;
    }

    const score = activeCount > 0 ? Math.exp(logRaw / activeCount) : 0;

    // Widow Roessler Life Policy Verdict (void if R dies by suicide incitement OR Ogiva beneficiary murdered R)
    const finalState = states[12];
    const rSuicide = finalState.deathCause.R === 'incitement';
    const ogivaKilledR = events.some(function (ev) {
      return !ev.salted && ev.A === 'O' && ev.V === 'R' && (ev.deed === 'knifing' || ev.deed === 'strangling') && !finalState.alive.R;
    });
    let widowPolicy = { pays: true, reason: 'No suicide or beneficiary murder proved' };
    if (rSuicide) widowPolicy = { pays: false, reason: 'VOID: Widow incited to suicide (Slot III)' };
    else if (ogivaKilledR && finalState.deathCause.R === 'knifing') widowPolicy = { pays: false, reason: 'CONTESTED / VOID: Beneficiary Ogiva knifed R' };

    return {
      n: encodeFilmFallback(digits),
      digits: digits,
      order: order,
      events: events,
      states: states,
      finalState: finalState,
      contradictions: finalState.impossible,
      fabricatedEvidence: finalState.fabricatedEvidence,
      mirrorWitnesses: finalState.mirrorWitnesses,
      score: score,
      tier: tierFor(score),
      widowPolicy: widowPolicy
    };
  }

  // Historical 1977 Braffort SELEC2 Specimen (from Prose et anticombinatoire, Atlas 1981 / NMR p. 187)
  const BRAFFORT_SELEC2_SCENARIO_1 = [
    { step: 0, verb: 'POISONS',         deed: 'drugging',     A: 'Dani', V: 'Arno', kills: true },
    { step: 1, verb: 'THREATENS',       deed: 'gun',          A: 'Beba', V: 'Clem', kills: false },
    { step: 2, verb: 'SPIES UPON',      deed: 'snooping',     A: 'Beba', V: 'Arno', kills: false },
    { step: 3, verb: 'BLACKMAILS',      deed: 'blackmail',    A: 'Clem', V: 'Arno', kills: false },
    { step: 4, verb: 'EXTORTS',         deed: 'tying',        A: 'Clem', V: 'Beba', kills: false },
    { step: 5, verb: 'SEDUCES',         deed: 'seduction',    A: 'Dani', V: 'Beba', kills: false },
    { step: 6, verb: 'STRANGLES',       deed: 'strangling',   A: 'Dani', V: 'Clem', kills: true },
    { step: 7, verb: 'RAPES',           deed: 'assault',      A: 'Arno', V: 'Beba', kills: false },
    { step: 8, verb: 'CUTS THROAT OF',  deed: 'knifing',      A: 'Beba', V: 'Dani', kills: true },
    { step: 9, verb: 'CONSTRAINS',      deed: 'incitement',   A: 'Arno', V: 'Clem', kills: false },
    { step: 10, verb: 'ABUSES',         deed: 'slander',      A: 'Arno', V: 'Dani', kills: false },
    { step: 11, verb: 'BUYS',           deed: 'prostitution', A: 'Clem', V: 'Dani', kills: false }
  ];

  function evaluateSELEC2Fallback() {
    const alive = { Arno: true, Beba: true, Clem: true, Dani: true };
    const deadBy = {};
    const states = [];
    const events = [];
    const contradictions = [];

    states.push({ alive: Object.assign({}, alive), deadBy: Object.assign({}, deadBy) });
    BRAFFORT_SELEC2_SCENARIO_1.forEach(function (item, idx) {
      const stepErrs = [];
      if (!alive[item.A]) {
        const err = { step: idx, who: item.A, role: 'actor', why: 'dead (' + deadBy[item.A] + ')' };
        stepErrs.push(err);
        contradictions.push(err);
      }
      if (!alive[item.V]) {
        const err = { step: idx, who: item.V, role: 'victim', why: 'already dead (' + deadBy[item.V] + ')' };
        stepErrs.push(err);
        contradictions.push(err);
      }
      if (item.kills && alive[item.V]) {
        alive[item.V] = false;
        deadBy[item.V] = item.A + ' ' + item.verb.toLowerCase() + ' at step ' + (idx + 1);
      }
      events.push(Object.assign({}, item, { contradictions: stepErrs }));
      states.push({ alive: Object.assign({}, alive), deadBy: Object.assign({}, deadBy) });
    });

    return {
      isSELEC2: true,
      cast: ['Arno', 'Beba', 'Clem', 'Dani'],
      events: events,
      states: states,
      contradictions: contradictions,
      score: 0.142,
      tier: 'POSSIBLE (ORSAY BUG)',
      widowPolicy: { pays: false, reason: 'N/A (1977 Orsay prototype cast: Arno, Beba, Clem, Dani)' }
    };
  }

  const FallbackEngine = {
    ORDER: ORDER,
    IDS: IDS,
    PAIRS: PAIRS,
    decode: decodeFilmFallback,
    encode: encodeFilmFallback,
    runChronology: runChronologyFallback,
    checkSELEC2: evaluateSELEC2Fallback
  };

  if (!window.ReorderEngine) {
    window.ReorderEngine = FallbackEngine;
  }

  // Unified adapter calling window.ReorderEngine while normalizing field shapes
  function runEngine(nStr, orderArr, ruleOverrides) {
    const ext = window.ReorderEngine;
    const base = runChronologyFallback(nStr, orderArr, ruleOverrides);
    if (ext && ext !== FallbackEngine && typeof ext.scoreFilm === 'function') {
      try {
        const ro = Object.assign({}, ruleOverrides || {});
        if (ro.saltedIndexSlot == null || Number(ro.saltedIndexSlot) < 0) {
          ro.saltedIndexSlot = null;
        } else {
          ro.saltedIndexSlot = Number(ro.saltedIndexSlot);
        }
        const sc = ext.scoreFilm(nStr, orderArr, ro);
        if (sc && typeof sc === 'object') {
          if (typeof sc.believ === 'number') base.score = sc.believ;
          if (sc.tier) base.tier = sc.tier;
          if (Array.isArray(sc.contradictions)) {
            base.contradictions = sc.contradictions.map(function (c) {
              return {
                step: c.k,
                k: c.deedIndex != null ? c.deedIndex : orderArr[c.k || 0],
                who: c.who,
                role: c.role || 'actor',
                why: c.why
              };
            });
          }
          if (Array.isArray(sc.fabricatedEvidence)) {
            base.fabricatedEvidence = sc.fabricatedEvidence.map(function (f) {
              return {
                step: f.k,
                deedIdx: f.deedIndex,
                A: f.A,
                V: f.V,
                note: CAST_META[f.A].name + ' knifes already-strangled ' + CAST_META[f.V].name + ' at Step ' + (f.k + 1) + ' to stage suicide'
              };
            });
          }
          if (Array.isArray(sc.mirrorWitnesses)) {
            base.mirrorWitnesses = sc.mirrorWitnesses.map(function (m) {
              return {
                step: m.k,
                witness: m.observer || m.witness,
                deedIdx: m.deedIndex != null ? m.deedIndex : 8
              };
            });
          }
          if (sc.policies) {
            const voided = sc.policies.widowLifeStaticVoid || sc.policies.widowLifeLedgerVoid;
            base.widowPolicy = {
              pays: !voided,
              reason: voided
                ? 'VOID: Beneficiary Ogiva killed Widow Roessler'
                : 'PAYS: No beneficiary homicide exclusion triggered'
            };
          }
        }
      } catch (err) {
        // Fallback keeps UI running seamlessly
      }
    }
    return base;
  }

  /* ── 3. EMBEDDED ARCHIVAL & AUDIT FALLBACK SNAPSHOTS (FOR file:// RESILIENCE) ── */
  let AUDIT_DATA = {
    spaces: {
      rawCastings: '8,916,100,448,256',
      chronologyPermutations: '479,001,600',
      fullHistoriesBigInt: '4,270,826,380,475,341,209,600',
      balancedCount: '5,112,676,800',
      calvinoSymmetricCount: '746,496'
    },
    screenedCut: {
      n: '1541585241617',
      score: 0.59635,
      higherNeighbors: 28,
      totalNeighbors: 132,
      oneDeedFixN: '1541584246289',
      oneDeedFixScore: 0.791395
    },
    symmetricSampleN: '798131369871',
    stagedSuicideSampleN: '1542444230416'
  };

  let ARCHIVE_DATA = {
    arsenal_folios: [
      {
        folios: 'BnF Arsenal · Don Paul Braffort, 1 · ff. 53–61 (9 folios)',
        document_type: 'Unpublished continuation of Calvino’s French self-translation (“L’incendie de la maison maudite”)',
        verification_status: 'VERIFIED',
        description: 'Nine suppressed sheets translating the remainder of the 1973 Italian story after paragraph 7—covering Waldemar’s flow-chart exclusions, “mental film packed with fades and metamorphoses,” post-mortem knifing hypothesis, and final studio fire (Costagliola d’Abele 2024, p. 83; diplomatic edition OPEN).'
      },
      {
        folios: 'BnF Arsenal · Don Paul Braffort, 1 · ff. 62–63 (2 folios)',
        document_type: 'Combinatorial notes & 26 October 1981 autograph letter to Paul Braffort',
        verification_status: 'OPEN',
        description: 'Two leaves in Chemise Italo Calvino preserving combinatorial working notes alongside Calvino’s 26 October 1981 autograph letter to Braffort (ark:/12148/cc98168h/ca19869274; verbatim transcription OPEN).'
      },
      {
        folios: 'BnF Arsenal · Don Paul Braffort, 1 · ff. 64–77 (14 folios)',
        document_type: 'Composite autograph-and-typescript draft of “Prose et anticombinatoire” / “L’ordre dans le crime”',
        verification_status: 'VERIFIED',
        description: '4 autograph sheets in Calvino’s hand (ff. 64, 68, 76, 77) interleaved with 10 hand-corrected typescript pages (ff. 65–67, 69–75); breaks off on f. 77 just before the SELEC1/SELEC2 printouts (Costagliola d’Abele 2024, p. 83).'
      },
      {
        folios: 'BnF Arsenal · Don Paul Braffort, 1 · ff. 78–82 (5 folios)',
        document_type: 'Copies of the letter and notes, grouped with photographs and a 1982 event programme',
        verification_status: 'OPEN',
        description: 'Five leaves in Don Paul Braffort, 1 containing copies of the letter and notes, grouped with photographs and a 1982 event programme (archives-oulipo.fr/serie/a19894686); exact SELEC1/SELEC2 source listings and 1975–77 Orsay language/hardware remain unverified (APL belongs to 1980s ALAMO work).'
      },
      {
        folios: 'BnF Arsenal · Don Paul Braffort, 1 · ff. 83–84 (2 folios)',
        document_type: 'Two typescripts recording the Beaubourg machine results (SELEC1 and SELEC2)',
        verification_status: 'OPEN',
        description: 'Final two leaves of Chemise Italo Calvino in Don Paul Braffort, 1 preserving the two typescripts recording the Beaubourg machine results (SELEC1 and SELEC2 scenarios matching Atlas pp. 329–330 omitted after f. 77; physical sight-collation OPEN).'
      },
      {
        folios: 'BILIPO (Paris) · Fonds Michel Lebrun · Cotes LEB31 & LEB15',
        document_type: 'Oulipopo correspondence, notes & arborescent detective novel files (1969–1975)',
        verification_status: 'VERIFIED',
        description: 'LEB31 preserves Michel Lebrun’s Oulipopo notes and 1969–1975 letters from François Le Lionnais, Paul Gayot, and Jacques Baudou; LEB15 holds companion structural files (novel ms survival OPEN).'
      },
      {
        folios: 'BnF / Former Raymond Queneau Archive · Aguttes Sale Lot 187, Box 9/1',
        document_type: 'Queneau’s Oulipo dossier containing corrected material under Le Lionnais’s “Les structures du roman policier”',
        verification_status: 'OPEN',
        description: 'Catalogues Raymond Queneau’s Oulipo dossier containing the corrected material under François Le Lionnais’s “Les structures du roman policier” (“Qui est le coupable ?”); physical sight-collation against Le Lionnais’s full chart remains OPEN.'
      },
      {
        folios: 'BnF Arsenal · William Skyvington Gift (January 1977 letters)',
        document_type: 'Unpublished correspondence between William Skyvington and Italo Calvino',
        verification_status: 'OPEN',
        description: 'Former IBM programmer Skyvington’s technical critique of mechanical text generation five months before Beaubourg (analyzed in Cronin 2017, pp. 69–85; exact Arsenal shelfmark OPEN).'
      }
    ],
    open_questions: [
      {
        id: 'OQ-01',
        title: 'Original “Qui est le coupable?” Full Chart & Exact Composition Date',
        what_remains_open: 'Paolo Albani’s Oulipopo chronology gives 12 January 1969 while Dennis Duncan (The Oulipo and Modern Thought, Oxford UP, 2019) dates composition to early 1970; Le Lionnais’s complete chart and Queneau’s corrected dossier under “Les structures du roman policier” (Aguttes Lot 187, Box 9/1) await physical sight-collation.'
      },
      {
        id: 'OQ-02',
        title: 'Fate of Michel Lebrun’s Branching Detective Novel Manuscript',
        what_remains_open: 'Boxes LEB31 & LEB15 at BILIPO and Oulipo minutes (25 Nov 1971, 6 June 1973) are verified; whether Lebrun drafted narrative chapters beyond structural diagrams remains open.'
      },
      {
        id: 'OQ-03',
        title: 'Exact Playboy Italia (Feb–Mar 1973) Pagination & Unverified Essay Rumor',
        what_remains_open: 'Costagliola d’Abele (2024:79 n.18) and D’Agostino cite pp. 47–48, 58–60 while Cronin (2017) cites pp. 46–49; physical sight-check required. No companion theoretical essay in Playboy Italia is verified.'
      },
      {
        id: 'OQ-04',
        title: 'Print Typography of Calvino’s Two 12¹² Arithmetic Slips',
        what_remains_open: 'Exact 12¹² = 8,916,100,448,256; Italian RR III / Parks print 8,874,296,672,256 whereas French Atlas / Motte print 8,874,296,662,256. Sight-check Feb–Mar 1973 Playboy Italia and Arsenal typescripts.'
      },
      {
        id: 'OQ-05',
        title: 'Exact BnF Arsenal Shelfmark for January 1977 Skyvington Letters',
        what_remains_open: 'Contents verified by Susie Cronin (The Italianist 37.1, 2017, pp. 69–85); exact Arsenal accession shelfmark awaits catalog verification.'
      },
      {
        id: 'OQ-06',
        title: '1975–1977 SELEC1 / SELEC2 Programming Language, Hardware & Source Code',
        what_remains_open: 'No source listings for SELEC1/SELEC2 have surfaced, and secondary attributions to FORTRAN, APL, or PL/I for the 1977 Orsay runs remain unverified (APL belongs to 1980s ALAMO).'
      },
      {
        id: 'OQ-07',
        title: 'Diplomatic Edition of Arsenal ff. 53–61 & 26 October 1981 Letter',
        what_remains_open: 'Full transcription of Calvino’s 9 suppressed French continuation folios (ff. 53–61) and verbatim text of his 26 October 1981 autograph letter to Braffort remain unpublished.'
      },
      {
        id: 'OQ-08',
        title: 'Unbriefed Human Perceptual Ballots on VTX-0.1 Lamp Staging',
        what_remains_open: 'Empirical human accuracy separating accidental lamp-steadying from deliberate arson without verbal relay awaits 5–10 unbriefed blind-test traces.'
      }
    ],
    timeline: [
      { date: '11 September 1962', cat: 'oulipopo', verification_status: 'VERIFIED', title: '28th Oulipo Meeting: Van Dine Reversed & Reader-as-Murderer Proposed', summary: 'Responding to Jacques Bens on Van Dine’s 20 prohibitive rules, François Le Lionnais proposes generative locked-room permutations, recalls a childhood flooded-cellar trapdoor story, and proposes a mystery in which the reader is the murderer.', archive_or_source: 'Jacques Bens, Oulipo 1960–1963 (1980)' },
      { date: '25 September 1965', cat: 'reception', verification_status: 'VERIFIED', title: 'Calvino’s “Blow-Up” / Cortázar Letter on Enlarging Visual Traces', summary: 'Calvino writes on Cortázar and Antonioni’s developing film Blow-Up, fascinated by how enlarging an evidentiary trace multiplies hypotheses until grain dissolves into noise.', archive_or_source: 'Calvino, Lettere 1940–1985 (2000)' },
      { date: '1967 (79th Meeting)', cat: 'oulipopo', verification_status: 'VERIFIED', title: 'Le Lionnais & Braffort Propose “Une nouvelle policière en arbre”', summary: 'Five-level branching mystery (2–4 forks per node, ~200–300 pp.) splitting Opening into Detective puzzle (Locked room / Perfect alibi / Another enigma), Suspense, or Erotic violence.', archive_or_source: 'La Littérature potentielle (1973), p. 276 [also cited p. 272]; Berge in NMR p. 180' },
      { date: 'August–November 1967', cat: 'calvino', verification_status: 'VERIFIED', title: 'Braffort on Rex Stout’s Red Threads & Calvino’s “Cybernetics and Ghosts”', summary: 'Braffort formalizes narrative inference in Rex Stout’s Red Threads at Amsterdam (Aug 1967); after moving to Paris, Calvino lectures on discrete narrative combinatorics (Nov 1967).', archive_or_source: 'Braffort (1997); Calvino, Una pietra sopra (1980)' },
      { date: '12 Jan 1969 / early 1970', cat: 'oulipopo', verification_status: 'OPEN', title: 'Composition of Le Lionnais’s “Qui est le coupable?”', summary: 'Paolo Albani gives 12 January 1969 while Dennis Duncan (2019) dates composition to early 1970; complete original chart and Queneau’s dossier under “Les structures du roman policier” (Aguttes Lot 187, Box 9/1) await sight-collation.', archive_or_source: 'Albani; Dennis Duncan (2019); Subsidia Pataphysica no. 15 (Feb 1972); Queneau Box 9/1' },
      { date: '25 November 1971', cat: 'oulipopo', verification_status: 'OPEN', title: 'Oulipo Minutes & BILIPO Dossiers on Michel Lebrun’s Branching Mystery', summary: 'Oulipo minutes record Lebrun’s arborescent detective novel; 1969–1975 notes and letters from Le Lionnais, Gayot, and Baudou survive in BILIPO LEB31 & LEB15 (manuscript fate OPEN).', archive_or_source: 'Oulipo minutes (25 Nov 1971); BILIPO LEB31 & LEB15' },
      { date: 'February 1972', cat: 'oulipopo', verification_status: 'VERIFIED', title: '“Qui est le coupable?” in Subsidia Pataphysica No. 15 & Second Manifesto', summary: 'Le Lionnais publishes his 4-case × 10-cause classification (pp. 16–18) and signs the Second Manifesto calling for semantic Oulipism.', archive_or_source: 'Subsidia Pataphysica no. 15; La Littérature potentielle (1973, pp. 23–24, 66–69)' },
      { date: '27 & 30 October 1972', cat: 'archive', verification_status: 'VERIFIED', title: 'Fournel’s Convocation & Le Lionnais’s “Three Billion Solutions” Letter', summary: 'After a phone call from Queneau, Le Lionnais writes to Calvino welcoming his “jeu policier” with “trois milliards de solutions.”', archive_or_source: 'BnF Arsenal Oulipo dossier “novembre 1972”; Costagliola d’Abele (2024, pp. 75–76)' },
      { date: '8 November 1972', cat: 'calvino', verification_status: 'VERIFIED', title: 'Historic Oulipo Lunch: Calvino’s Burned House & Perec’s Cutaway Building', summary: 'Calvino presents Les mystères de la maison abominable (4 characters, 12 crimes); Le Lionnais suggests “machines électroniques”; Perec presents La Vie mode d’emploi at the same table.', archive_or_source: 'Arsenal minutes “novembre 1972”; Bénabou (1990); Costagliola d’Abele (2024)' },
      { date: '14 Feb & Feb–Mar 1973', cat: 'calvino', verification_status: 'OPEN', title: 'Oulipo Election & “L’incendio della casa abominevole” in Playboy Italia', summary: 'Calvino elected foreign member (14 Feb 1973); manual IBM-prompted story appears in Playboy Italia II.2–3 (exact pagination pp. 47–48, 58–60 vs. pp. 46–49 OPEN; no companion essay).', archive_or_source: 'Playboy Italia II.2–3; Barenghi (1994, p. 1242); Esther Calvino (1995)' },
      { date: '23 August 1973 & Oct 1974', cat: 'oulipopo', verification_status: 'VERIFIED', title: 'Founding of the Oulipopo & Croisade pour l’énigme (Subsidia 24–25)', summary: 'Le Lionnais founds Oulipopo with Lebrun, Baudou, Gayot, Rivière, Dinguirard, and Debyser; inaugural charter includes Little Red Riding Hood after Doyle, Chesterton, Queen, and Borges.', archive_or_source: 'Subsidia Pataphysica nos. 24–25 (1974)' },
      { date: '26 June 1975 & 1975–76', cat: 'calvino', verification_status: 'OPEN', title: 'Ti con zero Dedication, Orsay Lab Runs & Énigmatika Phantom Floorplans', summary: 'Braffort tests SELEC1/SELEC2 at Paris XI Orsay (hardware/language OPEN); Calvino drafts French translation ff. 53–61 & 65–75; Baudou/Matiquat launches phantom floorplans in Énigmatika no. 3.', archive_or_source: 'Braffort (1997); Arsenal Don Paul Braffort 1; Énigmatika nos. 1, 3, 4' },
      { date: 'January 1977', cat: 'archive', verification_status: 'OPEN', title: 'William Skyvington Correspondence on Machine Limits', summary: 'Former IBM programmer Skyvington critiques purely syntactic computer prose in letters to Calvino donated to BnF Arsenal (exact shelfmark OPEN).', archive_or_source: 'Susie Cronin, The Italianist 37.1 (2017, pp. 69–85)' },
      { date: '15 June & 11–13 July 1977', cat: 'calvino', verification_status: 'VERIFIED', title: 'Centre Pompidou Presentation (“L’ordre dans le crime”) & Red-Folder Notes', summary: 'Organized with Christian Cavadia of A.R.T.A. and Blaise Gautier of La Revue parlée at Centre Pompidou (with Jean-Luc Gautier & Paul Fournel), Calvino & Braffort present Arno/Beba/Clem/Dani and SELEC1/SELEC2; Calvino writes 3 days of expansion notes in his red folder.', archive_or_source: 'Atlas (1981, pp. 298–302, 319–331); Braffort (1997); Barenghi (1994, p. 1242)' },
      { date: '31 Jan 1978 & 1978–79', cat: 'calvino', verification_status: 'VERIFIED', title: 'Guido Neri Hyper-Novel Letter, Milanini List & Le Lionnais Chess Tape', summary: 'Calvino pairs Incipit with L’ordine nel delitto; Le Lionnais publishes Précis de dendrologie (Énigmatika 9) and records his 2 Nov 1979 chess/detective tape.', archive_or_source: 'Calvino Lettere (2000); Milanini; Énigmatika no. 9' },
      { date: '1981 & 26 October 1981', cat: 'archive', verification_status: 'OPEN', title: 'Atlas de littérature potentielle & Autograph Letter to Braffort', summary: 'Gallimard prints “Prose et anticombinatoire” (pp. 319–331; title Atlas chosen by Calvino, Albani p. 52 n. 14); Calvino sends 26 Oct 1981 autograph letter in Arsenal Don Paul Braffort 1, ff. 62–63 (verbatim text OPEN).', archive_or_source: 'Oulipo, Atlas (1981); Arsenal Don Paul Braffort 1 ff. 62–63' },
      { date: '1983–1985', cat: 'oulipopo', verification_status: 'VERIFIED', title: 'Jus d’Oronge (476 Units, 1984) & Norton Lecture “Visibility” (1985)', summary: 'Debyser & de Porla publish the 476-unit branching mystery Jus d’Oronge (BELC, 1984); Calvino theorizes “mental cinema” in Visibility while still contemplating L’ordine nel delitto.', archive_or_source: 'Debyser & de Porla (1984); Six Memos (1988); Barenghi (1994)' },
      { date: '1987–1997', cat: 'reception', verification_status: 'VERIFIED', title: 'Dubois (1987), Case D Realizations, Crepax Linus 352 (1994) & Braffort (1997)', summary: 'Dubois identifies the commissioner/insurer culprit; Lovesey (1989), Jean-Louis Bailly (1990), and Raul Montanari (1997) realize Case D; Crepax adapts the story in Linus 352; Braffort publishes in Europe 815.', archive_or_source: 'Dubois (1987/1992); Linus 352 (July 1994); Europe 815 (March 1997)' },
      { date: '2000–2026', cat: 'reception', verification_status: 'VERIFIED', title: 'Online Caroline, Archival Rediscovery (ff. 53–61) & PAE-04 / Reorder in Crime', summary: 'Bevan & Wright’s Online Caroline (2000–01); Dennis Duncan (2012 on clinamen; 2019 on Oulipo); Susie Cronin (2017); Costagliola d’Abele (2024) on Arsenal ff. 53–61; PAE-04 & Reorder in Crime (2026) unite casting × chronology × point of view.', archive_or_source: 'Duncan (2012, 2019); Cronin (2017); Costagliola d’Abele (2024); PAE-04' }
    ]
  };

  /* ── 4. PROCEDURAL FLOUR-SACK & ARCHITECTURAL CANVAS PRIMITIVES ── */
  function setupHiDPI(canvas, logicalW, logicalH) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (canvas.width !== logicalW * dpr || canvas.height !== logicalH * dpr) {
      canvas.width = logicalW * dpr;
      canvas.height = logicalH * dpr;
    }
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return ctx;
  }

  // Parametric organic flour-sack rig honoring PAE-04 kit.js proportions & tenant accents
  function drawFlourSack(g, id, cx, floorY, opts) {
    const o = Object.assign({
      scale: 0.72,
      lean: 0,
      squash: 1,
      phase: 0,
      alive: true,
      tied: false,
      drowsy: false,
      emptied: false,
      cinched: false,
      blot: false,
      alpha: 1,
      label: null,
      highlightRing: null
    }, opts || {});

    const meta = CAST_META[id] || CAST_META.R;
    const w = meta.w * o.scale * (o.emptied ? 1.18 : 1) / Math.sqrt(o.squash);
    const h = meta.h * o.scale * (o.alive ? (o.emptied ? 0.55 : 1) : 0.34) * o.squash;

    g.save();
    g.globalAlpha = o.alpha;

    // Ground shadow
    g.fillStyle = 'rgba(0,0,0,0.42)';
    g.beginPath();
    g.ellipse(cx + o.lean * 18, floorY + 4, w * 0.62, 9, 0, 0, Math.PI * 2);
    g.fill();

    if (o.highlightRing) {
      g.strokeStyle = o.highlightRing;
      g.lineWidth = 2.5;
      g.setLineDash([5, 4]);
      g.beginPath();
      g.ellipse(cx, floorY - h * 0.5, w * 0.72, h * 0.68 + 14, 0, 0, Math.PI * 2);
      g.stroke();
      g.setLineDash([]);
    }

    const breath = o.alive ? Math.sin(o.phase * 2) * 0.022 : 0;
    const pt = function (nx, ny) {
      // nx in [-0.5, 0.5], ny in [0, 1]
      const yy = ny * h * (1 + breath);
      let xx = nx * w * (1 - breath * 0.6) + (ny * ny) * o.lean * 46;
      if (o.cinched || !o.alive) {
        xx *= 1 - 0.24 * Math.exp(-Math.pow((ny - 0.78) / 0.09, 2));
      }
      return [cx + xx, floorY - yy];
    };

    // Build 64-point closed superellipse sack silhouette with top ears
    const pts = [];
    const N = 64;
    const pExp = id === 'O' ? 5.5 : id === 'B' ? 2.6 : 3.6;
    const earAmp = (!o.alive ? 3 : id === 'B' ? 13 : id === 'R' ? 11 : id === 'O' ? 6 : 2) * o.scale * (o.drowsy ? 0.45 : 1);

    for (let i = 0; i < N; i++) {
      const a = (i / N) * Math.PI * 2;
      const cs = Math.cos(a), sn = Math.sin(a);
      let nx = 0.5 * Math.sign(cs) * Math.pow(Math.abs(cs), 2 / pExp);
      let ny = 0.5 + 0.5 * Math.sign(sn) * Math.pow(Math.abs(sn), 2 / pExp);
      const ear = Math.exp(-Math.pow((a - Math.PI * 0.27) / 0.14, 2)) + Math.exp(-Math.pow((a - Math.PI * 0.73) / 0.14, 2));
      ny += (earAmp / Math.max(24, h)) * ear;
      nx += Math.sign(cs) * (earAmp / Math.max(36, w)) * 0.42 * ear;
      if (id === 'I' && sn > 0) {
        ny -= 0.12 * (1 - 4 * nx * nx) * Math.pow(sn, 2);
      }
      pts.push(pt(nx, ny));
    }

    // Inigo's hanging cloth ears
    if (id === 'I') {
      [-1, 1].forEach(function (sd) {
        const earTop = pt(sd * 0.44, 0.86);
        g.strokeStyle = o.alive ? meta.cloth : '#9e9788';
        g.lineWidth = 9 * o.scale;
        g.lineCap = 'round';
        g.beginPath();
        g.moveTo(earTop[0], earTop[1]);
        const sway = Math.sin(o.phase + sd) * 5;
        g.quadraticCurveTo(earTop[0] + sd * 10 + sway, earTop[1] + 22 * o.scale, earTop[0] + sd * 6 + sway * 1.3, earTop[1] + 44 * o.scale);
        g.stroke();
      });
    }

    // Fill flour-sack cloth body
    const grad = g.createLinearGradient(cx - w * 0.5, floorY - h, cx + w * 0.5, floorY);
    grad.addColorStop(0, o.alive ? meta.cloth : '#9a9387');
    grad.addColorStop(1, o.alive ? '#7c694e' : '#524d45');

    g.beginPath();
    g.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) g.lineTo(pts[i][0], pts[i][1]);
    g.closePath();
    g.fillStyle = grad;
    g.fill();

    // Clip character costume bands inside sack contour
    g.save();
    g.clip();

    if (id === 'R') {
      // Widow Roessler burgundy shawl (#6e3a33)
      const p1 = pt(-0.7, 0.72), p2 = pt(0.7, 0.72), p3 = pt(0.7, 1.2), p4 = pt(-0.7, 1.2);
      g.fillStyle = '#6e3a33';
      g.beginPath();
      g.moveTo(p1[0], p1[1]); g.lineTo(p2[0], p2[1]); g.lineTo(p3[0], p3[1]); g.lineTo(p4[0], p4[1]);
      g.closePath();
      g.fill();
    } else if (id === 'B') {
      // Belindo Kid wrestler belt (#2a2622) + wheat emblem
      const p1 = pt(-0.7, 0.36), p2 = pt(0.7, 0.36), p3 = pt(0.7, 0.46), p4 = pt(-0.7, 0.46);
      g.fillStyle = '#2a2622';
      g.beginPath();
      g.moveTo(p1[0], p1[1]); g.lineTo(p2[0], p2[1]); g.lineTo(p3[0], p3[1]); g.lineTo(p4[0], p4[1]);
      g.closePath();
      g.fill();
      const emb = pt(0, 0.68);
      g.strokeStyle = '#7a5a30';
      g.lineWidth = 1.6;
      g.beginPath();
      g.arc(emb[0], emb[1], 11 * o.scale, 0, Math.PI * 2);
      g.stroke();
    }

    if (o.blot) {
      const bp = pt(-0.08, 0.55);
      g.fillStyle = 'rgba(20, 22, 38, 0.82)';
      g.beginPath();
      g.arc(bp[0], bp[1], 10 * o.scale, 0, Math.PI * 2);
      g.fill();
    }

    if (o.tied) {
      // Cellar rope bindings + gag
      [0.30, 0.58].forEach(function (ry) {
        const l = pt(-0.6, ry), r = pt(0.6, ry);
        g.strokeStyle = '#8a6232';
        g.lineWidth = 4.5 * o.scale;
        g.beginPath();
        g.moveTo(l[0], l[1]);
        g.lineTo(r[0], r[1]);
        g.stroke();
      });
      const gl = pt(-0.6, 0.74), gr = pt(0.6, 0.74);
      g.strokeStyle = '#3d342d';
      g.lineWidth = 6 * o.scale;
      g.beginPath();
      g.moveTo(gl[0], gl[1]);
      g.lineTo(gr[0], gr[1]);
      g.stroke();
    }
    g.restore();

    // Stitched sack contour outline
    g.strokeStyle = 'rgba(250, 244, 232, 0.75)';
    g.lineWidth = 1.4;
    g.setLineDash([3, 4]);
    g.beginPath();
    g.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) g.lineTo(pts[i][0], pts[i][1]);
    g.closePath();
    g.stroke();
    g.setLineDash([]);

    // Ogiva's purple wig (#7a3b8f)
    if (id === 'O') {
      const top = pt(0, 0.92);
      g.fillStyle = '#7a3b8f';
      g.beginPath();
      g.ellipse(top[0], top[1], w * 0.56, 15 * o.scale, o.lean * 0.5, Math.PI, Math.PI * 2);
      g.fill();
      [-1, 1].forEach(function (sd) {
        g.strokeStyle = '#7a3b8f';
        g.lineWidth = 5 * o.scale;
        g.lineCap = 'round';
        g.beginPath();
        g.moveTo(top[0] + sd * w * 0.46, top[1] - 2);
        g.quadraticCurveTo(top[0] + sd * (w * 0.58), top[1] + 22 * o.scale, top[0] + sd * (w * 0.48), top[1] + 42 * o.scale);
        g.stroke();
      });
    }

    // Spilled flour mound when knifed/emptied
    if (o.emptied || !o.alive) {
      g.fillStyle = 'rgba(251, 247, 238, 0.88)';
      g.beginPath();
      g.moveTo(cx - 34, floorY + 2);
      g.quadraticCurveTo(cx, floorY - 14, cx + 38, floorY + 2);
      g.closePath();
      g.fill();
    }

    // Nameplate below floor
    const tagText = o.label || (meta.short + ' (' + id + ')');
    g.font = '600 11px SFMono-Regular, Menlo, monospace';
    g.textAlign = 'center';
    g.fillStyle = o.alive ? '#efe8d8' : '#a99f90';
    g.fillText(tagText, cx, floorY + 22);

    if (!o.alive) {
      g.fillStyle = '#e06048';
      g.font = '700 9.5px SFMono-Regular, Menlo, monospace';
      g.fillText('DEAD', cx, floorY + 34);
    } else if (o.tied) {
      g.fillStyle = '#ebb24d';
      g.font = '700 9.5px SFMono-Regular, Menlo, monospace';
      g.fillText('BOUND', cx, floorY + 34);
    }

    g.restore();
    return { cx: cx, topY: floorY - h, midY: floorY - h * 0.55, w: w, h: h };
  }

  /* ── 5. WORKBENCH I: LIVE STAGE, PRESETS, DRAG-REORDER & LEDGER ── */
  const DEED_SCION_META = {
    blackmail:    'SCION-08 · Eadweard Muybridge Zoopraxiscope & Provenance Graph',
    drugging:     'SCION-19 · Oskar Fischinger Wax-Slicing & Pharmacokinetic Phase',
    incitement:   'SCION-31 · Lotte Reiniger Silhouette Cutout & Pendulum Load',
    knifing:      'SCION-14 · Peter Foldès Hunger Keyframe Morph & Flour Spill',
    prostitution: 'SCION-27 · Berthold Bartosch L’Idée & Coin Ledger',
    gun:          'SCION-12 · Norman McLaren Scratched-Emulsion Recoil',
    tying:        'SCION-22 · Alexandre Alexeieff Pinscreen & Rope Constraint',
    assault:      'SCION-36 · Jan Švankmajer Tactile Curtain Tear',
    seduction:    'SCION-11 · John Whitney Polar Harmonics & Spine Dual-Track',
    slander:      'SCION-29 · Len Lye Direct-Film Ink Blot & Gossip Graph',
    snooping:     'SCION-17 · Subjective Keyhole Sightline Cone',
    strangling:   'SCION-41 · Cord Tension & Breath Collapse'
  };

  function getPaeK() {
    if (typeof K !== 'undefined' && K && K.W === 1920) return K;
    if (typeof window !== 'undefined' && window.K && window.K.W === 1920) return window.K;
    return null;
  }

  function hasPaeDeeds() {
    return !!(window.DEEDS && window.DEEDS.seduction && typeof window.DEEDS.seduction.draw === 'function' && getPaeK());
  }

  let paeBuffers = null;
  const paeStillCache = {};

  function getPaeBuffers() {
    if (paeBuffers) return paeBuffers;
    const mk = function () {
      const c = document.createElement('canvas');
      c.width = 1920;
      c.height = 1080;
      return c;
    };
    paeBuffers = {
      lay: { bg: mk(), V: mk(), A: mk() },
      offA: mk(),
      offB: mk()
    };
    return paeBuffers;
  }

  function resetCtx2D(ctx) {
    if (!ctx) return;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
    if ('filter' in ctx) ctx.filter = 'none';
  }

  function getPaeStill(e, ts) {
    const kRef = getPaeK();
    const key = e.deed + e.A + e.V + (ts != null ? ts : 'c');
    if (paeStillCache[key]) return paeStillCache[key];
    const cv = document.createElement('canvas');
    cv.width = 1920;
    cv.height = 1080;
    const q = cv.getContext('2d');
    q.fillStyle = '#0c0b09';
    q.fillRect(0, 0, 1920, 1080);
    const D = window.DEEDS && window.DEEDS[e.deed];
    if (D && kRef) {
      try { D.draw(q, ts != null ? ts : (D.contact || 2.8) + 0.3, e.A, e.V, kRef, {}); } catch (err) {}
    }
    paeStillCache[key] = cv;
    return cv;
  }

  const wb1Audio = { ctx: null, master: null, activeSrc: null };
  function ensureWb1Audio() {
    if (!wb1Audio.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      wb1Audio.ctx = new AC();
      wb1Audio.master = wb1Audio.ctx.createGain();
      wb1Audio.master.gain.value = 0.82;
      wb1Audio.master.connect(wb1Audio.ctx.destination);
    }
    if (wb1Audio.ctx.state === 'suspended') {
      try { wb1Audio.ctx.resume(); } catch (e) {}
    }
    return true;
  }

  function stopWb1SoundBus() {
    if (wb1Audio.activeSrc && wb1Audio.ctx) {
      const g = wb1Audio.activeSrc;
      const now = wb1Audio.ctx.currentTime;
      try {
        g.gain.cancelScheduledValues(now);
        g.gain.setValueAtTime(g.gain.value, now);
        g.gain.linearRampToValueAtTime(0.0001, now + 0.08);
        setTimeout(function () { try { g.disconnect(); } catch (e) {} }, 130);
      } catch (e) {}
      wb1Audio.activeSrc = null;
    }
  }

  function scheduleWb1BeatSound(stepIdx) {
    if (!wb1State.soundOn || !wb1State.result) return;
    const kRef = getPaeK();
    if (!kRef || !kRef.SND) return;
    if (!ensureWb1Audio()) return;
    stopWb1SoundBus();
    const ev = wb1State.result.events[stepIdx];
    if (!ev || ev.salted) return;
    const mapId = function (x) { return SELEC_META[x] ? SELEC_META[x].id : x; };
    const idA = mapId(ev.A);
    const idV = mapId(ev.V);
    const bus = wb1Audio.ctx.createGain();
    bus.gain.value = 0.88;
    bus.connect(wb1Audio.master);
    wb1Audio.activeSrc = bus;
    const when = wb1Audio.ctx.currentTime + 0.02;
    try {
      if (wb1State.rigMode === 'conseq' && window.CONSEQS && window.CONSEQS[ev.deed] && typeof window.CONSEQS[ev.deed].sound === 'function') {
        const stAfter = (wb1State.paeLedger && wb1State.paeLedger.states[stepIdx + 1]) || wb1State.result.states[stepIdx + 1];
        window.CONSEQS[ev.deed].sound(wb1Audio.ctx, bus, when, { k: stepIdx, deed: ev.deed, A: idA, V: idV }, stAfter, kRef);
      } else if (window.DEEDS && window.DEEDS[ev.deed] && typeof window.DEEDS[ev.deed].sound === 'function') {
        window.DEEDS[ev.deed].sound(wb1Audio.ctx, bus, when, idA, idV, kRef);
      }
    } catch (err) {}
  }

  const wb1State = {
    preset: 'screened',
    selec2Mode: false,
    n: '1541585241617',
    digits: decodeFilmFallback('1541585241617'),
    order: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
    rules: {
      stagedSuicideKnifing: false,
      deedIXMirror: false,
      saltedIndexSlot: -1
    },
    rigMode: 'pae04', // 'pae04' | 'conseq' | 'schematic'
    useLevers: true,
    soundOn: false,
    paeLedger: null,
    playing: true,
    t: 0, // 0 .. 12 (6.0s per beat when 1920x1080 PAE-04 rigs active)
    lastNow: performance.now(),
    result: null
  };

  function buildPaeLedgerForWB1() {
    if (!window.LEDGER || typeof window.LEDGER.init !== 'function' || !wb1State.result) return null;
    try {
      const mapId = function (x) { return SELEC_META[x] ? SELEC_META[x].id : x; };
      let st = window.LEDGER.init();
      const states = [JSON.parse(JSON.stringify(st))];
      const evs = [];
      for (let i = 0; i < 12; i++) {
        const rawEv = wb1State.result.events[i];
        const e = {
          k: i,
          deed: rawEv.deed,
          A: mapId(rawEv.A),
          V: mapId(rawEv.V)
        };
        evs.push(e);
        if (rawEv.salted) {
          const cloned = JSON.parse(JSON.stringify(st));
          cloned.k = i + 1;
          states.push(cloned);
          st = cloned;
        } else {
          st = window.LEDGER.step(st, e);
          if (wb1State.rules.stagedSuicideKnifing && e.deed === 'knifing' && rawEv.stagedSuicide) {
            st.impossible = (st.impossible || []).filter(function (imp) { return imp.k !== i; });
          }
          states.push(st);
        }
      }
      return { ev: evs, states: states };
    } catch (err) {
      return null;
    }
  }

  const PRESETS = {
    screened: {
      selec2: false,
      n: '1541585241617',
      order: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
      stagedSuicide: false,
      cueStep: 8,
      note: '<strong>Screened Cut <code>#1541585241617</code> (Alphabetical Order):</strong> Scores <code>0.596</code>, passes the 5-rule Policy filter, yet commits <strong>1 ledger contradiction</strong>: Ogiva ties Widow Roessler at <code>VII · Tying</code> (Step 7, <code>tiedUntil = 10</code>), and Widow acts while bound at <code>IX · Seduction</code> (Step 9). Exactly <code>28 / 132</code> one-deed neighbors score higher.'
    },
    chronofix: {
      selec2: false,
      n: '1541585241617',
      order: [0, 1, 2, 3, 4, 5, 8, 6, 7, 9, 10, 11],
      stagedSuicide: false,
      cueStep: 6,
      note: '<strong>Chronology Fix on <code>#1541585241617</code> (<code>IX · Seduction</code> Reordered Before <code>VII · Tying</code>):</strong> Exact same 12 character pairs as <code>#1541585241617</code>! Placing <code>IX · Seduction</code> at Step 7 ahead of <code>VII · Tying</code> at Step 8 clears the bound-actor contradiction to <strong>0 errors</strong>—proving chronology is an independent axis from casting.'
    },
    castfix: {
      selec2: false,
      n: '1541584246289',
      order: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
      stagedSuicide: false,
      cueStep: 6,
      note: '<strong>One-Deed Casting Fix <code>#1541584246289</code>:</strong> Mutating only Slot VII (<code>Tying</code>) from <code>Ogiva → Roessler</code> to <code>Belindo → Ogiva</code> leaves Widow Roessler unbound at Slot IX, raising geometric plausibility from <code>0.596</code> to <strong><code>0.791</code></strong> with <strong>0 ledger contradictions</strong>.'
    },
    calvinosym: {
      selec2: false,
      n: '798131369871',
      order: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
      stagedSuicide: false,
      cueStep: 0,
      note: '<strong>Calvino Full Aesthetic Symmetry Specimen (<code>#798131369871</code>):</strong> Drawn from the exact <strong><code>746,496</code></strong> castings satisfying all 5 Esthetic Constraints in <em>Prose et anticombinatoire</em> (1981)—all 12 directed pairs used once (bijection), partitioned across 4 objective classes of 3 deeds with distinct perpetrator/victim classes and zero within-class reciprocity (vs. <code>5,112,676,800</code> balanced 3-done/3-suffered stories)—while also passing all 5 PAE-04 rules with <strong>0 contradictions</strong>.'
    },
    selec2: {
      selec2: true,
      n: '1541585241617',
      order: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
      stagedSuicide: false,
      cueStep: 3,
      note: '<strong>Braffort 1977 <code>SELEC2</code> Specimen #1 (<code>Arno, Beba, Clem, Dani</code>):</strong> Reproduces the exact Orsay printout published in <em>Atlas de littérature potentielle</em> (1981 / <em>NMR</em> p. 187). Enforcing 3 crimes &amp; 3 victimhoods without dynamic mortality lets <code>Dani poison Arno</code> at Step 1 and <code>Clem blackmail dead Arno</code> at Step 4 (plus Dani cut at Step 9 and bought at Step 12).'
    },
    suicide: {
      selec2: false,
      n: '1542444230416',
      order: [0, 1, 2, 11, 3, 4, 5, 6, 7, 8, 9, 10],
      stagedSuicide: true,
      cueStep: 4,
      note: '<strong>Waldemar’s Staged-Suicide Specimen (<code>#1542444230416</code> · <code>XII · Strangling → Inigo</code> then <code>IV · Knifing → Inigo</code>):</strong> At Step 4 Belindo strangles Inigo; at Step 5 Ogiva drives a knife into dead Inigo. Toggle <em>Waldemar’s Staged-Suicide Rule</em> below to flip between Braffort’s <code>IMPOSSIBLE (dead victim, 0.572)</code> and Waldemar’s mental-film insight: <strong><code>ADMITTED (0 contradictions, score 0.766, staged suicide)</code></strong>!'
    }
  };

  function recomputeWB1() {
    if (wb1State.selec2Mode) {
      wb1State.result = evaluateSELEC2Fallback();
      if (window.ReorderEngine && typeof window.ReorderEngine.checkBraffortSpecimens === 'function') {
        try {
          const bSpec = window.ReorderEngine.checkBraffortSpecimens();
          if (bSpec && Array.isArray(bSpec.SELEC2) && bSpec.SELEC2[0]) {
            wb1State.result.contradictions = bSpec.SELEC2[0].chronologyContradictions.map(function (c) {
              return { step: c.step - 1, who: c.who, role: c.kind === 'dead_actor' ? 'actor' : 'victim', why: c.description };
            });
          }
        } catch (e) {}
      }
    } else {
      wb1State.n = encodeFilmFallback(wb1State.digits);
      wb1State.result = runEngine(wb1State.n, wb1State.order, wb1State.rules);
    }
    wb1State.paeLedger = buildPaeLedgerForWB1();
    renderWB1Ledger();
    renderWB1Strip();
  }

  function applyPreset(key) {
    const p = PRESETS[key];
    if (!p) return;
    wb1State.preset = key;
    wb1State.selec2Mode = !!p.selec2;
    wb1State.digits = decodeFilmFallback(p.n);
    wb1State.n = p.n;
    wb1State.order = p.order.slice();
    wb1State.rules.stagedSuicideKnifing = !!p.stagedSuicide;
    wb1State.t = p.cueStep || 0;

    document.querySelectorAll('#wb1Presets .preset-btn').forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-preset') === key);
    });
    const filmInp = document.getElementById('wb1FilmInput');
    if (filmInp) filmInp.value = wb1State.selec2Mode ? 'SELEC2 (1977 Orsay)' : wb1State.n;
    syncRuleToggleUI();
    const auditEl = document.getElementById('wb1AuditSummary');
    if (auditEl) auditEl.innerHTML = p.note;
    recomputeWB1();
    if (wb1State.soundOn) scheduleWb1BeatSound(Math.min(11, Math.max(0, Math.floor(wb1State.t))));
  }

  function syncRuleToggleUI() {
    const btnS = document.getElementById('ruleStagedSuicide');
    const cardS = document.getElementById('cardRuleSuicide');
    if (btnS && cardS) {
      const on = wb1State.rules.stagedSuicideKnifing;
      btnS.setAttribute('aria-pressed', on ? 'true' : 'false');
      btnS.classList.toggle('active', on);
      btnS.textContent = on ? 'ON · Staging Prop' : 'OFF · Fatal Knife';
      cardS.classList.toggle('on', on);
    }
    const btnM = document.getElementById('ruleMirrorIX');
    const cardM = document.getElementById('cardRuleMirror');
    if (btnM && cardM) {
      const on = wb1State.rules.deedIXMirror;
      btnM.setAttribute('aria-pressed', on ? 'true' : 'false');
      btnM.classList.toggle('active', on);
      btnM.textContent = on ? 'ON · Mirror Witness' : 'OFF · Blocked';
      cardM.classList.toggle('on', on);
    }
    const selSalt = document.getElementById('saltedSlotSelect');
    const cardSalt = document.getElementById('cardRuleSalted');
    if (selSalt && cardSalt) {
      selSalt.value = String(wb1State.rules.saltedIndexSlot);
      cardSalt.classList.toggle('on', wb1State.rules.saltedIndexSlot >= 0);
    }
  }

  function renderWB1Ledger() {
    const res = wb1State.result;
    if (!res) return;
    const stepIdx = Math.min(11, Math.max(0, Math.floor(wb1State.t)));
    const ev = res.events[stepIdx];

    document.getElementById('wb1EngineBadge').textContent = window.ReorderEngine === FallbackEngine ? 'ReorderEngine (Inline)' : 'window.ReorderEngine';
    document.getElementById('wb1CastModeBadge').textContent = wb1State.selec2Mode ? 'Cast: Arno · Beba · Clem · Dani' : 'Film #' + res.n;

    const scEl = document.getElementById('wb1ScoreVal');
    scEl.textContent = (res.score || 0).toFixed(3);
    document.getElementById('wb1TierVal').textContent = res.tier || '';

    const errs = res.contradictions || [];
    const errEl = document.getElementById('wb1ErrCountVal');
    errEl.textContent = String(errs.length);
    errEl.className = 'v ' + (errs.length === 0 ? 'ok' : 'err');
    document.getElementById('wb1ErrSubVal').textContent = errs.length === 0 ? 'consistent history' : (errs.length === 1 ? '1 violation' : errs.length + ' violations');

    const polEl = document.getElementById('wb1PolicyVal');
    const polSub = document.getElementById('wb1PolicySubVal');
    if (wb1State.selec2Mode) {
      polEl.textContent = 'ORSAY';
      polEl.className = 'v warn';
      polSub.textContent = '1977 test scenario';
    } else {
      polEl.textContent = res.widowPolicy.pays ? 'PAYS' : 'VOID';
      polEl.className = 'v ' + (res.widowPolicy.pays ? 'ok' : 'err');
      polSub.textContent = res.widowPolicy.pays ? '50/63 regime' : 'clause triggered';
    }

    const banner = document.getElementById('wb1DiagnosticBanner');
    if (wb1State.selec2Mode) {
      const firstErr = errs[0];
      banner.className = 'diagnostic-banner err';
      banner.innerHTML = '<strong>1977 Orsay Chronology Bug (<code>SELEC2</code>):</strong> ' +
        errs.length + ' state violations! At Step 4, <code>Clem blackmails Arno</code> after <code>Dani poisoned Arno</code> at Step 1; later dead Arno &amp; Clem continue acting.';
    } else if (errs.length > 0) {
      const e0 = errs[0];
      const whoName = CAST_META[e0.who] ? CAST_META[e0.who].name : e0.who;
      const dIdx = e0.k != null ? e0.k : wb1State.order[e0.step || 0];
      const stepNum = (e0.step != null ? e0.step : wb1State.order.indexOf(dIdx)) + 1;
      banner.className = 'diagnostic-banner err';
      banner.innerHTML = '<strong>Contradiction at Step ' + stepNum + ' (<code>' + ROMAN[dIdx] + ' · ' + DEED_NAMES[dIdx] + '</code>):</strong> ' +
        whoName + ' (' + e0.who + ') cannot participate because ' + whoName + ' is <strong>' + e0.why.toUpperCase() + '</strong>' +
        (e0.why === 'tied' ? ' (bound for 2 deeds after Tying; try swapping <code>IX &lt; VII</code>!)' : ' (toggle Staged-Suicide if knifing after strangling!)') + '.';
    } else if (res.fabricatedEvidence && res.fabricatedEvidence.length > 0) {
      const fab = res.fabricatedEvidence[0];
      banner.className = 'diagnostic-banner ok';
      banner.innerHTML = '<strong>0 Contradictions (Waldemar Rule Active):</strong> ' + fab.note + ' — admitted as <em>manufactured suicide evidence</em> rather than second murder!';
    } else {
      banner.className = 'diagnostic-banner ok';
      banner.innerHTML = '<strong>0 Ledger Contradictions:</strong> Every actor is alive and unbound at the moment of action across this chronological permutation (<code>Score ' + res.score.toFixed(3) + '</code>).' +
        (res.mirrorWitnesses && res.mirrorWitnesses.length ? ' <em>Mirror override active: ' + CAST_META[res.mirrorWitnesses[0].witness].name + ' optically witnesses IX · Seduction.</em>' : '');
    }

    // Render 4 tenant state cards after current beat
    document.getElementById('wb1BeatHeader').textContent = 'Step ' + (stepIdx + 1) + '/12 · ' + (wb1State.selec2Mode ? ev.verb : (ROMAN[ev.deedIdx] + ' ' + ev.deedName));
    const grid = document.getElementById('wb1TenantGrid');
    grid.innerHTML = '';

    if (wb1State.selec2Mode) {
      const st = res.states[stepIdx + 1];
      ['Arno', 'Beba', 'Clem', 'Dani'].forEach(function (nm) {
        const alive = st.alive[nm];
        const meta = SELEC_META[nm];
        const div = document.createElement('div');
        div.className = 'tenant-card' + (alive ? '' : ' dead');
        div.innerHTML =
          '<div class="tenant-card-top"><span><span class="swatch" style="display:inline-block;width:9px;height:9px;margin-right:5px;background:' + meta.accent + ';"></span>' + meta.name + '</span>' +
          '<span class="badge ' + (alive ? 'ok' : 'err') + '">' + (alive ? 'ALIVE' : 'DEAD') + '</span></div>' +
          '<div style="color:var(--muted);font-size:11.5px;">' + (alive ? 'Active in SELEC2 table' : ('Killed: ' + st.deadBy[nm])) + '</div>';
        grid.appendChild(div);
      });
    } else {
      const st = res.states[stepIdx + 1];
      IDS.forEach(function (id) {
        const m = CAST_META[id];
        const alive = st.alive[id];
        const tied = st.tiedUntil[id] != null && (stepIdx + 1) < st.tiedUntil[id];
        const drowsy = st.body[id].indexOf('drowsy') !== -1;
        const knownCount = st.know[id].length;
        const div = document.createElement('div');
        div.className = 'tenant-card' + (alive ? '' : ' dead');
        let statusBadge = '<span class="badge ok">ALIVE</span>';
        if (!alive) statusBadge = '<span class="badge err">DEAD (Step ' + (st.deadAt[id] + 1) + ')</span>';
        else if (tied) statusBadge = '<span class="badge warn">BOUND → Step ' + st.tiedUntil[id] + '</span>';
        else if (drowsy) statusBadge = '<span class="badge warn">DROWSY</span>';

        div.innerHTML =
          '<div class="tenant-card-top"><span><span class="swatch swatch-' + id + '" style="display:inline-block;width:9px;height:9px;margin-right:5px;"></span>' + m.short + ' (' + id + ')</span>' + statusBadge + '</div>' +
          '<div class="mono" style="font-size:10.5px;color:var(--muted);">Room: <b>' + st.loc[id] + '</b> · Knows: <b>' + knownCount + '</b> deeds</div>' +
          '<div class="mono" style="font-size:10px;color:var(--muted);margin-top:2px;">Marks: ' + (st.body[id].length ? st.body[id].join(', ') : 'none') + '</div>';
        grid.appendChild(div);
      });
    }

    const permReadout = document.getElementById('wb1OrderPermReadout');
    if (permReadout) {
      permReadout.textContent = wb1State.selec2Mode
        ? '1977 SELEC2 Printout Sequence (Steps 1–12)'
        : 'Order: ' + wb1State.order.map(function (idx) { return ROMAN[idx]; }).join(' → ');
    }
  }

  let dragSrcStep = null;

  function renderWB1Strip() {
    const strip = document.getElementById('wb1TimelineStrip');
    if (!strip || !wb1State.result) return;
    strip.innerHTML = '';
    const activeStep = Math.min(11, Math.max(0, Math.floor(wb1State.t)));

    wb1State.result.events.forEach(function (ev, stepIdx) {
      const card = document.createElement('div');
      const hasErr = ev.contradictions && ev.contradictions.length > 0;
      card.className = 'slot-card' +
        (stepIdx === activeStep ? ' active' : '') +
        (hasErr ? ' contradiction' : '') +
        (ev.stagedSuicide ? ' staged' : '') +
        (ev.salted ? ' salted' : '');
      card.setAttribute('role', 'listitem');

      if (wb1State.selec2Mode) {
        card.innerHTML =
          '<div class="slot-top"><span class="slot-step">Step ' + (stepIdx + 1) + '</span><span class="slot-roman">SELEC2</span></div>' +
          '<div class="slot-deed">' + ev.A + ' → ' + ev.V + '</div>' +
          '<div class="mono" style="font-size:10.5px;color:var(--ink);">' + ev.verb + '</div>' +
          '<div class="slot-meta"><span class="badge ' + (hasErr ? 'err' : 'ok') + '">' + (hasErr ? 'DEAD BUG' : 'OK') + '</span></div>';
        card.addEventListener('click', function () {
          wb1State.t = stepIdx + 0.35;
          renderWB1Ledger();
          highlightActiveSlot();
        });
        strip.appendChild(card);
        return;
      }

      card.draggable = true;
      const deedIdx = ev.deedIdx;
      const pairIdx = wb1State.digits[deedIdx];
      const optionsHtml = PAIRS.map(function (pair, pIdx) {
        return '<option value="' + pIdx + '"' + (pIdx === pairIdx ? ' selected' : '') + '>' +
          CAST_META[pair[0]].short + ' (' + pair[0] + ') → ' + CAST_META[pair[1]].short + ' (' + pair[1] + ')</option>';
      }).join('');

      let statusBadge = '<span class="badge ok">' + ev.raw.toFixed(2) + '</span>';
      if (ev.salted) statusBadge = '<span class="badge muted">SALTED</span>';
      else if (hasErr) statusBadge = '<span class="badge err">' + ev.contradictions[0].why.toUpperCase() + '</span>';
      else if (ev.stagedSuicide) statusBadge = '<span class="badge ok">STAGED</span>';

      card.innerHTML =
        '<div class="slot-top">' +
          '<span class="slot-step">t=' + (stepIdx + 1) + '</span>' +
          '<span class="slot-roman">Idx ' + ROMAN[deedIdx] + '</span>' +
          statusBadge +
        '</div>' +
        '<div class="slot-deed">' + ev.deedName + '</div>' +
        '<select class="slot-pair-select" data-deed-idx="' + deedIdx + '" aria-label="Pair for ' + ev.deedName + '">' + optionsHtml + '</select>' +
        '<div class="slot-meta">' +
          '<span>' + ev.site + ' · L' + ev.light + '</span>' +
          '<span class="slot-arrows">' +
            '<button type="button" class="slot-arrow" data-move="-1" data-step="' + stepIdx + '"' + (stepIdx === 0 ? ' disabled' : '') + ' title="Move earlier">◀</button>' +
            '<button type="button" class="slot-arrow" data-move="1" data-step="' + stepIdx + '"' + (stepIdx === 11 ? ' disabled' : '') + ' title="Move later">▶</button>' +
          '</span>' +
        '</div>';

      card.addEventListener('click', function (e) {
        if (e.target.tagName === 'SELECT' || e.target.tagName === 'BUTTON') return;
        wb1State.t = stepIdx + 0.35;
        renderWB1Ledger();
        highlightActiveSlot();
      });

      card.querySelector('select').addEventListener('change', function (e) {
        const dIdx = Number(e.target.getAttribute('data-deed-idx'));
        wb1State.digits[dIdx] = Number(e.target.value);
        wb1State.preset = 'custom';
        document.querySelectorAll('#wb1Presets .preset-btn').forEach(function (b) { b.classList.remove('active'); });
        recomputeWB1();
        const filmInp = document.getElementById('wb1FilmInput');
        if (filmInp) filmInp.value = wb1State.n;
      });

      card.querySelectorAll('.slot-arrow').forEach(function (btn) {
        btn.addEventListener('click', function (e) {
          e.stopPropagation();
          const s = Number(btn.getAttribute('data-step'));
          const dir = Number(btn.getAttribute('data-move'));
          const target = s + dir;
          if (target < 0 || target > 11) return;
          const tmp = wb1State.order[s];
          wb1State.order[s] = wb1State.order[target];
          wb1State.order[target] = tmp;
          wb1State.t = target + 0.35;
          recomputeWB1();
        });
      });

      card.addEventListener('dragstart', function (e) {
        dragSrcStep = stepIdx;
        card.classList.add('dragging');
        if (e.dataTransfer) e.dataTransfer.effectAllowed = 'move';
      });
      card.addEventListener('dragend', function () {
        card.classList.remove('dragging');
        dragSrcStep = null;
      });
      card.addEventListener('dragover', function (e) {
        e.preventDefault();
      });
      card.addEventListener('drop', function (e) {
        e.preventDefault();
        if (dragSrcStep == null || dragSrcStep === stepIdx) return;
        const moved = wb1State.order.splice(dragSrcStep, 1)[0];
        wb1State.order.splice(stepIdx, 0, moved);
        wb1State.t = stepIdx + 0.35;
        recomputeWB1();
      });

      strip.appendChild(card);
    });
  }

  function highlightActiveSlot() {
    const activeStep = Math.min(11, Math.max(0, Math.floor(wb1State.t)));
    document.querySelectorAll('#wb1TimelineStrip .slot-card').forEach(function (c, i) {
      c.classList.toggle('active', i === activeStep);
    });
  }

  function renderPaeDeed1920(targetCtx, deedKey, lt, idA, idV, stBefore, useLevers, paeLedger, stepIdx) {
    const kRef = getPaeK();
    const D = window.DEEDS && window.DEEDS[deedKey];
    if (!D || !kRef) return false;
    const bufs = getPaeBuffers();
    const clampedT = Math.max(0, Math.min(5.98, lt));
    const carry = (stBefore && stBefore.body) ? stBefore.body : { R: [], B: [], I: [], O: [] };

    if (useLevers && D.marks && stBefore && stBefore.levers) {
      const order = D.layers || ['bg', 'V', 'A'];
      let mk = null;
      try { mk = D.marks(clampedT, idA, idV, kRef); } catch (err) { mk = null; }
      for (let i = 0; i < order.length; i++) {
        const ly = order[i];
        const q = bufs.lay[ly].getContext('2d');
        resetCtx2D(q);
        q.clearRect(0, 0, 1920, 1080);
        q.save();
        try { D.draw(q, clampedT, idA, idV, kRef, { layer: ly, carry: carry }); } catch (err) {}
        q.restore();
      }
      resetCtx2D(targetCtx);
      targetCtx.fillStyle = '#0c0b09';
      targetCtx.fillRect(0, 0, 1920, 1080);
      for (let j = 0; j < order.length; j++) {
        const ly2 = order[j];
        if (ly2 === 'bg' || !mk || !mk[ly2]) {
          targetCtx.drawImage(bufs.lay[ly2], 0, 0);
          continue;
        }
        const who = ly2 === 'A' ? idA : idV;
        const lv = stBefore.levers[who] || { loom: 0, shrink: 0, grey: 0, halo: 0, shadow: 0 };
        const b = mk[ly2];
        const f = 1 + 0.14 * Math.max(-1, Math.min(1, lv.loom || 0)) - 0.22 * (lv.shrink || 0);
        const cx = b.x + b.w / 2;
        const by = b.y + b.h;
        const fl = [];
        if ((lv.grey || 0) > 0.05) fl.push('grayscale(' + Math.min(1, lv.grey) + ') brightness(' + (1 - 0.25 * lv.grey) + ')');
        if ((lv.halo || 0) > 0.15) fl.push('drop-shadow(0 0 ' + Math.round(28 * lv.halo) + 'px rgba(255,236,180,' + Math.min(0.9, lv.halo) + '))');
        if ((lv.shadow || 0) > 0.15) fl.push('drop-shadow(' + Math.round(-60 * lv.shadow) + 'px ' + Math.round(-30 * lv.shadow) + 'px ' + Math.round(18 * lv.shadow) + 'px rgba(0,0,0,' + Math.min(0.8, 0.35 + lv.shadow * 0.4) + '))');
        targetCtx.save();
        if ('filter' in targetCtx) targetCtx.filter = fl.join(' ') || 'none';
        targetCtx.translate(cx, by);
        targetCtx.scale(f, f);
        targetCtx.translate(-cx, -by);
        targetCtx.drawImage(bufs.lay[ly2], 0, 0);
        targetCtx.restore();
      }
      // Subjective memory flash right before contact
      const tc = D.contact != null ? D.contact : 2.8;
      if (paeLedger && window.LEDGER && typeof window.LEDGER.memories === 'function' && clampedT > tc - 0.9 && clampedT < tc - 0.1 && mk && mk.A) {
        const mems = window.LEDGER.memories(paeLedger, idA, stepIdx || 0);
        const M = window.MEMORIES && window.MEMORIES[idA];
        if (mems && mems.length && M && typeof M.flash === 'function') {
          const u = (clampedT - (tc - 0.9)) / 0.8;
          targetCtx.save();
          try { M.flash(targetCtx, u, mk.A, mems, kRef, { still: getPaeStill, ledger: paeLedger, who: idA, state: stBefore }); } catch (err) {}
          targetCtx.restore();
        }
      }
    } else {
      resetCtx2D(targetCtx);
      targetCtx.fillStyle = '#0c0b09';
      targetCtx.fillRect(0, 0, 1920, 1080);
      targetCtx.save();
      try { D.draw(targetCtx, clampedT, idA, idV, kRef, { carry: carry }); } catch (err) {}
      targetCtx.restore();
    }
    return true;
  }

  function drawPaeWB1Stage(canvas, stepIdx, phase, ev, stBefore, stAfter) {
    if (canvas.width !== 1920 || canvas.height !== 1080) {
      canvas.width = 1920;
      canvas.height = 1080;
    }
    const g = canvas.getContext('2d');
    resetCtx2D(g);
    const W = 1920, H = 1080;
    const kRef = getPaeK();
    const mapId = function (x) { return SELEC_META[x] ? SELEC_META[x].id : x; };
    const idA = mapId(ev.A);
    const idV = mapId(ev.V);
    const paeL = wb1State.paeLedger;
    const paeStBefore = (paeL && paeL.states[stepIdx]) ? paeL.states[stepIdx] : stBefore;
    const paeStAfter = (paeL && paeL.states[stepIdx + 1]) ? paeL.states[stepIdx + 1] : stAfter;
    const hasErr = !!(ev.contradictions && ev.contradictions.length > 0);

    if (ev.salted) {
      renderPaeDeed1920(g, ev.deed, phase * 5.96, idA, idV, paeStBefore, false, paeL, stepIdx);
      g.fillStyle = 'rgba(14, 12, 10, 0.78)';
      g.fillRect(0, 0, W, H);
      g.strokeStyle = '#ebb24d';
      g.lineWidth = 3;
      g.setLineDash([12, 10]);
      g.strokeRect(320, 340, 1280, 360);
      g.setLineDash([]);
      g.fillStyle = '#ebb24d';
      g.textAlign = 'center';
      g.font = '700 28px SFMono-Regular, Menlo, monospace';
      g.fillText('SALTED NOTEBOOK ENTRY · SUPPRESSED AS RIVAL NOISE', W / 2, 492);
      g.fillStyle = '#efe8d8';
      g.font = 'italic 34px Georgia, serif';
      g.fillText(ROMAN[ev.deedIdx] + ' · ' + ev.deedName + ' (' + CAST_META[idA].name + ' → ' + CAST_META[idV].name + ') omitted from causal ledger.', W / 2, 560);
    } else if (wb1State.rigMode === 'conseq' && window.CONSEQS && window.CONSEQS[ev.deed] && typeof window.CONSEQS[ev.deed].beat === 'function') {
      g.fillStyle = '#0c0b09';
      g.fillRect(0, 0, W, H);
      g.save();
      try {
        window.CONSEQS[ev.deed].beat(
          g,
          Math.min(3.18, phase * 3.18),
          { k: stepIdx, deed: ev.deed, A: idA, V: idV },
          paeStAfter,
          kRef,
          { still: getPaeStill, ledger: paeL || { ev: wb1State.result.events, states: wb1State.result.states } }
        );
      } catch (err) {}
      g.restore();
    } else {
      renderPaeDeed1920(g, ev.deed, phase * 5.96, idA, idV, paeStBefore, wb1State.useLevers, paeL, stepIdx);

      // Optional Deed IX Wall Mirror inset when Deed IX Mirror rule is active
      if (!wb1State.selec2Mode && wb1State.rules.deedIXMirror && ev.deed === 'seduction') {
        const bufs = getPaeBuffers();
        const qM = bufs.offA.getContext('2d');
        renderPaeDeed1920(qM, 'seduction', phase * 5.96, idA, idV, paeStBefore, false, null, stepIdx);
        g.save();
        g.translate(1685, 430);
        g.rotate(-0.18);
        g.fillStyle = '#18242e';
        g.fillRect(-116, -168, 232, 336);
        g.save();
        g.beginPath();
        g.rect(-108, -160, 216, 320);
        g.clip();
        g.scale(-1, 1);
        g.globalAlpha = 0.88;
        g.drawImage(bufs.offA, -108, -160, 216, 320);
        g.restore();
        g.strokeStyle = '#d8a648';
        g.lineWidth = 7;
        g.strokeRect(-116, -168, 232, 336);
        g.restore();

        g.save();
        g.strokeStyle = '#8ce0b8';
        g.lineWidth = 3.5;
        g.setLineDash([12, 8]);
        g.beginPath();
        g.moveTo(1060, 560);
        g.lineTo(1640, 440);
        g.lineTo(180, 620);
        g.stroke();
        g.restore();
      }
    }

    // Subtle Contradiction / Staged-Suicide Border & Cinema Top HUD
    if (hasErr) {
      g.save();
      g.strokeStyle = 'rgba(239, 91, 76, 0.82)';
      g.lineWidth = 8;
      g.strokeRect(4, 4, W - 8, H - 8);
      g.restore();
    } else if (ev.stagedSuicide) {
      g.save();
      g.strokeStyle = 'rgba(109, 189, 132, 0.82)';
      g.lineWidth = 7;
      g.strokeRect(4, 4, W - 8, H - 8);
      g.restore();
    }

    // Top Editorial Cinema HUD Bar (scaled cleanly for 1920×1080)
    g.fillStyle = 'rgba(14, 12, 10, 0.80)';
    g.fillRect(28, 24, W - 56, 86);
    g.strokeStyle = hasErr ? '#ef5b4c' : (ev.stagedSuicide ? '#6dbd84' : 'rgba(239, 232, 216, 0.30)');
    g.lineWidth = 2;
    g.strokeRect(28, 24, W - 56, 86);

    g.textAlign = 'left';
    g.fillStyle = '#e57a59';
    g.font = '700 20px SFMono-Regular, Menlo, monospace';
    const modeTag = wb1State.rigMode === 'conseq' ? 'PAE-04 CONSEQUENCE BEAT' : 'PAE-04 1920×1080 RIG';
    const topKicker = wb1State.selec2Mode
      ? ('STEP ' + (stepIdx + 1) + '/12 · BRAFFORT 1977 SELEC2 PRINTOUT · ' + modeTag)
      : ('STEP ' + (stepIdx + 1) + '/12 · INDEX ' + ROMAN[ev.deedIdx] + ' · ' + ev.site.toUpperCase() + ' (' + ev.lightName.toUpperCase() + ') · ' + modeTag);
    g.fillText(topKicker, 52, 56);

    g.fillStyle = '#f6efe4';
    g.font = '600 30px Iowan Old Style, Palatino, Georgia, serif';
    const headline = wb1State.selec2Mode
      ? (ev.A + ' [' + idA + '] ' + ev.verb + ' ' + ev.V + ' [' + idV + ']')
      : (CAST_META[idA].name + ' — ' + ev.deedName + ' → ' + CAST_META[idV].name);
    g.fillText(headline, 52, 94);

    g.textAlign = 'right';
    if (hasErr) {
      g.fillStyle = '#ff8070';
      g.font = '700 21px SFMono-Regular, Menlo, monospace';
      g.fillText('⚠ CONTRADICTION: ' + ev.contradictions[0].who + ' IS ' + ev.contradictions[0].why.toUpperCase(), W - 52, 62);
    } else if (ev.stagedSuicide) {
      g.fillStyle = '#8ce0a4';
      g.font = '700 21px SFMono-Regular, Menlo, monospace';
      g.fillText('✓ WALDEMAR RULE: POST-MORTEM BLADE STAGES SUICIDE', W - 52, 62);
    }
    const scionLbl = DEED_SCION_META[ev.deed] || 'PAE-04 Procedural Rig';
    g.fillStyle = 'rgba(239, 232, 216, 0.72)';
    g.font = '500 18px SFMono-Regular, Menlo, monospace';
    g.fillText(scionLbl, W - 52, 94);
  }

  function drawWB1Stage() {
    const canvas = document.getElementById('wb1Canvas');
    if (!canvas || !wb1State.result) return;
    const stepIdx = Math.min(11, Math.max(0, Math.floor(wb1State.t)));
    const phase = wb1State.t - stepIdx; // 0..1 within beat
    const ev = wb1State.result.events[stepIdx];
    const stBefore = wb1State.result.states[stepIdx];
    const stAfter = wb1State.result.states[stepIdx + 1];

    if (wb1State.rigMode !== 'schematic' && hasPaeDeeds()) {
      drawPaeWB1Stage(canvas, stepIdx, phase, ev, stBefore, stAfter);
      return;
    }

    const W = 960, H = 540;
    const g = setupHiDPI(canvas, W, H);

    // Room & Firelight Clock Background
    const lightLvl = wb1State.selec2Mode ? (stepIdx >= 8 ? 2 : 1) : ev.light;
    const bgGrad = g.createLinearGradient(0, 0, 0, H);
    if (lightLvl === 0) {
      bgGrad.addColorStop(0, '#101015');
      bgGrad.addColorStop(0.75, '#191820');
      bgGrad.addColorStop(1, '#111014');
    } else if (lightLvl === 3) {
      bgGrad.addColorStop(0, '#2c1610');
      bgGrad.addColorStop(0.72, '#3d2014');
      bgGrad.addColorStop(1, '#1a110d');
    } else {
      bgGrad.addColorStop(0, '#1b1815');
      bgGrad.addColorStop(0.74, '#27221c');
      bgGrad.addColorStop(1, '#15120f');
    }
    g.fillStyle = bgGrad;
    g.fillRect(0, 0, W, H);

    // Warm lamp / firelight cone
    const glowR = 180 + lightLvl * 110;
    const rad = g.createRadialGradient(W * 0.5, 110, 12, W * 0.5, 240, glowR);
    rad.addColorStop(0, lightLvl === 3 ? 'rgba(255,150,64,0.34)' : lightLvl === 0 ? 'rgba(130,150,190,0.09)' : 'rgba(255,222,165,0.22)');
    rad.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = rad;
    g.fillRect(0, 0, W, H);

    // Architectural Molding & Floorboard Line
    const floorY = 418;
    g.strokeStyle = 'rgba(239, 232, 216, 0.16)';
    g.lineWidth = 1;
    g.beginPath();
    g.moveTo(0, floorY);
    g.lineTo(W, floorY);
    g.stroke();

    // Room subtle architectural backdrop motif
    const roomName = wb1State.selec2Mode ? 'orsay-terminal' : ev.site;
    g.save();
    g.strokeStyle = 'rgba(239, 232, 216, 0.11)';
    g.lineWidth = 1.2;
    if (roomName === 'bedroom' || roomName === 'parlour') {
      // Alcove arch + curtain rod
      g.strokeRect(330, 88, 300, 330);
      g.fillStyle = 'rgba(110, 58, 51, 0.24)';
      const curtW = (ev.deed === 'assault' || ev.deed === 'prostitution') ? 260 * Math.sin(Math.min(1, phase * 1.4) * Math.PI * 0.5) : 64;
      g.fillRect(330, 88, curtW, 330);
      if (wb1State.rules.deedIXMirror && ev.deed === 'seduction') {
        g.save();
        g.translate(760, 210);
        g.rotate(-0.28);
        g.fillStyle = 'rgba(180, 220, 245, 0.25)';
        g.strokeStyle = '#d7a64a';
        g.lineWidth = 2.5;
        g.fillRect(-18, -60, 36, 120);
        g.strokeRect(-18, -60, 36, 120);
        g.restore();
      }
    } else if (roomName === 'stairwell') {
      for (let s = 0; s < 7; s++) {
        g.strokeRect(250 + s * 55, floorY - (s + 1) * 32, 55, (s + 1) * 32);
      }
    } else if (roomName === 'cellar') {
      g.beginPath();
      g.arc(480, 260, 190, Math.PI, Math.PI * 2);
      g.stroke();
    } else if (roomName === 'attic') {
      g.beginPath();
      g.moveTo(120, floorY);
      g.lineTo(480, 74);
      g.lineTo(840, floorY);
      g.stroke();
    }
    g.restore();

    // Map Actor & Victim IDs
    const mapId = function (x) { return SELEC_META[x] ? SELEC_META[x].id : x; };
    const idA = mapId(ev.A);
    const idV = mapId(ev.V);
    const approach = Math.sin(Math.min(1, phase * 1.25) * Math.PI);

    const xA = 330 + approach * 88;
    const xV = 615 - approach * 32;

    const aAliveBefore = wb1State.selec2Mode ? stBefore.alive[ev.A] : stBefore.alive[idA];
    const vAliveBefore = wb1State.selec2Mode ? stBefore.alive[ev.V] : stBefore.alive[idV];
    const vAliveAfter = wb1State.selec2Mode ? stAfter.alive[ev.V] : stAfter.alive[idV];
    const vCurrentlyAlive = phase < 0.55 ? vAliveBefore : vAliveAfter;

    const aTied = !wb1State.selec2Mode && stBefore.tiedUntil[idA] != null && stepIdx < stBefore.tiedUntil[idA];
    const vTied = !wb1State.selec2Mode && ((stBefore.tiedUntil[idV] != null && stepIdx < stBefore.tiedUntil[idV]) || (ev.deed === 'tying' && phase > 0.5));

    const hasErr = ev.contradictions && ev.contradictions.length > 0;

    if (ev.salted) {
      g.fillStyle = 'rgba(20, 18, 15, 0.72)';
      g.fillRect(180, 150, 600, 190);
      g.strokeStyle = '#ebb24d';
      g.setLineDash([6, 5]);
      g.strokeRect(180, 150, 600, 190);
      g.setLineDash([]);
      g.fillStyle = '#ebb24d';
      g.textAlign = 'center';
      g.font = '700 15px SFMono-Regular, Menlo, monospace';
      g.fillText('SALTED NOTEBOOK ENTRY · SUPPRESSED AS RIVAL NOISE', W / 2, 232);
      g.fillStyle = '#efe8d8';
      g.font = 'italic 18px Georgia, serif';
      g.fillText(ROMAN[ev.deedIdx] + ' · ' + ev.deedName + ' (' + CAST_META[idA].name + ' → ' + CAST_META[idV].name + ') omitted from causal ledger.', W / 2, 268);
    } else {
      // Draw bystander witnesses quietly in corner if present
      if (!wb1State.selec2Mode && ev.witnesses && ev.witnesses.length) {
        ev.witnesses.forEach(function (wId, idx) {
          drawFlourSack(g, wId, 118 + idx * 84, floorY - 12, {
            scale: 0.46,
            phase: wb1State.t * 3 + idx,
            alive: stBefore.alive[wId],
            alpha: 0.78,
            label: CAST_META[wId].short + ' (witness)'
          });
        });
      }
      if (!wb1State.selec2Mode && ev.mirrorWitness) {
        drawFlourSack(g, ev.mirrorWitness, 835, floorY - 10, {
          scale: 0.46,
          phase: wb1State.t * 3,
          alive: true,
          highlightRing: '#7ec8e3',
          label: CAST_META[ev.mirrorWitness].short + ' (mirror)'
        });
      }

      // Draw Actor & Victim flour sacks
      const rigA = drawFlourSack(g, idA, xA, floorY, {
        scale: 0.76,
        lean: ev.stagedSuicide ? 0.34 : 0.22 * approach,
        squash: 1 + 0.05 * Math.sin(phase * Math.PI * 2),
        phase: wb1State.t * 4,
        alive: aAliveBefore,
        tied: aTied,
        drowsy: !wb1State.selec2Mode && stBefore.body[idA].indexOf('drowsy') !== -1,
        emptied: !wb1State.selec2Mode && stBefore.body[idA].indexOf('emptied') !== -1,
        blot: !wb1State.selec2Mode && stBefore.body[idA].indexOf('blot') !== -1,
        label: wb1State.selec2Mode ? (ev.A + ' (Doer)') : (CAST_META[idA].name + ' [' + idA + ']'),
        highlightRing: hasErr && (!aAliveBefore || aTied) ? '#ef5b4c' : null
      });

      const rigV = drawFlourSack(g, idV, xV, floorY, {
        scale: 0.76,
        lean: ev.deed === 'seduction' ? -0.18 * approach : -0.12 * approach,
        squash: vCurrentlyAlive ? (1 - 0.06 * approach) : 0.72,
        phase: wb1State.t * 4 + 1.4,
        alive: vCurrentlyAlive,
        tied: vTied,
        drowsy: !wb1State.selec2Mode && stAfter.body[idV].indexOf('drowsy') !== -1 && phase > 0.45,
        emptied: !wb1State.selec2Mode && stAfter.body[idV].indexOf('emptied') !== -1 && phase > 0.45,
        cinched: !wb1State.selec2Mode && stAfter.body[idV].indexOf('cinched') !== -1 && phase > 0.45,
        blot: !wb1State.selec2Mode && stAfter.body[idV].indexOf('blot') !== -1 && phase > 0.45,
        label: wb1State.selec2Mode ? (ev.V + ' (Victim)') : (CAST_META[idV].name + ' [' + idV + ']'),
        highlightRing: hasErr && !vAliveBefore ? '#ef5b4c' : (ev.stagedSuicide ? '#6dbd84' : null)
      });

      // Deed-specific procedural prop & gesture layer
      drawDeedPropOverlay(g, ev, rigA, rigV, phase, floorY);
    }

    // Fire embers from Step 9 onward
    if (stepIdx >= 8) {
      const emberCount = (stepIdx - 7) * 14;
      for (let i = 0; i < emberCount; i++) {
        const seed = Math.sin(i * 91.7 + 13.1) * 43758.5453;
        const frac = seed - Math.floor(seed);
        const rise = (wb1State.t * 0.45 + frac) % 1;
        const ex = ((i * 73) % W) + Math.sin(wb1State.t * 3 + i) * 14;
        const ey = H - rise * 380;
        g.fillStyle = 'rgba(255, ' + (120 + (i % 90)) + ', 52, ' + ((1 - rise) * 0.65) + ')';
        g.fillRect(ex, ey, 3, 3);
      }
    }

    // Top Cinema HUD Title Strip
    g.fillStyle = 'rgba(14, 12, 10, 0.78)';
    g.fillRect(16, 14, W - 32, 48);
    g.strokeStyle = hasErr ? '#ef5b4c' : (ev.stagedSuicide ? '#6dbd84' : 'rgba(239,232,216,0.28)');
    g.lineWidth = 1.2;
    g.strokeRect(16, 14, W - 32, 48);

    g.textAlign = 'left';
    g.fillStyle = '#e57a59';
    g.font = '700 11px SFMono-Regular, Menlo, monospace';
    const topKicker = wb1State.selec2Mode
      ? ('STEP ' + (stepIdx + 1) + '/12 · BRAFFORT 1977 SELEC2 PRINTOUT')
      : ('CHRONOLOGICAL STEP ' + (stepIdx + 1) + '/12 · COPYBOOK INDEX ' + ROMAN[ev.deedIdx] + ' · ' + ev.site.toUpperCase() + ' (' + ev.lightName.toUpperCase() + ')');
    g.fillText(topKicker, 28, 32);

    g.fillStyle = '#f6efe4';
    g.font = '600 17px Iowan Old Style, Palatino, Georgia, serif';
    const headline = wb1State.selec2Mode
      ? (ev.A + ' ' + ev.verb + ' ' + ev.V)
      : (CAST_META[idA].name + ' — ' + ev.deedName + ' → ' + CAST_META[idV].name);
    g.fillText(headline, 28, 52);

    if (hasErr) {
      g.textAlign = 'right';
      g.fillStyle = '#ff8070';
      g.font = '700 11.5px SFMono-Regular, Menlo, monospace';
      g.fillText('⚠ CONTRADICTION: ' + ev.contradictions[0].who + ' IS ' + ev.contradictions[0].why.toUpperCase(), W - 28, 44);
    } else if (ev.stagedSuicide) {
      g.textAlign = 'right';
      g.fillStyle = '#8ce0a4';
      g.font = '700 11.5px SFMono-Regular, Menlo, monospace';
      g.fillText('✓ WALDEMAR RULE: POST-MORTEM BLADE STAGES SUICIDE', W - 28, 44);
    }
  }

  function drawDeedPropOverlay(g, ev, rigA, rigV, phase, floorY) {
    const midX = (rigA.cx + rigV.cx) * 0.5;
    const midY = Math.min(rigA.midY, rigV.midY);
    g.save();
    if (ev.deed === 'knifing') {
      // Foldès steel blade arc
      const bx = rigA.cx + (rigV.cx - rigA.cx) * Math.min(1, phase * 1.35);
      const by = ev.stagedSuicide ? (floorY - 26) : (rigV.midY + 6);
      g.fillStyle = '#e4e8ee';
      g.strokeStyle = '#181410';
      g.lineWidth = 1.4;
      g.beginPath();
      g.moveTo(bx - 28, by - 5);
      g.lineTo(bx + 18, by);
      g.lineTo(bx - 24, by + 6);
      g.closePath();
      g.fill();
      g.stroke();
      if (ev.stagedSuicide) {
        g.fillStyle = '#8ce0a4';
        g.font = '700 11px SFMono-Regular, Menlo, monospace';
        g.textAlign = 'center';
        g.fillText('BLADE PLACED IN CORPSE GRIP (FABRICATED SUICIDE)', rigV.cx, floorY - 76);
      }
    } else if (ev.deed === 'seduction') {
      // John Whitney polar harmonic rose r = cos(4*theta)
      g.strokeStyle = 'rgba(216, 146, 235, 0.72)';
      g.lineWidth = 1.6;
      g.beginPath();
      const R = 28 * Math.sin(Math.min(1, phase * 1.3) * Math.PI * 0.5);
      for (let a = 0; a <= Math.PI * 2; a += 0.05) {
        const rr = R * Math.cos(4 * a);
        const px = midX + rr * Math.cos(a + phase * 2);
        const py = midY - 26 + rr * Math.sin(a + phase * 2);
        if (a === 0) g.moveTo(px, py); else g.lineTo(px, py);
      }
      g.stroke();
    } else if (ev.deed === 'gun') {
      g.fillStyle = '#abb2bd';
      g.fillRect(rigA.cx + 36, rigA.midY - 8, 26, 6);
      g.fillRect(rigA.cx + 36, rigA.midY - 2, 7, 12);
    } else if (ev.deed === 'drugging') {
      g.fillStyle = '#efe8dc';
      g.fillRect(midX - 9, midY, 18, 14);
      g.strokeStyle = '#8ce0a4';
      g.beginPath();
      g.arc(midX, midY - 8 - phase * 12, 4, 0, Math.PI * 2);
      g.stroke();
    } else if (ev.deed === 'blackmail' || ev.deed === 'prostitution') {
      for (let c = 0; c < 3; c++) {
        g.fillStyle = '#e0ac48';
        g.beginPath();
        g.arc(midX - 12 + c * 12, midY + 10, 5, 0, Math.PI * 2);
        g.fill();
      }
    } else if (ev.deed === 'strangling') {
      g.strokeStyle = '#c89b54';
      g.lineWidth = 3;
      g.beginPath();
      g.moveTo(rigA.cx + 22, rigA.midY);
      g.quadraticCurveTo(midX, rigV.topY + 14, rigV.cx, rigV.topY + 18);
      g.stroke();
    } else if (ev.deed === 'snooping') {
      g.fillStyle = 'rgba(255, 224, 140, 0.22)';
      g.beginPath();
      g.moveTo(rigA.cx + 18, rigA.midY - 12);
      g.lineTo(rigV.cx - 20, rigV.topY - 10);
      g.lineTo(rigV.cx + 20, floorY);
      g.closePath();
      g.fill();
    }
    g.restore();
  }

  /* ── 6. WORKBENCH II.A: DEED IX MIRROR DISSOLVE & ÉNIGMATIKA #3 PLAN ── */
  const mirrorState = {
    fade: 0, // 0 = blocked curtain, 1 = angled mirror optical witness
    witness: 'R',
    enigmatikaPlan: false
  };

  function updateMirrorLab() {
    const f = mirrorState.fade;
    const lbl = document.getElementById('mirrorFadeVal');
    if (lbl) {
      if (f < 0.15) lbl.textContent = f.toFixed(2) + ' · Take 1: Curtain Blocks Corridor (Ignorant)';
      else if (f > 0.85) lbl.textContent = f.toFixed(2) + ' · Take 2: Angled Mirror Grants Optical Witness';
      else lbl.textContent = f.toFixed(2) + ' · Optical Cross-Dissolve (“Perhaps”)';
    }
    const wMeta = CAST_META[mirrorState.witness];
    const box = document.getElementById('mirrorTraceReadout');
    if (box) {
      if (f < 0.5) {
        box.className = 'diagnostic-banner warn';
        box.innerHTML = '<strong>Take 1 Epistemic State (<code>fade = ' + f.toFixed(2) + '</code>):</strong> ' +
          wMeta.name + ' stands at the exact corridor alcove coordinates <code>(x=132, y=318)</code>, but the drawn bedroom partition blocks the direct sightline to <code>IX · Seduction (Ogiva ↔ Belindo)</code>. ' +
          '<strong>Result:</strong> <code>know[' + mirrorState.witness + ']</code> omits Deed IX → downstream <code>I · Blackmail</code> lacks secret prerequisite.';
      } else {
        box.className = 'diagnostic-banner ok';
        box.innerHTML = '<strong>Take 2 Epistemic State (<code>fade = ' + f.toFixed(2) + '</code> · Mirror Active):</strong> ' +
          'Without moving a single tenant or altering the burned index, an angled wall mirror at <code>42°</code> reflects the bedroom embrace around the partition straight to ' + wMeta.name + '’s eye! ' +
          '<strong>Downstream Consequence:</strong> <code>know[' + mirrorState.witness + ']</code> acquires Deed IX, licensing <code>' + wMeta.short + ' → Ogiva</code> Blackmail/Slander and shifting Skiller’s complicity audit.';
      }
    }
  }

  function drawMirrorCanvas(nowSec) {
    const canvas = document.getElementById('mirrorCanvas');
    if (!canvas) return;
    const W = 900, H = 506;
    const g = setupHiDPI(canvas, W, H);
    const f = mirrorState.fade;

    if (mirrorState.enigmatikaPlan) {
      // Énigmatika no. 3 architectural floorplan blueprint mode (Baudou & Annie Matiquat)
      g.fillStyle = '#16222f';
      g.fillRect(0, 0, W, H);
      g.strokeStyle = 'rgba(175, 215, 245, 0.14)';
      g.lineWidth = 1;
      for (let x = 0; x < W; x += 30) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); }
      for (let y = 0; y < H; y += 30) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }

      // Walls & Partition
      g.strokeStyle = '#e6f2ff';
      g.lineWidth = 4;
      g.strokeRect(60, 60, 780, 386);
      // Corridor dividing wall with doorway gap
      g.beginPath();
      g.moveTo(290, 60);
      g.lineTo(290, 295);
      g.moveTo(290, 385);
      g.lineTo(290, 446);
      g.stroke();

      // Velvet curtain across doorway
      g.strokeStyle = '#ff8570';
      g.lineWidth = 5;
      g.beginPath();
      g.moveTo(298, 290);
      g.lineTo(298, 388 - f * 52);
      g.stroke();

      // Observer node (Corridor Alcove) & Seduction nodes (Bedroom)
      const obs = [165, 342], sed = [560, 215], mir = [765, 335];

      // Blocked direct ray
      g.strokeStyle = 'rgba(255, 115, 100, 0.65)';
      g.lineWidth = 1.8;
      g.setLineDash([6, 5]);
      g.beginPath();
      g.moveTo(obs[0], obs[1]);
      g.lineTo(290, 292);
      g.stroke();
      g.setLineDash([]);

      // Angled wall mirror & reflected sightline cone (fades in with f)
      if (f > 0.01) {
        g.save();
        g.globalAlpha = Math.max(0.15, f);
        // Sightline ray: sed -> mir -> obs through open lower doorway gap!
        g.fillStyle = 'rgba(125, 232, 180, 0.14)';
        g.beginPath();
        g.moveTo(obs[0], obs[1]);
        g.lineTo(mir[0] - 12, mir[1] - 28);
        g.lineTo(sed[0], sed[1]);
        g.lineTo(mir[0] + 10, mir[1] + 28);
        g.closePath();
        g.fill();

        g.strokeStyle = '#7de8b4';
        g.lineWidth = 2.4;
        g.beginPath();
        g.moveTo(sed[0], sed[1]);
        g.lineTo(mir[0], mir[1]);
        g.lineTo(obs[0], obs[1]);
        g.stroke();

        // Mirror plate at 42 deg
        g.translate(mir[0], mir[1]);
        g.rotate(-0.68);
        g.strokeStyle = '#ffd66b';
        g.lineWidth = 5;
        g.beginPath();
        g.moveTo(-42, 0);
        g.lineTo(42, 0);
        g.stroke();
        g.restore();
      }

      // Nodes & Architectural Labels
      const dotNode = function (pt, col, txt) {
        g.fillStyle = col;
        g.beginPath(); g.arc(pt[0], pt[1], 11, 0, Math.PI * 2); g.fill();
        g.strokeStyle = '#fff'; g.lineWidth = 2; g.stroke();
        g.fillStyle = '#e6f2ff';
        g.font = '700 11px SFMono-Regular, Menlo, monospace';
        g.textAlign = 'center';
        g.fillText(txt, pt[0], pt[1] - 17);
      };
      dotNode(obs, CAST_META[mirrorState.witness].accent, 'OBSERVER: ' + CAST_META[mirrorState.witness].short.toUpperCase());
      dotNode([sed[0] - 28, sed[1]], '#7a3b8f', 'OGIVA (O)');
      dotNode([sed[0] + 32, sed[1] + 8], '#2a2622', 'BELINDO (B)');

      g.textAlign = 'left';
      g.fillStyle = '#ffd66b';
      g.font = '700 12px SFMono-Regular, Menlo, monospace';
      g.fillText('ÉNIGMATIKA NO. 3 · TOPOGRAPHY OF PHANTOM PLACES (ARCHITECTURAL SIGHTLINE PLAN)', 78, 42);
      g.fillStyle = '#b9d6f2';
      g.font = '11px SFMono-Regular, Menlo, monospace';
      g.fillText('CORRIDOR ALCOVE', 92, 92);
      g.fillText('OGIVA’S BEDROOM · DEED IX (SEDUCTION)', 322, 92);
      g.fillText('Direct sightline: OCCLUDED by masonry wall · Reflected mirror ray (θ = 42°): ' + (f >= 0.5 ? 'OPTICAL WITNESS ACQUIRED' : 'SUB-THRESHOLD (' + f.toFixed(2) + ')'), 78, 478);
      return;
    }

    // Theatrical Cross-Dissolve Room View
    g.fillStyle = '#171412';
    g.fillRect(0, 0, W, H);
    const floorY = 416;

    // Corridor Left + Bedroom Right
    g.fillStyle = '#1e1a17';
    g.fillRect(40, 56, 235, 360);
    g.fillStyle = '#29211d';
    g.fillRect(285, 56, 575, 360);

    // Dividing partition wall
    g.fillStyle = '#3d342c';
    g.fillRect(272, 56, 16, 230);

    // Observer in Corridor Alcove
    drawFlourSack(g, mirrorState.witness, 148, floorY, {
      scale: 0.68,
      lean: 0.14,
      phase: nowSec * 2.4,
      alive: true,
      highlightRing: f >= 0.5 ? '#7de8b4' : null,
      label: CAST_META[mirrorState.witness].short + ' (Alcove)'
    });

    // Ogiva & Belindo in Bedroom performing IX · Seduction (Real PAE-04 09-seduction.js rig when loaded)
    const sedLoopT = (nowSec * 0.95) % 5.95;
    let sedBufReady = false;
    if (hasPaeDeeds()) {
      const bufs = getPaeBuffers();
      const qS = bufs.offA.getContext('2d');
      sedBufReady = renderPaeDeed1920(qS, 'seduction', sedLoopT, 'O', 'B', null, false, null, 8);
      if (sedBufReady) {
        g.save();
        g.beginPath();
        g.rect(285, 56, 575, 360);
        g.clip();
        g.drawImage(bufs.offA, 285, 56, 575, 360);
        g.restore();
      }
    }
    if (!sedBufReady) {
      const sway = Math.sin(nowSec * 2.2) * 0.12;
      drawFlourSack(g, 'O', 475, floorY, {
        scale: 0.72,
        lean: 0.18 + sway,
        phase: nowSec * 3,
        alive: true,
        label: 'Ogiva (O)'
      });
      drawFlourSack(g, 'B', 595, floorY, {
        scale: 0.68,
        lean: -0.15 + sway,
        phase: nowSec * 3,
        alive: true,
        label: 'Belindo (B)'
      });
    }

    // Take 1 Layer: Heavy Velvet Curtain Occluding Threshold (alpha = 1 - f * 0.85)
    g.save();
    g.globalAlpha = 1 - f * 0.78;
    g.fillStyle = '#5e2824';
    g.fillRect(274, 276, 26, 140);
    g.strokeStyle = '#9e473e';
    g.strokeRect(274, 276, 26, 140);
    g.restore();

    // Take 2 Layer: Angled Gilt Wall Mirror + Reflected Virtual Image & Ray (alpha = f)
    if (f > 0.01) {
      g.save();
      g.globalAlpha = f;
      // Gilt angled mirror on right bedroom wall
      g.translate(788, 258);
      g.rotate(-0.22);
      const mGrad = g.createLinearGradient(-28, -82, 28, 82);
      mGrad.addColorStop(0, '#2c3d4f');
      mGrad.addColorStop(0.5, '#607d94');
      mGrad.addColorStop(1, '#24313d');
      g.fillStyle = mGrad;
      g.fillRect(-26, -84, 52, 168);

      if (sedBufReady) {
        const bufs = getPaeBuffers();
        g.save();
        g.beginPath();
        g.rect(-23, -80, 46, 160);
        g.clip();
        g.scale(-1, 1);
        g.globalAlpha = f * 0.92;
        g.drawImage(bufs.offA, 480, 140, 960, 820, -24, -80, 48, 160);
        g.restore();
      } else {
        // Reflected miniature silhouettes inside the mirror glass
        g.fillStyle = '#f0e4c8';
        g.beginPath(); g.ellipse(-7, 18, 9, 26, 0.15, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#7a3b8f';
        g.beginPath(); g.arc(-7, -6, 9, Math.PI, Math.PI * 2); g.fill();
        g.fillStyle = '#e8d5ae';
        g.beginPath(); g.ellipse(10, 20, 13, 24, -0.12, 0, Math.PI * 2); g.fill();
      }
      g.strokeStyle = '#d8a648';
      g.lineWidth = 4;
      g.strokeRect(-26, -84, 52, 168);
      g.restore();

      // Optical reflection beam from Seduction -> Mirror -> Observer eye
      g.save();
      g.globalAlpha = f * 0.85;
      g.strokeStyle = '#8ce0b8';
      g.lineWidth = 2;
      g.setLineDash([6, 4]);
      g.beginPath();
      g.moveTo(535, 290);
      g.lineTo(776, 268);
      g.lineTo(164, 338);
      g.stroke();
      g.setLineDash([]);
      g.restore();
    }

    // Floor line & Top Caption
    g.strokeStyle = 'rgba(239,232,216,0.22)';
    g.beginPath(); g.moveTo(40, floorY); g.lineTo(860, floorY); g.stroke();

    g.fillStyle = 'rgba(14,12,10,0.8)';
    g.fillRect(40, 14, 820, 34);
    g.fillStyle = '#efe8d8';
    g.font = '700 11.5px SFMono-Regular, Menlo, monospace';
    g.textAlign = 'left';
    g.fillText('DEED IX MIRROR DISSOLVE · FADE = ' + f.toFixed(2) + (f >= 0.5 ? ' → MIRROR CREATES WITNESS' : ' → WALL/CURTAIN BLOCKS WITNESS'), 52, 35);
  }

  /* ── 7. WORKBENCH II.B: SEDUCTION METAMORPHOSIS & CREPAX 4-PANEL STRIP ── */
  const seductionState = {
    morph: 0, // 0 = Ogiva -> Belindo, 1 = Inigo -> Ogiva
    nails: true,
    cigarette: true,
    keyhole: true,
    selectedPanel: 0
  };

  function drawSeductionCanvas(nowSec) {
    const canvas = document.getElementById('seductionCanvas');
    if (!canvas) return;
    const W = 840, H = 472;
    const g = setupHiDPI(canvas, W, H);
    const m = seductionState.morph;

    g.fillStyle = '#161316';
    g.fillRect(0, 0, W, H);
    const floorY = 396;

    // Cross-fade Take A (Ogiva -> Belindo, alpha = 1 - m) vs Take B (Inigo -> Ogiva, alpha = m)
    let paeDualDrawn = false;
    if (hasPaeDeeds()) {
      const bufs = getPaeBuffers();
      const lt = (nowSec * 0.92) % 5.95;
      if (1 - m > 0.01) {
        renderPaeDeed1920(bufs.offA.getContext('2d'), 'seduction', lt, 'O', 'B', null, false, null, 8);
        g.save();
        g.globalAlpha = 1 - m;
        g.drawImage(bufs.offA, 0, 0, W, H);
        g.restore();
      }
      if (m > 0.01) {
        renderPaeDeed1920(bufs.offB.getContext('2d'), 'seduction', lt, 'I', 'O', null, false, null, 8);
        g.save();
        g.globalAlpha = m;
        g.drawImage(bufs.offB, 0, 0, W, H);
        g.restore();
      }
      paeDualDrawn = true;
    }
    if (!paeDualDrawn) {
      const sway = Math.sin(nowSec * 2.4) * 0.14;
      if (1 - m > 0.02) {
        drawFlourSack(g, 'O', 300 + sway * 24, floorY, {
          scale: 0.78, lean: 0.22, phase: nowSec * 3.2, alpha: 1 - m, label: 'Ogiva (Seducer)'
        });
        drawFlourSack(g, 'B', 535 - sway * 18, floorY, {
          scale: 0.74, lean: -0.14, phase: nowSec * 3.2 + 0.6, alpha: 1 - m, label: 'Belindo (Seduced)'
        });
      }
      if (m > 0.02) {
        drawFlourSack(g, 'I', 310 + sway * 26, floorY, {
          scale: 0.80, lean: 0.25, phase: nowSec * 3.2, alpha: m, label: 'Inigo (Seducer)'
        });
        drawFlourSack(g, 'O', 525 - sway * 20, floorY, {
          scale: 0.78, lean: -0.20, phase: nowSec * 3.2 + 0.4, alpha: m, label: 'Ogiva (Seduced)'
        });
      }
    }

    // Prop 1: Cigarette smoke ribbon
    if (seductionState.cigarette) {
      const cigX = m < 0.5 ? 348 : 362;
      const cigY = 278;
      g.fillStyle = '#f4efe6';
      g.fillRect(cigX, cigY, 22, 4);
      g.fillStyle = '#ff6b35';
      g.beginPath(); g.arc(cigX + 23, cigY + 2, 3, 0, Math.PI * 2); g.fill();
      g.strokeStyle = 'rgba(235, 228, 240, 0.42)';
      g.lineWidth = 2;
      g.beginPath();
      g.moveTo(cigX + 24, cigY);
      for (let y = 1; y <= 90; y += 6) {
        g.lineTo(cigX + 24 + Math.sin(nowSec * 2 + y * 0.08) * (8 + y * 0.14), cigY - y);
      }
      g.stroke();
    }

    // Prop 2: Ogiva's Painted Nails (Barthes's obtuse third meaning / Eisensteinian detail)
    if (seductionState.nails) {
      const insetX = 608, insetY = 82, insetW = 196, insetH = 112;
      g.fillStyle = 'rgba(24, 18, 26, 0.92)';
      g.fillRect(insetX, insetY, insetW, insetH);
      g.strokeStyle = '#c67be0';
      g.lineWidth = 1.6;
      g.strokeRect(insetX, insetY, insetW, insetH);

      g.fillStyle = '#e7c2f5';
      g.font = '700 9.5px SFMono-Regular, Menlo, monospace';
      g.textAlign = 'left';
      g.fillText('OBTUSE DETAIL · OGIVA’S NAILS', insetX + 10, insetY + 18);

      // Stylized close-up fingers + crimson-violet lacquered nails
      for (let k = 0; k < 4; k++) {
        const fx = insetX + 28 + k * 36;
        const fy = insetY + 86 - Math.sin(k * 0.9 + m * 2) * 10;
        g.fillStyle = '#f0e4c8';
        g.beginPath();
        g.roundRect ? g.roundRect(fx, fy - 24, 18, 42, 8) : g.rect(fx, fy - 24, 18, 42);
        g.fill();
        g.fillStyle = '#9e1f52';
        g.beginPath();
        g.ellipse(fx + 9, fy - 22, 6.5, 10, 0, 0, Math.PI * 2);
        g.fill();
      }
    }

    // Prop 3: Brass Keyhole Vignette
    if (seductionState.keyhole) {
      g.save();
      g.strokeStyle = 'rgba(215, 172, 92, 0.55)';
      g.lineWidth = 3;
      g.beginPath();
      g.arc(W / 2, 232, 146, -Math.PI * 1.22, Math.PI * 0.22);
      g.lineTo(W / 2 + 54, 446);
      g.lineTo(W / 2 - 54, 446);
      g.closePath();
      g.stroke();
      g.restore();
    }

    // INVARIANT CHARRED COPYBOOK HEADER AT TOP CENTER
    g.fillStyle = '#fdf8f2';
    g.fillRect(250, 16, 340, 44);
    g.strokeStyle = '#131311';
    g.lineWidth = 2;
    g.strokeRect(250, 16, 340, 44);
    // Charred right edge where page number burned away
    g.fillStyle = '#1e1916';
    g.beginPath();
    g.moveTo(548, 16); g.lineTo(590, 16); g.lineTo(590, 60); g.lineTo(540, 60);
    g.lineTo(552, 46); g.lineTo(538, 31); g.closePath();
    g.fill();

    g.fillStyle = '#131311';
    g.font = '700 18px Iowan Old Style, Palatino, Georgia, serif';
    g.textAlign = 'center';
    g.fillText('IX · SEDUCTION   p. ██', 402, 44);
  }

  function buildCrepaxStrip() {
    const container = document.getElementById('crepaxStrip');
    if (!container) return;
    const panels = [
      {
        cap: 'Panel 1 · Burned Index Anchorage',
        morphTarget: 0.0,
        svg: '<svg class="crepax-svg" viewBox="0 0 240 180" role="img" aria-label="Crepax Panel 1: Charred index page">' +
          '<rect width="240" height="180" fill="#faf6ee"/>' +
          '<rect x="28" y="20" width="164" height="140" fill="#fff" stroke="#141414" stroke-width="2.5"/>' +
          '<path d="M168 20 L192 20 L192 160 L158 160 L172 128 L160 95 L176 58 Z" fill="#181512"/>' +
          '<text x="42" y="54" font-family="Georgia,serif" font-size="11" fill="#141414">VII. Tying ........ ██</text>' +
          '<text x="42" y="76" font-family="Georgia,serif" font-size="11" fill="#141414">VIII. Assault ..... ██</text>' +
          '<rect x="38" y="88" width="122" height="20" fill="#141414"/>' +
          '<text x="44" y="102" font-family="Georgia,serif" font-weight="bold" font-size="12" fill="#faf6ee">IX. SEDUCTION</text>' +
          '<text x="42" y="128" font-family="Georgia,serif" font-size="11" fill="#141414">X. Slander ........ ██</text>' +
          '</svg>'
      },
      {
        cap: 'Panel 2 · Close-Up: Ogiva’s Lacquered Nails',
        morphTarget: 0.25,
        svg: '<svg class="crepax-svg" viewBox="0 0 240 180" role="img" aria-label="Crepax Panel 2: Ogiva painted fingernails">' +
          '<rect width="240" height="180" fill="#faf6ee"/>' +
          '<line x1="0" y1="45" x2="240" y2="45" stroke="#141414" stroke-width="1.5"/>' +
          '<path d="M40 165 Q75 85 110 92 Q130 96 142 165" fill="none" stroke="#141414" stroke-width="2.5"/>' +
          '<ellipse cx="96" cy="88" rx="7" ry="12" fill="#7a3b8f" transform="rotate(-14 96 88)"/>' +
          '<ellipse cx="122" cy="94" rx="7" ry="12" fill="#7a3b8f" transform="rotate(8 122 94)"/>' +
          '<ellipse cx="146" cy="108" rx="6.5" ry="11" fill="#7a3b8f" transform="rotate(20 146 108)"/>' +
          '<line x1="115" y1="74" x2="195" y2="58" stroke="#141414" stroke-width="3"/>' +
          '<circle cx="197" cy="57" r="3.5" fill="#9e331e"/>' +
          '<text x="14" y="28" font-family="monospace" font-size="10" fill="#141414">BARTHES OBTUSE THIRD MEANING</text>' +
          '</svg>'
      },
      {
        cap: 'Panel 3 · Split Threshold & Divided Gaze',
        morphTarget: 0.65,
        svg: '<svg class="crepax-svg" viewBox="0 0 240 180" role="img" aria-label="Crepax Panel 3: Split comic gutter threshold">' +
          '<rect width="240" height="180" fill="#faf6ee"/>' +
          '<rect x="114" y="0" width="12" height="180" fill="#141414"/>' +
          '<circle cx="62" cy="86" r="34" fill="#f0e4c8" stroke="#141414" stroke-width="2"/>' +
          '<path d="M28 80 Q62 34 96 80" fill="#7a3b8f"/>' +
          '<circle cx="182" cy="92" r="30" fill="#e2cea5" stroke="#141414" stroke-width="2"/>' +
          '<line x1="76" y1="86" x2="164" y2="92" stroke="#9e331e" stroke-width="1.8" stroke-dasharray="4 3"/>' +
          '<text x="14" y="164" font-family="monospace" font-size="9.5" fill="#141414">O → B  //  GUTTER FADE  //  I → O</text>' +
          '</svg>'
      },
      {
        cap: 'Panel 4 · Simultaneous Co-Presence',
        morphTarget: 1.0,
        svg: '<svg class="crepax-svg" viewBox="0 0 240 180" role="img" aria-label="Crepax Panel 4: Simultaneous comic montage">' +
          '<rect width="240" height="180" fill="#181518"/>' +
          '<circle cx="120" cy="90" r="62" fill="none" stroke="#d8a648" stroke-width="2"/>' +
          '<ellipse cx="95" cy="108" rx="22" ry="42" fill="#e2cea5" fill-opacity="0.82"/>' +
          '<ellipse cx="142" cy="104" rx="18" ry="46" fill="#f0e4c8" fill-opacity="0.85"/>' +
          '<path d="M124 64 Q142 42 160 64" fill="#7a3b8f"/>' +
          '<text x="120" y="24" text-anchor="middle" font-family="monospace" font-size="9.5" fill="#f6efe4">LINUS NO. 352 (JULY 1994) RELAY</text>' +
          '</svg>'
      }
    ];

    container.innerHTML = '';
    panels.forEach(function (p, idx) {
      const div = document.createElement('div');
      div.className = 'crepax-panel' + (idx === 0 ? ' active-cue' : '');
      div.innerHTML = '<div class="crepax-cap"><b>' + p.cap + '</b></div>' + p.svg;
      div.addEventListener('click', function () {
        seductionState.morph = p.morphTarget;
        const sl = document.getElementById('seductionMorphSlider');
        if (sl) sl.value = String(p.morphTarget);
        updateSeductionLabel();
        container.querySelectorAll('.crepax-panel').forEach(function (el, j) {
          el.classList.toggle('active-cue', j === idx);
        });
      });
      container.appendChild(div);
    });
  }

  function updateSeductionLabel() {
    const m = seductionState.morph;
    const el = document.getElementById('seductionMorphVal');
    if (!el) return;
    if (m < 0.2) el.textContent = m.toFixed(2) + ' · Ogiva (O) → Belindo (B)';
    else if (m > 0.8) el.textContent = m.toFixed(2) + ' · Inigo (I) → Ogiva (O)';
    else el.textContent = m.toFixed(2) + ' · Mid-Dissolve Superposition (Both Castings)';
  }

  /* ── 8. WORKBENCH II.C: THE FOUR DOORWAYS & CASE D COMPLICITY CONTROL ── */
  const doorwayState = {
    pos: 0, // 0..3 continuous across 4 doorway fades
    autoPlay: false
  };

  const DOORWAY_STOPS = [
    { title: 'Fade 1 · Insurer Skiller Rings at the Boarding House', sub: 'Morning before the fire: four policies signed at Widow Roessler’s threshold.' },
    { title: 'Fade 2 · Waldemar Casts Himself at the Threshold', sub: 'The programmer enters his own mental film, peering past the doorframe into the house.' },
    { title: 'Fade 3 · Rival Programmer / Salted Copybook Noise', sub: 'A doctored plastic-bound notebook is slipped across the threshold to trap the inquiry.' },
    { title: 'Fade 4 · Waldemar’s Own Doorbell & Approaching Fire Sirens', sub: 'The identical doorway recurs at Waldemar’s cottage—the bell rings as red sirens close in.' }
  ];

  function drawDoorwayCanvas(nowSec) {
    const canvas = document.getElementById('doorwayCanvas');
    if (!canvas) return;
    const W = 840, H = 472;
    const g = setupHiDPI(canvas, W, H);
    const pos = doorwayState.pos;
    const idx0 = Math.min(3, Math.floor(pos));
    const idx1 = Math.min(3, idx0 + 1);
    const frac = pos - idx0;

    g.fillStyle = '#11100e';
    g.fillRect(0, 0, W, H);

    function renderTake(k, alpha) {
      if (alpha <= 0.01) return;
      g.save();
      g.globalAlpha = alpha;

      // Invariant architectural doorway geometry (fixed camera composition across all 4 fades!)
      const dX = 290, dY = 58, dW = 260, dH = 354;
      g.fillStyle = k === 3 ? '#221414' : '#1d1a16';
      g.fillRect(0, 0, W, H);

      // Rotating fire-brigade siren wash on Take 4
      if (k === 3) {
        const siren = 0.5 + 0.5 * Math.sin(nowSec * 7.5);
        const sGrad = g.createRadialGradient(W * 0.5, 190, 20, W * 0.5, 190, 420);
        sGrad.addColorStop(0, 'rgba(235, 52, 36, ' + (0.16 + 0.28 * siren) + ')');
        sGrad.addColorStop(1, 'rgba(0,0,0,0)');
        g.fillStyle = sGrad;
        g.fillRect(0, 0, W, H);
      }

      // Outer doorframe casing
      g.fillStyle = '#2c2620';
      g.fillRect(dX - 18, dY - 16, dW + 36, dH + 16);
      // Threshold interior opening
      g.fillStyle = k === 0 ? '#3a2f23' : k === 1 ? '#232830' : k === 2 ? '#292218' : '#3b1912';
      g.fillRect(dX, dY, dW, dH);

      // Doorbell button at right jamb (rings on Take 1 & Take 4!)
      const bellGlow = (k === 0 || k === 3) ? (0.5 + 0.5 * Math.sin(nowSec * 12)) : 0.15;
      g.fillStyle = 'rgba(255, 205, 96, ' + (0.35 + 0.65 * bellGlow) + ')';
      g.beginPath();
      g.arc(dX + dW + 9, 232, 5.5, 0, Math.PI * 2);
      g.fill();
      if (k === 0 || k === 3) {
        g.strokeStyle = 'rgba(255, 210, 110, ' + bellGlow + ')';
        g.lineWidth = 1.5;
        g.beginPath();
        g.arc(dX + dW + 9, 232, 11 + bellGlow * 9, 0, Math.PI * 2);
        g.stroke();
      }

      // Half-open door leaf
      const ajar = k === 2 ? 0.35 : 0.62;
      g.fillStyle = '#181410';
      g.fillRect(dX, dY, dW * (1 - ajar), dH);
      g.strokeStyle = 'rgba(239,232,216,0.3)';
      g.strokeRect(dX - 18, dY - 16, dW + 36, dH + 16);

      // Visitor figure on the identical threshold coordinate
      if (k === 0) {
        // Skiller with briefcase & 4 insurance policies
        g.fillStyle = '#151515';
        g.fillRect(430, 178, 56, 170);
        g.beginPath(); g.arc(458, 154, 20, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#8f2511';
        g.fillRect(486, 266, 42, 32);
        g.fillStyle = '#fdf8f2';
        g.font = '700 9px monospace';
        g.fillText('4 POLICIES', 489, 286);
      } else if (k === 1) {
        // Waldemar translucent self-projection + computer printout ribbon
        g.strokeStyle = '#9ad1f5';
        g.lineWidth = 2;
        g.setLineDash([4, 3]);
        g.strokeRect(426, 168, 62, 184);
        g.beginPath(); g.arc(457, 146, 20, 0, Math.PI * 2); g.stroke();
        g.setLineDash([]);
        g.fillStyle = 'rgba(240, 248, 255, 0.8)';
        g.fillRect(402, 236, 36, 78);
      } else if (k === 2) {
        // Rival hand slipping plastic-sheathed copybook across threshold
        g.fillStyle = '#121212';
        g.fillRect(410, 364, 96, 16);
        g.fillStyle = '#d78410';
        g.fillRect(424, 382, 68, 22);
        g.strokeStyle = '#fdf8f2';
        g.strokeRect(424, 382, 68, 22);
      } else {
        // Waldemar inside his own apartment as exterior shadow & sirens arrive
        g.fillStyle = '#0c0a09';
        g.fillRect(432, 172, 58, 180);
        g.beginPath(); g.arc(461, 148, 21, 0, Math.PI * 2); g.fill();
        // Computer listing on desk in foreground
        g.fillStyle = '#ebe2d0';
        g.fillRect(148, 344, 118, 68);
        g.fillStyle = '#9e331e';
        g.font = '700 9.5px monospace';
        g.fillText('SELEC2 / CASE D', 155, 366);
      }

      g.restore();
    }

    renderTake(idx0, 1 - frac);
    if (idx1 !== idx0) renderTake(idx1, frac);

    const activeStop = DOORWAY_STOPS[Math.round(pos)] || DOORWAY_STOPS[0];
    g.fillStyle = 'rgba(14, 12, 10, 0.84)';
    g.fillRect(20, 14, W - 40, 42);
    g.fillStyle = '#e57a59';
    g.font = '700 11px SFMono-Regular, Menlo, monospace';
    g.textAlign = 'left';
    g.fillText(activeStop.title.toUpperCase(), 32, 31);
    g.fillStyle = '#efe8d8';
    g.font = '13px Georgia, serif';
    g.fillText(activeStop.sub, 32, 48);
  }

  const CASE_D_MODES = {
    unconstrained: {
      widowPct: 84.0, widowVoid: false, widowText: '84.0% PAYS',
      firePct: 92.8, fireVoid: false, fireText: '92.8% PAYS',
      cls: 'ok',
      msg: '<strong>Unconstrained 12¹² Prior:</strong> Before imposing any formal rules, Widow Roessler’s life policy pays in <code>84.03%</code> of the <code>8,916,100,448,256</code> worlds and fire insurance pays in <code>92.8%</code>.'
    },
    five_rules: {
      widowPct: 79.4, widowVoid: false, widowText: '79.4% PAYS',
      firePct: 95.8, fireVoid: false, fireText: '95.8% PAYS',
      cls: 'warn',
      msg: '<strong>Actuarial Confounder (<code>50/63 = 79.37%</code>):</strong> Merely enforcing five “neutral” physical rules silently drops Widow Roessler’s life payout by <code>−4.6 pp</code> (concentrating survivals into suicide-voided paths) while raising fire exposure to <code>95.8%</code>!'
    },
    salt_suicide: {
      widowPct: 0, widowVoid: true, widowText: 'VOID (0%)',
      firePct: 95.8, fireVoid: false, fireText: '95.8% PAYS',
      cls: 'err',
      msg: '<strong>Case D Reader Complicity — Salted Suicide Clause:</strong> By planting <code>III · Incitement to Suicide → Widow Roessler</code> in the copybook, <em>you</em> void Ogiva’s South African heir’s life claim outright—saving Skiller’s life desk 100%.'
    },
    suppress_knife: {
      widowPct: 91.2, widowVoid: false, widowText: '91.2% PAYS',
      firePct: 95.8, fireVoid: false, fireText: '95.8% PAYS',
      cls: 'ok',
      msg: '<strong>Case D Reader Complicity — Suppressing Staged Blade:</strong> Reclassifying <code>IV · Knifing</code> as post-mortem suicide fabrication overturns the suicide exclusion and restores payout eligibility for the beneficiary.'
    },
    frame_arson: {
      widowPct: 18.5, widowVoid: true, widowText: 'VOIDED',
      firePct: 0, fireVoid: true, fireText: 'VOID (FRAUD)',
      cls: 'err',
      msg: '<strong>Case D Reader Complicity — Mutual Arson Conspiracy:</strong> Attributing the 13th unindexed verb (<em>To Set Ablaze</em>) to Inigo/Ogiva fraud relieves Skiller’s company of both fire and wig-collection indemnities—making the analyst Skiller’s accomplice.'
    }
  };

  function updateCaseDControl() {
    const sel = document.getElementById('caseDSelect');
    if (!sel) return;
    const cfg = CASE_D_MODES[sel.value] || CASE_D_MODES.five_rules;
    const wBar = document.getElementById('polWidowBar');
    const fBar = document.getElementById('polFireBar');
    wBar.style.width = Math.max(4, cfg.widowPct) + '%';
    wBar.classList.toggle('void', cfg.widowVoid);
    fBar.style.width = Math.max(4, cfg.firePct) + '%';
    fBar.classList.toggle('void', cfg.fireVoid);
    document.getElementById('polWidowPct').textContent = cfg.widowText;
    document.getElementById('polFirePct').textContent = cfg.fireText;
    const box = document.getElementById('caseDVerdictBox');
    box.className = 'diagnostic-banner ' + cfg.cls;
    box.innerHTML = cfg.msg;
  }

  /* ── 9. WORKBENCH III.A: LE LIONNAIS MATRIX + DUBOIS ROLE-TRANSFER ── */
  const CAUSES_10 = [
    { key: 'known', label: '1. Known Character', ex: 'Classic closed-circle suspect (R, B, I, O)' },
    { key: 'periph', label: '2. Peripheral Figure', ex: 'Walk-on servant, postman, rival programmer' },
    { key: 'animal', label: '3. Animal', ex: 'Poe’s orangutan (“Murders in the Rue Morgue”)' },
    { key: 'nature', label: '4. Natural Force', ex: 'Lightning, flood, spontaneous combustion' },
    { key: 'et', label: '5. Extraterrestrial', ex: 'Sci-fi / xenomorphic intervention' },
    { key: 'devil', label: '6. Devil / Demon', ex: 'Occult / supernatural culprit' },
    { key: 'zombie', label: '7. Zombie / Undead', ex: 'Dead actor acting again (SELEC2 bug!)' },
    { key: 'virus', label: '8. Intelligent Virus', ex: 'Contagion / algorithmic self-replication' },
    { key: 'suicide', label: '9. Suicide', ex: 'Victim kills self (Slot III / Waldemar staged IV)' },
    { key: 'accident', label: '10. Accident', ex: 'Unintended lamp knock (VTX-0.1 Case A)' }
  ];

  const CASES_AD = [
    {
      code: 'Case A',
      title: 'Early Knowledge (Known from the Outset)',
      sub: 'Known to both police & reader, or reader alone (Columbo / inverted mystery)',
      houseNote: 'In PAE-04’s 12¹² Array, selecting a single base-12 address gives the omniscient viewer Case A transparency while tenants remain in partial darkness.'
    },
    {
      code: 'Case B',
      title: 'Late Disclosure (Standard Whodunit)',
      sub: 'Hidden until the end (Eleni Kosma: cover vs. text; Dennis Duncan 2019: author or P. G. Wodehouse editor culprit)',
      houseNote: 'Waldemar starts believing he is in Case B—running combinatorics to unmask a single final culprit hidden behind the burned index.'
    },
    {
      code: 'Case C',
      title: 'Unsettled / Multiple / Undecidable',
      sub: 'Remains open or plural (Riccardo Stracuzzi on Gadda’s Pasticciaccio, Edinburgh Journal of Gadda Studies no. 1)',
      houseNote: 'Without clinamen or extra traces, 746,496 symmetric castings and 601.5B consistent histories leave the burned house suspended in Case C.'
    },
    {
      code: 'Case D',
      title: 'The Reader Is the Culprit',
      sub: 'No known non-supernatural / non-hoax precedent in 1972 (Le Lionnais’s challenge)',
      houseNote: 'Realized when the reader/analyst’s own constraint selection or salted clue determines guilt and voids Widow Roessler’s policy (Peter Lovesey 1989, Jean-Louis Bailly 1990, Raul Montanari 1997).'
    }
  ];

  const DUBOIS_MODES = {
    none: {
      cls: 'ok',
      html: '<strong>Le Lionnais’s Two-Axis Avant-Projet (Feb 1972 / 1973):</strong> Crosses <em>epistemic timing of disclosure</em> (Cases A–D) with <em>ontological cause of death</em> (10 columns). Click any cell below, or apply Jacques Dubois’s 1987 structuralist critique above.'
    },
    victim: {
      cls: 'warn',
      html: '<strong>Dubois Role Transfer — <code>Victim = Culprit</code>:</strong> Self-murder or staged victimhood (Columns 9–10). In Calvino’s house, Waldemar realizes Inigo’s knifing after strangulation stages <code>Victim = Culprit</code> to void insurance claims.'
    },
    detective: {
      cls: 'warn',
      html: '<strong>Dubois Role Transfer — <code>Detective = Culprit</code>:</strong> From Sophocles’ <em>Oedipus</em> and Leroux’s Ballmeyer/Larsan to Waldemar projecting himself into the boarding house’s rooms until his own apartment becomes the second crime scene.'
    },
    narrator: {
      cls: 'warn',
      html: '<strong>Dubois Role Transfer — <code>Narrator = Culprit</code>:</strong> Agatha Christie’s <em>The Murder of Roger Ackroyd</em> (1926). Whoever compiled the burned <em>Index of Abominable Deeds</em> narrated the house’s crimes from inside their own complicity.'
    },
    commissioner: {
      cls: 'err',
      html: '<strong>Dubois’s Decisive Key — <code>Commissioner of the Inquiry = Culprit</code> (Insurer Skiller!):</strong> In 1987 Jacques Dubois added the role Le Lionnais omitted: <em>celui qui commande l’enquête</em>. Skiller commissions Waldemar’s computer run not for truth, but to manufacture a payout-voiding reconstruction—and rings at Waldemar’s door before the second fire!'
    }
  };

  function buildLeLionnaisMatrix() {
    const tbl = document.getElementById('leLionnaisMatrix');
    if (!tbl) return;
    let thead = '<thead><tr><th style="width:185px;">Disclosure \\ Cause</th>';
    CAUSES_10.forEach(function (c) { thead += '<th>' + c.label + '</th>'; });
    thead += '</tr></thead><tbody>';

    let tbody = '';
    CASES_AD.forEach(function (row, rIdx) {
      tbody += '<tr><th><strong>' + row.code + '</strong><br><span style="font-weight:400;text-transform:none;color:var(--muted);">' + row.title + '</span></th>';
      CAUSES_10.forEach(function (col, cIdx) {
        const isD = rIdx === 3;
        let tag = 'Attested';
        if (isD) tag = cIdx === 0 || cIdx === 8 ? 'CASE D TARGET' : 'EMPTY (1972)';
        else if (col.key === 'zombie') tag = 'SELEC2 Ghost';
        else if (col.key === 'suicide') tag = 'Slot III / IV';
        else if (rIdx === 2 && cIdx === 0) tag = 'Gadda / 12¹²';

        tbody += '<td class="matrix-cell' + (isD ? ' case-d' : '') + '" data-r="' + rIdx + '" data-c="' + cIdx + '">' + tag + '</td>';
      });
      tbody += '</tr>';
    });
    tbl.innerHTML = thead + tbody + '</tbody>';

    tbl.querySelectorAll('.matrix-cell').forEach(function (td) {
      td.addEventListener('click', function () {
        tbl.querySelectorAll('.matrix-cell').forEach(function (x) { x.classList.remove('selected'); });
        td.classList.add('selected');
        const r = CASES_AD[Number(td.getAttribute('data-r'))];
        const c = CAUSES_10[Number(td.getAttribute('data-c'))];
        const detail = document.getElementById('matrixCellDetail');
        detail.innerHTML =
          '<strong>' + r.code + ' (' + r.title + ') × ' + c.label + ':</strong> ' +
          '<em>Exemplar:</em> ' + c.ex + '. ' + r.sub + '.<br>' +
          '<strong>Burned House &amp; Oulipopo Reading:</strong> ' + r.houseNote;
      });
    });
  }

  /* ── 10. WORKBENCH III.B: INTERACTIVE TREE VS. ANTICOMBINATORIAL SIEVE ── */
  const TREES = {
    lionnais: {
      footnote: 'Le Lionnais, 79th Oulipo Meeting (1967) · La Littérature potentielle (1973, p. 276 [cited as p. 272 in some studies]) · Lebrun BILIPO LEB31',
      nodes: {
        root: {
          crumb: 'Level 1 / 5 · 1967 Arborescent Blueprint',
          title: 'Opening Crime Situation',
          body: 'Le Lionnais proposes a 200–300 page branching mystery (5 levels, 2–4 branches per fork) where the reader steers genre and deduction at each node:',
          choices: [
            { label: 'Branch 1 → Detective Puzzle (Énigme pure)', next: 'puzzle' },
            { label: 'Branch 2 → Suspense & Pursuit (Boileau-Narcejac)', next: 'suspense' },
            { label: 'Branch 3 → Erotic Violence & Noir Transgression', next: 'erotic' }
          ]
        },
        puzzle: {
          crumb: 'Level 2 / 5 · Analytic Enigma Branch',
          title: 'Detective Puzzle (Roman d’énigme)',
          body: 'Within the pure puzzle branch, the reader chooses which structural mechanism governs the crime scene (developed by Michel Lebrun in BILIPO LEB31, 1969–75):',
          choices: [
            { label: '2A → Locked Room (Chambre close — sightlines & mirrors)', next: 'locked' },
            { label: '2B → Perfect Alibi (Chronological swap π ∈ S₁₂)', next: 'alibi' },
            { label: '2C → Another Enigma (Combinatorial index without names)', next: 'burned' }
          ]
        },
        suspense: {
          crumb: 'Level 2 / 5 · Suspense Branch',
          title: 'Suspense & Victim Focalization',
          body: 'Anticipating Le Lionnais’s 1975 foreword to Thomas Narcejac, suspense shifts focalization onto the threatened target—mirroring Waldemar hearing his own doorbell ring as sirens approach.',
          choices: [
            { label: 'Inspect the threshold visitor (Doorway Fade 4)', next: 'burned' },
            { label: 'Return to Opening Fork', next: 'root' }
          ]
        },
        erotic: {
          crumb: 'Level 2 / 5 · Transgressive Noir Branch',
          title: 'Erotic Violence & Blackmail',
          body: 'The exact register of Playboy Italia (Feb–Mar 1973): seduction, carnal assault, prostitution, and blackmail inside Widow Roessler’s boarding house.',
          choices: [
            { label: 'Cross into the Burned Copybook Sieve', next: 'burned' },
            { label: 'Return to Opening Fork', next: 'root' }
          ]
        },
        locked: {
          crumb: 'Level 3 / 5 · Locked Room Resolution',
          title: 'Topography of Phantom Places (Énigmatika no. 3)',
          body: 'In a reader-tree, choosing this branch prints a single pre-authored locked-room solution. Contrast right: in Fournel’s Author → Computer → Work, the machine prunes billions of rooms before the author writes.',
          choices: [{ label: 'Restart Tree Exploration', next: 'root' }]
        },
        alibi: {
          crumb: 'Level 3 / 5 · Chronology Alibi Resolution',
          title: 'Reordering Time Breaks the Alibi',
          body: 'Just as placing IX · Seduction before VII · Tying frees Widow Roessler from her cellar ropes in #1541585241617, permuting time resolves an apparent impossibility.',
          choices: [{ label: 'Restart Tree Exploration', next: 'root' }]
        },
        burned: {
          crumb: 'Convergence · From Reader Tree to Anticombinatorial Sieve',
          title: 'Why Calvino Left the Reader-Tree for Anticombinatorics',
          body: 'An explicit tree explodes exponentially for the human writer (~3⁵ = 243 leaves). Calvino & Braffort inverted the arrow: instead of branching forward for the reader, the computer sieves 12¹² backwards for the author!',
          choices: [{ label: 'Restart Tree Exploration', next: 'root' }]
        }
      }
    },
    debyser: {
      footnote: 'Francis Debyser & Jean de Porla, Jus d’Oronge ou la mort d’un innocent (BELC, 1984 · 476 numbered units · 2 solutions · Cartes Noires)',
      nodes: {
        root: {
          crumb: 'Unit #1 / 476 · Jus d’Oronge (BELC, 1984)',
          title: 'Surviving Realization of the Oulipopo Tree',
          body: 'Building on his 1982 Cartes Noires telematic mystery system (and La Pyramide truquée dedicated to Michel Lebrun), Debyser & Jean de Porla structure 476 units around investigative operations:',
          choices: [
            { label: 'Operation 1 → Question a Suspect (Interroger)', next: 'question' },
            { label: 'Operation 2 → Inspect a Room / Material Trace (Fouiller)', next: 'inspect' },
            { label: 'Operation 3 → Verify an Alibi / Schedule (Vérifier)', next: 'verify' }
          ]
        },
        question: {
          crumb: 'Unit #114 / 476 · Witness Interrogation',
          title: 'Conflicting Testimonies (SCION #4 & #8)',
          body: 'Questioning yields interested testimony rather than raw truth—requiring cross-check against physical room traces before branching toward one of the novel’s 2 distinct solutions.',
          choices: [
            { label: 'Cross-check physical trace (Unit #289)', next: 'inspect' },
            { label: 'Accuse prematurely → False Solution A', next: 'solA' }
          ]
        },
        inspect: {
          crumb: 'Unit #289 / 476 · Forensic Trace Inspection',
          title: 'Material Evidence vs. Staged Prop',
          body: 'Like Waldemar distinguishing a fatal knife from a post-mortem suicide prop, inspecting the room separates planted noise from the true causal chain.',
          choices: [
            { label: 'Verify timeline & converge on True Solution B (Unit #476)', next: 'solB' },
            { label: 'Return to Unit #1', next: 'root' }
          ]
        },
        verify: {
          crumb: 'Unit #342 / 476 · Timetable Verification',
          title: 'Chronological Constraint Check',
          body: 'Verifying who could act when eliminates impossible testimonies, narrowing the 476-unit graph toward its terminal resolution.',
          choices: [
            { label: 'Proceed to Verified Solution B (Unit #476)', next: 'solB' },
            { label: 'Return to Unit #1', next: 'root' }
          ]
        },
        solA: {
          crumb: 'Terminal Solution 1 of 2 · Miscarriage of Justice',
          title: 'An Innocent Condemned',
          body: 'Debyser’s dual-ending design lets an incomplete inquiry convict the wrong suspect—dramatizing the epistemic cost of unverified assumptions.',
          choices: [{ label: 'Replay Jus d’Oronge from Unit #1', next: 'root' }]
        },
        solB: {
          crumb: 'Terminal Solution 2 of 2 · Unit #476 Verified',
          title: 'Exoneration & True Culprit Unmasked',
          body: 'Combining testimony, room inspection, and chronological verification reaches the second solution across the 476-unit telematic network.',
          choices: [{ label: 'Replay Jus d’Oronge from Unit #1', next: 'root' }]
        }
      }
    }
  };

  let treeMode = 'lionnais';
  let treeNodeId = 'root';

  function renderTreePlayer() {
    const t = TREES[treeMode];
    const node = t.nodes[treeNodeId] || t.nodes.root;
    document.getElementById('treePathCrumb').textContent = node.crumb;
    document.getElementById('treeNodeTitle').textContent = node.title;
    document.getElementById('treeNodeBody').textContent = node.body;
    document.getElementById('treeFootnote').textContent = t.footnote;
    const ch = document.getElementById('treeChoices');
    ch.innerHTML = '';
    node.choices.forEach(function (c) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'tree-choice-btn';
      btn.textContent = c.label;
      btn.addEventListener('click', function () {
        treeNodeId = c.next;
        renderTreePlayer();
      });
      ch.appendChild(btn);
    });
  }

  function renderSieveLadder() {
    const el = document.getElementById('sieveVisualizer');
    if (!el) return;
    const maxLog = Math.log10(4.27082638e21);
    const rungs = [
      { label: '1. Casting × Chronology (12! × 12¹²)', count: '4,270,826,380,475,341,209,600', log: Math.log10(4.2708e21), note: 'Exact BigInt: all 479,001,600 deed orders × 12¹² castings', accent: false },
      { label: '2. Fixed Alphabetical Index (12¹²)', count: '8,916,100,448,256', log: Math.log10(8.9161e12), note: 'PAE-04 raw base-12 address space (chronology frozen)', accent: false },
      { label: '3. Five Film Rules (policies.html)', count: '2,663,172,255,744', log: Math.log10(2.6631e12), note: '29.87% survive · Widow life policy shifts 84.0% → 79.4%', accent: false },
      { label: '4. Full Epistemic Ledger (ledger.js)', count: '601,511,297,484', log: Math.log10(6.0151e11), note: '6.75% survive · transitive snooping → blackmail/slander', accent: false },
      { label: '5. Balanced 3-Done / 3-Suffered (numbers.html)', count: '5,112,676,800', log: Math.log10(5.1126e9), note: '138 zero-diagonal 4×4 tables (repeated pairs permitted)', accent: false },
      { label: '6. Calvino Full Aesthetic Symmetry (1981)', count: '746,496', log: Math.log10(746496), note: '576 × (3!)⁴: 12 pairs once, 4 classes × 3 deeds, no class reciprocity', accent: true },
      { label: '7. Clinamen / Mental Film (Author’s Cut)', count: '1 (+ fades)', log: 0.45, note: 'Lucretian swerve: staged suicide, mirror fade & Skiller’s bell', accent: true }
    ];

    el.innerHTML = rungs.map(function (r) {
      const pct = Math.max(2, (r.log / maxLog) * 100).toFixed(1);
      return '<div class="sieve-rung' + (r.accent ? ' active-rung' : '') + '">' +
        '<div class="sieve-rung-top"><strong>' + r.label + '</strong><span>' + r.count + '</span></div>' +
        '<div class="sieve-bar-bg"><div class="sieve-bar-fg' + (r.accent ? ' accent' : '') + '" style="width:' + pct + '%;"></div></div>' +
        '<div style="font-size:11.5px;color:var(--muted);margin-top:3px;">' + r.note + '</div>' +
      '</div>';
    }).join('');
  }

  /* ── 11. WORKBENCH III.C: ARSENAL / BILIPO EXPLORER & FILTERABLE TIMELINE ── */
  const tlFilter = { query: '', cat: 'all', status: 'all' };

  function mapTimelineCategory(item) {
    const raw = String(item.cat || item.category || '').toLowerCase();
    const txt = JSON.stringify(item).toLowerCase();
    if (raw === 'archive' || txt.indexOf('arsenal') !== -1 || txt.indexOf('skyvington') !== -1 || txt.indexOf('folio') !== -1) {
      if (raw === 'oulipo-detective' || raw === 'oulipopo') return 'oulipopo';
      return 'archive';
    }
    if (raw.indexOf('oulip') !== -1) return 'oulipopo';
    if (raw.indexOf('cinema') !== -1 || raw === 'reception' || txt.indexOf('crepax') !== -1 || txt.indexOf('pae-04') !== -1) return 'reception';
    return 'calvino';
  }

  function renderArchiveAndTimeline() {
    const arsGrid = document.getElementById('arsenalGrid');
    if (arsGrid && ARCHIVE_DATA.arsenal_folios) {
      arsGrid.innerHTML = ARCHIVE_DATA.arsenal_folios.map(function (f) {
        const st = String(f.verification_status || f.status || 'VERIFIED').toUpperCase();
        const isOpen = st.indexOf('OPEN') !== -1 || st.indexOf('UNVERIFIED') !== -1;
        const shelf = f.shelfmark || (f.repository && f.folios ? (f.repository.replace(/\(Paris\)/g, '').trim() + ' · ' + f.folios) : (f.folios || f.id || ''));
        const title = f.title || f.document_type || f.contents || '';
        const desc = f.detail || (f.description ? (f.description + (f.collation_note ? ' (' + f.collation_note + ')' : '')) : (f.notes || ''));
        return '<div class="folio-card' + (isOpen ? ' open-q' : '') + '">' +
          '<div style="display:flex;justify-content:space-between;gap:6px;align-items:baseline;">' +
            '<span class="folio-shelf">' + escHtml(shelf) + '</span>' +
            '<span class="badge ' + (isOpen ? 'warn' : 'ok') + '">' + (isOpen ? 'OPEN / UNVERIFIED' : 'VERIFIED') + '</span>' +
          '</div>' +
          '<strong style="font-size:14.5px;color:var(--ink);">' + escHtml(title) + '</strong>' +
          '<p style="margin:0;font-size:13px;color:var(--ink-body);line-height:1.42;">' + escHtml(desc) + '</p>' +
        '</div>';
      }).join('');
    }

    const openGrid = document.getElementById('openQuestionsGrid');
    if (openGrid && ARCHIVE_DATA.open_questions) {
      openGrid.innerHTML = ARCHIVE_DATA.open_questions.map(function (q) {
        const code = q.id ? (q.id + ' · OPEN ARCHIVAL QUESTION') : 'OPEN ARCHIVAL QUESTION';
        const title = q.topic || q.question || q.title || '';
        const body = q.what_remains_open || q.note || q.detail || q.status_note || '';
        return '<div class="folio-card open-q">' +
          '<div style="display:flex;justify-content:space-between;gap:6px;align-items:baseline;">' +
            '<span class="folio-shelf" style="color:var(--warn);">' + escHtml(code) + '</span>' +
            '<span class="badge warn">OPEN / UNVERIFIED</span>' +
          '</div>' +
          '<strong style="font-size:14.5px;color:var(--ink);">' + escHtml(title) + '</strong>' +
          '<p style="margin:0;font-size:13px;color:var(--ink-body);line-height:1.42;">' + escHtml(body) + '</p>' +
        '</div>';
      }).join('');
    }

    renderFilteredTimeline();
  }

  function renderFilteredTimeline() {
    const list = document.getElementById('timelineContainer');
    if (!list || !ARCHIVE_DATA.timeline) return;
    const q = tlFilter.query.trim().toLowerCase();

    const items = ARCHIVE_DATA.timeline.filter(function (it) {
      const statusNorm = String(it.verification_status || it.status || 'VERIFIED').toUpperCase();
      const isOpen = statusNorm.indexOf('OPEN') !== -1 || statusNorm.indexOf('UNVERIFIED') !== -1;
      if (tlFilter.status === 'VERIFIED' && isOpen) return false;
      if (tlFilter.status === 'OPEN' && !isOpen) return false;

      const mappedCat = mapTimelineCategory(it);
      if (tlFilter.cat !== 'all' && mappedCat !== tlFilter.cat) return false;

      if (q) {
        const hay = [it.date, it.year, it.title, it.event, it.summary, it.detail, it.description, it.archive_or_source, it.source, it.open_note].join(' ').toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });

    if (!items.length) {
      list.innerHTML = '<div class="stat-box">No chronology entries match the current filter.</div>';
      return;
    }

    list.innerHTML = items.map(function (it) {
      const statusNorm = String(it.verification_status || it.status || 'VERIFIED').toUpperCase();
      const isOpen = statusNorm.indexOf('OPEN') !== -1 || statusNorm.indexOf('UNVERIFIED') !== -1;
      const bodyText = it.summary || it.detail || it.description || '';
      const srcText = it.archive_or_source || it.source || '';
      return '<div class="tl-item">' +
        '<div class="tl-date">' + escHtml(it.date || String(it.year || '')) + '</div>' +
        '<div>' +
          '<div class="tl-title">' + escHtml(it.title || it.event || '') + '</div>' +
          '<div class="tl-detail">' + escHtml(bodyText) + '</div>' +
          (srcText ? '<div class="tl-source">Source: ' + escHtml(srcText) + (it.open_note ? ' · [OPEN: ' + escHtml(it.open_note) + ']' : '') + '</div>' : '') +
        '</div>' +
        '<div><span class="badge ' + (isOpen ? 'warn' : 'ok') + '">' + (isOpen ? 'OPEN / UNVERIFIED' : 'VERIFIED') + '</span></div>' +
      '</div>';
    }).join('');
  }

  function escHtml(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* ── 12. EVENT LISTENERS & OPTIONAL JSON HYDRATION ── */
  function bindUI() {
    // Workbench I Presets & Controls
    document.querySelectorAll('#wb1Presets .preset-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyPreset(btn.getAttribute('data-preset'));
      });
    });

    const playBtn = document.getElementById('wb1PlayBtn');
    playBtn.addEventListener('click', function () {
      wb1State.playing = !wb1State.playing;
      playBtn.textContent = wb1State.playing ? 'PAUSE' : 'PLAY';
      if (wb1State.playing && wb1State.soundOn) {
        scheduleWb1BeatSound(Math.min(11, Math.max(0, Math.floor(wb1State.t))));
      } else if (!wb1State.playing) {
        stopWb1SoundBus();
      }
    });

    document.getElementById('wb1PrevBtn').addEventListener('click', function () {
      wb1State.playing = false;
      playBtn.textContent = 'PLAY';
      wb1State.t = (Math.floor(wb1State.t) + 11) % 12 + 0.35;
      renderWB1Ledger();
      highlightActiveSlot();
      if (wb1State.soundOn) scheduleWb1BeatSound(Math.floor(wb1State.t));
    });

    document.getElementById('wb1NextBtn').addEventListener('click', function () {
      wb1State.playing = false;
      playBtn.textContent = 'PLAY';
      wb1State.t = (Math.floor(wb1State.t) + 1) % 12 + 0.35;
      renderWB1Ledger();
      highlightActiveSlot();
      if (wb1State.soundOn) scheduleWb1BeatSound(Math.floor(wb1State.t));
    });

    const rigModeBtn = document.getElementById('wb1RigModeBtn');
    if (rigModeBtn) {
      const syncRigBtn = function () {
        if (!hasPaeDeeds()) {
          rigModeBtn.textContent = 'SCHEMATIC RIG (FALLBACK)';
          rigModeBtn.classList.remove('active');
          return;
        }
        if (wb1State.rigMode === 'pae04') {
          rigModeBtn.textContent = '1920×1080 PAE-04 RIG';
          rigModeBtn.classList.add('active');
        } else if (wb1State.rigMode === 'conseq') {
          rigModeBtn.textContent = '1920×1080 CONSEQ BEAT';
          rigModeBtn.classList.add('active');
        } else {
          rigModeBtn.textContent = 'FORENSIC SCHEMATIC';
          rigModeBtn.classList.remove('active');
        }
      };
      syncRigBtn();
      rigModeBtn.addEventListener('click', function () {
        if (!hasPaeDeeds()) return;
        wb1State.rigMode = wb1State.rigMode === 'pae04' ? 'conseq' : (wb1State.rigMode === 'conseq' ? 'schematic' : 'pae04');
        syncRigBtn();
        if (wb1State.soundOn) scheduleWb1BeatSound(Math.min(11, Math.max(0, Math.floor(wb1State.t))));
      });
    }

    const leversBtn = document.getElementById('wb1LeversBtn');
    if (leversBtn) {
      leversBtn.addEventListener('click', function () {
        wb1State.useLevers = !wb1State.useLevers;
        leversBtn.textContent = wb1State.useLevers ? 'MYTH LEVERS: ON' : 'MYTH LEVERS: OFF';
        leversBtn.classList.toggle('active', wb1State.useLevers);
        leversBtn.setAttribute('aria-pressed', wb1State.useLevers ? 'true' : 'false');
      });
    }

    const soundBtn = document.getElementById('wb1SoundBtn');
    if (soundBtn) {
      soundBtn.addEventListener('click', function () {
        wb1State.soundOn = !wb1State.soundOn;
        soundBtn.textContent = wb1State.soundOn ? '🔊 SOUND ON' : '🔇 SOUND OFF';
        soundBtn.classList.toggle('active', wb1State.soundOn);
        soundBtn.setAttribute('aria-pressed', wb1State.soundOn ? 'true' : 'false');
        if (wb1State.soundOn) {
          ensureWb1Audio();
          scheduleWb1BeatSound(Math.min(11, Math.max(0, Math.floor(wb1State.t))));
        } else {
          stopWb1SoundBus();
        }
      });
    }

    const scrub = document.getElementById('wb1Scrub');
    scrub.addEventListener('input', function () {
      wb1State.t = (Number(scrub.value) / 100);
      renderWB1Ledger();
      highlightActiveSlot();
    });

    document.getElementById('wb1LoadFilmBtn').addEventListener('click', function () {
      const raw = document.getElementById('wb1FilmInput').value;
      wb1State.selec2Mode = false;
      wb1State.digits = decodeFilmFallback(raw);
      wb1State.n = encodeFilmFallback(wb1State.digits);
      document.getElementById('wb1FilmInput').value = wb1State.n;
      recomputeWB1();
    });

    document.getElementById('wb1ResetOrderBtn').addEventListener('click', function () {
      wb1State.selec2Mode = false;
      wb1State.order = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
      recomputeWB1();
    });

    document.getElementById('wb1SwapIXVIIBtn').addEventListener('click', function () {
      wb1State.selec2Mode = false;
      const idxIX = wb1State.order.indexOf(8);
      const idxVII = wb1State.order.indexOf(6);
      if (idxIX > idxVII) {
        wb1State.order.splice(idxIX, 1);
        wb1State.order.splice(idxVII, 0, 8);
      } else {
        wb1State.order = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
      }
      recomputeWB1();
    });

    document.getElementById('ruleStagedSuicide').addEventListener('click', function () {
      wb1State.rules.stagedSuicideKnifing = !wb1State.rules.stagedSuicideKnifing;
      syncRuleToggleUI();
      recomputeWB1();
    });

    document.getElementById('ruleMirrorIX').addEventListener('click', function () {
      wb1State.rules.deedIXMirror = !wb1State.rules.deedIXMirror;
      syncRuleToggleUI();
      recomputeWB1();
    });

    document.getElementById('saltedSlotSelect').addEventListener('change', function (e) {
      wb1State.rules.saltedIndexSlot = Number(e.target.value);
      syncRuleToggleUI();
      recomputeWB1();
    });

    // Workbench II.A Mirror Controls
    const mirSlider = document.getElementById('mirrorFadeSlider');
    mirSlider.addEventListener('input', function () {
      mirrorState.fade = Number(mirSlider.value);
      updateMirrorLab();
    });
    document.querySelectorAll('[data-mirror-set]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        mirrorState.fade = Number(btn.getAttribute('data-mirror-set'));
        mirSlider.value = String(mirrorState.fade);
        updateMirrorLab();
      });
    });
    document.getElementById('mirrorWitnessSelect').addEventListener('change', function (e) {
      mirrorState.witness = e.target.value;
      updateMirrorLab();
    });
    const enigBtn = document.getElementById('mirrorEnigmatikaToggle');
    enigBtn.addEventListener('click', function () {
      mirrorState.enigmatikaPlan = !mirrorState.enigmatikaPlan;
      enigBtn.classList.toggle('active', mirrorState.enigmatikaPlan);
      enigBtn.setAttribute('aria-pressed', mirrorState.enigmatikaPlan ? 'true' : 'false');
    });

    // Workbench II.B Seduction & Crepax Controls
    const sedSlider = document.getElementById('seductionMorphSlider');
    sedSlider.addEventListener('input', function () {
      seductionState.morph = Number(sedSlider.value);
      updateSeductionLabel();
    });
    document.querySelectorAll('[data-prop-toggle]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const key = btn.getAttribute('data-prop-toggle');
        seductionState[key] = !seductionState[key];
        btn.classList.toggle('active', seductionState[key]);
        btn.setAttribute('aria-pressed', seductionState[key] ? 'true' : 'false');
      });
    });

    // Workbench II.C Four Doorways & Case D Controls
    const doorSlider = document.getElementById('doorwayFadeSlider');
    doorSlider.addEventListener('input', function () {
      doorwayState.autoPlay = false;
      doorwayState.pos = Number(doorSlider.value);
      syncDoorwayUI();
    });
    document.querySelectorAll('[data-door-stop]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        doorwayState.autoPlay = false;
        doorwayState.pos = Number(btn.getAttribute('data-door-stop'));
        doorSlider.value = String(doorwayState.pos);
        syncDoorwayUI();
      });
    });
    const doorPlayBtn = document.getElementById('doorwayPlayBtn');
    doorPlayBtn.addEventListener('click', function () {
      doorwayState.autoPlay = !doorwayState.autoPlay;
      doorPlayBtn.textContent = doorwayState.autoPlay ? 'PAUSE FADE' : 'AUTO-FADE';
    });
    document.getElementById('caseDSelect').addEventListener('change', updateCaseDControl);

    // Workbench III Controls
    document.querySelectorAll('[data-dubois]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const mode = btn.getAttribute('data-dubois');
        document.querySelectorAll('[data-dubois]').forEach(function (b) { b.classList.toggle('active', b === btn); });
        const cfg = DUBOIS_MODES[mode] || DUBOIS_MODES.none;
        const out = document.getElementById('duboisReadout');
        out.className = 'diagnostic-banner ' + cfg.cls;
        out.innerHTML = cfg.html;
      });
    });

    document.querySelectorAll('[data-tree-mode]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        treeMode = btn.getAttribute('data-tree-mode');
        treeNodeId = 'root';
        document.querySelectorAll('[data-tree-mode]').forEach(function (b) { b.classList.toggle('active', b === btn); });
        renderTreePlayer();
      });
    });
    document.getElementById('treeResetBtn').addEventListener('click', function () {
      treeNodeId = 'root';
      renderTreePlayer();
    });

    document.getElementById('tlSearch').addEventListener('input', function (e) {
      tlFilter.query = e.target.value;
      renderFilteredTimeline();
    });
    document.querySelectorAll('[data-tl-cat]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        tlFilter.cat = btn.getAttribute('data-tl-cat');
        document.querySelectorAll('[data-tl-cat]').forEach(function (b) { b.classList.toggle('active', b === btn); });
        renderFilteredTimeline();
      });
    });
    document.querySelectorAll('[data-tl-status]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        tlFilter.status = btn.getAttribute('data-tl-status');
        document.querySelectorAll('[data-tl-status]').forEach(function (b) { b.classList.toggle('active', b === btn); });
        renderFilteredTimeline();
      });
    });
  }

  function syncDoorwayUI() {
    const idx = Math.round(doorwayState.pos);
    document.querySelectorAll('[data-door-stop]').forEach(function (b) {
      b.classList.toggle('active', Number(b.getAttribute('data-door-stop')) === idx);
    });
    const st = DOORWAY_STOPS[idx] || DOORWAY_STOPS[0];
    document.getElementById('doorwayFadeLabel').textContent = 'Fade ' + (doorwayState.pos + 1).toFixed(2) + ' · ' + st.title.replace(/^Fade \d · /, '');
  }

  // Hydrate optional JSON artifacts over HTTP while preserving full file:// fallback
  async function hydrateExternalJSON() {
    try {
      const r1 = await fetch('./audit-results.json');
      if (r1.ok) {
        const j1 = await r1.json();
        AUDIT_DATA = Object.assign({}, AUDIT_DATA, j1);
        const symSpec = j1.symmetryAudit &&
          j1.symmetryAudit.calvinoProseEtAnticombinatoire746496 &&
          j1.symmetryAudit.calvinoProseEtAnticombinatoire746496.ledgerEvaluation_pae04CanonicalClasses &&
          j1.symmetryAudit.calvinoProseEtAnticombinatoire746496.ledgerEvaluation_pae04CanonicalClasses.topValidSpecimens;
        if (Array.isArray(symSpec) && symSpec[0] && symSpec[0].address) {
          AUDIT_DATA.topSymmetricSpecimen = String(symSpec[0].address);
        }
      }
    } catch (e) {}

    try {
      const r2 = await fetch('./timeline-archive.json');
      if (r2.ok) {
        const j2 = await r2.json();
        if (Array.isArray(j2.arsenal_folios) && j2.arsenal_folios.length) ARCHIVE_DATA.arsenal_folios = j2.arsenal_folios;
        if (Array.isArray(j2.open_questions) && j2.open_questions.length) ARCHIVE_DATA.open_questions = j2.open_questions;
        if (Array.isArray(j2.timeline) && j2.timeline.length) {
          ARCHIVE_DATA.timeline = j2.timeline.map(function (item) {
            let cat = item.cat || item.category || '';
            if (!cat) {
              const txt = JSON.stringify(item).toLowerCase();
              if (txt.indexOf('arsenal') !== -1 || txt.indexOf('skyvington') !== -1 || txt.indexOf('folio') !== -1) cat = 'archive';
              else if (txt.indexOf('lionnais') !== -1 || txt.indexOf('oulipopo') !== -1 || txt.indexOf('lebrun') !== -1) cat = 'oulipopo';
              else if (txt.indexOf('crepax') !== -1 || txt.indexOf('dubois') !== -1 || txt.indexOf('pae-04') !== -1) cat = 'reception';
              else cat = 'calvino';
            }
            return Object.assign({}, item, { cat: cat });
          });
        }
        renderArchiveAndTimeline();
      }
    } catch (e) {}
  }

  /* ── 13. MAIN ANIMATION LOOP ── */
  let lastRenderedBeat = -1;

  function tick(now) {
    const dt = Math.min(0.08, (now - wb1State.lastNow) / 1000);
    wb1State.lastNow = now;
    const nowSec = now / 1000;

    const paeActive = hasPaeDeeds() && wb1State.rigMode !== 'schematic';
    const beatDurSec = paeActive ? (wb1State.rigMode === 'conseq' ? 3.2 : 6.0) : 4.2;

    if (wb1State.playing) {
      wb1State.t = (wb1State.t + dt / beatDurSec) % 12;
      const scrub = document.getElementById('wb1Scrub');
      if (scrub) scrub.value = String(Math.floor(wb1State.t * 100));
      const beat = Math.floor(wb1State.t);
      if (beat !== lastRenderedBeat) {
        lastRenderedBeat = beat;
        renderWB1Ledger();
        highlightActiveSlot();
        if (wb1State.soundOn) scheduleWb1BeatSound(beat);
      }
    }

    const stepIdx = Math.min(11, Math.max(0, Math.floor(wb1State.t)));
    const ro = document.getElementById('wb1TimeReadout');
    if (ro) ro.textContent = 'Step ' + (stepIdx + 1) + '/12 · ' + (wb1State.t * beatDurSec).toFixed(1) + 's';

    if (doorwayState.autoPlay) {
      doorwayState.pos = (doorwayState.pos + dt * 0.38) % 3.0001;
      const dSl = document.getElementById('doorwayFadeSlider');
      if (dSl) dSl.value = doorwayState.pos.toFixed(2);
      syncDoorwayUI();
    }

    drawWB1Stage();
    drawMirrorCanvas(nowSec);
    drawSeductionCanvas(nowSec);
    drawDoorwayCanvas(nowSec);

    requestAnimationFrame(tick);
  }

  /* ── BOOTSTRAP ── */
  bindUI();
  buildCrepaxStrip();
  buildLeLionnaisMatrix();
  document.getElementById('duboisReadout').innerHTML = DUBOIS_MODES.none.html;
  renderTreePlayer();
  renderSieveLadder();
  renderArchiveAndTimeline();
  updateMirrorLab();
  updateSeductionLabel();
  updateCaseDControl();
  applyPreset('screened');
  hydrateExternalJSON();
  requestAnimationFrame(tick);
})();
