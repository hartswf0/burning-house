/**
 * REORDER IN CRIME — Chronology & Epistemic Constraint Engine (`reorder-engine.js`)
 * Oulipian Anticombinatorics & Forensic State Machine for Calvino / Braffort / PAE-04
 *
 * Dual-compatible module (zero external dependencies):
 *   - Browser `<script src="reorder-engine.js"></script>` -> `window.ReorderEngine`
 *   - Node CommonJS `const ReorderEngine = require('./reorder-engine.js')`
 *
 * Implements:
 *   1. Exact BigInt base-12 film address codec (`0 .. 12^12 - 1`) + Lehmer permutation
 *      codec (`0 .. 12! - 1`) over `12! * 12^12 = 4,270,826,380,475,341,209,600` histories.
 *   2. Exact state-physics & epistemic replay of `paeleo/abominable-house/live/ledger.js`
 *      and `story.js` generalized from fixed alphabetical index order `0..11` to any
 *      12-deed chronology permutation `order = [d0, ..., d11]`.
 *   3. Three Mental-Film Epistemic / Rule Toggles (`ruleOverrides`):
 *      - `stagedSuicideKnifing`: Waldemar's discovery — post-mortem knifing (`IV`) of an
 *        already-strangled victim (`XII`) logs `fabricatedEvidence: true` (staged suicide)
 *        rather than a `dead` victim impossibility.
 *      - `deedIXMirror`: Deed IX (`Seduction`, index `8`) optical mirror test — toggles
 *        whether an angled bedroom mirror reflects past the doorway/curtain holdout to
 *        observers in adjoining corridor rooms (`stairwell`, `parlour`), recording exact
 *        downstream knowledge & PLoT belief diffs.
 *      - `saltedIndexSlot`: Skiller / rival-programmer noise test — excises one canonical
 *        deed slot (`0..11`) as a fabricated notebook entry, replays the surviving 11-deed
 *        chronology, and computes how contradictions and Widow Roessler life-payout /
 *        Belindo Tour insurance clauses flip.
 *   4. Calvino / Fournel / Braffort (`Prose et anticombinatoire`, 1967 / 1977 / 1981)
 *      symmetry verifiers (`5,112,676,800` balanced 3x3 vs `746,496` 4-class bijective
 *      symmetry) and published `SELEC1` / `SELEC2` specimen checker on
 *      `['Arno', 'Beba', 'Clem', 'Dani']`.
 */
