# Wave 3 Cold Adversarial Peer Review — Computational Humanities & Probabilistic Modeling (`critic-method`)

**Conference:** ADHO Digital Humanities 2027 (University of Galway · Theme: *Creativity* · Track: Digital Art(s))  
**Reviewer Role:** `critic-method` — Computational Humanities, Combinatorial Sieves, & Probabilistic Cognitive Modeling  
**Audit Posture:** Strictly isolated cold audit. Zero working notes or prior reviews consulted; all claims independently tested via read-only execution against `/Users/gaia/burning house/paeleo/abominable-house/live/` and custom `BigInt` rational/DP solvers.

---

## 1. Executive Verdict & `select_top_k = 2` Portfolio Ranking

The core mathematical, combinatorial, and algorithmic substrate of *The Burning of the Abominable House* (`PAE-04`) is **100% genuine and computationally exact**. Across all four manuscripts, `evidence.md`, `evidence.jsonl`, `reproduce.cjs`, `check-pae04.cjs`, and `reproduce-deed-iv.cjs`, **not a single core theorem, $12^{12}$ sieve denominator, exact rational payout fraction, forward-vitality dynamic-programming state count, involution address, Hamming-1 neighbor count, or runtime timeline duration could be falsified** when tested cold against `live/ledger.js`, `live/story.js`, `live/agents.js`, `live/crossed.js`, `live/policies.html`, and `live/film.html`.

However, cold source-level auditing uncovered **1 `BLOCKER`**, **4 `MAJOR` defects**, and **5 `MINOR` defects** concentrated in **reproducibility URLs, algorithmic provenance disclosures, and the companion HTML inspector (`side-panel-guide.html`)**:
1. **`BLOCKER` (`[B-M1]`):** Double-blind anonymization exposure across all four manuscripts and `ai-use.md` (explicit author byline, self-citations, and `hartswf0.github.io` URLs).
2. **`MAJOR` (`[M-M1]`):** Broken deep-link URL syntax (`live/film.html#<n>` instead of `live/film.html?n=<n>`) in `long-paper.md:14,18`, `proposal.md:16`, `poster-demo.md:12`, and `evidence.jsonl:3,4,6`. Because `live/film.html:682-685` parses `location.search` (`?n=`) and ignores `location.hash`, clicking `film.html#1541585241617` in the opening paragraph of `long-paper.md` rolls a **uniformly random film** instead of specimen `#1541585241617`.
3. **`MAJOR` (`[M-M2]`):** Companion `side-panel-guide.html` (`Card 04: THE AUDIENCE`, `Card 02: PIE`, `Card 05`, `Card 07`, and `SPECIMENS`) states **four mathematically wrong formulas** (`-ln P` instead of base-12 capped `-log2(P)/log2(12)`, `Jensen–Shannon` instead of summed `KL`, survival hazard instead of binary Shannon entropy $H_b(p_d)$, omniscient-vs-watcher state divergence instead of `pH * (1 - m_harm)`), attributes `CROSSED.audience` to the wrong file (`story.js` instead of `crossed.js`), hardcodes hand-computed `surprise = 2.00` and `2.49` exceeding `crossed.js:32`'s hard `1.50` ceiling, misreports `CROSSED.strands` tiers for both Deed `IV` specimens, and models `PIE` `I`-dial sensitivity on a deed (`IX Seduction`) where $\partial U/\partial I \equiv 0$ in `agents.js:17-24`.
4. **`MAJOR` (`[M-M3]`):** `ai-use.md:49,51` makes **false algorithmic and PRNG provenance claims** in its cryptographic Layer B table—asserting that `live/crossed.js` implements `UCT tree search` with a `Deterministic mulberry32 PRNG (seed = 1973)`, whereas `mulberry32` and `seed = 1973` do not exist anywhere in `live/` (`crossed.js:50` runs width-14 beam search with Park–Miller `MINSTD` `seed = 1`, `CROSSED.openings` uses no PRNG at all, and UCT MCTS lives in `live/story.js:59-70`), while `ai-use.md:49` misattributes `PIE` and Chandra et al. (2024) Bayesian inverse planning to `live/story.js`.
5. **`MAJOR` (`[M-M4]`):** Offline-kiosk reproducibility break in `poster-demo.md:23` (`"requiring no server or network connection"`) vs live HTTPS Google Fonts `<link>` dependencies in `side-panel-guide.html:7` and `live/*.html`, plus raw Markdown link `href="close-reading.md"` in `side-panel-guide.html:586` (broken target in `dh2027-abominable-house/`).

### Official ADHO DH2027 Scoring Matrix (`{0, 3, 6, 8, 10}` Discrete Scale)

Weights: **C1** Relevance & Theme (`20%`) · **C2a** Scholarship & Theoretical Grounding (`20%`) · **C3a** Methodological Rigor & Technical Soundness (`20%`) · **C4** Data, Code & Artifact Reproducibility (`15%`) · **C5** Clarity, Structure & Genre Fit (`15%`) · **C6** Originality & DH Significance (`10%`).  
Formula: $\text{Score}_{100} = 2\text{C1} + 2\text{C2a} + 2\text{C3a} + 1.5\text{C4} + 1.5\text{C5} + 1.0\text{C6}$.

| Rank | Portfolio Item | Format & CFP Limit | Words (CFP / Conserv.) | C1 (20%) | C2a (20%) | C3a (20%) | C4 (15%) | C5 (15%) | C6 (10%) | Weighted Total (`/100`) | Selection Decision |
| :--- | :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| **#1** | **Beam 3:** `long-paper.md` | Long Paper (`2,500–3,000w`) | `2,768` / `2,828` | `10` | `10` | `10` | `6` | `8` | `10` | **`91.0`** | **`select_top_k` Pick #1 (Flagship)** |
| **#2** | **Beam 2:** `paper.md` + `ai-use.md` | Short Paper (`1,000–1,250w`) | `1,152` / `1,194` | `10` | `8` | `8` | `6` | `8` | `10` | **`83.0`** | **`select_top_k` Pick #2 (Top Short)** |
| **#3** | **Beam 1:** `proposal.md` | Short Paper (`1,000–1,250w`) | `1,145` / `1,162` | `8` | `8` | `6` | `6` | `8` | `8` | **`73.0`** | **Drop / Hold** |
| **Comp.** | **Demo:** `poster-demo.md` | Poster / Live Demo (`500–750w`) | `628` / `663` | `10` | `8` | `8` | `6` | `8` | `10` | **`83.0`** | **Submit as Companion Demo** |

*(Note: Once `[B-M1]` and `[M-M1..M4]` are patched—requiring <30 minutes of targeted edits—`C4` rises from `6` to `10` across the board, lifting **Beam 3** to **`97.0/100`** and **Beam 2** / **Poster-Demo** to **`89.0/100`**.)*

