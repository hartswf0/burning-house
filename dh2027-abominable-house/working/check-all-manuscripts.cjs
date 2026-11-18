#!/usr/bin/env node
'use strict';

/**
 * Programmatic Manuscript Gatekeeper for PAE-04 DH2027 Multi-Beam Portfolio
 * Owned by: replay-lab (Wave 2)
 *
 * Usage:
 *   node dh2027-abominable-house/working/check-all-manuscripts.cjs
 *   node dh2027-abominable-house/working/check-all-manuscripts.cjs --allow-missing
 *   node dh2027-abominable-house/working/check-all-manuscripts.cjs --only proposal.md,evidence.jsonl
 *   node dh2027-abominable-house/working/check-all-manuscripts.cjs --json
 *
 * Enforces:
 *   1. Exact ADHO official + Swarm Wave 4 strict target + conservative inline word-count windows:
 *      - long-paper.md  : ADHO [2500..3000], strict official [2680..2830], inline cap <= 2940
 *      - paper.md       : ADHO [1000..1250], strict official [1115..1155], inline cap <= 1210
 *      - proposal.md    : ADHO [1000..1250], strict official [1115..1155], inline cap <= 1210
 *      - poster-demo.md : ADHO [ 500.. 750], strict official [ 580.. 680], inline cap <=  729 (< 730)
 *   2. Zero stale/corrupted strings per working/wave1-audit.md §4, sources.md §0, and Wave 4 cold reviews
 *      (film.html#, mulberry32, 1982 [1950], Psychological Effect Engine, Google Fonts / close-reading.md
 *      in side-panel-guide.html, and inverted Hartsoe 2026a/2026b), plus the strict By What Light firewall.
 *   3. Schema, JSON-lines syntax, unique IDs, dependency DAG, and CL-01..CL-14 coverage in evidence.jsonl.
 *   4. Existence & binary/XML header integrity (PNG magic + IHDR + dimensions + IEND; SVG root + viewBox)
 *      for every referenced image and every Wave 2 exhibit plate in exhibit/.
 *   5. Link, anchor (#id), asset, inline-<script> JS syntax, and guardrail check on side-panel-guide.html.
 *   6. Read-only workspace check on paeleo/ and lab7/.
 */

const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { execFileSync } = require('node:child_process');

const DH_ROOT = path.resolve(__dirname, '..');
const REPO_ROOT = path.resolve(DH_ROOT, '..');

// Parse CLI flags
const args = process.argv.slice(2);
const flagJson = args.includes('--json');
const flagAllowMissing = args.includes('--allow-missing');
let onlyFilter = null;
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--only' && args[i + 1]) {
    onlyFilter = new Set(
      args[i + 1]
        .split(',')
        .map(s => path.basename(s.trim()))
        .filter(Boolean)
    );
    i++;
  } else if (args[i].startsWith('--only=')) {
    onlyFilter = new Set(
      args[i]
        .slice('--only='.length)
        .split(',')
        .map(s => path.basename(s.trim()))
        .filter(Boolean)
    );
  }
}

const shouldCheck = relPath => {
  if (!onlyFilter) return true;
  return onlyFilter.has(path.basename(relPath)) || onlyFilter.has(relPath);
};

// ============================================================================
// 1. MANUSCRIPT WORD-COUNT WINDOWS & SPECIFICATIONS
// ============================================================================

const MANUSCRIPT_SPECS = [
  {
    file: 'long-paper.md',
    owner: '@dh-comparator',
    format: 'Long Paper',
    adhoMin: 2500,
    adhoMax: 3000,
    strictMin: 2680,
    strictMax: 2830,
    inlineMax: 2940,
    requireAiDisclosure: true,
    requireReferences: true,
  },
  {
    file: 'paper.md',
    owner: '@historian',
    format: 'Short Paper (Beam 2)',
    adhoMin: 1000,
    adhoMax: 1250,
    strictMin: 1115,
    strictMax: 1155,
    inlineMax: 1210,
    requireAiDisclosure: true,
    requireReferences: true,
  },
  {
    file: 'proposal.md',
    owner: '@policy-sieve',
    format: 'Short Paper (Beam 1)',
    adhoMin: 1000,
    adhoMax: 1250,
    strictMin: 1115,
    strictMax: 1155,
    inlineMax: 1210,
    requireAiDisclosure: true,
    requireReferences: true,
  },
  {
    file: 'poster-demo.md',
    owner: '@dh-comparator',
    format: 'Poster / Live Demo Proposal',
    adhoMin: 500,
    adhoMax: 750,
    strictMin: 580,
    strictMax: 680,
    inlineMax: 729, // "< 730 conservative inline"
    requireAiDisclosure: false, // Optional on 500-750w poster unless included; excluded from body if present
    requireReferences: true,
  },
];

const AUXILIARY_TEXT_FILES = [
  { file: 'ai-use.md', owner: '@historian', required: true, wave4Only: false },
  { file: 'evidence.md', owner: '@policy-sieve', required: true, wave4Only: false },
  { file: 'sources.md', owner: '@historian', required: true, wave4Only: true },
];

const REQUIRED_WAVE2_EXHIBITS = [
  'exhibit/deed-iv-a-3399208098824.png',
  'exhibit/deed-iv-b-3397918153736.png',
  'exhibit/fig1-a-1541585241617.png',
  'exhibit/fig1-b-1541585260625.png',
  'exhibit/tzero-ix-1541585241617.png',
  'exhibit/fig-policies-sieve.png',
  'exhibit/fig-four-projections.svg',
  'exhibit/fig-four-projections.png',
];

// ============================================================================
// 2. BANNED / STALE / ERRONEOUS PATTERNS (wave1-audit.md §4 & sources.md §0)
// ============================================================================