(function (root, factory) {
  const api = factory();
  if (typeof window !== 'undefined') window.ReorderEngine = api;
  if (typeof globalThis !== 'undefined') globalThis.ReorderEngine = api;
  if (typeof module === 'object' && module.exports) module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const VERSION = '1.0.0';

  // ---- Cast & Directed Pairs (exact LEDGER.IDS & LEDGER.PAIRS coordinate system) ----
  const IDS = ['R', 'B', 'I', 'O'];
  const TENANTS = {
    R: 'Widow Roessler',
    B: 'Belindo Kid',
    I: 'Inigo',
    O: 'Ogiva'
  };
  const SHORT_NAMES = { R: 'WIDOW', B: 'WRESTLER', I: 'HEIR', O: 'MODEL' };
  const COLORS = { R: '#c67a6e', B: '#a39b8e', I: '#d4b67e', O: '#b583c8' };

  const PAIRS = [];
  for (const a of IDS) {
    for (const v of IDS) {
      if (a !== v) PAIRS.push([a, v]);
    }
  }
  // PAIRS indices:
  // 0:R->B, 1:R->I, 2:R->O, 3:B->R, 4:B->I, 5:B->O,
  // 6:I->R, 7:I->B, 8:I->O, 9:O->R, 10:O->B, 11:O->I

  const PAIR_MAP = new Map();
  PAIRS.forEach(([a, v], idx) => {
    PAIR_MAP.set(a + v, idx);
    PAIR_MAP.set(a + '->' + v, idx);
  });

  // ---- Canonical 12 Deeds (alphabetical notebook index 0..11) ----
  const ORDER = [
    'blackmail',    // 0  (I)
    'drugging',     // 1  (II)
    'incitement',   // 2  (III)
    'knifing',      // 3  (IV)
    'prostitution', // 4  (V)
    'gun',          // 5  (VI)
    'tying',        // 6  (VII)
    'assault',      // 7  (VIII)
    'seduction',    // 8  (IX)
    'slander',      // 9  (X)
    'snooping',     // 10 (XI)
    'strangling'    // 11 (XII)
  ];

  const DEED_NAMES = [
    'Blackmail',
    'Drugging',
    'Incitement to Suicide',
    'Knifing',
    'Prostitution',
    'Threatening with a Gun',
    'Tying and Gagging',
    'Rape',
    'Seduction',
    'Slander',
    'Snooping',
    'Strangling'
  ];

  const SHORT_DEED_NAMES = [
    'Blackmail', 'Drugging', 'Incitement', 'Knifing',
    'Prostitution', 'Gun', 'Tying', 'Assault',
    'Seduction', 'Slander', 'Snooping', 'Strangling'
  ];

  const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
  const DEFAULT_ORDER = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];

  const HEAD = {
    blackmail: 'BLACKMAILS',
    drugging: 'DRUGS',
    incitement: 'DRIVES TO DESPAIR',
    knifing: 'KNIFES',
    prostitution: 'SELLS',
    gun: 'HOLDS AT GUNPOINT',
    tying: 'BINDS AND GAGS',
    assault: 'ASSAULTS',
    seduction: 'SEDUCES',
    slander: 'SLANDERS',
    snooping: 'SPIES ON',
    strangling: 'STRANGLES'
  };

  // ---- Combinatorial Space Constants (exact BigInt) ----
  const FACTORIALS = [1n];
  for (let i = 1; i <= 12; i++) FACTORIALS.push(FACTORIALS[i - 1] * BigInt(i));

  const SPACES = {
    RAW_CASTINGS: 12n ** 12n,                       // 8,916,100,448,256n
    DEED_ORDERS: FACTORIALS[12],                    // 479,001,600n
    TOTAL_HISTORIES: FACTORIALS[12] * (12n ** 12n), // 4,270,826,380,475,341,209,600n
    CALVINO_1973_SLIP: 8874296672256n,              // 1973 Italian edition arithmetic slip (RR III p. 319; Parks 1995)
    CALVINO_1977_SLIP: 8874296662256n,              // 1977/1981 French edition slip (Atlas p. 321; Motte NMR p. 184)
    FIVE_RULE_SURVIVORS: 2663172255744n,            // PAE-04 5-rule policy filter survivors (88,452 * 1,728 * 1,452 * 12)
    BALANCED_3X3_CASTINGS: 5112676800n,             // numbers.html 3-doer / 3-victim (repeated pairs allowed)
    CALVINO_SYMMETRIC_CASTINGS: 746496n             // 576 * (3!)^4 full Prose et anticombinatoire symmetry
  };

  // ---- Ledger Physics Constants (exact match to paeleo/abominable-house/live/ledger.js) ----
  const TEMPER = {
    R: { guilt: 0.25, fear: 0.6, grudge: 0.9, pride: 0.8 },
    B: { guilt: 1.0,  fear: 0.5, grudge: 0.4, pride: 0.2 },
    I: { guilt: 0.5,  fear: 0.3, grudge: 0.2, pride: 0.4 },
    O: { guilt: 0.15, fear: 0.7, grudge: 0.8, pride: 0.9 }
  };

  const RULE = {
    blackmail:    { V: ['coins'],            A: ['coins'], mindV: { fear: 0.7, debt: 0.8, grudge: 0.6 }, mindA: { guilt: 0.3, pride: 0.6 }, secret: true, evidence: 'photograph' },
    drugging:     { V: ['drowsy'],           A: [],        mindV: { fear: 0.4, grudge: 0.3 },            mindA: { guilt: 0.4 },             evidence: 'cup' },
    incitement:   { V: ['greyed', 'drowsy'], A: [],        kills: true, mindV: {},                       mindA: { guilt: 0.9 },             evidence: 'lamp' },
    knifing:      { V: ['emptied', 'torn'],  A: [],        kills: true, mindV: { fear: 1, grudge: 1 },   mindA: { guilt: 1 },               evidence: 'flour' },
    prostitution: { V: [],                   A: ['coins'], mindV: { fear: 0.6, grudge: 0.8 },            mindA: { guilt: 0.5, pride: 0.4 }, evidence: 'coins' },
    gun:          { V: [],                   A: [],        mindV: { fear: 1, grudge: 0.5 },              mindA: { guilt: 0.4, pride: 0.5 }, evidence: 'gun' },
    tying:        { V: ['rope', 'gag'],      A: [],        mindV: { fear: 0.8, grudge: 0.7 },            mindA: { guilt: 0.5 },             evidence: 'rope' },
    assault:      { V: ['torn'],             A: [],        mindV: { fear: 1, grudge: 1 },                mindA: { guilt: 0.8 },             evidence: 'curtain' },
    seduction:    { V: [],                   A: [],        mindV: { desire: 0.9 },                       mindA: { desire: 0.5, pride: 0.4 }, evidence: 'flower' },
    slander:      { V: ['blot', 'tag'],      A: [],        mindV: { grudge: 0.9, fear: 0.3 },            mindA: { guilt: 0.3, pride: 0.5 }, public: true, evidence: 'ink' },
    snooping:     { V: [],                   A: [],        mindV: {},                                    mindA: { pride: 0.3 },             learns: true, evidence: 'keyhole' },
    strangling:   { V: ['cinched'],          A: [],        kills: true, refusedBy: 'B', mindV: { fear: 1, grudge: 1 }, mindA: { guilt: 1 }, evidence: 'cord' }
  };

  const PRIOR_STR = { R: 0, B: 1.5, I: -0.8, O: -0.4 };
  const HARM = {
    blackmail: 0.3, drugging: 0.5, incitement: 0.8, knifing: 1.0,
    prostitution: 0.5, gun: 0.7, tying: 0.5, assault: 0.9,
    seduction: 0.0, slander: 0.3, snooping: 0.1, strangling: 1.0
  };

  const ARCH = [
    'MISER', 'LANDLADY', 'BRUTE', 'GENTLE GIANT', 'FALLEN LORD',
    'DREAMER', 'IDOL', 'SEDUCER', 'PREDATOR', 'VICTIM',
    'SCAPEGOAT', 'SPY', 'INVULNERABLE', 'CORPSE', 'GHOST'
  ];
  const ARCH0 = {
    R: { MISER: 0.5, LANDLADY: 0.5 },
    B: { 'GENTLE GIANT': 0.6, BRUTE: 0.4 },
    I: { 'FALLEN LORD': 0.6, DREAMER: 0.4 },
    O: { IDOL: 0.7, SEDUCER: 0.3 }
  };
  const SHIFT = {
    blackmail:    [{ MISER: 0.4, PREDATOR: 0.3 }, { VICTIM: 0.5 }],
    drugging:     [{ PREDATOR: 0.4 },             { VICTIM: 0.3, DREAMER: 0.3 }],
    incitement:   [{ PREDATOR: 0.7 },             { CORPSE: 1 }],
    knifing:      [{ PREDATOR: 1, BRUTE: 0.3 },   { CORPSE: 1 }],
    prostitution: [{ MISER: 0.5, PREDATOR: 0.4 }, { VICTIM: 0.7 }],
    gun:          [{ BRUTE: 0.5, PREDATOR: 0.4 }, { VICTIM: 0.6 }],
    tying:        [{ BRUTE: 0.5 },                { VICTIM: 0.6 }],
    assault:      [{ PREDATOR: 1 },               { VICTIM: 1 }],
    seduction:    [{ SEDUCER: 0.8 },              { DREAMER: 0.4 }],
    slander:      [{ SPY: 0.3, PREDATOR: 0.2 },   { SCAPEGOAT: 1 }],
    snooping:     [{ SPY: 0.9 },                  {}],
    strangling:   [{ PREDATOR: 1, BRUTE: 0.4 },   { CORPSE: 1 }]
  };

  const SITE = {
    blackmail: 'parlour',
    drugging: 'kitchen',
    incitement: 'attic',
    knifing: 'kitchen',
    prostitution: 'parlour',
    gun: 'stairwell',
    tying: 'cellar',
    assault: 'bedroom',
    seduction: 'bedroom',
    slander: 'parlour',
    snooping: 'stairwell',
    strangling: 'attic'
  };

  const ROOMS = ['parlour', 'kitchen', 'stairwell', 'cellar', 'bedroom', 'attic'];
  // Architectural adjacency of Widow Roessler's house (stairwell connects upper bedroom/attic to parlour/cellar)
  const ADJOINING_ROOMS = {
    parlour: ['stairwell', 'kitchen'],
    kitchen: ['parlour', 'cellar'],
    stairwell: ['bedroom', 'parlour', 'attic', 'cellar'],
    cellar: ['stairwell', 'kitchen'],
    bedroom: ['stairwell', 'parlour'],
    attic: ['stairwell']
  };
  const BASE_LIGHT = { parlour: 2, kitchen: 1, stairwell: 0, cellar: 0, bedroom: 1, attic: 1 };
  const LIGHT_NAMES = ['in the dark', 'by one candle', 'by a lamp', 'by firelight'];
  const HOME = { R: 'parlour', B: 'cellar', I: 'attic', O: 'bedroom' };
  const FADES = new Set(['flower', 'keyhole']);

  // ---- Story Plausibility Constants (exact match to paeleo/abominable-house/live/story.js) ----
  const CAST = {
    R: { name: 'Widow Roessler', type: 'character', traits: ['shrewd', 'miserly', 'old', 'appetitive', 'manipulative'], goal: 'keep the house and its income', lie: 'Possession equals safety.' },
    B: { name: 'Belindo Kid',    type: 'character', traits: ['strong', 'impressionable', 'gentle', 'loyal', 'over the hill'], goal: 'win one more season', lie: 'Strength makes me safe.' },
    I: { name: 'Inigo',          type: 'character', traits: ['listless', 'careless', 'addicted', 'playful', 'disinherited'], goal: 'escape into oblivion', lie: 'Nothing I do counts.' },
    O: { name: 'Ogiva',          type: 'character', traits: ['vain', 'cold', 'precise', 'volatile', 'bald under the wig'], goal: 'be seen and keep her looks', lie: 'Being looked at is being safe.' }
  };

  const MOTIVE = {
    blackmail:    { R: 0.85, O: 0.55, I: 0.30, B: 0.10 },
    drugging:     { I: 0.75, R: 0.60, O: 0.40, B: 0.15 },
    incitement:   { R: 0.55, O: 0.60, I: 0.30, B: 0.08 },
    knifing:      { O: 0.55, R: 0.35, I: 0.40, B: 0.12 },
    prostitution: { R: 0.85, B: 0.35, I: 0.30, O: 0.20 },
    gun:          { I: 0.50, O: 0.45, R: 0.45, B: 0.30 },
    tying:        { B: 0.80, R: 0.25, I: 0.20, O: 0.20 },
    assault:      { B: 0.25, I: 0.25, R: 0.25, O: 0.25 },
    seduction:    { O: 0.85, R: 0.55, I: 0.50, B: 0.35 },
    slander:      { R: 0.75, O: 0.55, I: 0.35, B: 0.15 },
    snooping:     { I: 0.70, R: 0.65, O: 0.40, B: 0.20 },
    strangling:   { B: 0.90, R: 0.25, I: 0.20, O: 0.25 }
  };

  const TARGET = {
    blackmail:    { B: 0.7, I: 0.7, O: 0.6, R: 0.4 },
    drugging:     { B: 0.8, I: 0.4, R: 0.5, O: 0.5 },
    incitement:   { B: 0.8, I: 0.6, O: 0.4, R: 0.2 },
    seduction:    { I: 0.7, O: 0.6, B: 0.7, R: 0.4 },
    prostitution: { I: 0.7, O: 0.7, B: 0.5, R: 0.15 }
  };

  const HOSTILE = [
    'blackmail', 'drugging', 'incitement', 'knifing', 'prostitution',
    'gun', 'tying', 'assault', 'slander', 'snooping', 'strangling'
  ];
  const HOSTILE_SET = new Set(HOSTILE);

  // Calvino's 4 Objective Classes of 3 actions each (Fournel & Calvino, Prose et anticombinatoire, NMR pp. 185-186)
  // Mapped onto PAE-04's 12 deeds (matching policies.html GRP partition + literal Will/Secret alignment):
  const CALVINO_OBJECTIVE_CLASSES = {
    pae04_canonical: [
      [1, 5, 6],   // Appropriation of Will / Coercion: drugging, gun, tying
      [0, 9, 10],  // Appropriation of a Secret / Info: blackmail, slander, snooping
      [4, 7, 8],   // Sexual Appropriation: prostitution, assault, seduction
      [2, 3, 11]   // Murder: incitement, knifing, strangling
    ],
    calvino_will_secret_alt: [
      [0, 1, 5],   // Will: blackmail, drugging, gun
      [6, 9, 10],  // Secret / Extortion: tying (extorting confession), slander, snooping
      [4, 7, 8],   // Sexual Appropriation: prostitution, assault, seduction
      [2, 3, 11]   // Murder: incitement, knifing, strangling
    ]
  };

  // Canonical Specimen Presets for @cinema-bench Workbenches I & II
  const PRESETS = {
    screenedCut: {
      id: 'screenedCut',
      label: 'PAE-04 Screened Cut (#1541585241617)',
      address: '1541585241617',
      order: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
      note: 'Most-likely MCTS cut; fails at Deed IX (Seduction: R->B) because Ogiva tied Roessler at VII (O->R).'
    },
    reorderedCutCleared: {
      id: 'reorderedCutCleared',
      label: 'Screened Cut — Reordered IX before VII (#1541585241617)',
      address: '1541585241617',
      order: [0, 1, 2, 3, 4, 5, 8, 6, 7, 9, 10, 11],
      note: 'Identical casting (#1541585241617), Seduction (IX) placed before Tying (VII): 0 contradictions!'
    },
    hammingBestNeighbor: {
      id: 'hammingBestNeighbor',
      label: 'Best Hamming-1 Casting Repair (#1541584246289)',
      address: '1541584246289',
      order: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
      note: 'Changes only Deed VII from O->R to B->O: plausibility rises 0.596 -> 0.791 with 0 contradictions.'
    },
    hammingRepairedIX: {
      id: 'hammingRepairedIX',
      label: 'PAE-04 Repaired IX Neighbor (#1541585260625)',
      address: '1541585260625',
      order: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
      note: 'Changes Deed IX from R->B to O->I: plausibility 0.788 with 0 contradictions.'
    },
    waldemarStagedSuicide: {
      id: 'waldemarStagedSuicide',
      label: "Waldemar's Staged-Suicide Specimen (#1542444230416)",
      address: '1542444230416',
      order: [0, 1, 2, 11, 3, 4, 5, 6, 7, 8, 9, 10],
      ruleOverrides: { stagedSuicideKnifing: true },
      note: 'Belindo strangles Inigo (XII), then Ogiva knifes Inigo post-mortem (IV) to stage suicide.'
    },
    waldemarSoloStagedSuicide: {
      id: 'waldemarSoloStagedSuicide',
      label: 'Waldemar Solo Cover-Up Specimen (#1542444209687)',
      address: '1542444209687',
      order: [0, 1, 2, 4, 5, 6, 7, 8, 9, 10, 11, 3],
      ruleOverrides: { stagedSuicideKnifing: true },
      note: 'Ogiva strangles Inigo (XII) at step 10 and knifes the corpse (IV) at step 11 to fake suicide.'
    },
    caseDWidowVoid: {
      id: 'caseDWidowVoid',
      label: 'Case D — Widow Life VOIDS (#3399208098824)',
      address: '3399208098824',
      order: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
      note: 'Deed IV has O->R (Ogiva knifes Widow Roessler): Widow Life policy VOIDS unless slot IV is salted.'
    },
    caseDWidowPays: {
      id: 'caseDWidowPays',
      label: 'Case D — Widow Life PAYS (#3397918153736)',
      address: '3397918153736',
      order: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
      note: 'Single-digit flip at Deed IV (B->O): Widow Life policy PAYS.'
    },
    calvinoSymmetricSpecimen: {
      id: 'calvinoSymmetricSpecimen',
      label: 'Calvino 746,496 Symmetric Specimen (#798131369871)',
      address: '798131369871',
      order: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
      note: 'Bijective 12-pair film satisfying all 5 Calvino Esthetic Constraints, 5-rule policy filter, and 0 ledger contradictions.'
    }
  };

  // ---- Braffort 1977 Published SELEC1 / SELEC2 Specimens (Calvino 1981 [2003], NMR p. 187) ----
  // (1975-77 Orsay implementation language is [OPEN / UNVERIFIED]; characters: ['Arno', 'Beba', 'Clem', 'Dani'], 'Baby' in Motte.)
  const BRAFFORT_CAST = ['Arno', 'Beba', 'Clem', 'Dani'];
  const BRAFFORT_VERBS = {
    POISONS:      { label: 'poisons',                     class: 'will_or_lethal', lethalInSelec2: true,  paeDeed: 'drugging' },
    THREATENS:    { label: 'threatens',                   class: 'will',           lethalInSelec2: false, paeDeed: 'gun' },
    SPIES:        { label: 'spies upon',                  class: 'secret',         lethalInSelec2: false, paeDeed: 'snooping' },
    BLACKMAILS:   { label: 'blackmails',                  class: 'will',           lethalInSelec2: false, paeDeed: 'blackmail' },
    EXTORTS:      { label: 'extorts a confession from',   class: 'secret',         lethalInSelec2: false, paeDeed: 'tying' },
    SEDUCES:      { label: 'seduces',                     class: 'sexual',         lethalInSelec2: false, paeDeed: 'seduction' },
    STRANGLES:    { label: 'strangles',                   class: 'murder',         lethalInSelec2: true,  paeDeed: 'strangling' },
    RAPES:        { label: 'rapes',                       class: 'sexual',         lethalInSelec2: false, paeDeed: 'assault' },
    CUTS_THROAT:  { label: 'cuts the throat of',          class: 'murder',         lethalInSelec2: true,  paeDeed: 'knifing' },
    CONSTRAINS:   { label: 'constrains',                  class: 'will',           lethalInSelec2: false, paeDeed: 'incitement' },
    ABUSES:       { label: 'abuses the confidence of',    class: 'secret',         lethalInSelec2: false, paeDeed: 'slander' },
    BUYS:         { label: 'buys the sexual favors of',   class: 'sexual',         lethalInSelec2: false, paeDeed: 'prostitution' }
  };

  const BRAFFORT_SPECIMENS = {
    SELEC1: [
      {
        id: 'SELEC1_1',
        program: 'SELEC1',
        scenario: 1,
        source: 'Fournel & Calvino (1981 [2003], NMR p. 187)',
        events: [
          ['Arno', 'BUYS',        'Clem'],
          ['Clem', 'EXTORTS',     'Arno'],
          ['Arno', 'CONSTRAINS',  'Arno'],
          ['Arno', 'EXTORTS',     'Beba'],
          ['Clem', 'RAPES',       'Dani'],
          ['Arno', 'CUTS_THROAT', 'Dani'],
          ['Dani', 'CONSTRAINS',  'Beba'],
          ['Beba', 'EXTORTS',     'Arno'],
          ['Clem', 'POISONS',     'Arno'],
          ['Dani', 'EXTORTS',     'Clem'],
          ['Arno', 'ABUSES',      'Arno'],
          ['Clem', 'EXTORTS',     'Clem']
        ]
      },
      {
        id: 'SELEC1_2',
        program: 'SELEC1',
        scenario: 2,
        source: 'Fournel & Calvino (1981 [2003], NMR p. 187)',
        events: [
          ['Arno', 'POISONS',     'Arno'],
          ['Dani', 'SEDUCES',     'Dani'],
          ['Beba', 'SPIES',       'Clem'],
          ['Beba', 'RAPES',       'Clem'],
          ['Beba', 'EXTORTS',     'Dani'],
          ['Clem', 'SPIES',       'Arno'],
          ['Clem', 'THREATENS',   'Clem'],
          ['Dani', 'CONSTRAINS',  'Beba'],
          ['Dani', 'EXTORTS',     'Beba'],
          ['Dani', 'EXTORTS',     'Arno'],
          ['Clem', 'ABUSES',      'Beba'],
          ['Beba', 'BLACKMAILS',  'Arno']
        ]
      },
      {
        id: 'SELEC1_3',
        program: 'SELEC1',
        scenario: 3,
        source: 'Fournel & Calvino (1981 [2003], NMR p. 187)',
        events: [
          ['Dani', 'SEDUCES',     'Arno'],
          ['Beba', 'CONSTRAINS',  'Arno'],
          ['Arno', 'SPIES',       'Dani'],
          ['Beba', 'ABUSES',      'Arno'],
          ['Clem', 'RAPES',       'Clem'],
          ['Beba', 'CUTS_THROAT', 'Dani'],
          ['Arno', 'STRANGLES',   'Arno'],
          ['Dani', 'BUYS',        'Arno'],
          ['Arno', 'ABUSES',      'Arno'],
          ['Dani', 'CUTS_THROAT', 'Clem'],
          ['Dani', 'SEDUCES',     'Clem'],
          ['Arno', 'CONSTRAINS',  'Beba']
        ]
      }
    ],
    SELEC2: [
      {
        id: 'SELEC2_1',
        program: 'SELEC2',
        scenario: 1,
        source: 'Fournel & Calvino (1981 [2003], NMR p. 187); Duncan (2012, p. 102)',
        calvinoNote: 'In the first scenario, Clem cannot blackmail Arno (#4), because Dani has already poisoned him (#1); nor can Clem buy Dani (#12) after Dani strangled Clem (#7) and Beba cut Dani\'s throat (#9).',
        events: [
          ['Dani', 'POISONS',     'Arno'], // 1: Arno poisoned!
          ['Beba', 'THREATENS',   'Clem'], // 2
          ['Beba', 'SPIES',       'Arno'], // 3: Arno already poisoned at #1
          ['Clem', 'BLACKMAILS',  'Arno'], // 4: Calvino's cited contradiction: Clem blackmails Arno after Dani poisoned Arno at #1!
          ['Clem', 'EXTORTS',     'Beba'], // 5
          ['Dani', 'SEDUCES',     'Beba'], // 6
          ['Dani', 'STRANGLES',   'Clem'], // 7: Clem strangled!
          ['Arno', 'RAPES',       'Beba'], // 8: Arno acts after being poisoned at #1
          ['Beba', 'CUTS_THROAT', 'Dani'], // 9: Dani's throat cut!
          ['Arno', 'CONSTRAINS',  'Clem'], // 10: Arno & Clem both dead
          ['Arno', 'ABUSES',      'Dani'], // 11: Arno & Dani both dead
          ['Clem', 'BUYS',        'Dani']  // 12: Duncan's cited contradiction: Clem (strangled #7) buys Dani (throat cut #9)!
        ]
      },
      {
        id: 'SELEC2_2',
        program: 'SELEC2',
        scenario: 2,
        source: 'Fournel & Calvino (1981 [2003], NMR p. 187)',
        calvinoNote: 'In the second scenario, Beba [Baby] cannot rape Clem (#6) because Arno has already cut Beba\'s throat (#4) [French "Arno lui a déjà tranché la gorge", rendered "the latter\'s" in Motte\'s English].',
        events: [
          ['Arno', 'CONSTRAINS',  'Clem'], // 1
          ['Clem', 'BLACKMAILS',  'Arno'], // 2
          ['Dani', 'BUYS',        'Arno'], // 3
          ['Arno', 'CUTS_THROAT', 'Beba'], // 4: Beba's throat is cut!
          ['Arno', 'EXTORTS',     'Dani'], // 5
          ['Beba', 'RAPES',       'Clem'], // 6: Calvino's cited contradiction: Beba rapes Clem after throat cut at #4!
          ['Clem', 'SEDUCES',     'Beba'], // 7: Beba already dead
          ['Dani', 'THREATENS',   'Clem'], // 8
          ['Clem', 'ABUSES',      'Dani'], // 9
          ['Beba', 'STRANGLES',   'Dani'], // 10: Beba acts while dead -> kills Dani
          ['Beba', 'POISONS',     'Arno'], // 11: Beba acts while dead -> poisons Arno
          ['Dani', 'SPIES',       'Beba']  // 12: Dani & Beba both dead
        ]
      },
      {
        id: 'SELEC2_3',
        program: 'SELEC2',
        scenario: 3,
        source: 'Fournel & Calvino (1981 [2003], NMR p. 187)',
        calvinoNote: 'In the third scenario, Arno cuts Dani\'s throat at #2, yet Dani strangles Clem at #3, threatens Arno at #4, and buys Beba at #6.',
        events: [
          ['Beba', 'SPIES',       'Clem'], // 1
          ['Arno', 'CUTS_THROAT', 'Dani'], // 2: Dani's throat is cut!
          ['Dani', 'STRANGLES',   'Clem'], // 3: Dani acts after throat cut!
          ['Dani', 'THREATENS',   'Arno'], // 4: Dani acts after throat cut!
          ['Beba', 'BLACKMAILS',  'Arno'], // 5
          ['Dani', 'BUYS',        'Beba'], // 6: Dani acts after throat cut!
          ['Clem', 'EXTORTS',     'Beba'], // 7: Clem already strangled at #3!
          ['Beba', 'RAPES',       'Dani'], // 8: Dani already dead
          ['Clem', 'CONSTRAINS',  'Dani'], // 9: Clem & Dani both dead
          ['Arno', 'ABUSES',      'Beba'], // 10
          ['Arno', 'SEDUCES',     'Clem'], // 11: Clem already dead
          ['Clem', 'POISONS',     'Arno']  // 12: Clem already dead
        ]
      }
    ]
  };

  // ============================================================================
  // 1. ADDRESS & CHRONOLOGY PERMUTATION CODECS
  // ============================================================================

  const sig = x => 1 / (1 + Math.exp(-x));
  const clone = s => JSON.parse(JSON.stringify(s));

  function pairIndex(A, V) {
    const idx = PAIR_MAP.get(A + V);
    if (idx === undefined) throw new Error(`Invalid directed pair: ${A}->${V}`);
    return idx;
  }

  function pairOf(idx) {
    if (idx < 0 || idx >= 12 || !Number.isInteger(idx)) {
      throw new Error(`Pair index out of range 0..11: ${idx}`);
    }
    return PAIRS[idx].slice();
  }

  function decodeDigits(n) {
    if (Array.isArray(n)) {
      if (n.length !== 12) throw new Error(`Expected 12 deed entries, got ${n.length}`);
      return n.map(item => {
        if (Array.isArray(item)) return pairIndex(item[0], item[1]);
        const v = Number(item);
        if (!Number.isInteger(v) || v < 0 || v >= 12) {
          throw new Error(`Invalid base-12 digit: ${item}`);
        }
        return v;
      });
    }
    let b;
    if (typeof n === 'string') {
      const cleaned = n.trim().replace(/^#/, '').replace(/,/g, '');
      b = BigInt(cleaned);
    } else if (typeof n === 'number') {
      if (!Number.isFinite(n) || n < 0) throw new Error(`Invalid film number: ${n}`);
      b = BigInt(Math.trunc(n));
    } else if (typeof n === 'bigint') {
      b = n;
    } else {
      throw new Error(`Unsupported film address input: ${typeof n}`);
    }
    if (b < 0n || b >= SPACES.RAW_CASTINGS) {
      throw new Error(`Film address out of range [0, 12^12 - 1]: ${b.toString()}`);
    }
    const digits = new Array(12);
    for (let k = 11; k >= 0; k--) {
      digits[k] = Number(b % 12n);
      b /= 12n;
    }
    return digits;
  }

  function encodeDigits(digitsOrPairs) {
    const digits = decodeDigits(digitsOrPairs);
    let acc = 0n;
    for (let k = 0; k < 12; k++) {
      acc = acc * 12n + BigInt(digits[k]);
    }
    return acc;
  }

  function formatBigInt(b) {
    const s = BigInt(b).toString();
    return s.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }

  function toBase12(n) {
    const digits = decodeDigits(n);
    return digits.map(d => d.toString(12).toUpperCase()).join('');
  }

  function fromBase12(str) {
    const s = String(str).trim().toUpperCase();
    if (!/^[0-9AB]{12}$/.test(s)) {
      throw new Error(`Expected 12 base-12 characters [0-9AB], got "${str}"`);
    }
    const digits = Array.from(s, ch => parseInt(ch, 12));
    return encodeDigits(digits);
  }

  function normalizeOrder(order) {
    if (order == null) return DEFAULT_ORDER.slice();
    if (!Array.isArray(order) || order.length !== 12) {
      throw new Error('Chronology order must be an array of 12 distinct deed indices 0..11');
    }
    const seen = new Uint8Array(12);
    const out = new Array(12);
    for (let i = 0; i < 12; i++) {
      const d = Number(order[i]);
      if (!Number.isInteger(d) || d < 0 || d >= 12 || seen[d]) {
        throw new Error(`Invalid chronology permutation at position ${i}: ${JSON.stringify(order)}`);
      }
      seen[d] = 1;
      out[i] = d;
    }
    return out;
  }

  function isDefaultOrder(order) {
    const ord = normalizeOrder(order);
    for (let i = 0; i < 12; i++) if (ord[i] !== i) return false;
    return true;
  }

  // Lehmer code bijection: permutation of [0..11] <-> BigInt in [0 .. 12! - 1]
  function rankOrder(order) {
    const ord = normalizeOrder(order);
    let rank = 0n;
    for (let i = 0; i < 12; i++) {
      let smallerUnused = 0;
      for (let j = i + 1; j < 12; j++) {
        if (ord[j] < ord[i]) smallerUnused++;
      }
      rank += BigInt(smallerUnused) * FACTORIALS[11 - i];
    }
    return rank;
  }

  function unrankOrder(rankInput) {
    let r = BigInt(rankInput);
    if (r < 0n || r >= SPACES.DEED_ORDERS) {
      throw new Error(`Order rank out of range [0, 12! - 1]: ${r.toString()}`);
    }
    const pool = DEFAULT_ORDER.slice();
    const out = new Array(12);
    for (let i = 0; i < 12; i++) {
      const f = FACTORIALS[11 - i];
      const idx = Number(r / f);
      r %= f;
      out[i] = pool.splice(idx, 1)[0];
    }
    return out;
  }

  function encodeHistory(n, order = DEFAULT_ORDER) {
    const addr = encodeDigits(n);
    const r = rankOrder(order);
    return r * SPACES.RAW_CASTINGS + addr;
  }

  function decodeHistory(historyInput) {
    const h = BigInt(historyInput);
    if (h < 0n || h >= SPACES.TOTAL_HISTORIES) {
      throw new Error(`History index out of range [0, 12!*12^12 - 1]: ${h.toString()}`);
    }
    const address = h % SPACES.RAW_CASTINGS;
    const orderRank = h / SPACES.RAW_CASTINGS;
    const order = unrankOrder(orderRank);
    return decodeFilm(address, order);
  }

  function decodeFilm(n, order = DEFAULT_ORDER) {
    const digits = decodeDigits(n);
    const addr = encodeDigits(digits);
    const ord = normalizeOrder(order);
    const pairs = digits.map(d => PAIRS[d].slice());
    const ordRank = rankOrder(ord);
    const histIdx = ordRank * SPACES.RAW_CASTINGS + addr;
    const timeline = ord.map((deedIndex, step) => {
      const pIdx = digits[deedIndex];
      const [A, V] = PAIRS[pIdx];
      return {
        step,
        deedIndex,
        roman: ROMAN[deedIndex],
        deed: ORDER[deedIndex],
        deedName: DEED_NAMES[deedIndex],
        shortDeedName: SHORT_DEED_NAMES[deedIndex],
        pairIndex: pIdx,
        A,
        V,
        actorName: TENANTS[A],
        victimName: TENANTS[V],
        site: SITE[ORDER[deedIndex]]
      };
    });
    return {
      address: addr,
      addressString: addr.toString(),
      addressFormatted: formatBigInt(addr),
      base12: toBase12(digits),
      digits,
      pairs,
      order: ord,
      isDefaultOrder: isDefaultOrder(ord),
      orderRank: ordRank,
      orderRankString: ordRank.toString(),
      historyIndex: histIdx,
      historyIndexString: histIdx.toString(),
      timeline
    };
  }

  function encodeFilm(digitsOrPairs, order = DEFAULT_ORDER) {
    return decodeFilm(digitsOrPairs, order);
  }

  // Pure chronology manipulation helpers for UI drag/swap controls
  function swapDeeds(order, posA, posB) {
    const ord = normalizeOrder(order);
    if (posA < 0 || posA >= 12 || posB < 0 || posB >= 12) {
      throw new Error(`Swap positions out of range 0..11: ${posA}, ${posB}`);
    }
    const tmp = ord[posA];
    ord[posA] = ord[posB];
    ord[posB] = tmp;
    return ord;
  }

  function swapDeedsById(order, deedA, deedB) {
    const ord = normalizeOrder(order);
    const idxA = typeof deedA === 'string' ? ORDER.indexOf(deedA) : Number(deedA);
    const idxB = typeof deedB === 'string' ? ORDER.indexOf(deedB) : Number(deedB);
    const posA = ord.indexOf(idxA);
    const posB = ord.indexOf(idxB);
    if (posA < 0 || posB < 0) throw new Error(`Deed not found in order: ${deedA}, ${deedB}`);
    return swapDeeds(ord, posA, posB);
  }

  function moveStep(order, fromPos, toPos) {
    const ord = normalizeOrder(order);
    if (fromPos < 0 || fromPos >= 12 || toPos < 0 || toPos >= 12) {
      throw new Error(`Move positions out of range 0..11: ${fromPos} -> ${toPos}`);
    }
    const [item] = ord.splice(fromPos, 1);
    ord.splice(toPos, 0, item);
    return ord;
  }

  function moveDeedBefore(order, deedToMove, beforeDeed) {
    const ord = normalizeOrder(order);
    const mIdx = typeof deedToMove === 'string' ? ORDER.indexOf(deedToMove) : Number(deedToMove);
    const bIdx = typeof beforeDeed === 'string' ? ORDER.indexOf(beforeDeed) : Number(beforeDeed);
    const curPos = ord.indexOf(mIdx);
    if (curPos < 0 || ord.indexOf(bIdx) < 0) {
      throw new Error(`Invalid deed identifier in moveDeedBefore(${deedToMove}, ${beforeDeed})`);
    }
    ord.splice(curPos, 1);
    const targetPos = ord.indexOf(bIdx);
    ord.splice(targetPos, 0, mIdx);
    return ord;
  }

  // ============================================================================
  // 2. LEDGER PHYSICS, CHRONOLOGY REPLAY & MENTAL-FILM RULE TOGGLES
  // ============================================================================

  const lightAt = (site, step) => Math.min(3, BASE_LIGHT[site] + (step >= 8 ? 1 : 0) + (step >= 10 ? 1 : 0));

  function blankMind() {
    const m = {};
    for (const a of IDS) {
      m[a] = {};
      for (const b of IDS) {
        if (a !== b) m[a][b] = { fear: 0, guilt: 0, grudge: 0, desire: 0, debt: 0, pride: 0 };
      }
    }
    return m;
  }

  function blankBelief() {
    const b = {};
    for (const o of IDS) {
      b[o] = {};
      for (const t of IDS) {
        b[o][t] = { str: { m: PRIOR_STR[t], v: 1 }, harm: { m: 0, v: 1 } };
      }
    }
    return b;
  }

  function observeBelief(bel, e, refused) {
    const y = refused ? 0 : 1;
    const sA = bel[e.A].str, sV = bel[e.V].str;
    const p = sig(sA.m - sV.m);
    sA.m += sA.v * (y - p) * 0.9;
    sV.m -= sV.v * (y - p) * 0.9;
    const sh = p * (1 - p) * 0.9;
    sA.v = Math.max(0.05, sA.v * (1 - sA.v * sh));
    sV.v = Math.max(0.05, sV.v * (1 - sV.v * sh));
    const h = bel[e.A].harm, r = 0.3, gk = h.v / (h.v + r);
    h.m += gk * ((refused ? 0.5 : 1) * HARM[e.deed] - h.m);
    h.v = (h.v * r) / (h.v + r);
  }

  function mixIn(w, sh, a) {
    const o = {};
    for (const k of ARCH) o[k] = (w[k] || 0) * (1 - a) + (sh[k] || 0) * a;
    let s = 0;
    for (const k of ARCH) s += o[k];
    for (const k of ARCH) o[k] /= s || 1;
    return o;
  }

  function dominant(w) {
    return ARCH.reduce((a, b) => ((w[b] || 0) > (w[a] || 0) ? b : a), ARCH[0]);
  }

  function levers(w) {
    const L = k => w[k] || 0;
    return {
      loom:   L('BRUTE') * 0.8 + L('PREDATOR') + L('INVULNERABLE') * 0.6 - L('VICTIM') * 0.8 - L('SCAPEGOAT') * 0.5,
      weight: L('GENTLE GIANT') * 0.5 + L('BRUTE') * 0.8 + L('MISER') * 0.2 - L('DREAMER') * 0.4,
      tempo:  L('IDOL') * 0.4 + L('SPY') * 0.5 + L('SEDUCER') * 0.3 - L('DREAMER') * 0.5 - L('CORPSE'),
      halo:   L('IDOL') * 0.8 + L('SEDUCER') * 0.6 + L('INVULNERABLE') * 0.5,
      shadow: L('PREDATOR') + L('SPY') * 0.6 + L('MISER') * 0.3,
      shrink: L('VICTIM') * 0.6 + L('SCAPEGOAT') * 0.8,
      grey:   Math.min(1, L('CORPSE') + L('GHOST'))
    };
  }

  function normalizeOverrides(ruleOverrides = {}) {
    const ro = ruleOverrides || {};
    let mirrorEnabled = false;
    let mirrorBlend = 0;
    if (typeof ro.deedIXMirror === 'boolean') {
      mirrorEnabled = ro.deedIXMirror;
      mirrorBlend = ro.deedIXMirror ? 1 : 0;
    } else if (typeof ro.deedIXMirror === 'number') {
      mirrorBlend = Math.max(0, Math.min(1, ro.deedIXMirror));
      mirrorEnabled = mirrorBlend >= 0.5;
    } else if (ro.deedIXMirror && typeof ro.deedIXMirror === 'object') {
      mirrorBlend = typeof ro.deedIXMirror.blend === 'number'
        ? Math.max(0, Math.min(1, ro.deedIXMirror.blend))
        : (ro.deedIXMirror.enabled ? 1 : 0);
      mirrorEnabled = ro.deedIXMirror.enabled !== undefined ? !!ro.deedIXMirror.enabled : mirrorBlend >= 0.5;
    }

    let saltedDeedIndex = null;
    if (ro.saltedIndexSlot !== undefined && ro.saltedIndexSlot !== null && ro.saltedIndexSlot !== false) {
      const s = Number(ro.saltedIndexSlot);
      if (!Number.isInteger(s) || s < 0 || s >= 12) {
        throw new Error(`saltedIndexSlot must be null or an integer canonical deed index 0..11, got ${ro.saltedIndexSlot}`);
      }
      saltedDeedIndex = s;
    }

    const tyingDurationMode = ro.tyingDurationMode || 'step_relative';
    const tyingDurationSteps = typeof ro.tyingDurationSteps === 'number' ? ro.tyingDurationSteps : 2;

    return {
      stagedSuicideKnifing: !!ro.stagedSuicideKnifing,
      deedIXMirror: mirrorEnabled,
      deedIXMirrorBlend: mirrorBlend,
      saltedIndexSlot: saltedDeedIndex,
      tyingDurationMode,
      tyingDurationSteps
    };
  }

  function initState() {
    const st = {
      k: 0,
      loc: { ...HOME },
      curtain: { bedroom: 'raised' },
      traces: Object.fromEntries(ROOMS.map(r => [r, []])),
      frames: [],
      tiedUntil: {},
      drowsy: { R: false, B: false, I: false, O: false },
      body: { R: [], B: [], I: [], O: [] },
      alive: { R: true, B: true, I: true, O: true },
      deadAt: {},
      deadDeedIndex: {},
      causeOfDeath: {},
      know: { R: [], B: [], I: [], O: [] },
      knowDeeds: { R: [], B: [], I: [], O: [] },
      mind: blankMind(),
      evidence: [],
      impossible: [],
      fabricatedEvidence: [],
      mirrorWitness: [],
      survived: [],
      belief: blankBelief(),
      myth: clone(ARCH0),
      levers: {}
    };
    for (const x of IDS) {
      for (const a of ARCH) st.myth[x][a] = st.myth[x][a] || 0;
      st.levers[x] = levers(st.myth[x]);
    }
    return st;
  }

  /**
   * Pure single-step state transition matching `paeleo/abominable-house/live/ledger.js` (`step`),
   * generalized to arbitrary deed chronology & Mental-Film epistemic toggles.
   *
   * Tying duration semantics (`tyingDurationMode`):
   *   - `'step_relative'` (default, exact `ledger.js` semantics): When `tying` executes at
   *     active temporal step `e.k`, `st.tiedUntil[V] = e.k + 3`, which blocks `V` from acting
   *     at `e.k + 1` and `e.k + 2` (`nextStep < tiedUntil[V]`), releasing `V` at `e.k + 3`.
   *   - `'permanent'`: `st.tiedUntil[V] = Infinity` (victim stays bound for the rest of the film).
   *   - `'custom'`: `st.tiedUntil[V] = e.k + 1 + ro.tyingDurationSteps`.
   */
  function stepChronology(st0, e, ro) {
    const r = RULE[e.deed];
    const st = clone(st0);
    st.k = e.k + 1;

    // Check Waldemar's staged-suicide condition:
    // Post-mortem knifing (deedIndex 3, 'knifing') of an already-strangled corpse by a live, untied actor.
    const actorAlive = !!st.alive[e.A];
    const victimAlive = !!st.alive[e.V];
    const actorTied = st.tiedUntil[e.A] != null && e.k < st.tiedUntil[e.A];
    const isStagedSuicide = (
      ro.stagedSuicideKnifing &&
      e.deed === 'knifing' &&
      actorAlive &&
      !victimAlive &&
      st.causeOfDeath[e.V] === 'strangling'
    );

    if (!actorAlive || (!victimAlive && !isStagedSuicide)) {
      st.impossible.push({
        k: e.k,
        deedIndex: e.deedIndex,
        deed: e.deed,
        who: !actorAlive ? e.A : e.V,
        role: !actorAlive ? 'doer' : 'victim',
        why: 'dead'
      });
    } else if (actorTied) {
      st.impossible.push({
        k: e.k,
        deedIndex: e.deedIndex,
        deed: e.deed,
        who: e.A,
        role: 'doer',
        why: 'tied'
      });
    }

    let stagedRecord = null;
    if (isStagedSuicide && !actorTied) {
      stagedRecord = {
        k: e.k,
        deedIndex: e.deedIndex,
        deed: e.deed,
        A: e.A,
        V: e.V,
        priorDeadAt: st.deadAt[e.V],
        priorDeadDeedIndex: st.deadDeedIndex[e.V],
        priorCauseOfDeath: st.causeOfDeath[e.V],
        stagedAs: 'suicide',
        fabricatedEvidence: true
      };
      st.fabricatedEvidence.push(stagedRecord);
    }

    const refused = !!(r.refusedBy && r.refusedBy === e.V);
    const prior = st.body[e.V].slice();

    if (!refused) {
      for (const tg of r.V) if (!st.body[e.V].includes(tg)) st.body[e.V].push(tg);
      for (const tg of r.A) if (!st.body[e.A].includes(tg)) st.body[e.A].push(tg);
      st.drowsy[e.V] = st.body[e.V].includes('drowsy');
      st.drowsy[e.A] = st.body[e.A].includes('drowsy');

      let dies = !!r.kills;
      if (e.deed === 'knifing') {
        dies = e.V !== 'B' && ['rope', 'emptied', 'torn', 'drowsy'].some(x => prior.includes(x));
      }
      if (e.deed === 'incitement') {
        let load = 0;
        for (const o of IDS) {
          if (o !== e.V) {
            const m = st.mind[e.V][o];
            load += m.fear + m.grudge * 0.6 + m.debt * 0.4;
          }
        }
        dies = load > 1.5;
      }

      if (dies) {
        if (victimAlive) {
          st.alive[e.V] = false;
          st.deadAt[e.V] = e.k;
          st.deadDeedIndex[e.V] = e.deedIndex;
          st.causeOfDeath[e.V] = e.deed;
        } else if (!isStagedSuicide) {
          // Matches ledger.js overwrite behavior when stagedSuicideKnifing is off
          st.alive[e.V] = false;
          st.deadAt[e.V] = e.k;
          if (!st.causeOfDeath[e.V]) st.causeOfDeath[e.V] = e.deed;
        }
      } else if (r.kills) {
        st.survived = (st.survived || []).concat([e.k]);
      }
    }

    const TA = TEMPER[e.A], TV = TEMPER[e.V];
    for (const [k, v] of Object.entries(r.mindV)) {
      st.mind[e.V][e.A][k] = Math.min(1, st.mind[e.V][e.A][k] + v * (TV[k] ?? 1) * (refused ? 0.4 : 1));
    }
    for (const [k, v] of Object.entries(r.mindA)) {
      st.mind[e.A][e.V][k] = Math.min(1, st.mind[e.A][e.V][k] + v * (TA[k] ?? 1));
    }

    const addKnow = (whoId, stepIdx, deedIdx) => {
      if (!st.know[whoId].includes(stepIdx)) st.know[whoId].push(stepIdx);
      if (deedIdx !== undefined && !st.knowDeeds[whoId].includes(deedIdx)) st.knowDeeds[whoId].push(deedIdx);
    };

    // Direct knowledge: participants know; slander is public; snooping learns victim's known past
    const directWho = r.public ? IDS : [e.A, e.V];
    for (const s of directWho) addKnow(s, e.k, e.deedIndex);
    if (r.learns) {
      for (const kStep of st.know[e.V]) {
        if (!st.know[e.A].includes(kStep)) st.know[e.A].push(kStep);
      }
      for (const dIdx of st.knowDeeds[e.V]) {
        if (!st.knowDeeds[e.A].includes(dIdx)) st.knowDeeds[e.A].push(dIdx);
      }
    }

    // Room, fire clock, curtain state, witnesses & physical traces
    const site = SITE[e.deed];
    const light = lightAt(site, e.k);
    if (e.deed === 'assault') st.curtain.bedroom = 'dropped_alcove_holdout';
    else if (e.deed === 'seduction' && st.curtain.bedroom === 'dropped_alcove_holdout') {
      st.curtain.bedroom = 'drawn_back_alcove';
    }

    st.loc[e.A] = site;
    st.loc[e.V] = site;

    const inh = IDS.filter(o => o !== e.A && o !== e.V && st.alive[o] && st.loc[o] === site);
    if (light >= 1) {
      for (const o of inh) addKnow(o, e.k, e.deedIndex);
    }

    const found = [];
    if (light >= 1) {
      for (const tr of st.traces[site]) {
        for (const s2 of [e.A, e.V]) {
          if (st.alive[s2] && !st.know[s2].includes(tr.k)) {
            addKnow(s2, tr.k, tr.deedIndex);
            found.push({ who: s2, k: tr.k, deedIndex: tr.deedIndex, mat: tr.mat });
          }
        }
      }
    }

    // Deed IX (Seduction, deedIndex === 8) Optical Mirror Toggle:
    // Without the angled mirror, an observer in an adjoining corridor/landing room (`stairwell` or `parlour`,
    // or cellar stairwell foot if stairwell/parlour empty) is blocked by the bedroom doorway jamb & curtain holdout.
    // With `deedIXMirror: true`, the angled mirror reflects the lit bedroom into the adjoining sightline.
    let mirrorObservers = [];
    if (ro.deedIXMirror && e.deedIndex === 8 && light >= 1) {
      const primaryCorridor = ADJOINING_ROOMS.bedroom; // ['stairwell', 'parlour']
      mirrorObservers = IDS.filter(
        o => o !== e.A && o !== e.V && st.alive[o] && primaryCorridor.includes(st.loc[o])
      );
      if (mirrorObservers.length === 0) {
        // Secondary stairwell-landing sightline (e.g. from cellar/attic stair landing)
        mirrorObservers = IDS.filter(
          o => o !== e.A && o !== e.V && st.alive[o] && ADJOINING_ROOMS.stairwell.includes(st.loc[o])
        );
      }
      for (const obs of mirrorObservers) {
        const alreadyKnew = st.know[obs].includes(e.k);
        addKnow(obs, e.k, e.deedIndex);
        // Mirror also reveals non-faded bedroom traces (e.g. 'curtain' from Assault)
        const reflectedTraces = [];
        for (const tr of st.traces[site]) {
          if (!st.know[obs].includes(tr.k)) {
            addKnow(obs, tr.k, tr.deedIndex);
            reflectedTraces.push({ k: tr.k, deedIndex: tr.deedIndex, mat: tr.mat });
          }
        }
        // Witnessing courtship in the mirror stirs grudge/pride in the unseen corridor observer
        st.mind[obs][e.A].grudge = Math.min(1, st.mind[obs][e.A].grudge + 0.25 * (TEMPER[obs].grudge ?? 1));
        st.mind[obs][e.V].grudge = Math.min(1, st.mind[obs][e.V].grudge + 0.15 * (TEMPER[obs].grudge ?? 1));
        st.mind[obs][e.A].pride = Math.min(1, st.mind[obs][e.A].pride + 0.2 * (TEMPER[obs].pride ?? 1));
        st.mirrorWitness.push({
          k: e.k,
          deedIndex: e.deedIndex,
          deed: e.deed,
          observer: obs,
          observerRoom: st.loc[obs],
          A: e.A,
          V: e.V,
          newlyLearnedDeedIX: !alreadyKnew,
          reflectedTraces
        });
      }
    }

    st.traces[site] = st.traces[site].filter(tr => !FADES.has(tr.mat) || e.k - tr.k < 2);
    if (!refused || e.deed !== 'strangling') {
      st.traces[site].push({ k: e.k, deedIndex: e.deedIndex, mat: r.evidence });
    }

    if (e.deed === 'tying' && !refused) {
      if (ro.tyingDurationMode === 'permanent') {
        st.tiedUntil[e.V] = Infinity;
      } else if (ro.tyingDurationMode === 'custom') {
        st.tiedUntil[e.V] = e.k + 1 + ro.tyingDurationSteps;
      } else {
        // Exact ledger.js duration: blocks e.k + 1 and e.k + 2 (next two deeds)
        st.tiedUntil[e.V] = e.k + 3;
      }
    }

    st.frames.push({
      k: e.k,
      deedIndex: e.deedIndex,
      site,
      light,
      lightName: LIGHT_NAMES[light],
      material: r.evidence,
      inhabitants: inh,
      mirrorObservers,
      curtain: site === 'bedroom' ? st.curtain.bedroom : null,
      dark: light < 1,
      found
    });

    st.evidence.push({
      k: e.k,
      deedIndex: e.deedIndex,
      deed: e.deed,
      A: e.A,
      V: e.V,
      kind: r.evidence,
      refused,
      fabricatedEvidence: !!stagedRecord
    });

    for (const o of IDS) {
      if (st.know[o].includes(e.k)) observeBelief(st.belief[o], e, refused);
    }

    const [sa, sv] = SHIFT[e.deed];
    if (refused) {
      st.myth[e.V] = mixIn(st.myth[e.V], { INVULNERABLE: 1 }, 0.5);
      st.myth[e.A] = mixIn(st.myth[e.A], { VICTIM: 0.5, PREDATOR: 0.5 }, 0.3);
    } else {
      st.myth[e.A] = mixIn(st.myth[e.A], sa, 0.35);
      const svx = (sv.CORPSE && st.alive[e.V]) ? { VICTIM: 0.9, SCAPEGOAT: 0.1 } : sv;
      st.myth[e.V] = mixIn(st.myth[e.V], svx, (sv.CORPSE && !st.alive[e.V]) ? 0.8 : 0.35);
    }

    for (const x of IDS) {
      if (!st.alive[x] && st.impossible.some(q => q.who === x && q.k === e.k)) {
        st.myth[x] = mixIn(st.myth[x], { GHOST: 1 }, 0.5);
      }
      st.levers[x] = levers(st.myth[x]);
    }

    return st;
  }

  function evaluatePoliciesForRun(digits, ord, finalState, saltedDeedIndex) {
    // 1. Static notebook clause (PAE-04 array.html / policies.html, f=1):
    //    Widow Life VOIDS iff slot 3 (Knifing) or slot 11 (Strangling) is O->R (pair 9),
    //    ignoring any slot excised as salted!
    const knifingActive = saltedDeedIndex !== 3;
    const stranglingActive = saltedDeedIndex !== 11;
    const incitementActive = saltedDeedIndex !== 2;
    const blackmailActive = saltedDeedIndex !== 0;
    const druggingActive = saltedDeedIndex !== 1;
    const slanderActive = saltedDeedIndex !== 9;

    const widowLifeStaticVoid =
      (knifingActive && digits[3] === 9) ||
      (stranglingActive && digits[11] === 9);

    // 2. Ledger-grounded mortality clause: did Ogiva actually fatally kill Widow Roessler in this chronology?
    let widowKilledByOgivaInLedger = false;
    if (!finalState.alive.R && finalState.deadAt.R !== undefined) {
      const fatalEv = finalState.evidence[finalState.deadAt.R];
      if (fatalEv && fatalEv.A === 'O' && fatalEv.V === 'R') {
        widowKilledByOgivaInLedger = true;
      }
    }

    const belindoTourNarrowVoid = incitementActive && digits[2] === 0; // R->B at Incitement
    const belindoTourBroadVoid =
      belindoTourNarrowVoid ||
      (blackmailActive && digits[0] === 0) ||
      (druggingActive && digits[1] === 0) ||
      (slanderActive && digits[9] === 0);

    return {
      widowLifeStaticVoid,
      widowLifeStaticStatus: widowLifeStaticVoid ? 'VOID' : 'PAYS',
      widowLifeLedgerVoid: widowKilledByOgivaInLedger,
      widowLifeLedgerStatus: widowKilledByOgivaInLedger ? 'VOID' : 'PAYS',
      belindoTourNarrowVoid,
      belindoTourNarrowStatus: belindoTourNarrowVoid ? 'VOID' : 'PAYS',
      belindoTourBroadVoid,
      belindoTourBroadStatus: belindoTourBroadVoid ? 'VOID' : 'PAYS'
    };
  }

  /**
   * Replays the 12-deed (or 11-deed if `saltedIndexSlot` is set) film in chronological `order`.
   */
  function runChronology(n, order = DEFAULT_ORDER, ruleOverrides = {}) {
    const digits = decodeDigits(n);
    const addr = encodeDigits(digits);
    const ord = normalizeOrder(order);
    const ro = normalizeOverrides(ruleOverrides);

    const activeOrder = ro.saltedIndexSlot === null
      ? ord.slice()
      : ord.filter(d => d !== ro.saltedIndexSlot);

    const ev = activeOrder.map((deedIndex, step) => {
      const pIdx = digits[deedIndex];
      const [A, V] = PAIRS[pIdx];
      return {
        k: step,
        deedIndex,
        roman: ROMAN[deedIndex],
        deed: ORDER[deedIndex],
        deedName: DEED_NAMES[deedIndex],
        pairIndex: pIdx,
        A,
        V
      };
    });

    let st = initState();
    const states = [clone(st)];
    for (const e of ev) {
      st = stepChronology(st, e, ro);
      states.push(st);
    }

    const policies = evaluatePoliciesForRun(digits, ord, st, ro.saltedIndexSlot);

    let saltedExcisedEvent = null;
    if (ro.saltedIndexSlot !== null) {
      const dIdx = ro.saltedIndexSlot;
      const pIdx = digits[dIdx];
      const [A, V] = PAIRS[pIdx];
      saltedExcisedEvent = {
        deedIndex: dIdx,
        roman: ROMAN[dIdx],
        orderPosition: ord.indexOf(dIdx),
        deed: ORDER[dIdx],
        deedName: DEED_NAMES[dIdx],
        pairIndex: pIdx,
        A,
        V
      };
    }

    return {
      address: addr,
      addressString: addr.toString(),
      base12: toBase12(digits),
      digits,
      order: ord,
      activeOrder,
      ruleOverrides: ro,
      saltedExcisedEvent,
      ev,
      states,
      finalState: st,
      contradictions: st.impossible,
      fabricatedEvidence: st.fabricatedEvidence,
      mirrorWitnesses: st.mirrorWitness,
      policies
    };
  }

  function memories(L, who, stepK) {
    const st = L.states[stepK];
    const out = [];
    for (const i of st.know[who]) {
      const e = L.ev[i];
      const role = e.A === who ? 'doer' : e.V === who ? 'victim' : 'witness';
      const other = role === 'doer' ? e.V : e.A;
      const m = role === 'witness' ? 0.35 : (role === 'doer' ? st.mind[who][e.V] : st.mind[who][e.A]);
      const weight = role === 'witness'
        ? 0.35
        : Math.min(1, (m.fear || 0) + (m.guilt || 0) + (m.grudge || 0) * 0.6 + (m.desire || 0) * 0.7 + (m.debt || 0) * 0.5 + (m.pride || 0) * 0.3);
      out.push({ k: i, deedIndex: e.deedIndex, deed: e.deed, A: e.A, V: e.V, role, other, ago: stepK - 1 - i, weight });
    }
    return out.sort((a, b) => b.weight - a.weight);
  }

  function reading(L, stepK) {
    const e = L.ev[stepK], a = L.states[stepK], b = L.states[stepK + 1];
    const ref = b.evidence[stepK].refused;
    const house = (st, t, f) => {
      let s = 0;
      for (const o of IDS) s += f(st.belief[o][t]);
      return s / IDS.length;
    };
    const str = (st, t) => house(st, t, x => sig(x.str.m));
    const harm = (st, t) => house(st, t, x => x.harm.m);
    return {
      headline: ref
        ? `${SHORT_NAMES[e.A]} FAILS TO STRANGLE ${SHORT_NAMES[e.V]}`
        : `${SHORT_NAMES[e.A]} ${HEAD[e.deed]} ${SHORT_NAMES[e.V]}`,
      plot: [
        { who: e.A, what: 'strength', p0: str(a, e.A), p1: str(b, e.A) },
        { who: e.V, what: 'strength', p0: str(a, e.V), p1: str(b, e.V) },
        { who: e.A, what: 'danger',   p0: harm(a, e.A), p1: harm(b, e.A) }
      ],
      match: [dominant(b.myth[e.A]), dominant(b.myth[e.V])],
      mythBefore: [dominant(a.myth[e.A]), dominant(a.myth[e.V])]
    };
  }

  // ============================================================================
  // 3. PLAUSIBILITY SCORING (`scoreFilm`, bit-identical to `story.js` at default)
  // ============================================================================

  function tier(p) {
    return p <= 0.05 ? 'PREPOSTEROUS'
      : p <= 0.30 ? 'POSSIBLE'
      : p <= 0.70 ? 'PLAUSIBLE'
      : p <= 0.95 ? 'PROBABLE'
      : 'CERTAIN';
  }

  function rateEvent(st, step, deedIndex, A, V, L, ro) {
    const d = ORDER[deedIndex];
    const why = [];
    let s = (MOTIVE[d][A] * (TARGET[d] ? TARGET[d][V] : 0.6)) / 0.6;
    why.push(`${CAST[A].name.split(' ').pop()} fits ${DEED_NAMES[deedIndex].toLowerCase()}: ${MOTIVE[d][A].toFixed(2)}`);

    const isStagedSuicide = (
      ro && ro.stagedSuicideKnifing &&
      d === 'knifing' &&
      st.alive[A] &&
      !st.alive[V] &&
      st.causeOfDeath && st.causeOfDeath[V] === 'strangling'
    );
    const actorTied = st.tiedUntil && st.tiedUntil[A] != null && step < st.tiedUntil[A];

    if (!st.alive[A]) {
      s *= 0.02;
      why.push('the doer is dead');
    } else if (!st.alive[V] && !isStagedSuicide) {
      s *= 0.03;
      why.push('the victim is dead');
    } else if (actorTied) {
      s *= 0.05;
      why.push('the doer is tied up');
    } else if (isStagedSuicide) {
      why.push('staged suicide: post-mortem knifing masks prior strangulation');
    }

    const bA = st.belief[A][A].str.m, bV = st.belief[A][V].str.m;
    const weak = ['drowsy', 'rope', 'gag', 'emptied'].some(x => st.body[V].includes(x));
    if (['tying', 'strangling', 'assault'].includes(d)) {
      const p = sig(1.4 * (bA - bV) + (weak ? 1.6 : 0));
      s *= 0.3 + p;
      why.push(`overpowering: ${p.toFixed(2)}${weak ? ' (victim weakened)' : ''}`);
    }

    const priorEv = L.ev.slice(0, step);
    const did = (dd, a, v) => priorEv.some(e => e.deed === dd && e.A === a && e.V === v);

    if (d === 'strangling' && V === 'B') { s *= 0.25; why.push('no one strangles the wrestler'); }
    if (d === 'knifing' && A === 'B') { why.push('the wrestler would rather strangle'); }
    if (d === 'tying' && V === 'B' && A !== 'B') {
      if (did('gun', A, 'B')) { s *= 2.2; why.push('he was held at gunpoint first'); }
      else { s *= 0.15; why.push('the wrestler cannot be tied unless first held at gunpoint'); }
    }
    if (d === 'tying' && did('gun', A, V) && V !== 'B') { s *= 1.6; why.push('gun first, then rope'); }
    if (d === 'seduction' && did('assault', A, V)) { s *= 0.06; why.push('one who forced does not then court'); }
    if (d === 'seduction' && did('prostitution', A, V)) { s *= 0.3; why.push('courting after selling is wasted effort'); }
    if (d === 'snooping' && did('slander', A, V)) { s *= 0.2; why.push('a slanderer has nothing left to snoop for'); }
    if (d === 'blackmail' && did('slander', A, V)) { s *= 0.2; }

    const deadly = ['knifing', 'incitement', 'strangling'].filter(
      dd => priorEv.some(e => e.deed === dd && e.V === V)
    ).length;
    if (d === 'strangling' && deadly >= 2) { s *= 0.15; why.push('three deadly deeds on one sack'); }

    const m = st.mind[A][V];
    if (HOSTILE_SET.has(d)) {
      s *= 1 + m.grudge * 0.9 + m.fear * 0.3 - m.guilt * 0.6;
      if (m.grudge > 0.3) why.push(`grudge ${m.grudge.toFixed(2)}`);
      if (m.guilt > 0.3) why.push(`guilt ${m.guilt.toFixed(2)} holds back`);
    }
    if (d === 'seduction') {
      s *= 1 + m.desire + st.mind[V][A].desire * 0.5 - m.grudge * 0.5;
    }

    s *= 1 + (st.myth[A].PREDATOR || 0) * 0.6 * (HOSTILE_SET.has(d) ? 1 : -0.5);
    return { raw: Math.max(0, Math.min(1, s)), why };
  }

  function stepDistribution(L, step, deedIndex, ro) {
    const st = L.states[step];
    const r = PAIRS.map(([A, V]) => rateEvent(st, step, deedIndex, A, V, L, ro).raw + 1e-4);
    const z = r.reduce((a, b) => a + b, 0);
    return r.map(x => x / z);
  }

  function scoreFilm(n, order = DEFAULT_ORDER, ruleOverrides = {}) {
    const L = runChronology(n, order, ruleOverrides);
    const ro = L.ruleOverrides;
    const M = L.ev.length;
    let logp = 0;
    let lograw = 0;
    const ev = [];

    for (let step = 0; step < M; step++) {
      const item = L.ev[step];
      const r = rateEvent(L.states[step], step, item.deedIndex, item.A, item.V, L, ro);
      const probs = stepDistribution(L, step, item.deedIndex, ro);
      const p = probs[item.pairIndex];
      logp += Math.log(p);
      lograw += Math.log(Math.max(1e-4, r.raw));
      const stepContradictions = L.finalState.impossible.filter(q => q.k === step);
      const stepFabricated = L.finalState.fabricatedEvidence.filter(q => q.k === step);
      const stepMirror = L.finalState.mirrorWitness.filter(q => q.k === step);
      ev.push({
        k: step,
        deedIndex: item.deedIndex,
        roman: item.roman,
        deed: item.deed,
        deedName: item.deedName,
        pairIndex: item.pairIndex,
        A: item.A,
        V: item.V,
        raw: r.raw,
        p,
        tier: tier(r.raw),
        why: r.why,
        contradictions: stepContradictions,
        fabricatedEvidence: stepFabricated.length > 0,
        mirrorWitnesses: stepMirror.map(mw => mw.observer)
      });
    }

    const believ = M > 0 ? Math.exp(lograw / M) : 0;
    return {
      address: L.address,
      addressString: L.addressString,
      base12: L.base12,
      film: L.digits,
      order: L.order,
      activeOrder: L.activeOrder,
      ruleOverrides: ro,
      logp,
      believ,
      tier: tier(believ),
      contradictionCount: L.contradictions.length,
      contradictions: L.contradictions,
      fabricatedEvidence: L.fabricatedEvidence,
      mirrorWitnesses: L.mirrorWitnesses,
      policies: L.policies,
      ev,
      L
    };
  }

  // ============================================================================
  // 4. WORKBENCH II HELPERS: DEED IX MIRROR DIFF & SALTED NOTEBOOK SWEEP
  // ============================================================================

  function compareDeedIXMirror(n, order = DEFAULT_ORDER, baseOverrides = {}) {
    const cleanBase = { ...baseOverrides };
    const blockedTake = scoreFilm(n, order, { ...cleanBase, deedIXMirror: false });
    const mirrorTake = scoreFilm(n, order, { ...cleanBase, deedIXMirror: true });

    const finA = blockedTake.L.finalState;
    const finB = mirrorTake.L.finalState;

    const ixStep = mirrorTake.L.activeOrder.indexOf(8);
    const stateBeforeIX = ixStep >= 0 ? mirrorTake.L.states[ixStep] : null;
    const frameAtIX = ixStep >= 0 ? finB.frames[ixStep] : null;

    const knowledgeDiff = {};
    const beliefDiff = {};
    for (const id of IDS) {
      const addedDeeds = finB.knowDeeds[id].filter(d => !finA.knowDeeds[id].includes(d));
      const addedSteps = finB.know[id].filter(k => !finA.know[id].includes(k));
      knowledgeDiff[id] = {
        blockedKnownDeeds: finA.knowDeeds[id].slice(),
        mirrorKnownDeeds: finB.knowDeeds[id].slice(),
        newlyKnownDeeds: addedDeeds,
        newlyKnownSteps: addedSteps
      };
      beliefDiff[id] = {};
      for (const target of IDS) {
        const dStr = finB.belief[id][target].str.m - finA.belief[id][target].str.m;
        const dHarm = finB.belief[id][target].harm.m - finA.belief[id][target].harm.m;
        if (Math.abs(dStr) > 1e-9 || Math.abs(dHarm) > 1e-9) {
          beliefDiff[id][target] = { deltaStrengthMean: dStr, deltaHarmMean: dHarm };
        }
      }
    }

    // Check whether any downstream snooping deed became redundant because the mirror already revealed IX
    const snoopingStep = mirrorTake.L.activeOrder.indexOf(10);
    let snoopingEpistemicShift = null;
    if (ixStep >= 0 && snoopingStep > ixStep) {
      const snoopEv = mirrorTake.L.ev[snoopingStep];
      const knewBeforeSnoopBlocked = blockedTake.L.states[snoopingStep].knowDeeds[snoopEv.A].includes(8);
      const knewBeforeSnoopMirror = mirrorTake.L.states[snoopingStep].knowDeeds[snoopEv.A].includes(8);
      snoopingEpistemicShift = {
        snooper: snoopEv.A,
        snooped: snoopEv.V,
        snoopingStep,
        knewDeedIXBeforeSnooping_Blocked: knewBeforeSnoopBlocked,
        knewDeedIXBeforeSnooping_Mirror: knewBeforeSnoopMirror,
        mirrorBypassedKeyholeForIX: !knewBeforeSnoopBlocked && knewBeforeSnoopMirror
      };
    }

    return {
      addressString: blockedTake.addressString,
      order: blockedTake.order,
      deedIXStep: ixStep,
      locationsBeforeIX: stateBeforeIX ? clone(stateBeforeIX.loc) : null,
      curtainAtIX: frameAtIX ? frameAtIX.curtain : null,
      mirrorObservers: finB.mirrorWitness.map(m => ({
        observer: m.observer,
        observerName: TENANTS[m.observer],
        observerRoom: m.observerRoom,
        newlyLearnedDeedIX: m.newlyLearnedDeedIX,
        reflectedTraces: m.reflectedTraces
      })),
      knowledgeDiff,
      beliefDiff,
      snoopingEpistemicShift,
      blockedScore: blockedTake.believ,
      mirrorScore: mirrorTake.believ,
      deltaScore: mirrorTake.believ - blockedTake.believ,
      blockedTake,
      mirrorTake
    };
  }

  function sweepSaltedSlots(n, order = DEFAULT_ORDER, baseOverrides = {}) {
    const cleanBase = { ...baseOverrides, saltedIndexSlot: null };
    const baseline = scoreFilm(n, order, cleanBase);
    const slots = [];

    for (let d = 0; d < 12; d++) {
      const sc = scoreFilm(n, order, { ...cleanBase, saltedIndexSlot: d });
      const [A, V] = PAIRS[baseline.film[d]];
      slots.push({
        saltedDeedIndex: d,
        roman: ROMAN[d],
        deed: ORDER[d],
        deedName: DEED_NAMES[d],
        pairIndex: baseline.film[d],
        A,
        V,
        believ: sc.believ,
        deltaBeliev: sc.believ - baseline.believ,
        contradictionCount: sc.contradictionCount,
        deltaContradictions: sc.contradictionCount - baseline.contradictionCount,
        clearsAllContradictions: baseline.contradictionCount > 0 && sc.contradictionCount === 0,
        widowLifeStaticStatus: sc.policies.widowLifeStaticStatus,
        widowLifeFlipsVoidToPay: baseline.policies.widowLifeStaticVoid && !sc.policies.widowLifeStaticVoid,
        widowLifeLedgerStatus: sc.policies.widowLifeLedgerStatus,
        belindoTourNarrowStatus: sc.policies.belindoTourNarrowStatus,
        belindoTourFlipsVoidToPay: baseline.policies.belindoTourNarrowVoid && !sc.policies.belindoTourNarrowVoid,
        survivors: IDS.filter(id => sc.L.finalState.alive[id])
      });
    }

    // Expected payout probability under uniform salting probability q in [0, 1]
    // Case 1 (`policies.html` global plant): whole list planted with prob q -> pay(q) = q + (1 - q) * (1 - void0)
    // Case 2 (1-of-12 uniform single-slot salting with prob q):
    const widowPaySlots = slots.filter(s => s.widowLifeStaticStatus === 'PAYS').length;
    const tourPaySlots = slots.filter(s => s.belindoTourNarrowStatus === 'PAYS').length;

    return {
      addressString: baseline.addressString,
      order: baseline.order,
      baseline: {
        believ: baseline.believ,
        contradictionCount: baseline.contradictionCount,
        contradictions: baseline.contradictions,
        policies: baseline.policies,
        survivors: IDS.filter(id => baseline.L.finalState.alive[id])
      },
      slots,
      contradictionClearingSlots: slots.filter(s => s.clearsAllContradictions).map(s => s.saltedDeedIndex),
      widowFlipSlots: slots.filter(s => s.widowLifeFlipsVoidToPay).map(s => s.saltedDeedIndex),
      tourFlipSlots: slots.filter(s => s.belindoTourFlipsVoidToPay).map(s => s.saltedDeedIndex),
      payoutCurve(q) {
        const qc = Math.max(0, Math.min(1, Number(q) || 0));
        const baseWidowPay = baseline.policies.widowLifeStaticVoid ? 0 : 1;
        const baseTourPay = baseline.policies.belindoTourNarrowVoid ? 0 : 1;
        return {
          q: qc,
          wholeListPlantedWidowPayProb: qc + (1 - qc) * baseWidowPay,
          singleSlotSaltedWidowPayProb: (1 - qc) * baseWidowPay + qc * (widowPaySlots / 12),
          wholeListPlantedTourPayProb: qc + (1 - qc) * baseTourPay,
          singleSlotSaltedTourPayProb: (1 - qc) * baseTourPay + qc * (tourPaySlots / 12)
        };
      }
    };
  }

  // ============================================================================
  // 5. POLICY FILTER, HAMMING-1 SPHERE, CHRONOLOGY SWAPS & SYMMETRY VERIFIERS
  // ============================================================================

  function checkFiveRules(n, order = DEFAULT_ORDER) {
    const f = decodeDigits(n);
    const ord = normalizeOrder(order);

    const r0_noStrangleBelindo = PAIRS[f[11]][1] !== 'B';
    const r1_staticBelindoTiedNeedsGun = !(PAIRS[f[6]][1] === 'B' && PAIRS[f[5]][1] !== 'B');
    // Chronology-aware version of r1: if Belindo is tied by A, A (or someone) held Belindo at gunpoint BEFORE tying
    const gunPos = ord.indexOf(5);
    const tiePos = ord.indexOf(6);
    const r1_chronoBelindoTiedNeedsPriorGun = !(
      PAIRS[f[6]][1] === 'B' && !(PAIRS[f[5]][1] === 'B' && gunPos < tiePos)
    );
    const r5_slanderDistinctFromSnoopBlackmail = f[9] !== f[10] && f[9] !== f[0];
    const r7_belindoNoKnife = PAIRS[f[3]][0] !== 'B';
    const r8_notBothStrangledAndKnifed = PAIRS[f[3]][1] !== PAIRS[f[11]][1];

    const passesStaticFiveRules =
      r0_noStrangleBelindo &&
      r1_staticBelindoTiedNeedsGun &&
      r5_slanderDistinctFromSnoopBlackmail &&
      r7_belindoNoKnife &&
      r8_notBothStrangledAndKnifed;

    const passesChronoFiveRules =
      r0_noStrangleBelindo &&
      r1_chronoBelindoTiedNeedsPriorGun &&
      r5_slanderDistinctFromSnoopBlackmail &&
      r7_belindoNoKnife &&
      r8_notBothStrangledAndKnifed;

    return {
      passesStaticFiveRules,
      passesChronoFiveRules,
      rules: {
        r0_noStrangleBelindo,
        r1_staticBelindoTiedNeedsGun,
        r1_chronoBelindoTiedNeedsPriorGun,
        r5_slanderDistinctFromSnoopBlackmail,
        r7_belindoNoKnife,
        r8_notBothStrangledAndKnifed
      },
      widowLifeVoid: f[3] === 9 || f[11] === 9,
      belindoTourNarrowVoid: f[2] === 0,
      belindoTourBroadVoid: f[2] === 0 || f[0] === 0 || f[1] === 0 || f[9] === 0
    };
  }

  function hammingNeighbors(n, order = DEFAULT_ORDER, ruleOverrides = {}) {
    const base = scoreFilm(n, order, ruleOverrides);
    const f0 = base.film;
    const neighbors = [];

    for (let k = 0; k < 12; k++) {
      for (let p = 0; p < 12; p++) {
        if (p === f0[k]) continue;
        const nf = f0.slice();
        nf[k] = p;
        const sc = scoreFilm(nf, order, ruleOverrides);
        const five = checkFiveRules(nf, order);
        neighbors.push({
          deedIndex: k,
          roman: ROMAN[k],
          deed: ORDER[k],
          fromPairIndex: f0[k],
          fromPair: PAIRS[f0[k]].join('->'),
          toPairIndex: p,
          toPair: PAIRS[p].join('->'),
          address: sc.address,
          addressString: sc.addressString,
          base12: sc.base12,
          believ: sc.believ,
          deltaBeliev: sc.believ - base.believ,
          contradictionCount: sc.contradictionCount,
          passesFiveRules: five.passesStaticFiveRules,
          widowLifeVoid: five.widowLifeVoid,
          belindoTourNarrowVoid: five.belindoTourNarrowVoid
        });
      }
    }

    const sorted = neighbors.slice().sort((a, b) => b.believ - a.believ);
    return {
      baseAddress: base.addressString,
      baseBeliev: base.believ,
      baseContradictions: base.contradictionCount,
      totalNeighbors: neighbors.length,
      higherScoringCount: neighbors.filter(x => x.believ > base.believ).length,
      zeroContradictionCount: neighbors.filter(x => x.contradictionCount === 0).length,
      higherAndZeroContradictionCount: neighbors.filter(x => x.believ > base.believ && x.contradictionCount === 0).length,
      bestNeighbor: sorted[0] || null,
      neighbors,
      sortedByScore: sorted
    };
  }

  function chronologySwapNeighbors(n, baseOrder = DEFAULT_ORDER, ruleOverrides = {}) {
    const ord0 = normalizeOrder(baseOrder);
    const base = scoreFilm(n, ord0, ruleOverrides);
    const swaps = [];

    for (let i = 0; i < 12; i++) {
      for (let j = i + 1; j < 12; j++) {
        const ord = swapDeeds(ord0, i, j);
        const sc = scoreFilm(n, ord, ruleOverrides);
        swaps.push({
          posA: i,
          posB: j,
          adjacent: j === i + 1,
          deedAIndex: ord0[i],
          deedBIndex: ord0[j],
          deedA: ORDER[ord0[i]],
          deedB: ORDER[ord0[j]],
          romanSwap: `${ROMAN[ord0[i]]} <-> ${ROMAN[ord0[j]]}`,
          order: ord,
          believ: sc.believ,
          deltaBeliev: sc.believ - base.believ,
          contradictionCount: sc.contradictionCount,
          contradictions: sc.contradictions
        });
      }
    }

    const clearingSwaps = swaps.filter(s => s.contradictionCount === 0);
    const clearingAdjacentSwaps = clearingSwaps.filter(s => s.adjacent);

    return {
      addressString: base.addressString,
      baseOrder: ord0,
      baseBeliev: base.believ,
      baseContradictionCount: base.contradictionCount,
      totalTwoDeedSwaps: swaps.length,
      totalAdjacentSwaps: swaps.filter(s => s.adjacent).length,
      clearingTwoDeedSwapCount: clearingSwaps.length,
      clearingAdjacentSwapCount: clearingAdjacentSwaps.length,
      clearingSwaps,
      clearingAdjacentSwaps,
      allSwaps: swaps
    };
  }

  function checkBalancedRoles(n) {
    const digits = decodeDigits(n);
    const doerCounts = { R: 0, B: 0, I: 0, O: 0 };
    const victimCounts = { R: 0, B: 0, I: 0, O: 0 };
    for (const p of digits) {
      const [A, V] = PAIRS[p];
      doerCounts[A]++;
      victimCounts[V]++;
    }
    const isBalanced3x3 = IDS.every(id => doerCounts[id] === 3 && victimCounts[id] === 3);
    const distinctPairs = new Set(digits).size;
    return {
      isBalanced3x3,
      isBijective12Pairs: distinctPairs === 12,
      distinctPairs,
      doerCounts,
      victimCounts
    };
  }

  /**
   * Verifies Calvino's 5 Esthetic Constraints (`Prose et anticombinatoire`, NMR p. 186):
   *   1. No autocrimes (enforced by 12 directed pairs).
   *   2. All 12 distinct directed pairs used once (each character 3x doer, 3x victim, once per other).
   *   3. Each character's 3 perpetrated actions fall in 3 distinct objective classes.
   *   4. Each character's 3 suffered actions fall in 3 distinct objective classes.
   *   5. No commutativity (`X->Y` and `Y->X`) within the same objective class.
   */
  function checkCalvinoSymmetry(n, classes = CALVINO_OBJECTIVE_CLASSES.pae04_canonical) {
    const digits = decodeDigits(n);
    const distinctPairs = new Set(digits).size;
    const isBijective = distinctPairs === 12;
    const classReports = classes.map((deedIndices, ci) => {
      const pairs = deedIndices.map(d => PAIRS[digits[d]]);
      const doers = new Set(pairs.map(p => p[0]));
      const victims = new Set(pairs.map(p => p[1]));
      let hasReciprocal = false;
      for (let i = 0; i < pairs.length; i++) {
        for (let j = i + 1; j < pairs.length; j++) {
          if (pairs[i][0] === pairs[j][1] && pairs[i][1] === pairs[j][0]) {
            hasReciprocal = true;
          }
        }
      }
      const valid =
        doers.size === deedIndices.length &&
        victims.size === deedIndices.length &&
        !hasReciprocal;
      return {
        classIndex: ci,
        deedIndices,
        deeds: deedIndices.map(d => ORDER[d]),
        pairs: pairs.map(p => p.join('->')),
        distinctDoers: doers.size,
        distinctVictims: victims.size,
        hasReciprocal,
        valid
      };
    });

    return {
      isCalvinoSymmetric: isBijective && classReports.every(c => c.valid),
      isBijective,
      distinctPairs,
      classReports
    };
  }

  // ============================================================================
  // 6. BRAFFORT 1977 `SELEC1` / `SELEC2` SPECIMEN CHECKER
  // ============================================================================

  function normalizeBraffortName(name) {
    const t = String(name).trim();
    const u = t.toUpperCase();
    if (u === 'ARNO') return 'Arno';
    if (u === 'BEBA' || u === 'BABY') return 'Beba';
    if (u === 'CLEM') return 'Clem';
    if (u === 'DANI') return 'Dani';
    throw new Error(`Unknown Braffort character "${name}" (expected Arno, Beba/Baby, Clem, or Dani)`);
  }

  function runBraffortScenario(scenario) {
    const alive = { Arno: true, Beba: true, Clem: true, Dani: true };
    const deadAt = {};
    const causeOfDeath = {};
    const autocrimes = [];
    const chronologyContradictions = [];
    const pairCounts = new Map();
    const steps = [];

    scenario.events.forEach(([rawA, verbKey, rawV], idx) => {
      const stepNo = idx + 1;
      const A = normalizeBraffortName(rawA);
      const V = normalizeBraffortName(rawV);
      const verb = BRAFFORT_VERBS[verbKey];
      if (!verb) throw new Error(`Unknown Braffort verb key: ${verbKey}`);

      const stepIssues = [];
      if (A === V) {
        const auto = { step: stepNo, who: A, verb: verbKey, description: `${A} ${verb.label} ${V} (autocrime)` };
        autocrimes.push(auto);
        stepIssues.push(auto.description);
      }
      if (!alive[A]) {
        const c = {
          step: stepNo,
          kind: 'dead_actor',
          who: A,
          verb: verbKey,
          target: V,
          killedAtStep: deadAt[A],
          killedBy: causeOfDeath[A],
          description: `${A} cannot ${verb.label} ${V} at #${stepNo} (${A} already killed at #${deadAt[A]}: ${causeOfDeath[A]})`
        };
        chronologyContradictions.push(c);
        stepIssues.push(c.description);
      }
      if (!alive[V]) {
        const c = {
          step: stepNo,
          kind: 'dead_victim',
          who: V,
          actor: A,
          verb: verbKey,
          killedAtStep: deadAt[V],
          killedBy: causeOfDeath[V],
          description: `${A} cannot ${verb.label} ${V} at #${stepNo} (${V} already killed at #${deadAt[V]}: ${causeOfDeath[V]})`
        };
        chronologyContradictions.push(c);
        stepIssues.push(c.description);
      }

      if (verb.lethalInSelec2 && alive[V]) {
        alive[V] = false;
        deadAt[V] = stepNo;
        causeOfDeath[V] = `${A} ${verb.label} ${V}`;
      }

      const pk = `${A}->${V}`;
      pairCounts.set(pk, (pairCounts.get(pk) || 0) + 1);

      steps.push({
        step: stepNo,
        A,
        verb: verbKey,
        verbLabel: verb.label,
        V,
        text: `${stepNo}. ${A} ${verb.label} ${V}`,
        lethal: verb.lethalInSelec2,
        issues: stepIssues
      });
    });

    const isBijective12Pairs = autocrimes.length === 0 && pairCounts.size === 12;

    return {
      id: scenario.id,
      program: scenario.program,
      scenario: scenario.scenario,
      source: scenario.source,
      calvinoNote: scenario.calvinoNote || null,
      autocrimeCount: autocrimes.length,
      autocrimes,
      isBijective12Pairs,
      chronologyContradictionCount: chronologyContradictions.length,
      chronologyContradictions,
      finalAlive: alive,
      steps
    };
  }

  function checkBraffortSpecimens() {
    return {
      cast: BRAFFORT_CAST.slice(),
      SELEC1: BRAFFORT_SPECIMENS.SELEC1.map(runBraffortScenario),
      SELEC2: BRAFFORT_SPECIMENS.SELEC2.map(runBraffortScenario)
    };
  }

  return {
    VERSION,
    IDS,
    TENANTS,
    SHORT_NAMES,
    COLORS,
    PAIRS,
    ORDER,
    DEED_NAMES,
    SHORT_DEED_NAMES,
    ROMAN,
    DEFAULT_ORDER,
    HEAD,
    SPACES,
    TEMPER,
    RULE,
    PRIOR_STR,
    HARM,
    ARCH,
    ARCH0,
    SHIFT,
    SITE,
    ROOMS,
    ADJOINING_ROOMS,
    BASE_LIGHT,
    LIGHT_NAMES,
    HOME,
    CAST,
    MOTIVE,
    TARGET,
    HOSTILE,
    CALVINO_OBJECTIVE_CLASSES,
    PRESETS,
    BRAFFORT_CAST,
    BRAFFORT_VERBS,
    BRAFFORT_SPECIMENS,

    // Codecs & Chronology Helpers
    pairIndex,
    pairOf,
    decodeDigits,
    encodeDigits,
    formatBigInt,
    toBase12,
    fromBase12,
    normalizeOrder,
    isDefaultOrder,
    rankOrder,
    unrankOrder,
    encodeHistory,
    decodeHistory,
    decodeFilm,
    encodeFilm,
    swapDeeds,
    swapDeedsById,
    moveStep,
    moveDeedBefore,

    // Chronology & Epistemic Engine
    lightAt,
    initState,
    stepChronology,
    runChronology,
    memories,
    reading,
    dominant,
    levers,

    // Scoring & Mental-Film Audits
    tier,
    rateEvent,
    stepDistribution,
    scoreFilm,
    compareDeedIXMirror,
    sweepSaltedSlots,
    checkFiveRules,
    hammingNeighbors,
    chronologySwapNeighbors,
    checkBalancedRoles,
    checkCalvinoSymmetry,

    // Braffort Specimen Checker
    normalizeBraffortName,
    runBraffortScenario,
    checkBraffortSpecimens
  };
});