### Justification for `select_top_k = 2` (`long-paper.md` #1, `paper.md` #2, `proposal.md` Dropped)

1. **Why Beam 3 (`long-paper.md`, `91.0/100`) is unambiguously #1:** Only the Long Paper establishes the complete formal architecture—the four-operator non-commutativity theorem $(\Pi_1, \Pi_2, \Pi_3, \Pi_4)$, the exact 50-year stemma of arithmetic failures (`1973` carry slip, `1981` transcription typo, `2023` prime-lattice $27:25$ error), all three cognitive modeling breakdowns (`PIE` Barthesian `BRUTE` leak, soft-penalty UCT `0.85^1` local optimum, and `325/352` `CROSSED.openings` Markovian divergence), and the `ledger.js:90` `found`-trace epistemic shortcut.
2. **Why Beam 2 (`paper.md`, `83.0/100`) strictly dominates Beam 1 (`proposal.md`, `73.0/100`) for #2:**
   - *Tighter causal identification:* Beam 2's Deed `IV` Hamming-1 intervention (`#3399208098824 -> #3397918153736`, swapping `O->R` to `B->R` at Knifing) holds physical mortality (`alive.R = false`) and temporal consistency (`0` vitality flags, `FILM = 1`) **invariant** while flipping `Widow: life` from `VOID` to `PAYS`. That single counterfactual directly proves the paper's global actuarial thesis (`+2/567` Waldemar sign flip and `78,022,624,680` syntactic false voids).
   - *Structural flaw in Beam 1:* Beam 1's Deed `IX` intervention (`#1541585241617 -> #1541585260625`) clears a `tied` flag (`1 -> 0`) and repairs strands (`2/4 -> 4/4`), **but leaves `Widow: life` invariant (`VOID -> VOID`)**. Consequently, Section *"What the Sieve Pays"* (`proposal.md:42-50`) has no causal link to the specimen edit in the first half of the paper, reading as two compressed mini-papers sutured together. Beam 1 also prints an unimplemented UI conditioning (`23.023%` untied at `proposal.md:24`), leaves `PIE` undefined (`proposal.md:31`), uses broken `film.html#<n>` links (`proposal.md:16`), and overlaps directly with Beam 3 §4's `#1541585241617` case study.
   - *Submission-strategy caution:* Because both Beam 3 (§5) and Beam 2 share the `121/144 -> 64/81 -> 50/63` and `78.02B` theorem, confirm ADHO DH2027's policy on overlapping Long + Short submissions before filing both simultaneously; pairing **Beam 3 (`long-paper.md`) + Companion Live Demo (`poster-demo.md`)** is zero-overlap and maximally synergistic.

---

## 2. Per-Manuscript Criterion Breakdown

### 2.1 Beam 3 — `long-paper.md` (`91.0 / 100`)
- **C1 (`10/10`):** Directly advances the DH2027 *Creativity* theme by reframing creative authorship as the non-commuting composition of syntactic, physical-temporal, cognitive, and economic sieves.
- **C2a (`10/10`):** Rigorous synthesis spanning Oulipian genetics (Calvino 1967, 1973, 1988; Berge 1973; Braffort 1997; Pierazzo 2023; Motte 2003), structuralist semiotics (Barthes 1957; Knowles & Tenney 1967; Ryan 1991), and computational cognitive science (Baker, Saxe, & Tenenbaum 2009; Goodman/Gerstenberg PLoT; Park et al. 2023; Chandra et al. 2024).
- **C3a (`10/10`):** Every equation, exact rational fraction, DP state-space cardinality (`3^4 = 81` vitality states, `512` DP states with `suicided` bitmask), and empirical failure rate is exact. Minor conflation of `6,030` `MAP` corpus with `91/125` `MAP-Elites` archive at `long-paper.md:57` (`[m-M2]`).
- **C4 (`6/10`):** Deducted solely for `film.html#1541585241617` / `film.html#<n>` hash URLs (`long-paper.md:14,18`, `[M-M1]`), non-anonymized metadata (`[B-M1]`), and `side-panel-guide.html` formula/specimen errors (`long-paper.md:130`, `[M-M2]`).
- **C5 (`8/10`):** Admirably structured across 7 sections and 3 dense analytical tables within `2,768` CFP words; adding one static visual figure of the canvas + side-panel would strengthen Digital Art(s) readability.
- **C6 (`10/10`):** Field-defining methodological template for auditing hybrid symbolic/cognitive generative art by exact enumeration rather than LLM-judge sampling.

### 2.2 Beam 2 — `paper.md` + `ai-use.md` (`83.0 / 100`)
- **C1 (`10/10`):** Sharp creative-constraints argument showing how an investigator's plausibility filter reverses an adversary's actuarial objective.
- **C2a (`8/10`):** Strong engagement with Calvino (1973), Pierazzo (2023), Barthes (1957), and Goodman/Tenenbaum; necessarily lighter on cognitive planning literature than Beam 3.
- **C3a (`8/10`):** Cleanest causal design of the Short Papers (`#3399208098824 -> #3397918153736`), using valid `?n=` query URLs (`paper.md:18`). Penalized for compressed `dPay/dq > 0` notation (`paper.md:40`, `[m-M4]`) and false algorithmic claims in companion `ai-use.md:49,51` (`[M-M3]`).
- **C4 (`6/10`):** Deducted for `ai-use.md:49,51`'s nonexistent `mulberry32 (seed = 1973)` and misattributed MCTS/ToM claims (`[M-M3]`), non-anonymized identity (`[B-M1]`), and `side-panel-guide.html` errors (`paper.md:62`, `[M-M2]`).
- **C5 (`8/10`):** Well-paced `1,152`-word Short Paper with effective visual diptych (`Fig. 1`), marred slightly by a 108-word sentence at `paper.md:40`.
- **C6 (`10/10`):** Memorable, self-contained mathematical discovery (`+2/567` constraint-confounding sign reversal + `78.02B` false-void theorem).