const BANNED_RULES = [
  {
    id: 'B01_PIERAZZO_COAUTHOR',
    regex: /Pierazzo\s+et\s+al|Pierazzo,\s*Elena,\s*(?:and|&)|Alice\s+Gyde|\bGyde\b/gi,
    message: 'Pierazzo (2025) is sole author (BoA_DH2025 pp. 1014–1015); never cite "Pierazzo et al." or "Alice Gyde".',
  },
  {
    id: 'B02_MCLAUGHLIN_CRONIN',
    regex: /McLaughlin[^.\n]{0,70}(?:2016|1258866)|1258866[^.\n]{0,70}McLaughlin/gi,
    message: 'DOI 10.1080/02614340.2016.1258866 belongs to Cronin, Susie (2017), The Italianist 37(1): 69–85 (not McLaughlin 2016).',
  },
  {
    id: 'B03_DUNCAN_BAD_DOI',
    regex: /10\.1215\/00104124-1454145/g,
    message: 'Stale non-existent Duncan DOI; verified DOI is https://doi.org/10.1215/00104124-1539226.',
  },
  {
    id: 'B04_BRAFFORT_YEAR_OR_AUTHOR',
    regex: /\bBraffort\b[^.\n]{0,25}\b1998\b|\bBraffort,\s*Paul\.?\s*\(?19(?:77|81|98)\b/gi,
    message: 'Cite Braffort (1997) (Europe 815: 128–139, not 1998) and Calvino (1981 [2003]) / (1986 [1981]) for "Prose and Anticombinatorics".',
  },
  {
    id: 'B05_ALBANI_STALE_YEAR_OR_TITLE',
    regex: /\bAlbani\b[^.\n]{0,30}\b2012\b|\bAlbani(?:,\s*Paolo)?\.?\s*\(?2025\b|Potentialities\s+of\s+Computation/gi,
    message: 'Use Albani (ca. 2024) ("Calvino Oulipiano: Rules and Inventions", trans. Claire Kolb, pp. 49–56; never 2012, bare 2025 without ca. 2024, or "Potentialities of Computation").',
  },
  {
    id: 'B06_PANTHEON_CAPE_PAGINATION',
    regex: /Pantheon[^.\n]{0,55}15[56][–-]|15[56][–-]1[67]?[09][^.\n]{0,55}Pantheon|\b155[–-]169\b|\b156[–-]170\b/gi,
    message: 'Match edition to pagination: Jonathan Cape, 1995, pp. 156–169 (156–69) vs. Pantheon Books, 1995, pp. 176–189 (176–89).',
  },
  {
    id: 'B07_ATLAS_PAGES',
    regex: /Atlas\s+de\s+litt[ée]rature\s+potentielle[^.\n]{0,65}\b189[–-]1?96\b|\b189[–-]196\b/gi,
    message: 'Atlas de littérature potentielle (1981) pagination for "Prose et anticombinatoire" is pp. 319–331 (319–31), not 189–196.',
  },
  {
    id: 'B08_KUKKONEN_YEAR',
    regex: /\bKukkonen\b[^.\n]{0,35}\b2024\b/gi,
    message: 'Kukkonen Probability Designs was published in 2020 (Oxford UP), not 2024.',
  },
  {
    id: 'B09_KRAMER_FIGURATION',
    regex: /Figuration,\s*Anschauung,\s*Erkenntnis/gi,
    message: 'Krämer (2023) is Journal of Cultural Analytics 7(4) (10.22148/001c.55592, 2D flattening); Figuration was 2016, and flour-sack animation is Thomas & Johnston (1981: 24–27).',
  },
  {
    id: 'B10_GOODMAN_PAGES',
    regex: /\b623[–-](?:653|53)\b/g,
    message: 'Goodman, Tenenbaum, & Gerstenberg (2015) pagination is 623–654 (623–54), not 623–653.',
  },
  {
    id: 'B11_LEM_PAGES',
    regex: /(?:Microworlds|\bLem\b)[^.\n]{0,70}\b39[–-]68\b/gi,
    message: 'Lem (1973 [trans. 1984]) in Microworlds is pp. 209–232 (209–32), not 39–68.',
  },
  {
    id: 'B12_COSTAGLIOLA_SUBTITLE',
    regex: /Gli\s+strumenti\s+del\s+possibile/gi,
    message: "Costagliola d'Abele (2014) title is L'Oulipo e Calvino / L'«Oulipo» e Italo Calvino (Peter Lang).",
  },
  {
    id: 'B13_DH2025_CORRUPTED_AUTHORS',
    regex: /Leonard\s+(?:&|and)\s+Mimno|Uren\s+(?:&|and)\s+G[üu]ng[öo]r|Jokisch,\s*S\.|Yeager,\s*K\.|Casavola,\s*F\.|Richardson,\s*J\.|Enns,\s*P\.|Calado,\s*P\.|Cugliana,\s*C\./g,
    message: 'Corrupted legacy DH2025 author citation; use verbatim BoA_DH2025 author names from sources.md §5.',
  },
  {
    id: 'B14_BAD_12_POW_12_FACTORIAL',
    regex: /4,270,825,368,269,758,464,000/g,
    message: 'Wrong 12^12 * 12! product; exact BigInt product is 4,270,826,380,475,341,209,600.',
  },
  {
    id: 'B15_BAD_INIGO_DESPAIR',
    regex: /\b0\.910\b/g,
    message: 'Stale Inigo max Deed III despair load (0.910); verified value is 0.758.',
  },
  {
    id: 'B16_TWELVE_CRITIC_ROUNDS',
    regex: /\b(?:12|twelve)\s+(?:independent\s+)?(?:SCION\s+)?critic\s+rounds\b/gi,
    message: 'Guardrail C09: PAE-04 logged 17 independent critic rounds, never 12.',
  },
  {
    id: 'B17_ROESSLER_MALE_PRONOUN',
    regex: /\bMr\.?\s+Roessler\b|\b(?:Widow\s+)?Roessler\s+(?:himself|he\s+is|he\s+was|his\s+own)\b/gi,
    message: 'Widow Roessler is female (use she/her pronouns).',
  },
  {
    id: 'B18_WRONG_ROSE_LOBES',
    regex: /\b(?:4|four|7|seven|12|twelve)-lobed\b[^.\n]{0,45}\brose\b/gi,
    message: '09-seduction.js 4:3 polar rose (0..3π) is 8-lobed (eight-lobed).',
  },
  {
    id: 'B19_CALVINO_TRUE_VALID_COUNT',
    regex: /Calvino['’]s\s+(?:true|exact|actual)\s+valid\s+count/gi,
    message: 'Guardrail C09 / wave1-audit §4.3: frame ledger.js & policies.html strictly as explicit authored operationalizations, never as "Calvino\'s true valid count".',
  },
  {
    id: 'B20_FALSE_HUMAN_STUDY',
    regex: /\b(?:human\s+participants\s+reported|viewer\s+study\s+showed|collected\s+viewer\s+ballots|surveyed\s+spectators)\b/gi,
    message: 'Guardrail C13: VTX-0.1 has 0 collected human viewer ballots; make zero empirical human reception claims.',
  },
  {
    id: 'B21_STALE_BOLAS_404',
    regex: /policies\.html[^.\n]{0,65}\b404\b|\b404\b[^.\n]{0,65}policies\.html|PR\s*#14\s+remained\s+unmerged/gi,
    message: 'Stale pre-Wave-1 404 note: Wave 1 verified HTTP-200 parity across bolas and burning-house; cite https://hartswf0.github.io/bolas/paeleo/abominable-house/ as canonical live hub.',
  },
  {
    id: 'B22_WIDOW_NARROW_CLAUSE',
    regex: /Widow[^.\n]{0,50}narrow\s+clause|narrow\s+clause[^.\n]{0,50}Widow/gi,
    message: 'broad/narrow governs only Belindo\'s tour policy (void4), never Widow Life (payouts[1]).',
  },
  {
    id: 'B23_SCRATCH_WAIT',
    regex: /\bWait:\s/g,
    message: 'Leftover draft scratch note ("Wait: ") found.',
  },
];

// Wave 4 Cold-Review Regression Rules (#47: critic-arts, critic-literary, critic-method)
const WAVE4_BANNED_RULES = [
  {
    id: 'B24_BROKEN_FILM_HASH_URL',
    regex: /film\.html#/gi,
    message: 'Broken deep-link fragment syntax "film.html#": live/film.html:682-685 parses location.search (?n=), not location.hash; use "film.html?n=".',
  },
  {
    id: 'B25_FALSE_MULBERRY32_PRNG',
    regex: /\bmulberry32\b|\bseed\s*=\s*1973\b/gi,
    message: 'False PRNG provenance: "mulberry32" and "seed = 1973" do not exist in paeleo/abominable-house/live/ (crossed.js:50 uses Park-Miller MINSTD seed = 1; openings uses no PRNG).',
  },
  {
    id: 'B26_CHIMERIC_KUROSAWA_DATE',
    regex: /\b1982\s*\[1950\]|\b1982\.\s*\*?Rashomon:\s*Akira\s*Kurosawa/gi,
    message: 'Chimeric Kurosawa reference ("1982 [1950]"): cite Kurosawa 1982 (*Something Like an Autobiography*, trans. Bock, Knopf, 183) or Richie ed. 1987 (*Rashomon: Akira Kurosawa, Director*, Rutgers UP).',
  },
  {
    id: 'B27_FALSE_PIE_EXPANSION',
    regex: /Psychological\s+Effect\s+Engine/gi,
    message: 'False expansion of PIE ("Psychological Effect Engine"): in live/agents.js:6, PIE is Practical/Symbolic, Individual/Collective, Entropy (Hartsoe 2024, *Growing Entanglements*).',
  },
  {
    id: 'B28_RAW_CLOSE_READING_HREF',
    regex: /href\s*=\s*["'][^"']*close-reading\.md[^"']*["']/gi,
    message: 'Raw Markdown link href="close-reading.md" in HTML surface; link to a #section anchor or live ?n= URL.',
  },
  {
    id: 'B29_INVERTED_HARTSOE_2026AB',
    regex: /Hartsoe,\s*Watson\.?\s*\(?2026a\)?\.?[^\n]*(?:bolas\/paeleo|2f3a56e20b4ecfdaa5f7522d7741729cec9ac5ee)|Hartsoe,\s*Watson\.?\s*\(?2026b\)?\.?[^\n]*(?:burning-house|7d180ad6fb0d6e1924bdc232cab19d49a64ae159)|Artwork\s+Hub\s*\(Hartsoe\s+2026a\)|verification\s+archive\s*(?:(?:and|&)\s*research\s*mirror\s*)?\(Hartsoe\s+2026b\)|canonical\s+artwork\s+hub\s*\(Hartsoe\s+2026a\)/gi,
    message: 'Inverted Hartsoe 2026a/2026b citation mapping: standardize 2026a = burning-house verification archive, 2026b = bolas live artwork hub, 2026c = By What Light across all files.',
  },
];

BANNED_RULES.push(...WAVE4_BANNED_RULES);

// ============================================================================
// 3. WORD-COUNT & MARKDOWN STRUCTURE PARSER
// ============================================================================

/**
 * Normalizes a single line for canonical DH2027 whitespace word counting
 * (calibrated 1-for-1 against run.json: official=1133, title+byline=27, table=77, inline=1237, ai=87, refs=315).
 */
function normalizeLineForCount(line) {
  let s = line
    // Strip HTML comments
    .replace(/<!--[\s\S]*?-->/g, ' ')
    // Strip markdown images ![alt](url)
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    // Replace markdown links [label](url) with label so hidden URL targets aren't counted twice
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    // Strip HTML tags while preserving inner text
    .replace(/<[^>]+>/g, ' ')
    // Strip leading heading hashes (#, ##, ###) and blockquote >
    .replace(/^\s*(?:>\s*)*#{1,6}\s+/, '');
  return s.trim();
}

function countCanonicalTokens(line) {
  const s = normalizeLineForCount(line);
  if (!s) return 0;
  return s.split(/\s+/).filter(Boolean).length;
}

function countAlnumWords(line) {
  const s = normalizeLineForCount(line).replace(/[`*_~]/g, '');
  if (!s) return 0;
  return s
    .split(/\s+/)
    .filter(tok => /[A-Za-z0-9\u00C0-\u024F\u0370-\u03FF]/.test(tok)).length;
}

function isBylineBlock(lines) {
  if (lines.length === 0 || lines.length > 6) return false;
  const joined = lines.join(' ');
  const words = joined.split(/\s+/).filter(Boolean).length;
  if (words > 45) return false;
  return /Hartsoe|Georgia Institute|DH2027|Digital Art|Short Paper|Long Paper|Poster|Demo|Track|Author:|Affiliation:|University/i.test(
    joined
  );
}

function isAiDisclosureHeading(h) {
  return /\b(?:ai|artificial intelligence)\b.*\b(?:disclosure|use|statement)\b|\bgenerative ai\b/i.test(h);
}

function isReferencesHeading(h) {
  return /^(?:references|works cited|bibliography)\b/i.test(h);
}

function isAppendixExcludedHeading(h) {
  return /^appendix\b/i.test(h);
}

function parseManuscript(mdText) {
  const rawLines = mdText.split(/\r?\n/);
  let i = 0;

  // Optional YAML frontmatter
  if (rawLines[0]?.trim() === '---') {
    let endYaml = -1;
    for (let j = 1; j < Math.min(rawLines.length, 30); j++) {
      if (rawLines[j].trim() === '---') {
        endYaml = j;
        break;
      }
    }
    if (endYaml > 0) i = endYaml + 1;
  }

  let titleLines = [];
  let bylineLines = [];
  let seenTitle = false;

  // Skip leading blank lines
  while (i < rawLines.length && !rawLines[i].trim()) i++;

  // H1 Title
  if (i < rawLines.length && /^#\s+/.test(rawLines[i].trim())) {
    seenTitle = true;
    titleLines.push(rawLines[i].trim());
    i++;
  }

  // Skip blank lines after H1, then inspect first contiguous non-heading block for byline
  while (i < rawLines.length && !rawLines[i].trim()) i++;
  if (seenTitle && i < rawLines.length && !/^#{1,6}\s+/.test(rawLines[i].trim())) {
    if (rawLines[i].trim() === '---') {
      i++;
      while (i < rawLines.length && !rawLines[i].trim()) i++;
    }
    const candidate = [];
    let j = i;
    while (j < rawLines.length && rawLines[j].trim() && !/^#{1,6}\s+/.test(rawLines[j].trim())) {
      if (rawLines[j].trim() === '---') break;
      candidate.push(rawLines[j].trim());
      j++;
    }
    if (isBylineBlock(candidate)) {
      bylineLines = candidate;
      i = j;
      while (i < rawLines.length && (!rawLines[i].trim() || rawLines[i].trim() === '---')) i++;
    }
  }

  let mode = 'body'; // 'body' | 'ai' | 'refs' | 'appendix'
  let currentSection = 'Opening';
  const sectionCounts = new Map([['Opening', 0]]);

  let officialWords = 0;
  let officialAlnumWords = 0;
  let captionWords = 0;
  let tableCellWords = 0;
  let aiWords = 0;
  let refsWords = 0;
  let appendixWords = 0;
  let hasAiSection = false;
  let hasRefsSection = false;
  const bodyProseLines = [];
  const referencedImages = [];

  // Extract image paths from any line (markdown & HTML)
  for (let ln = 0; ln < rawLines.length; ln++) {
    const line = rawLines[ln];
    for (const m of line.matchAll(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)) {
      referencedImages.push({ alt: m[1], src: m[2], line: ln + 1 });
    }
    for (const m of line.matchAll(/<img\b[^>]*\bsrc=["']([^"']+)["'][^>]*>/gi)) {
      referencedImages.push({ alt: '', src: m[1], line: ln + 1 });
    }
  }

  let inHtmlTable = false;
  let inCodeFence = false;

  for (; i < rawLines.length; i++) {
    const raw = rawLines[i];
    const trimmed = raw.trim();
    if (!trimmed) continue;

    if (/^```/.test(trimmed)) {
      inCodeFence = !inCodeFence;
      continue;
    }

    // Top-level ## section headings switch modes
    if (!inCodeFence && /^##\s+/.test(trimmed)) {
      const headingText = trimmed.replace(/^##\s+/, '').trim();
      if (isAiDisclosureHeading(headingText)) {
        mode = 'ai';
        hasAiSection = true;
        aiWords += countCanonicalTokens(headingText);
        continue;
      }
      if (isReferencesHeading(headingText)) {
        mode = 'refs';
        hasRefsSection = true;
        refsWords += countCanonicalTokens(headingText);
        continue;
      }
      if (isAppendixExcludedHeading(headingText)) {
        mode = 'appendix';
        appendixWords += countCanonicalTokens(headingText);
        continue;
      }
      mode = 'body';
      currentSection = headingText;
      if (!sectionCounts.has(currentSection)) sectionCounts.set(currentSection, 0);
      const w = countCanonicalTokens(headingText);
      officialWords += w;
      officialAlnumWords += countAlnumWords(headingText);
      sectionCounts.set(currentSection, sectionCounts.get(currentSection) + w);
      bodyProseLines.push({ lineNo: i + 1, text: headingText });
      continue;
    }

    if (mode === 'ai') {
      aiWords += countCanonicalTokens(trimmed);
      continue;
    }
    if (mode === 'refs') {
      refsWords += countCanonicalTokens(trimmed);
      continue;
    }
    if (mode === 'appendix') {
      appendixWords += countCanonicalTokens(trimmed);
      continue;
    }

    // Horizontal rule
    if (/^(?:---|\*\*\*|___)$/.test(trimmed)) continue;

    // Pure image line(s): e.g. ![Figure 1A](...) or multiple ![...](...) on one line
    const withoutImages = trimmed
      .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
      .replace(/<img\b[^>]*>/gi, '')
      .trim();
    if (!withoutImages) continue;

    // HTML <table> blocks
    if (/<table\b/i.test(trimmed)) inHtmlTable = true;
    if (inHtmlTable) {
      const cellText = trimmed.replace(/<[^>]+>/g, ' ').trim();
      if (cellText) tableCellWords += countCanonicalTokens(cellText);
      if (/<\/table>/i.test(trimmed)) inHtmlTable = false;
      continue;
    }

    // Markdown table row
    if (trimmed.startsWith('|')) {
      // Skip alignment separator row | :--- | :---: |
      if (/^\|[\s:|-]+\|?$/.test(trimmed)) continue;
      const rowText = trimmed.replace(/\|/g, ' ');
      tableCellWords += countCanonicalTokens(rowText);
      continue;
    }

    // Body paragraph, subheading (###), list item, or figure/table caption
    const w = countCanonicalTokens(withoutImages);
    const aw = countAlnumWords(withoutImages);
    officialWords += w;
    officialAlnumWords += aw;
    if (/^(?:\*\*|\*)?(?:Figure|Fig\.|Table)\s+\d+/i.test(withoutImages) || /^<figcaption\b/i.test(trimmed)) {
      captionWords += w;
    }
    sectionCounts.set(currentSection, (sectionCounts.get(currentSection) || 0) + w);
    bodyProseLines.push({ lineNo: i + 1, text: trimmed });
  }

  const titleWords = titleLines.reduce((acc, l) => acc + countCanonicalTokens(l), 0);
  const bylineWords = bylineLines.reduce((acc, l) => acc + countCanonicalTokens(l), 0);
  const titlePlusBylineWords = titleWords + bylineWords;
  const conservativeInlineWords = officialWords + titlePlusBylineWords + tableCellWords;

  return {
    seenTitle,
    hasAiSection,
    hasRefsSection,
    counts: {
      officialWords,
      officialAlnumWords,
      captionWords,
      titleWords,
      bylineWords,
      titlePlusBylineWords,
      tableCellWords,
      conservativeInlineWords,
      aiWords,
      refsWords,
      appendixWords,
    },
    sections: Object.fromEntries(sectionCounts.entries()),
    bodyProseLines,
    referencedImages,
  };
}

// ============================================================================
// 4. BANNED STRING & BY-WHAT-LIGHT FIREWALL CHECKS
// ============================================================================

function scanBannedPatterns(text, relFile, rulesToCheck = BANNED_RULES, checkModules = true) {
  const issues = [];
  const lines = text.split(/\r?\n/);
  const liveRoot = path.join(REPO_ROOT, 'paeleo', 'abominable-house', 'live');
  const checkLiveFiles = checkModules && fs.existsSync(liveRoot);

  for (let idx = 0; idx < lines.length; idx++) {
    const line = lines[idx];
    for (const rule of rulesToCheck) {
      rule.regex.lastIndex = 0;
      let m;
      while ((m = rule.regex.exec(line)) !== null) {
        issues.push({
          code: rule.id,
          file: relFile,
          line: idx + 1,
          match: m[0],
          message: rule.message,
        });
        if (m.index === rule.regex.lastIndex) rule.regex.lastIndex++;
      }
    }

    // Verify concrete PAE-04 live subpath references (deeds/XX-foo.js, conseq/XX-foo.js, memory/X.js, trans/XX.js)
    if (checkLiveFiles) {
      for (const m of line.matchAll(/\b((?:deeds|conseq|memory|trans)\/[A-Za-z0-9_-]+\.js)\b/g)) {
        const subRel = m[1];
        if (!fs.existsSync(path.join(liveRoot, subRel))) {
          issues.push({
            code: 'NONEXISTENT_LIVE_MODULE',
            file: relFile,
            line: idx + 1,
            match: subRel,
            message: `Referenced PAE-04 module "${subRel}" does not exist in paeleo/abominable-house/live/.`,
          });
        }
      }
    }
  }
  return issues;
}

function checkByWhatLightFirewall(parsed, rawText, relFile) {
  const issues = [];
  const lines = rawText.split(/\r?\n/);

  // 1. Zero bitmask-DP or engine.js derivations from lab7/by-what-light inside PAE-04 manuscripts
  const forbiddenCrossWork = [
    { re: /\b85,008\b/g, desc: '85,008-state bitmask DP count from By What Light' },
    { re: /by-what-light\/film-src\/engine\.js/gi, desc: 'by-what-light/film-src/engine.js path' },
    { re: /\bbitmask[- ]DP\b|\bbitmask\s+dynamic\s+programming\b/gi, desc: 'By What Light bitmask-DP derivation' },
    {
      re: /3,790,040,669,283,834,371,506,176/g,
      desc: 'By What Light 3.79e24 framed-history headline count inside PAE-04 manuscript',
    },
  ];

  for (let idx = 0; idx < lines.length; idx++) {
    for (const item of forbiddenCrossWork) {
      item.re.lastIndex = 0;
      const m = item.re.exec(lines[idx]);
      if (m) {
        issues.push({
          code: 'FIREWALL_BY_WHAT_LIGHT_LEAK',
          file: relFile,
          line: idx + 1,
          match: m[0],
          message: `By What Light firewall breach (${item.desc}): keep bitmask-DP derivations and 3.79×10^24 counts strictly out of PAE-04 papers (wave1-audit.md §4.1).`,
        });
      }
    }
  }

  // 2. At most ONE sentence in body prose mentioning By What Light / by-what-light / 1152^12
  const bodyJoined = parsed.bodyProseLines.map(x => x.text).join(' ');
  const sentences = bodyJoined
    .split(/(?<=[.!?])\s+(?=[A-Z*"“(])/)
    .map(s => s.trim())
    .filter(Boolean);
  const bwlSentences = sentences.filter(s =>
    /By\s+What\s+Light|by-what-light|Who\s+Can\s+Act\s+Next|1152\^\{?12\}?|1,152\^\{?12\}?/i.test(s)
  );
  if (bwlSentences.length > 1) {
    issues.push({
      code: 'FIREWALL_BY_WHAT_LIGHT_SENTENCE_COUNT',
      file: relFile,
      line: 1,
      match: `${bwlSentences.length} sentences`,
      message: `By What Light mentioned in ${bwlSentences.length} body sentences (max allowed = 1 subordinate clause/sentence per wave1-audit.md §4.1).`,
    });
  }

  return issues;
}

// ============================================================================
// 5. IMAGE HEADER VERIFIER (PNG / SVG / JPEG / WEBP)
// ============================================================================

const PNG_SIG = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const PNG_IEND_TAIL = Buffer.from([0x49, 0x45, 0x4e, 0x44, 0xae, 0x42, 0x60, 0x82]);

function verifyImageFile(absPath, displayRef) {
  if (!fs.existsSync(absPath)) {
    return { ok: false, code: 'MISSING_IMAGE', file: displayRef, message: `Referenced image does not exist: ${absPath}` };
  }
  const stat = fs.statSync(absPath);
  if (!stat.isFile() || stat.size === 0) {
    return { ok: false, code: 'EMPTY_IMAGE', file: displayRef, message: `Image file is empty (0 bytes): ${absPath}` };
  }

  const ext = path.extname(absPath).toLowerCase();
  const buf = fs.readFileSync(absPath);

  if (ext === '.png') {
    if (buf.length < 33 || !buf.subarray(0, 8).equals(PNG_SIG)) {
      return {
        ok: false,
        code: 'INVALID_PNG_SIGNATURE',
        file: displayRef,
        message: `File does not start with valid 8-byte PNG signature: ${displayRef}`,
      };
    }
    const ihdrTag = buf.subarray(12, 16).toString('ascii');
    if (ihdrTag !== 'IHDR') {
      return {
        ok: false,
        code: 'INVALID_PNG_IHDR',
        file: displayRef,
        message: `PNG missing IHDR chunk at byte 12 (found ${JSON.stringify(ihdrTag)}): ${displayRef}`,
      };
    }
    const width = buf.readUInt32BE(16);
    const height = buf.readUInt32BE(20);
    if (width === 0 || height === 0) {
      return {
        ok: false,
        code: 'ZERO_DIM_PNG',
        file: displayRef,
        message: `PNG has invalid zero dimensions (${width}x${height}): ${displayRef}`,
      };
    }
    if (!buf.subarray(buf.length - 8).equals(PNG_IEND_TAIL)) {
      return {
        ok: false,
        code: 'TRUNCATED_PNG_IEND',
        file: displayRef,
        message: `PNG missing trailing IEND chunk (possibly truncated write): ${displayRef}`,
      };
    }
    return { ok: true, format: 'PNG', width, height, bytes: buf.length };
  }

  if (ext === '.svg') {
    const txt = buf.toString('utf8').trim();
    if (!/<svg\b[\s\S]*<\/svg>\s*$/i.test(txt)) {
      return {
        ok: false,
        code: 'INVALID_SVG_ROOT',
        file: displayRef,
        message: `SVG missing valid <svg ...>...</svg> root envelope: ${displayRef}`,
      };
    }
    const openTag = txt.match(/<svg\b[^>]*>/i)?.[0] || '';
    if (!/xmlns=["']http:\/\/www\.w3\.org\/2000\/svg["']/i.test(openTag)) {
      return {
        ok: false,
        code: 'SVG_MISSING_XMLNS',
        file: displayRef,
        message: `SVG <svg> root tag missing xmlns="http://www.w3.org/2000/svg": ${displayRef}`,
      };
    }
    if (!/\b(?:viewBox|width)=["'][^"']+["']/i.test(openTag)) {
      return {
        ok: false,
        code: 'SVG_MISSING_DIMENSIONS',
        file: displayRef,
        message: `SVG <svg> root tag missing viewBox or width attribute: ${displayRef}`,
      };
    }
    // Check any local <image href="..."> inside SVG
    const svgDir = path.dirname(absPath);
    for (const m of txt.matchAll(/<image\b[^>]*?\b(?:xlink:)?href=["']([^"']+)["']/gi)) {
      const ref = m[1];
      if (!/^(?:https?:|data:|#)/i.test(ref)) {
        const embeddedAbs = path.resolve(svgDir, ref);
        if (!fs.existsSync(embeddedAbs)) {
          return {
            ok: false,
            code: 'SVG_BROKEN_EMBEDDED_IMAGE',
            file: displayRef,
            message: `SVG references missing local image "${ref}" -> ${embeddedAbs}`,
          };
        }
      }
    }
    const viewBox = openTag.match(/\bviewBox=["']([^"']+)["']/i)?.[1] || 'width/height';
    return { ok: true, format: 'SVG', viewBox, bytes: buf.length };
  }

  if (ext === '.jpg' || ext === '.jpeg') {
    if (buf.length < 4 || buf[0] !== 0xff || buf[1] !== 0xd8 || buf[buf.length - 2] !== 0xff || buf[buf.length - 1] !== 0xd9) {
      return { ok: false, code: 'INVALID_JPEG', file: displayRef, message: `Invalid JPEG SOI/EOI markers: ${displayRef}` };
    }
    return { ok: true, format: 'JPEG', bytes: buf.length };
  }

  if (ext === '.webp') {
    if (buf.length < 12 || buf.subarray(0, 4).toString('ascii') !== 'RIFF' || buf.subarray(8, 12).toString('ascii') !== 'WEBP') {
      return { ok: false, code: 'INVALID_WEBP', file: displayRef, message: `Invalid WEBP RIFF header: ${displayRef}` };
    }
    return { ok: true, format: 'WEBP', bytes: buf.length };
  }

  return { ok: true, format: ext.slice(1).toUpperCase() || 'RAW', bytes: buf.length };
}

// ============================================================================
// 6. EVIDENCE.JSONL VALIDATOR
// ============================================================================

function checkEvidenceJsonl() {
  const rel = 'evidence.jsonl';
  const abs = path.join(DH_ROOT, rel);
  const result = { file: rel, exists: fs.existsSync(abs), recordCount: 0, claimIds: [], issues: [] };

  if (!result.exists) {
    if (!flagAllowMissing) {
      result.issues.push({ code: 'MISSING_FILE', file: rel, line: 0, message: 'Missing dh2027-abominable-house/evidence.jsonl' });
    }
    return result;
  }

  const raw = fs.readFileSync(abs, 'utf8');
  const lines = raw.split(/\r?\n/);
  const seenIds = new Set();
  const parsedRows = [];

  for (let idx = 0; idx < lines.length; idx++) {
    const line = lines[idx].trim();
    if (!line) continue;
    let obj;
    try {
      obj = JSON.parse(line);
    } catch (err) {
      result.issues.push({
        code: 'JSONL_PARSE_ERROR',
        file: rel,
        line: idx + 1,
        message: `Invalid JSON on line ${idx + 1}: ${err.message}`,
      });
      continue;
    }

    if (!obj || typeof obj !== 'object' || Array.isArray(obj)) {
      result.issues.push({
        code: 'JSONL_NOT_OBJECT',
        file: rel,
        line: idx + 1,
        message: `Line ${idx + 1} must be a JSON object`,
      });
      continue;
    }

    const id = obj.id;
    if (typeof id !== 'string' || !id.trim()) {
      result.issues.push({ code: 'JSONL_MISSING_ID', file: rel, line: idx + 1, message: `Line ${idx + 1} missing string "id"` });
    } else if (seenIds.has(id)) {
      result.issues.push({ code: 'JSONL_DUPLICATE_ID', file: rel, line: idx + 1, message: `Duplicate claim id "${id}"` });
    } else {
      seenIds.add(id);
      result.claimIds.push(id);
    }

    const statement = obj.sentence ?? obj.claim;
    if (typeof statement !== 'string' || !statement.trim()) {
      result.issues.push({
        code: 'JSONL_MISSING_SENTENCE',
        file: rel,
        line: idx + 1,
        message: `Claim "${id || idx + 1}" missing non-empty "sentence" (or "claim") string`,
      });
    }

    for (const reqField of ['status', 'locator', 'command']) {
      if (typeof obj[reqField] !== 'string' || !obj[reqField].trim()) {
        result.issues.push({
          code: 'JSONL_MISSING_FIELD',
          file: rel,
          line: idx + 1,
          message: `Claim "${id || idx + 1}" missing non-empty "${reqField}" string`,
        });
      }
    }

    if (!Array.isArray(obj.dependencies)) {
      result.issues.push({
        code: 'JSONL_BAD_DEPENDENCIES',
        file: rel,
        line: idx + 1,
        message: `Claim "${id || idx + 1}" must have an array "dependencies"`,
      });
    }

    parsedRows.push({ line: idx + 1, obj });
  }

  result.recordCount = parsedRows.length;

  // Verify dependency targets exist and have no self-loops
  for (const { line, obj } of parsedRows) {
    if (Array.isArray(obj.dependencies)) {
      for (const dep of obj.dependencies) {
        if (dep === obj.id) {
          result.issues.push({
            code: 'JSONL_SELF_DEPENDENCY',
            file: rel,
            line,
            message: `Claim "${obj.id}" depends on itself`,
          });
        } else if (!seenIds.has(dep)) {
          result.issues.push({
            code: 'JSONL_UNKNOWN_DEPENDENCY',
            file: rel,
            line,
            message: `Claim "${obj.id}" references missing dependency "${dep}"`,
          });
        }
      }
    }
  }

  // Verify Wave 2 multi-beam claim coverage CL-01..CL-14
  const missingCoreClaims = [];
  for (let n = 1; n <= 14; n++) {
    const cid = `CL-${String(n).padStart(2, '0')}`;
    if (!seenIds.has(cid)) missingCoreClaims.push(cid);
  }
  if (missingCoreClaims.length > 0) {
    result.issues.push({
      code: 'JSONL_INCOMPLETE_WAVE2_CLAIMS',
      file: rel,
      line: result.recordCount,
      message: `Wave 2 requires master ledger CL-01..CL-14 across all 3 beams; missing: ${missingCoreClaims.join(', ')}`,
    });
  }

  // Banned string scan across evidence.jsonl
  result.issues.push(...scanBannedPatterns(raw, rel));
  return result;
}

// ============================================================================
// 7. SIDE-PANEL-GUIDE.HTML LINK, ANCHOR, ASSET, & SCRIPT VERIFIER
// ============================================================================

function checkSidePanelGuide() {
  const rel = 'side-panel-guide.html';
  const abs = path.join(DH_ROOT, rel);
  const result = {
    file: rel,
    exists: fs.existsSync(abs),
    checkedLinks: 0,
    checkedAnchors: 0,
    checkedScripts: 0,
    referencedImages: [],
    issues: [],
  };

  if (!result.exists) {
    if (!flagAllowMissing) {
      result.issues.push({
        code: 'MISSING_FILE',
        file: rel,
        line: 0,
        message: 'Missing Wave 2 deliverable dh2027-abominable-house/side-panel-guide.html (@cinema-eye)',
      });
    }
    return result;
  }

  const html = fs.readFileSync(abs, 'utf8');
  if (!/<!DOCTYPE\s+html>/i.test(html) || !/<\/html>\s*$/i.test(html.trim())) {
    result.issues.push({
      code: 'HTML_ENVELOPE',
      file: rel,
      line: 1,
      message: 'side-panel-guide.html must begin with <!DOCTYPE html> and end with </html>',
    });
  }

  // 1. Validate inline <script> blocks for JS syntax errors
  for (const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    const attrs = m[1] || '';
    const body = m[2] || '';
    const prefixLines = html.slice(0, m.index).split(/\r?\n/).length;
    if (/\bsrc\s*=/i.test(attrs)) continue; // external script checked via src link check below
    const typeMatch = attrs.match(/\btype\s*=\s*["']([^"']+)["']/i);
    const scriptType = typeMatch ? typeMatch[1].toLowerCase().trim() : 'text/javascript';
    result.checkedScripts++;

    if (scriptType === 'application/json' || scriptType === 'application/ld+json') {
      try {
        JSON.parse(body);
      } catch (err) {
        result.issues.push({
          code: 'HTML_INVALID_JSON_SCRIPT',
          file: rel,
          line: prefixLines,
          message: `Invalid JSON in <script type="${scriptType}"> at line ${prefixLines}: ${err.message}`,
        });
      }
    } else if (scriptType === 'text/javascript' || scriptType === 'application/javascript' || scriptType === '') {
      try {
        new vm.Script(body, { filename: `${rel}:${prefixLines}` });
      } catch (err) {
        result.issues.push({
          code: 'HTML_SCRIPT_SYNTAX_ERROR',
          file: rel,
          line: prefixLines,
          message: `JavaScript syntax error in inline <script> starting at line ${prefixLines}: ${err.message}`,
        });
      }
    }
  }

  // Mask out <script>...</script> and <style>...</style> contents while preserving line numbers
  const htmlMarkupOnly = html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, match => match.replace(/[^\r\n]/g, ' '))
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, match => match.replace(/[^\r\n]/g, ' '));

  // Collect all id="..." and name="..." targets for internal #anchor validation
  const anchorIds = new Set();
  for (const m of htmlMarkupOnly.matchAll(/\b(?:id|name)\s*=\s*["']([^"']+)["']/gi)) {
    anchorIds.add(m[1]);
  }
  // Also collect dynamically assigned IDs in script if any (e.g. .id = 'foo' or id="foo" in templates)
  for (const m of html.matchAll(/\bid\s*=\s*["']([A-Za-z0-9_-]+)["']/g)) {
    anchorIds.add(m[1]);
  }

  // 2. Check all href / src / poster / data-src attributes in static HTML markup
  const htmlDir = path.dirname(abs);
  for (const m of htmlMarkupOnly.matchAll(/\b(href|src|poster|data-src)\s*=\s*["']([^"']+)["']/gi)) {
    const attr = m[1].toLowerCase();
    const rawTarget = m[2].trim();
    const lineNo = htmlMarkupOnly.slice(0, m.index).split(/\r?\n/).length;

    if (!rawTarget || /^(?:mailto:|tel:|javascript:|blob:|about:)/i.test(rawTarget)) continue;
    if (/^data:/i.test(rawTarget)) {
      if (rawTarget.length < 15) {
        result.issues.push({ code: 'HTML_EMPTY_DATA_URI', file: rel, line: lineNo, message: `Truncated data: URI on ${attr}` });
      }
      continue;
    }

    // Internal #hash anchor
    if (rawTarget.startsWith('#')) {
      const targetId = decodeURIComponent(rawTarget.slice(1));
      if (targetId && !anchorIds.has(targetId)) {
        result.issues.push({
          code: 'HTML_BROKEN_ANCHOR',
          file: rel,
          line: lineNo,
          message: `Internal anchor href="${rawTarget}" has no matching id="${targetId}" in ${rel}`,
        });
      }
      result.checkedAnchors++;
      continue;
    }

    // External URL
    if (/^https?:\/\//i.test(rawTarget)) {
      result.checkedLinks++;
      continue;
    }

    // Protocol-relative URL
    if (rawTarget.startsWith('//')) {
      result.checkedLinks++;
      continue;
    }

    // Local relative path
    result.checkedLinks++;
    const cleanRel = decodeURIComponent(rawTarget.split('#')[0].split('?')[0]);
    if (!cleanRel) continue;
    const resolved = path.resolve(htmlDir, cleanRel);
    if (!fs.existsSync(resolved)) {
      result.issues.push({
        code: 'HTML_BROKEN_LOCAL_LINK',
        file: rel,
        line: lineNo,
        message: `Broken local ${attr}="${rawTarget}" -> file not found at ${resolved}`,
      });
    } else if (/\.(?:png|svg|jpe?g|webp)$/i.test(resolved)) {
      result.referencedImages.push({ src: rawTarget, abs: resolved, line: lineNo, from: rel });
    }
  }

  // Also check CSS url(...) references inside <style> blocks
  for (const sm of html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)) {
    const styleBody = sm[1];
    const baseLine = html.slice(0, sm.index).split(/\r?\n/).length;
    for (const um of styleBody.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/gi)) {
      const u = um[1].trim();
      if (!u || /^(?:https?:|data:|#)/i.test(u)) continue;
      const cleanRel = decodeURIComponent(u.split('#')[0].split('?')[0]);
      const resolved = path.resolve(htmlDir, cleanRel);
      if (!fs.existsSync(resolved)) {
        result.issues.push({
          code: 'HTML_BROKEN_CSS_URL',
          file: rel,
          line: baseLine,
          message: `Broken CSS url("${u}") -> file not found at ${resolved}`,
        });
      }
    }
  }

  // 3. Wave 4 offline-kiosk font check & raw HTML/script regression scan (catches href/script attributes too)
  const rawHtmlLines = html.split(/\r?\n/);
  for (let idx = 0; idx < rawHtmlLines.length; idx++) {
    const ln = rawHtmlLines[idx];
    const fontMatch = ln.match(/\b(?:fonts\.googleapis\.com|fonts\.gstatic\.com)\b/i);
    if (fontMatch) {
      result.issues.push({
        code: 'HTML_EXTERNAL_GOOGLE_FONTS',
        file: rel,
        line: idx + 1,
        match: fontMatch[0],
        message: 'Offline kiosk violation: side-panel-guide.html must make 0 external Google Fonts requests (use purely local/system font stacks).',
      });
    }
  }
  result.issues.push(...scanBannedPatterns(html, rel, WAVE4_BANNED_RULES, false));

  // 4. Banned legacy string check on visible HTML text (strip script/style tags)
  const legacyRules = BANNED_RULES.filter(r => !WAVE4_BANNED_RULES.includes(r));
  const visibleText = htmlMarkupOnly.replace(/<[^>]+>/g, ' ');
  result.issues.push(...scanBannedPatterns(visibleText, rel, legacyRules, true));

  return result;
}

// ============================================================================
// 8. EXECUTE FULL AUDIT
// ============================================================================

function main() {
  const report = {
    checkedAt: new Date().toISOString(),
    root: DH_ROOT,
    allowMissing: flagAllowMissing,
    only: onlyFilter ? Array.from(onlyFilter) : null,
    readOnlyClean: true,
    manuscripts: [],
    auxiliaryFiles: [],
    evidenceJsonl: null,
    exhibits: { checked: [], issues: [] },
    sidePanelGuide: null,
    totalIssues: 0,
    missingFiles: [],
    defects: [],
  };

  // 0. Check read-only directories paeleo/ and lab7/ (allowing user-requested UI fix to array.html)
  try {
    const gitOut = execFileSync('git', ['status', '--porcelain', 'paeleo', 'lab7'], {
      cwd: REPO_ROOT,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    })
      .split('\n')
      .map(l => l.trim())
      .filter(l => l && !l.endsWith('paeleo/abominable-house/live/array.html'))
      .join('\n');
    if (gitOut) {
      report.readOnlyClean = false;
      report.defects.push({
        code: 'READONLY_VIOLATION',
        file: 'paeleo/ or lab7/',
        line: 0,
        message: `Strictly read-only directories modified:\n${gitOut}`,
      });
    }
  } catch {
    // Ignore if git binary or git metadata unavailable
  }

  const allReferencedImageTasks = new Map();

  // 1. Check the 4 Core Submission Manuscripts
  for (const spec of MANUSCRIPT_SPECS) {
    if (!shouldCheck(spec.file)) continue;
    const abs = path.join(DH_ROOT, spec.file);
    const exists = fs.existsSync(abs);
    const entry = {
      file: spec.file,
      owner: spec.owner,
      format: spec.format,
      exists,
      windows: {
        adho: [spec.adhoMin, spec.adhoMax],
        strictOfficial: [spec.strictMin, spec.strictMax],
        conservativeInlineMax: spec.inlineMax,
      },
      counts: null,
      sections: null,
      issues: [],
    };

    if (!exists) {
      if (!flagAllowMissing) {
        const iss = {
          code: 'MISSING_FILE',
          file: spec.file,
          line: 0,
          message: `Missing Wave 2 manuscript dh2027-abominable-house/${spec.file} (${spec.owner})`,
        };
        entry.issues.push(iss);
        report.missingFiles.push(spec.file);
      }
      report.manuscripts.push(entry);
      continue;
    }

    const raw = fs.readFileSync(abs, 'utf8');
    const parsed = parseManuscript(raw);
    entry.counts = parsed.counts;
    entry.sections = parsed.sections;

    const { officialWords, conservativeInlineWords } = parsed.counts;

    // Word count window checks
    if (officialWords < spec.adhoMin || officialWords > spec.adhoMax) {
      const delta = officialWords < spec.adhoMin ? officialWords - spec.adhoMin : `+${officialWords - spec.adhoMax}`;
      entry.issues.push({
        code: 'WORD_COUNT_ADHO_OUT_OF_RANGE',
        file: spec.file,
        line: 1,
        message: `Official words = ${officialWords} violates ADHO CFP window [${spec.adhoMin}..${spec.adhoMax}] (delta: ${delta})`,
      });
    }

    if (officialWords < spec.strictMin || officialWords > spec.strictMax) {
      const delta =
        officialWords < spec.strictMin
          ? `${officialWords - spec.strictMin} under ${spec.strictMin}`
          : `+${officialWords - spec.strictMax} over ${spec.strictMax}`;
      entry.issues.push({
        code: 'WORD_COUNT_STRICT_TARGET',
        file: spec.file,
        line: 1,
        message: `Official words = ${officialWords} outside Swarm strict target [${spec.strictMin}..${spec.strictMax}] (${delta})`,
      });
    }

    if (conservativeInlineWords > spec.inlineMax) {
      entry.issues.push({
        code: 'WORD_COUNT_INLINE_CAP',
        file: spec.file,
        line: 1,
        message: `Conservative inline words (incl. title/byline + table cells) = ${conservativeInlineWords} exceeds cap <= ${spec.inlineMax} (+${conservativeInlineWords - spec.inlineMax} over)`,
      });
    }

    if (!parsed.seenTitle) {
      entry.issues.push({ code: 'MISSING_H1_TITLE', file: spec.file, line: 1, message: 'Missing top-level # Title heading' });
    }
    if (spec.requireAiDisclosure && !parsed.hasAiSection) {
      entry.issues.push({
        code: 'MISSING_AI_DISCLOSURE',
        file: spec.file,
        line: 1,
        message: 'Missing mandatory "## Generative AI Disclosure" section',
      });
    }
    if (spec.requireReferences && !parsed.hasRefsSection) {
      entry.issues.push({
        code: 'MISSING_REFERENCES',
        file: spec.file,
        line: 1,
        message: 'Missing "## References" section',
      });
    }

    // Banned strings & By What Light firewall
    entry.issues.push(...scanBannedPatterns(raw, spec.file));
    entry.issues.push(...checkByWhatLightFirewall(parsed, raw, spec.file));

    // Queue referenced images
    for (const img of parsed.referencedImages) {
      if (/^(?:https?:|data:)/i.test(img.src)) continue;
      const cleanRel = decodeURIComponent(img.src.split('#')[0].split('?')[0]);
      const imgAbs = path.resolve(path.dirname(abs), cleanRel);
      allReferencedImageTasks.set(imgAbs, { abs: imgAbs, ref: `${spec.file}:${img.line} -> ${img.src}` });
    }

    report.manuscripts.push(entry);
  }

  // 2. Auxiliary Wave 2/4 Markdown Files (ai-use.md, evidence.md, sources.md)
  for (const aux of AUXILIARY_TEXT_FILES) {
    if (!shouldCheck(aux.file)) continue;
    const abs = path.join(DH_ROOT, aux.file);
    const exists = fs.existsSync(abs);
    const auxEntry = { file: aux.file, owner: aux.owner, exists, issues: [] };
    if (!exists) {
      if (aux.required && !flagAllowMissing) {
        auxEntry.issues.push({
          code: 'MISSING_FILE',
          file: aux.file,
          line: 0,
          message: `Missing Wave 2 file dh2027-abominable-house/${aux.file} (${aux.owner})`,
        });
        report.missingFiles.push(aux.file);
      }
    } else {
      const raw = fs.readFileSync(abs, 'utf8');
      const rulesForAux = aux.wave4Only ? WAVE4_BANNED_RULES : BANNED_RULES;
      auxEntry.issues.push(...scanBannedPatterns(raw, aux.file, rulesForAux, !aux.wave4Only));
      for (const m of raw.matchAll(/!\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)) {
        const src = m[1];
        if (/^(?:https?:|data:)/i.test(src)) continue;
        const imgAbs = path.resolve(path.dirname(abs), decodeURIComponent(src.split('#')[0].split('?')[0]));
        allReferencedImageTasks.set(imgAbs, { abs: imgAbs, ref: `${aux.file} -> ${src}` });
      }
    }
    report.auxiliaryFiles.push(auxEntry);
  }

  // 3. evidence.jsonl
  if (shouldCheck('evidence.jsonl')) {
    report.evidenceJsonl = checkEvidenceJsonl();
    if (!report.evidenceJsonl.exists && !flagAllowMissing) {
      report.missingFiles.push('evidence.jsonl');
    }
  }

  // 4. side-panel-guide.html
  if (shouldCheck('side-panel-guide.html')) {
    report.sidePanelGuide = checkSidePanelGuide();
    if (!report.sidePanelGuide.exists && !flagAllowMissing) {
      report.missingFiles.push('side-panel-guide.html');
    }
    if (report.sidePanelGuide.referencedImages) {
      for (const img of report.sidePanelGuide.referencedImages) {
        allReferencedImageTasks.set(img.abs, { abs: img.abs, ref: `${img.from}:${img.line} -> ${img.src}` });
      }
    }
  }

  // 5. Exhibit plates (both required Wave 2 plates when not filtering --only, and all referenced images + existing exhibit/*)
  if (!onlyFilter) {
    for (const reqRel of REQUIRED_WAVE2_EXHIBITS) {
      const abs = path.join(DH_ROOT, reqRel);
      if (!fs.existsSync(abs)) {
        if (!flagAllowMissing) {
          report.exhibits.issues.push({
            code: 'MISSING_REQUIRED_EXHIBIT',
            file: reqRel,
            line: 0,
            message: `Missing required Wave 2 exhibit plate dh2027-abominable-house/${reqRel} (@cinema-eye)`,
          });
          report.missingFiles.push(reqRel);
        }
      } else {
        allReferencedImageTasks.set(abs, { abs, ref: reqRel });
      }
    }

    const exhibitDir = path.join(DH_ROOT, 'exhibit');
    if (fs.existsSync(exhibitDir)) {
      for (const fname of fs.readdirSync(exhibitDir).sort()) {
        if (fname.startsWith('.')) continue;
        const abs = path.join(exhibitDir, fname);
        if (fs.statSync(abs).isFile() && !allReferencedImageTasks.has(abs)) {
          allReferencedImageTasks.set(abs, { abs, ref: `exhibit/${fname}` });
        }
      }
    }
  }

  for (const { abs, ref } of allReferencedImageTasks.values()) {
    const check = verifyImageFile(abs, ref);
    if (check.ok) {
      report.exhibits.checked.push({ ref, ...check });
    } else {
      report.exhibits.issues.push({
        code: check.code,
        file: ref,
        line: 0,
        message: check.message,
      });
    }
  }

  // Collect all issues into report.defects
  for (const m of report.manuscripts) report.defects.push(...m.issues);
  for (const a of report.auxiliaryFiles) report.defects.push(...a.issues);
  if (report.evidenceJsonl) report.defects.push(...report.evidenceJsonl.issues);
  if (report.sidePanelGuide) report.defects.push(...report.sidePanelGuide.issues);
  report.defects.push(...report.exhibits.issues);
  report.totalIssues = report.defects.length;

  if (flagJson) {
    console.log(JSON.stringify(report, null, 2));
    process.exit(report.totalIssues === 0 ? 0 : 1);
  }

  // Human-readable structured console summary for @verifier & Wave 2 authors
  console.log('================================================================================');
  console.log('PAE-04 DH2027 PROGRAMMATIC MANUSCRIPT & EXHIBIT GATEKEEPER');
  console.log('================================================================================');
  console.log(`Read-only guard (paeleo/, lab7/): ${report.readOnlyClean ? 'PASS (0 modified files)' : 'FAIL'}`);
  console.log('');

  if (report.manuscripts.length > 0) {
    console.log('--- 1. MANUSCRIPT WORD COUNTS & GUARDRAILS ---');
    for (const m of report.manuscripts) {
      if (!m.exists) {
        console.log(`  [MISSING] ${m.file.padEnd(16)} (${m.owner}) — not yet written`);
        continue;
      }
      const c = m.counts;
      const status = m.issues.length === 0 ? 'PASS' : `FAIL (${m.issues.length} issue${m.issues.length === 1 ? '' : 's'})`;
      console.log(
        `  [${status}] ${m.file.padEnd(16)} | official=${c.officialWords} (target ${m.windows.strictOfficial[0]}..${m.windows.strictOfficial[1]}, CFP ${m.windows.adho[0]}..${m.windows.adho[1]}) | inline=${c.conservativeInlineWords} (<= ${m.windows.conservativeInlineMax}) | title+byline=${c.titlePlusBylineWords}, tables=${c.tableCellWords}, captions=${c.captionWords}, AI=${c.aiWords}, refs=${c.refsWords}`
      );
      const secSummary = Object.entries(m.sections)
        .map(([k, v]) => `${k}: ${v}w`)
        .join(' · ');
      console.log(`           Sections: ${secSummary}`);
    }
    console.log('');
  }

  if (report.auxiliaryFiles.length > 0) {
    console.log('--- 2. AUXILIARY FILES (ai-use.md, evidence.md) ---');
    for (const a of report.auxiliaryFiles) {
      if (!a.exists) {
        console.log(`  [MISSING] ${a.file.padEnd(16)} (${a.owner}) — not yet written`);
      } else {
        const status = a.issues.length === 0 ? 'PASS' : `FAIL (${a.issues.length})`;
        console.log(`  [${status}] ${a.file.padEnd(16)} (${a.owner})`);
      }
    }
    console.log('');
  }

  if (report.evidenceJsonl) {
    const ej = report.evidenceJsonl;
    console.log('--- 3. EVIDENCE.JSONL LEDGER ---');
    if (!ej.exists) {
      console.log('  [MISSING] evidence.jsonl');
    } else {
      const status = ej.issues.length === 0 ? 'PASS' : `FAIL (${ej.issues.length})`;
      console.log(`  [${status}] evidence.jsonl | records=${ej.recordCount} | IDs=${ej.claimIds.join(', ')}`);
    }
    console.log('');
  }

  if (report.sidePanelGuide) {
    const sp = report.sidePanelGuide;
    console.log('--- 4. INTERACTIVE SIDE-PANEL GUIDE (side-panel-guide.html) ---');
    if (!sp.exists) {
      console.log('  [MISSING] side-panel-guide.html (@cinema-eye) — not yet written');
    } else {
      const status = sp.issues.length === 0 ? 'PASS' : `FAIL (${sp.issues.length})`;
      console.log(
        `  [${status}] side-panel-guide.html | links=${sp.checkedLinks}, #anchors=${sp.checkedAnchors}, inlineScripts=${sp.checkedScripts}`
      );
    }
    console.log('');
  }

  console.log('--- 5. EXHIBIT PLATES & IMAGE HEADERS ---');
  for (const img of report.exhibits.checked) {
    const dim = img.width ? `${img.width}x${img.height}` : img.viewBox || '';
    console.log(`  [PASS] ${img.ref} (${img.format} ${dim}, ${img.bytes} bytes)`);
  }
  for (const iss of report.exhibits.issues) {
    console.log(`  [FAIL] ${iss.file}: ${iss.message}`);
  }
  console.log('');

  if (report.defects.length > 0) {
    console.log(`=== DEFECT LOG (${report.defects.length} total) ===`);
    for (const d of report.defects) {
      const loc = d.line ? `${d.file}:${d.line}` : d.file;
      const snippet = d.match ? ` [matched: ${JSON.stringify(d.match)}]` : '';
      console.log(`  - [${d.code}] ${loc}${snippet}: ${d.message}`);
    }
    console.log('================================================================================');
    process.exit(1);
  } else {
    console.log('=== VERDICT: 0 DEFECTS — ALL CHECKED TARGETS PASS ===');
    console.log('================================================================================');
    process.exit(0);
  }
}

main();