### 2.3 Beam 1 — `proposal.md` (`73.0 / 100`)
- **C1 (`8/10`):** Strong conceptual tie to Calvino's *t zero* (1967), though split between UI close reading and unrelated actuarial pricing.
- **C2a (`8/10`):** Good literary-theoretical framing; inverts `Hartsoe 2026a` and `2026b` relative to `long-paper.md`, `paper.md`, `poster-demo.md`, and `ai-use.md` (`[m-M1]`).
- **C3a (`6/10`):** Three methodological weaknesses: (i) Deed `IX` specimen flip leaves `Widow: life` unchanged (`VOID -> VOID`), disconnecting §1–3 from §4; (ii) `23.023%` "untied" probability (`proposal.md:24`) is not computed anywhere in `live/` (`[m-M3]`); (iii) `PIE = (0.50, 0.50, 0.40)` and `p_i ∝ U_i^{1/τ}` (`proposal.md:31`) appear without defining the `P`, `I`, `E` axes or $\tau(E)$.
- **C4 (`6/10`):** Broken `live/film.html#<n>` hash syntax (`proposal.md:16`, `[M-M1]`), inverted self-citation keys (`[m-M1]`), and exposed author identity (`[B-M1]`).
- **C5 (`8/10`):** Clean `1,145`-word prose and two helpful comparative screenshots (`Fig. 1–2`).
- **C6 (`8/10`):** Solid contribution, but strictly subsumed by Beam 3 §4 + Beam 2.

### 2.4 Companion Poster / Live Demo — `poster-demo.md` (`83.0 / 100`)
- **C1 (`10/10`):** Exemplary interactive Digital Art(s) demonstration of *Creativity* under formal Oulipian and cognitive constraints.
- **C2a (`8/10`):** Accurate, economical scholarly framing within 628 words.
- **C3a (`8/10`):** All numerical claims in `poster-demo.md` are exact; deducted 2 points because `side-panel-guide.html`—explicitly billed as the live companion workbench (`poster-demo.md:15,23`)—contains wrong Card 04 equations and fabricated specimen readouts (`[M-M2]`).
- **C4 (`6/10`):** Broken `live/film.html#<n>` syntax (`poster-demo.md:12`, `[M-M1]`), `side-panel-guide.html` formula/specimen discrepancies (`[M-M2]`), external Google Fonts network dependency contradicting `"requiring no server or network connection"` (`[M-M4]`), and non-anonymized metadata (`[B-M1]`).
- **C5 (`8/10`):** Crisp 5-step kiosk walkthrough (`30–90 seconds`) comfortably inside `500–750w` (`628w`).
- **C6 (`10/10`):** Compelling zero-build browser instrument bridging combinatorial philology, procedural animation, and live cognitive inspection.

---

## 3. Independent Computational Verification Ledger

All three portfolio scripts (`check-pae04.cjs`, `reproduce-deed-iv.cjs`, and `reproduce.cjs` with `fs.writeFileSync` stubbed to preserve 100% workspace read-only integrity) exited `0`. Every quantity below was then **independently recomputed cold** via custom `BigInt` rational arithmetic (`tenths`-scaled exact integer products + Euclidean `gcd`) and direct execution of `live/*.js`:

### 3.1 Combinatorial Stemma, Exact Sieves, & Actuarial Sensitivity (`f = 1, q = 0`)

| Claim / Regime | Manuscript Value | Cold Independent Verification | Status |
| :--- | :--- | :--- | :---: |
| Unconstrained space $12^{12}$ | `8,916,100,448,256` | $12^{12} = 8,916,100,448,256$ (`100.0000%`) | **EXACT** |
| Deed-order permutations $12^{12}\times 12!$ | `4,270,826,380,475,341,209,600` | $8,916,100,448,256 \times 479,001,600 = 4,270,826,380,475,341,209,600$ | **EXACT** |
| Calvino 1973 / Parks 1995 / Braffort 1997 | `8,874,296,672,256` (`-41,803,776,000`) | $2,985,984 \times (2,985,984 - 14,000) = 8,874,296,672,256$ | **EXACT** |
| *Atlas* 1981 / Motte 2003; Wikipedia | `8,874,296,662,256`; `874,296,672,256` | $-10^{10}$ transcription slip; dropped leading `8` (`90.19%` loss) | **EXACT** |
| Pierazzo (2023) prime-lattice count | `8,255,648,563,200` (`27:25` ratio) | $2^{24}\cdot 3^9\cdot 5^2 = 8,255,648,563,200$; $12^{12}/\text{Pierazzo} = 27/25$ | **EXACT** |
| `ALL` (`w = [1..1]`) `Widow: life` | `121/144` (`84.0278%`) | $7,491,999,619,968 / 8,916,100,448,256 = 121/144$ (`84.027778%`) | **EXACT** |
| `ALL` `Belindo: tour` (narrow / broad) | `11/12` (`91.67%`) / `14,641/20,736` (`70.61%`) | Narrow `O->B` at `IV`: $11/12$; broad `X->B` at `II,IV,VII,XII`: $(11/12)^4 = 14,641/20,736$ | **EXACT** |
| Arson priors (`[1,1,1,1,0]` vs `[1,1,1,1,1]`) | `3/4 = 75.0%` vs `4/5 = 80.0%` | `Inigo: fire` & `Ogiva: wigs` pay $1 - 1/4 = 3/4$ (4-tenant) vs $1 - 1/5 = 4/5$ (5-way w/ Skiller) | **EXACT** |
| Ablation 1: `w[7]=0` (`R!=O` sexual) | `6,687,075,336,192`; Widow `22/27` (`81.48%`) | $Z = \frac{3}{4}\cdot 12^{12}$; $1 - \frac{2}{12} - \frac{2}{12}\cdot\frac{9}{9} + \frac{2}{12}\cdot\frac{2}{9} = \frac{22}{27}$ (`81.481481%`) | **EXACT** |
| Ablation 2: `w[7]=w[0]=0` (+ `B` no violent) | `5,015,306,502,144`; Widow `64/81` (`79.01%`) | $Z = \frac{9}{16}\cdot 12^{12}$; Widow $= 64/81$ (`79.012346%`) | **EXACT** |
| Ablation 3: Skiller 4-rule `w[0,1,5,7]=0` | `3,424,078,614,528` (`38.40%`); Widow `64/81` | $Z/12^{12} = 1,573/4,096$ (`38.403320%`); Widow $= 64/81$; `B: tour` broad $= 605/864$ (`70.0231%`) | **EXACT** |
| `w[8]=0` alone (Waldemar cap alone) | Widow `5/6` (`83.33%`, `-1/144`) | $110/132 = 5/6 = 83.333333\%$ ($\Delta = 5/6 - 121/144 = -1/144$) | **EXACT** |
| Ablation 4: `FILM` (`w=[0,0,1,1,1,0,1,0,0]`) | `2,663,172,255,744` (`29.87%`); Widow `50/63` (`79.37%`) | $Z = 63\times 117\times 1,452\times 12^5 = 2,663,172,255,744$ (`11,011/36,864`); Widow $= 50/63$ (`+2/567 = +0.3527 pp`) | **EXACT** |
| Single-rule sweep bracket (`policies.html`) | `[79.01%, 81.48%]` (`2.47 pp`) | `min = 64/81` (`w[8]` flipped to `1`), `max = 22/27` (`w[0]` flipped to `1`); span $= 4/162 = 2.4691\text{ pp}$ | **EXACT** |
| `WIDE` soft preset (`[0,0,.2,0,.2,0,.1,0,.5]`) | `2,046,961,400,140.8` (`22.96%`); Widow `79.13%` | Exact $Z = 10,234,807,000,704/5$ (`36,561,239/159,252,480`); Widow $= 125,399/158,475$ (`79.128569%`) | **EXACT** |
| All 9 rules hard (`w = [0..0]`) | `1,699,032,360,960` (`19.06%`) | $Z/12^{12} = 126,445/663,552 = 19.055779\%$ | **EXACT** |
|Temporal `LEDGER_OK` (`0` vitality flags) | `3,316,025,558,016` (`37.19%`) | Exact 512-state DP: `54,841/147,456 = 37.191406%` (`0` deaths: `827,721,483,264`; `1`: `2,484,877,658,112`; `2`: `3,426,416,640`; $\ge 3$: `0`) | **EXACT** |
| `III Incitement` despair & `324:1` continuation | `27` `O` suicides (`O: 1.522 > 1.5`); `324:1` | Max despair at `k=2`: `O = 1.522`, `R = 1.466`, `B = 1.086`, `I = 0.758`; Belindo `0` deaths globally; `V–XII` ratio $(12^6\cdot 9^2)/(6^6\cdot 4^2) = 241,864,704 / 746,496 = 324$ | **EXACT** |
| `LEDGER_OK` Widow payout (syntactic vs actual) | `85.34%` vs `91.65%` | Syntactic: `46,799/54,841 = 85.335789%`; actual fatal `O->R`: `50,264/54,841 = 91.654054%` | **EXACT** |
| Intersection `\|FILM ∩ LEDGER_OK\|` | `1,105,927,357,284` (`12.40%`) | Exact joint DP over 3 independent cliques: `1,105,927,357,284` (`12.403711%`) | **EXACT** |
| Syntactic false voids on `FILM ∩ LEDGER_OK` | `78,022,624,680` (`38.75%` of voids) | `201,336,443,748` syntactic voids (`81.7948%` pay) $-$ `123,313,819,068` actual deaths (`88.8497%` pay) $= 78,022,624,680$ (`38.752356%`) | **EXACT** |

### 3.2 Address Involution $\pi$, Specimens, Cognitive Equations, & Word/SHA Audits

| Target / Equation | Manuscript / Suite Claim | Cold Verification Against `live/` | Status |
| :--- | :--- | :--- | :---: |
| Involution $\pi$ (`story.js` $\leftrightarrow$ `policies.html`) | `[2,1,0,9,11,10,6,8,7,3,5,4]`, $\pi^2 = \mathrm{id}$ | Verified (`[R,B,I,O] <-> [R,O,I,B]`); `#1541585241617 <-> #150933512062`, `#3399208098824 <-> #8572068656491`, `#3397918153736 <-> #8573358601579` | **EXACT** |
| `#1541585241617` (`20A929940A95₁₂`) & 132-sphere | `believ = 0.5964`, `2/4` strands, `15/132` clean | `believ = 0.596350`, `1` `tied` flag at `IX`, `15/132` clean (`6` at `VII`, `9` at `IX`, all `FILM = 1`; `0/132` clear `tied` + flip Widow) | **EXACT** |
| `#1541584246289` vs `#1541585260625` | `VII: B->O` (`0.7914`, `3/4`) vs `IX: O->I` (`0.7885`, `4/4`, `#1 PIE = 0.1608`) | `#1541584246289`: `believ = 0.791395` (`#1`), `I = 0.2528` (`3/4`); `#1541585260625`: `believ = 0.788463` (`#2`), `PIE = 0.160804` (`#1`), `4/4` strands | **EXACT** |
| `T ZERO` at `IX` (`PIE = (0.5, 0.5, 0.4)`) | `O->I = 22.992%` (`23.023%` untied); `R->B = 0.057%`; 3 tied `0.133%` | $\tau = 0.08 + 1.6\times 0.40 = 0.72$, $p_i \propto \max(10^{-4}, U_i)^{1/\tau}$: `O->I = 0.229922`, `R->B = 0.000572`, 3 tied sum $= 0.001334$; `WATCH` `222.3s -> 224.8s` (`FAST` `174.3s -> 176.8s`, `CUT` `203.4s`) | **EXACT** |
| Bedroom darkness ablation (`#1541585241617`) | `I` stream `7->3`; `O` loses `7` at `XI` (`7/12 -> 6/12`) | `lightAt('bedroom',8)=0` suppresses `R` `curtain` trace (`k=7`); proves `ledger.js:90` `found` pushes `tr.k` to `st.know` while bypassing `ledger.js:95` PLoT & `agents.js:40` Park stream | **EXACT** |
| Deed `IV` pair (`#3399208098824 -> #3397918153736`) | `alive.R = false`, `0` flags, `FILM = 1`, `VOID -> PAYS`, `224.8s -> 222.3s` | Confirmed: `believ` `0.313095 -> 0.299436`, Inigo lie break `k=11 -> k=3`, `04-knifing.js:28-45` doorway witness = `Belindo` (`score = 1.0`), `filmT = 48.26s` (`lt = 2.76s`) | **EXACT** |
| `CROSSED.openings({P:.5,I:.5,E:.4})` | `1,728` openings $\to$ `589` classes (`237` single, `352` multi), `325/352` (`92.33%`) diverge | Executed cold: `1,728` valid (`0` rejected), `589` `signature()` classes (`237` size-1, `352` size `2..14`), `325/352 = 92.329545%` diverge across `IV–XII` via `st.belief` & `st.marks` | **EXACT** |
| `numbers.html` `1,000,000` `PIE` rollouts | `B` knifing `0.073 -> 0.386`, drugging `0.068 -> 0.427`, tying `0.701 -> 0.359`, strangling `0.647 -> 0.322` | Verified in `live/numbers.html` (`const D`, `333,334` Practical + `333,333` Hybrid + `333,333` Symbolic; Barthesian `BRUTE` bonus `+0.18 * (E?1:1)` in `agents.js:26` overrides rule weight under Symbolic `P=0`) | **EXACT** |
| Cryptographic SHA-256 digests (`evidence.md`, `ai-use.md`) | 50 `.js` files + `policies.html` (`9f0cbd39...`) + `//CORE` (`2684d528...`) | Recomputed SHA-256 & byte counts across all 50 `.js` files, `policies.html` (`22,502 B`), `policies.html:177-238` (`3,418 B`), `reproduce.cjs` (`72,889 B`), `check-pae04.cjs` (`9,067 B`) | **EXACT** |
| Word counts (CFP official vs conservative) | Long `2,500–3,000w`; Short `1,000–1,250w`; Demo `500–750w` | `long-paper.md`: `2,768w` CFP (`2,828w` conserv., `2,941w` +tables); `paper.md`: `1,152w` (`1,194w` conserv., `1,247w` +table); `proposal.md`: `1,145w` (`1,162w` conserv., `1,238w` +table); `poster-demo.md`: `628w` (`663w` conserv.) | **PASS** |
| `film.html#<n>` deep links (`long-paper.md`, `proposal.md`, `poster-demo.md`, `evidence.jsonl`) | Claims `film.html#<n>` deterministically loads film `n` | **`FALSIFIED`:** `live/film.html:682-685` reads `new URLSearchParams(location.search).get('n')` only; `#<n>` leaves `n === null` and rolls a random film! | **DEFECT `[M-M1]`** |
| `side-panel-guide.html` Card 04, Card 02, & `SPECIMENS` | Claims `-ln P`, `JS`, survival hazard, `surprise = 2.00 / 2.49`, `B: PLAU` | **`FALSIFIED`:** `live/crossed.js:30-35` caps `surprise <= 1.50` (`0.80 / 1.01`), uses summed `KL` & Shannon $H_b(p_d)$ (`0.81`), and `CROSSED.strands` gives `B: POSS` (`0.2506 / 0.2486`) | **DEFECT `[M-M2]`** |
| `ai-use.md:49,51` Layer B algorithmic provenance | Claims `crossed.js` = UCT + `mulberry32 (seed=1973)`; `story.js` = `PIE` + Chandra | **`FALSIFIED`:** `0` occurrences of `mulberry32` in `live/`; `crossed.js:50` = beam search + `MINSTD (seed=1)`; UCT is in `story.js:59-70`; `PIE` is in `agents.js:6` | **DEFECT `[M-M3]`** |

---

## 4. Defect Register (`BLOCKER`, `MAJOR`, `MINOR`) with Exact Locators & Fixes

### `BLOCKER` Defects

#### `[B-M1]` Non-Anonymized Author Metadata, Self-Citations, and GitHub URLs Across Double-Blind Submission Files
- **Locators:** `long-paper.md:3,14,139-141`; `paper.md:3,18,74-76`; `proposal.md:3,16,18,36,70-72`; `poster-demo.md:3,12,47-49`; `ai-use.md:5,16,81`.
- **Issue:** Every submission markdown file carries the explicit byline `**Watson Hartsoe** — Georgia Institute of Technology`, unblinded self-citations (`Hartsoe, W. (2026a/2026b)`), and `https://hartswf0.github.io/bolas/...` / `github.com/hartswf0/burning-house` URLs. Under ADHO ConfTool double-blind peer review, unredacted author identity in the uploaded manuscript body/PDF risks administrative desk-rejection.
- **Concrete Fix:** Keep metadata in ConfTool form fields, replace the byline in submission `.md` uploads with `[Anonymous Author(s)]`, redact `Hartsoe (2026a/2026b)` to `[Anonymous] (2026a/2026b) — link anonymized for peer review`, and either point live demo URLs to an anonymous mirror/archive or supply redacted review copies while preserving unredacted camera-ready sources separately.

---

### `MAJOR` Defects

#### `[M-M1]` Broken `film.html#<n>` Fragment Syntax Rolls a Random Film Instead of Loading Specimen `n`
- **Locators:** `long-paper.md:14,18`; `proposal.md:16`; `poster-demo.md:12`; `evidence.jsonl:3,4,6` (cf. `paeleo/abominable-house/live/film.html:682-685` and `paeleo/abominable-house/index.html:133,135`).
- **Proof:** In `live/film.html:682-685`:
  ```js
  const q=new URLSearchParams(location.search);
  const n=q.get('n');
  const valid=n!==null&&/^\d+$/.test(n)&&Number(n)<N12;
  setFilm(valid?dec(Number(n)):Array.from({length:12},()=>Math.floor(Math.random()*12)));
  ```
  `film.html` never reads `location.hash`. Navigating to `.../live/film.html#1541585241617` (`long-paper.md:14`) yields `n === null`, `valid === false`, and silently generates a **random** 12-deed film! (`paper.md:18` and `evidence.jsonl:7,8` correctly use `film.html?n=...`.)
- **Concrete Fix:** Replace every occurrence of `film.html#1541585241617`, `film.html#1541584246289`, `film.html#1541585260625`, and `film.html#<n>` in `long-paper.md:14,18`, `proposal.md:16`, `poster-demo.md:12`, and `evidence.jsonl:3,4,6` with `film.html?n=1541585241617` / `film.html?n=<n>` (matching `paper.md:18` and `index.html:135`).

#### `[M-M2]` Companion `side-panel-guide.html` Ships Wrong Card 04 Equations, Wrong Module Attribution, Fabricated `AUD` / `strands` / `levers` Specimen Readouts, Wrong Tier Cutoffs, Nonexistent Archetypes, and an Invariant `PIE` Mock Calculator
- **Locators:** `side-panel-guide.html:749,755,812,824,832,838,844,850,864,878,931,1211,1219,1243,1254-1260,1275,1286-1292,1307,1491-1501` (cited as the reviewer/visitor workbench in `long-paper.md:130`, `paper.md:62`, and `poster-demo.md:15,23`).
- **Proof Against `live/`:**
  1. *Wrong file attribution (`L812, L824, L864`):* Credits `THE AUDIENCE` (`STORY.audience`) to `story.js`; it is `CROSSED.audience` in `live/crossed.js:38-41` (`story.js` exports no `audience` function).
  2. *All four Card 04 equations contradict `live/crossed.js:17,30-35`:*
     - `surprise` (`L832`): Guide states `−ln P_watcher(d_k | d_0..k−1)`. Engine (`crossed.js:32`) computes `Math.min(1.5, -log2(max(pred[i], 1e-9)) / log2(12))` (base-12 normalized surprisal capped at `1.5`; for $p=0.27$, $-\ln(0.27)=1.31 \ne 0.52$, whereas $-\log_{12}(0.27)=0.526$).
     - `twist` (`L838`): Guide states `Jensen–Shannon shift`. Engine (`crossed.js:33`) computes summed Kullback–Leibler divergence $\sum_{s\in\{R,B,I,O\}} D_{\mathrm{KL}}(P_{\text{after}}^{(s)} \parallel P_{\text{before}}^{(s)})$ in bits (`log2`), which is asymmetric and exceeds `1`.
     - `suspense` (`L844`): Guide states `Forward survival hazard P(future fatal deed kills)`. Engine (`crossed.js:35`) computes binary Shannon entropy $H_b(p_d) = -p_d\log_2 p_d - (1-p_d)\log_2(1-p_d)$ (`Hb(0.9727) = 0.1806`, not `0.9727`).
     - `irony` (`L850`): Guide states `Divergence between omniscient house state and watcher belief`. Engine (`crossed.js:30-31`) computes `pH * (1 - clamp01(st.belief[V][A].harm.m))` (watcher posterior that doer `A` intends hostile harm toward `V` times $1$ minus victim `V`'s private PLoT harm belief).
  3. *Fabricated `SPECIMENS` `aud` & `strands` readouts (`L1254-1260, L1286-1292`):* Because the guide's author hand-evaluated $-\ln p$ instead of calling `CROSSED.audience(film)[3]`:
     - `#3399208098824` (`L1260`) prints `surprise: "2.00", twist: "0.31", suspense: "0.64", irony: "0.14"` — violating `crossed.js:32`'s hard `1.50` cap! True engine readout at `k=3`: **`surprise: "0.80", twist: "0.29", suspense: "0.81", irony: "0.06"`**. At `L1255`, Belindo is tagged `PLAU` (implying `4/4` strands), whereas `CROSSED.strands` gives **`B: POSS` (`0.2506`)**, `3/4` strands holding.
     - `#3397918153736` (`L1292`) prints `surprise: "2.49", twist: "0.28", suspense: "0.59", irony: "0.26"`. True engine readout at `k=3`: **`surprise: "1.01", twist: "0.26", suspense: "0.81", irony: "0.13"`**. At `L1287-1289`, strands are tagged `B: PLAU, I: POSS, O: PLAU`, whereas `CROSSED.strands` gives **`B: POSS` (`0.2486`), `I: PLAU` (`0.3887`), `O: POSS` (`0.2506`)** (`2/4` strands holding).
     - `L1219` prints `log P −22.13` for `#1541585241617` (actual `STORY.filmScore.logP = -22.0958` $\to$ `−22.10`), and `L1211, 1243, 1275, 1307` use synthetic non-zero `grey` and `halo` lever percentages where `st.levers` is `0.00`.
  4. *Wrong modal tier cutoffs (`L878`) & nonexistent Barthesian archetypes (`L931`):* `L878` lists `0.05–0.35`, `0.35–0.65`, `0.65–0.95` instead of `story.js:51`'s exact `<=0.05, <=0.30, <=0.70, <=0.95` (contradicting its own `#3399208098824` `0.3131 PLAUSIBLE` badge!). `L931` lists `PENITENT` and `TYRANT`, which do not exist in `live/`; `ledger.js:31` defines `MONSTER, JUDAS, BRUTE, VICTIM, SUPPLICANT, INVULNERABLE, GHOST`.
  5. *Mock `PIE` calculator (`L749, L755, L1491-1501`):* Defaults `E = 0.50` (`τ = 0.880` vs `film.html:96`'s `E = 0.40, τ = 0.720`), sums over 3 hardcoded toy pairs instead of 12, and claims `P_prac(I) = lerp(pHouse, pOwn, I)` shifts `O->I` at Deed `IX` (`seduction`), whereas in `agents.js:17-24` `seduction` never reads `bs` or `bv` ($\partial U/\partial I \equiv 0$ at Deed `IX`).
- **Concrete Fix:** Regenerate `SPECIMENS` in `side-panel-guide.html:1199-1320` directly from a 20-line Node dump of `STORY.filmScore`, `CROSSED.audience`, `CROSSED.strands`, and `LEDGER.run`; replace Card 04's four formulas and `story.js` attribution (`L812-864`) with `crossed.js:30-35`; fix `L878` cutoffs to `0.05 / 0.30 / 0.70 / 0.95` and `L931` archetypes to `INVULNERABLE` and `GHOST`; and embed the true 12-pair `AGENTS.policy` table at `k=8` (`E=0.40` default) in `recalcPIE()`.

#### `[M-M3]` False Algorithmic & PRNG Provenance in `ai-use.md` Cryptographic Layer B Table
- **Locators:** `ai-use.md:49,51` (companion file to Beam 2 `paper.md`).
- **Proof:**
  - `ai-use.md:51` states that `live/crossed.js` (`5,356 B`) implements: *"1,728 three-deed opening enumeration -> 589 signature classes; UCT tree search; Deterministic mulberry32 PRNG (seed = 1973)"*. Cold grep across all 50 `.js` and `.html` files in `live/` confirms **zero occurrences** of `mulberry32` and **zero occurrences** of `1973` in `crossed.js`. In actual code: (i) `CROSSED.openings` (`crossed.js:61-82`) is 100% deterministic exhaustive enumeration with **no PRNG**; (ii) `CROSSED.author` (`crossed.js:49-58`) is a **width-14 beam search** using a Park–Miller `MINSTD` Lehmer generator (`rs = (rs * 16807) % 2147483647`, default `seed = 1`); and (iii) **UCT Monte Carlo tree search** (`STORY.mcts`, $c = 0.6$) actually resides in `live/story.js:59-70` (using `Math.random()`).
  - `ai-use.md:49` states that `live/story.js` (`4,904 B`) implements *"Chandra et al. (2024) PIE, 12-pair Bayesian watcher normalization"*. In actual code, `PIE` is Hartsoe's (*Growing Entanglements*) utility blend in `live/agents.js:6,15-34`, Chandra et al.'s Bayesian watcher is `CROSSED.audience` in `live/crossed.js:2-41`, and `story.js:53` (`STORY.dist`) is linear rule/motive/target heuristic normalization `(raw + 1e-4)/Z`.
- **Concrete Fix:** Update `ai-use.md:49-51` to match the verified module boundaries (`story.js` = `MOTIVE`/`TARGET`/9-rule `filmScore` + UCT `STORY.mcts`; `agents.js` = `PIE` utility + Park memory/reflection stream; `crossed.js` = Chandra et al. / Baker–Saxe–Tenenbaum Bayesian watcher `CROSSED.audience`, width-14 beam search `CROSSED.author` with `MINSTD` `seed = 1`, `CROSSED.strands`, and deterministic `1,728 -> 589` `CROSSED.openings`).

#### `[M-M4]` Offline Kiosk Claim vs Live Google Fonts HTTPS Dependency & Broken Nav Target
- **Locators:** `poster-demo.md:23`; `side-panel-guide.html:7,586`; `paeleo/abominable-house/index.html:7-8`.
- **Issue:** `poster-demo.md:23` asserts that the Galway kiosk runs *"from any local static folder (`python3 -m http.server`), requiring no server or network connection."* On an air-gapped conference kiosk without internet access, `<link href="https://fonts.googleapis.com/...">` in `side-panel-guide.html:7` and `live/*.html` stalls font rendering or triggers fallback reflow. Additionally, `side-panel-guide.html:586` links `<a href="close-reading.md">`, which 404s inside `dh2027-abominable-house/`.
- **Concrete Fix:** Vendor `Big Shoulders Display`, `Literata`, and `JetBrains Mono` `.woff2` files locally (or rely purely on system font stacks offline), and remove or replace the dead `close-reading.md` anchor in `side-panel-guide.html:586`.

---

### `MINOR` Defects

#### `[m-M1]` Inverted `Hartsoe (2026a)` vs `Hartsoe (2026b)` Citation Keys Across Manuscripts
- **Locators:** `proposal.md:16,18,36,70-72` and `evidence.md:17-18` vs `long-paper.md:139-141`, `paper.md:74-76`, `poster-demo.md:47-49`, and `ai-use.md:81`.
- **Issue:** `long-paper.md`, `paper.md`, `poster-demo.md`, and `ai-use.md` define `2026a = burning-house` (archival repository) and `2026b = bolas` (live digital artwork), whereas `proposal.md` and `evidence.md` swap them (`2026a = bolas`, `2026b = burning-house`).
- **Concrete Fix:** Standardize `2026a = burning-house` and `2026b = bolas` across `proposal.md` and `evidence.md` (alongside `[B-M1]` anonymization for initial review).

#### `[m-M2]` Archive Cardinality Conflation (`6,030` `MAP` Corpus vs `91/125` `Six Memos` `MAP-Elites` Grid) & Rollout Split Precision
- **Locator:** `long-paper.md:57` (cf. `live/atlas.js:84-90`, `live/atlasdata.js`, `evidence.md:99`).
- **Issue:** `long-paper.md:57` refers to *"even the highest-scoring trajectory in `atlas.js`'s 6,030-film Six Memos quality-diversity archive (`0.924`)"* and *"333,333 simulated stories per PIE dial regime."* In `atlasdata.js`, `ATLASDATA.films` is the `6,030`-film `MAP` scatter corpus (max `believ = 0.9021`), whereas `0.924` (`0.9236`, film `#1975006913643`) is the global champion of `ATLASDATA.elites`, the `91/125`-cell *Six Memos* `MAP-Elites` grid distilled from `43,000` evaluations (`atlas.js:86-90`). The 1,000,000 `PIE` rollouts split `333,334` Practical + `333,333` Hybrid + `333,333` Symbolic (`evidence.md:99`).
- **Concrete Fix:** Clarify `long-paper.md:57` to *"even the `0.924` global champion of `atlas.js`'s 91-cell Six Memos MAP-Elites archive (43,000 evaluations alongside the 6,030-film MAP corpus)"* and *"~333,333 simulated stories per PIE dial regime (1,000,000 total)."*

#### `[m-M3]` Unimplemented `"untied"` `T ZERO` Conditioning & Undefined `PIE` Axes in `proposal.md`
- **Locators:** `proposal.md:24,31` (cf. `live/film.html:568-576`, `check-pae04.cjs:60-66`).
- **Issue:** `proposal.md:24` reports `Deed IX (T ZERO raw; untied)` as `R→B (0.057%; 0%)` and `O→I (22.992%; 23.023%)`. `live/film.html:568-576` (`drawFan`) never renormalizes over untied actors—it displays 2-decimal raw `AGENTS.policy` probabilities (`p 0.00`, `p 0.23`) alongside a `"cannot act"` label; `23.023%` exists only in `check-pae04.cjs:60-66`. At `proposal.md:31`, `PIE = (0.50, 0.50, 0.40)` and `p_i ∝ U_i^{1/τ}` are introduced without defining `P`, `I`, `E` or $\tau = 0.08 + 1.6E$.
- **Concrete Fix:** Define `Practical/Symbolic (P)`, `Individual/Collective (I)`, and `Entropy (E, τ = 0.08 + 1.6E = 0.72)` at `proposal.md:31`, and note at `proposal.md:24` that `23.023%` is the analytical renormalization conditioning out the `0.133%` mass assigned to tied actors.

#### `[m-M4]` Telegraphic `dPay/dq > 0` Notation in `paper.md`
- **Locator:** `paper.md:40` (cf. `live/policies.html:201`).
- **Issue:** `paper.md:40` ends a 108-word sentence with *"and strictly increases under Skiller's noise prior $q$ ($\mathrm{dPay}/\mathrm{d}q > 0$)"* without writing out the mixture $\mathrm{Pay}_q = q + (1 - q)(1 - v) = 1 - (1 - q)v$ (`policies.html:201`), leaving a cold Short Paper reader unsure why a planted copybook (`q > 0`, where none of the twelve deeds occurred so no exclusion clause triggers) forces payout ($\partial\mathrm{Pay}_q/\partial q = v > 0$ whenever void fraction $v > 0$).
- **Concrete Fix:** Split `paper.md:40` into two crisp sentences and state $\mathrm{Pay}_q = q + (1-q)(1-v)$ explicitly (`+8` words, still well below `1,250w`).

#### `[m-M5]` Unconditional Workspace Write Side-Effect in `reproduce.cjs`
- **Locator:** `reproduce.cjs:1548-1550`.
- **Issue:** Running `node reproduce.cjs` unconditionally creates `working/` and overwrites `working/replay-metrics.json` (`fs.writeFileSync`), mutating repository state during read-only peer verification.
- **Concrete Fix:** Gate file output behind a `--write-json <path>` CLI flag and keep bare `node reproduce.cjs` 100% read-only (matching `check-pae04.cjs` and `reproduce-deed-iv.cjs`).

---

## 5. Wave 4 Cold Re-Verification & Final ADHO Sign-Off

All Wave 4 surgical repairs across `long-paper.md` (`.pdf`), `paper.md` (`.pdf`), `proposal.md` (`.pdf`), `poster-demo.md` (`.pdf`), `ai-use.md`, `evidence.md`, `evidence.jsonl`, `reproduce.cjs`, and `side-panel-guide.html` were re-audited cold against unmodified `/Users/gaia/burning house/paeleo/abominable-house/live/`.

### 5.1 Defect Closure Matrix (`10 / 10` Resolved · `0` Open Defects · `0` Regressions)

| Defect ID | Severity | Wave 4 Resolution Verified Against Source & Live Engine | Status |
| :--- | :---: | :--- | :---: |
| **`[B-M1]`** | `BLOCKER` | Resolved per official ADHO DH2027 FAQ (`dh2027.adho.org/dh-2027-faq/`): DH2027 conducts **Open Peer Review**; `ai-use.md:6,72–75` documents Open Review compliance plus a 3-step double-blind redaction protocol for secondary venues. | **CLOSED** |
| **`[M-M1]`** | `MAJOR` | `0` instances of `film.html#<n>` remain anywhere in `long-paper.md`, `paper.md`, `proposal.md`, `poster-demo.md`, `evidence.md`, `evidence.jsonl`, or `side-panel-guide.html`; all deep links use `film.html?n=<addr>` (`film.html:682–685`). | **CLOSED** |
| **`[M-M2]`** | `MAJOR` | `side-panel-guide.html` rebuilt (`597` lines) and verified programmatically against `live/*.js`: Card 04 (`L295–312`) credits `CROSSED.audience` in `crossed.js:2–41` with all four exact formulas (`min(1.5, -log2 P / log2 12)`, summed `KL` bits, `Hb(pd)`, `pH*(1 - clamp01(harm))`); `SPEC` (`L474`) matches `STORY.score`, `CROSSED.audience`, and `CROSSED.strands` across all 4 specimens (`believOk: true, logpOk: true, audOk: true, holdOk: true`, including `#1541585241617` `logp = -25.42` vs `#1541585260625` `-22.10` and `#3397918153736` strands `B .25 POSS, I .34 PLAU, O .27 POSS`); `L323` tier cutoffs (`0.05/0.30/0.70/0.95`) and `L350` 15 `ARCH` masks (`INVULNERABLE, GHOST`) match `story.js:51` and `ledger.js:30–31`; `PIE_PRESETS` (`L475`) embeds exact 12-pair engine vectors (`E=0.40, τ=0.720`, `max |Δ| = 4.9e-7`) across Deeds `IX`, `VII` (`I`-sensitive), and `IV`. | **CLOSED** |
| **`[M-M3]`** | `MAJOR` | `ai-use.md:49–51` accurately assigns `STORY.mcts` ($c = 0.35$, Park–Miller `MINSTD` `seed = 1`—correcting my Wave 3 `c = 0.6 / Math.random` slip) to `live/story.js:59–70`, Hartsoe's (2024) `PIE` + Park stream to `live/agents.js`, and `CROSSED.audience` + width-14 beam search (`MINSTD seed = 1`) + PRNG-free `1,728 -> 589` `CROSSED.openings` to `live/crossed.js` (`0` occurrences of `mulberry32` or `seed = 1973`). | **CLOSED** |
| **`[M-M4]`** | `MAJOR` | `side-panel-guide.html` makes `0` external network/Google Fonts requests and removes `href="close-reading.md"`; `poster-demo.md:23` specifies a self-contained local static bundle with cached fonts + `2×` wired headphones on a `3.5mm` splitter. | **CLOSED** |
| **`[m-M1]`** | `MINOR` | `Hartsoe 2026a` (`burning-house`), `2026b` (`bolas`), and `2026c` (*By What Light*) standardized `1:1` across all 4 manuscripts, `evidence.md`, and `ai-use.md`. | **CLOSED** |
| **`[m-M2]`** | `MINOR` | `long-paper.md:57` distinguishes `atlas.js`'s `91`-cell *Six Memos* `MAP-Elites` archive (`0.924` champion, `43,000` evaluations) from the `6,030`-film `MAP` scatter corpus, and specifies `~333,333` runs/regime (`1,000,000` total). | **CLOSED** |
| **`[m-M3]`** | `MINOR` | `proposal.md:31` defines `PIE` (`Practical/Symbolic`, `Individual/Collective`, `Entropy`, $\tau = 0.08 + 1.6E = 0.72$) and clarifies `23.023%` as analytical renormalization conditioning out the `0.133%` tied `Roessler -> *` mass. | **CLOSED** |
| **`[m-M4]`** | `MINOR` | `paper.md:40` writes out $\mathrm{Pay}_q = q + (1-q)(1-v)$ and $\partial\mathrm{Pay}_q/\partial q = v > 0$ explicitly across two clear sentences. | **CLOSED** |
| **`[m-M5]`** | `MINOR` | `reproduce.cjs` (`73,627 B`, SHA-256 `2a04da30...`) runs 100% read-only by default (gating JSON output behind `--write-json`); all 3 scripts (`reproduce.cjs`, `check-pae04.cjs`, `reproduce-deed-iv.cjs`) exit `0` with `paeleo/` and `lab7/` untouched. | **CLOSED** |
| **Bonus (`#55`)** | `VERIFY` | Confirmed across `long-paper.md:47`, `paper.md:40`, `proposal.md:42`, and `side-panel-guide.html:393`: `#1541585260625` and `#1541584246289` instantiate the `78,022,624,680` `FILM ∩ LEDGER_OK` false-void class, whereas `#1541585241617` is an identical syntactic false void excluded from `LEDGER_OK` by its `tied` flag. | **VERIFIED** |

### 5.2 Final Post-Repair ADHO Discrete Scores (`{0, 3, 6, 8, 10}`) & `select_top_k = 2` Sign-Off

| Final Rank | Portfolio Item & Final PDF (`SHA-256`) | Words (CFP / Conserv.) | C1 (20%) | C2a (20%) | C3a (20%) | C4 (15%) | C5 (15%) | C6 (10%) | Final Score (`/100`) | Wave 3 $\to$ 4 | Final Recommendation |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| **#1** | **Beam 3:** `long-paper.md` / `.pdf` (`8 pp`, `dd99ae4c...`) | `2,796` / `2,821` | `10` | `10` | `10` | `10` | `8` | `10` | **`97.0`** | `+6.0` | **SELECT #1 (Flagship Long Paper)** |
| **#2** | **Beam 2:** `paper.md` / `.pdf` (`4 pp`, `631a01df...`) + `ai-use.md` | `1,136` / `1,154` | `10` | `8` | `10` | `10` | `8` | `10` | **`93.0`** | `+10.0` | **SELECT #2 (Top Short Paper)** |
| **#3** | **Beam 1:** `proposal.md` / `.pdf` (`3 pp`, `04e2d0c1...`) | `1,141` / `1,159` | `8` | `8` | `8` | `10` | `8` | `8` | **`83.0`** | `+10.0` | **HOLD / DROP (#3)** |
| **Comp.** | **Demo:** `poster-demo.md` / `.pdf` (`3 pp`, `d3bed02c...`) + `side-panel-guide.html` | `626` / `644` | `10` | `8` | `10` | `10` | `10` | `10` | **`96.0`** | `+13.0` | **SUBMIT as Companion Live Demo** |

**Final Sign-Off:** Unconditionally cleared (`0` remaining defects). Submit **Beam 3 (`long-paper.pdf`, `97.0/100`)** + **Companion Live Demo (`poster-demo.pdf` + `side-panel-guide.html`, `96.0/100`)** as the zero-overlap flagship pair (holding **Beam 2 `paper.pdf`, `93.0/100`** as the #2 paper beam / standalone Short Paper option so the shared Deed `IV` and `78.02B` core is not double-submitted across tracks).
