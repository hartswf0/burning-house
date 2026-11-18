# Wave 1 Computational Replay & State-Space Audit (`replay-lab`)

- **Target Artifact:** Watson Hartsoe, PAE-04 (*The Burning of the Abominable House*, after Italo Calvino 1973) + companion lab engine *By What Light* (`lab7/by-what-light/film-src/engine.js`)
- **Executable Verification Suite:** `dh2027-abominable-house/reproduce.cjs`
- **Structured Metrics Output:** `dh2027-abominable-house/working/replay-metrics.json`
- **Reproduction Command:** `node dh2027-abominable-house/reproduce.cjs paeleo/abominable-house/live` (verified exit `0` under Node `v23.6.0`, `darwin-arm64`)
- **Workspace Git Pin:** `HEAD = 7d180ad6fb0d6e1924bdc232cab19d49a64ae159` (*burning house* workspace); core simulation files (`ledger.js`, `story.js`, `agents.js`, `crossed.js`) match `hartswf0/bolas` pin `2f3a56e20b4ecfdaa5f7522d7741729cec9ac5ee` byte-for-byte.

---

## 1. Runtime Provenance, SHA-256 Manifest & Encoding Bijection

### 1.1 SHA-256 File Manifest

| File | SHA-256 | Notes |
|---|---|---|
| `paeleo/abominable-house/live/kit.js` | `32485768b649cccea9d441d16762a50405f9120456762b46480ead04930dd4b5` | Canvas geometry + granular WebAudio (`K`, `DEED`) |
| `paeleo/abominable-house/live/ledger.js` | `af09d91bf71d124468d0f732f267854232a0341244f793d3f3bcdf66d07ade31` | Causal state machine, PLoT beliefs, Barthes myths/levers, House of Dust frames |
| `paeleo/abominable-house/live/story.js` | `e340c0bbc83579baa632503fa0fb746122b920546ff59cbf8a9a94b9a4edc842` | LEGOS motives/targets, Calvino soft penalties, MCTS, Kurosawa `lies` |
| `paeleo/abominable-house/live/agents.js` | `8f476b139dc06b0d1e82659e6f9ea4bff60e0e6b0d56e1fb508a34307d285807` | PIE utility, BDI intentions, Park et al. memory/retrieval/reflection |
| `paeleo/abominable-house/live/crossed.js` | `31d01cadb96f15d2b4e3edd775fdfa751c7e7cc7ba46e4af67c9351211795456` | Tenenbaum/Chandra I²P `audience` & `author`, Castle `strands`, 1,728 `openings` |
| `paeleo/abominable-house/live/policies.html` | `9f0cbd3960c7fcd544884c256e0c81cadc2d8332d240ea9351b081dc59910ee9` | Factored 3-group insurance sieve (`//CORE..//UI` slice SHA-256: `2684d528ff3ee1ee2984788c782ca4411dbc4f43664577808f15ab9e91d59c0f`) |
| `paeleo/abominable-house/live/player.html` | `6c53bf235062d22f1661eb0251c762f9ff54dbd4d23853c2aa699eb709b24140` | Minimalist player; defines `enc(d)` and `dec(n)` at lines 89–90 |
| `paeleo/abominable-house/live/film.html` | `ff81b2571008ac0d98d39b599904dae1c0e56868509225d5321560e5ea18c8d1` | Full workbench (`T ZERO` fan, `LEDGER`, `MIND`, `STRANDS`, `OPENINGS`) |
| `paeleo/abominable-house/live/numbers.html` | `61c93c6b77322fb989c6d17767bcad7d7cf37b983c3c6253aecef5238ecb762e` | Tufte essay & embedded `const D` summary tables (line 165) |
| `paeleo/abominable-house/live/array.html` | `b0c3b0a1325d4c7747e57d781513e9f33407697ef7afb0baeb10c59fac2a0ab2` | Factored `12^12` counter + 132 single-deed Hamming-1 neighbor explorer |
| `paeleo/abominable-house/live/atlas.js` | `f06f388f47a70963fb35a8459838ca62930a9e0cda6a84773d88ccebb03ab528` | Six Memos (`mu`, `vi`, `wk`), PCA map, tree, compare |
| `paeleo/abominable-house/live/atlasdata.js` | `126fdf51af242f997ba190da542c13d1e347e5695de1d8dd99ea3072f580fc37` | 6,030 pre-evaluated stories + 91/125 MAP-Elites cells |
| `paeleo/abominable-house/whole-house.html` | `cfdcf0fc0a0e9afe0cb7d24fcb2ae27c0fb58f1716669032c394902ce0d44ae7` | Curatorial room guide linking `?film=1541585241617` ("The most likely story") |
| `lab7/by-what-light/film-src/engine.js` | `599cc3b2542e20eee6bf5ac1898d8f2c23376c11d10ec6c2182b02c20b2aa8f6` | Frame-expanded 25-digit DP engine (`1152^12` raw -> `3.79e24` valid) |
| `lab7/by-what-light/film-src/data.json` | `94347769eaf6a8072b79acad1e9dc1215824c8829b1a81b1e6b71c5fd6f2a99a` | Cached DP counts & 1,000,000 uniform-legal rollouts (seed `20261106`) |

> **Provenance Note on `policies.html`:** Earlier swarm preflight notes (`SCION_PAE04_DH2027_Paper_Swarm.poml` line 168) recorded `policies.html` SHA-256 `bbabf6d0...` prior to HTML `<head>` favicon/navigation wrapper updates; the executable `//CORE..//UI` script block (`lines 177–239`, SHA-256 `2684d528ff...`) is untouched and produces identical exact counts and payout shares (`121/144`, `50/63`).

### 1.2 Cast-Order Encoding Bijection (`R,B,I,O` vs `R,O,I,B`)

A critical architectural seam across PAE-04 is that **two different cast orderings** induce **two distinct base-12 addressings** of the same $12^{12}$ deed-assignment universe:

1. **Film Bank / Ledger Ordering (`IDS = ['R','B','I','O']`):** Used in `ledger.js` (line 4), `story.js`, `agents.js`, `crossed.js`, `player.html` (lines 89–90), `film.html` (line 479), `array.html` (line 108), and `atlas.js`.
2. **Insurance Sieve & *By What Light* Ordering (`TS = ['R','O','I','B']`):** Used in `policies.html` (lines 178–181, 335) and `lab7/by-what-light/film-src/engine.js` (line 4).

Because swapping `B` (index 1 $\leftrightarrow$ 3) and `O` (index 3 $\leftrightarrow$ 1) is an involution on the cast, the induced digit permutation $\pi: \{0,\dots,11\} \to \{0,\dots,11\}$ is self-inverse ($\pi = \pi^{-1} = [2, 1, 0, 9, 11, 10, 6, 8, 7, 3, 5, 4]$):

| Digit $d$ | Base-12 | `LEDGER.PAIRS[d]` (`R,B,I,O`) | `policy.PAIRS[d]` (`R,O,I,B`) | $\pi(d)$ |
|---:|---:|---|---|---:|
| `0` | `0` | `R->B` | `R->O` | `2` |
| `1` | `1` | `R->I` | `R->I` *(fixed)* | `1` |
| `2` | `2` | `R->O` | `R->B` (`WB`) | `0` |
| `3` | `3` | `B->R` | `O->R` (`OW`) | `9` |
| `4` | `4` | `B->I` | `O->I` | `11` |
| `5` | `5` | `B->O` | `O->B` | `10` |
| `6` | `6` | `I->R` | `I->R` *(fixed)* | `6` |
| `7` | `7` | `I->B` | `I->O` | `8` |
| `8` | `8` | `I->O` | `I->B` | `7` |
| `9` | `9` | `O->R` | `B->R` | `3` |
| `10` | `A` | `O->B` | `B->O` | `5` |
| `11` | `B` | `O->I` | `B->I` | `4` |

Consequently, every story has two valid integer addresses that must never be conflated:
- **Screened Cut:** `?film=1541585241617` (`20A929940A95` in `LEDGER`) $\longleftrightarrow$ Scenario `150,933,512,062` (`0253 033B 253A` in `policies.html`).
- **Widow Proof Case A:** `?film=3399208098824` (`46A957AB8548` in `LEDGER`) $\longleftrightarrow$ Scenario `8,572,068,656,491` (`B653 A854 7AB7` in `policies.html`).
- **Widow Proof Case B:** `?film=3397918153736` (`46A657AB8548` in `LEDGER`) $\longleftrightarrow$ Scenario `8,573,358,601,579` (`B656 A854 7AB7` in `policies.html`).

All `12^12 = 8,916,100,448,256` addresses fit strictly inside IEEE-754 `Number.MAX_SAFE_INTEGER` ($2^{53}-1 = 9,007,199,254,740,991$), so `player.html`'s floating-point `enc`/`dec` is exact across the entire $12^{12}$ bank (`policies.html` line 335 uses `BigInt`).

---

## 2. Population & Denominator Audit

PAE-04 and its companion *By What Light* mobilize **seven distinct population denominators** across their interfaces. `reproduce.cjs` independently recomputes and verifies every exact count and audits every sampled archive:

| Regime / Denominator | Exact / Sampled Count | Share of $12^{12}$ | Source & Verification Method |
|---|---:|---:|---|
| **1. Raw Pair Castings (`all`)** | `8,916,100,448,256` ($12^{12}$) | `100.000%` | 12 ordered `(doer, victim)` pairs across 12 fixed deeds |
| **2. Ledger-Consistent (`objective`)** | `3,316,025,558,016` | `37.191%` | Exact 4-deed prefix (`20,574 / 20,736`) + forward DP (`[4,4,13,13,13,13,13,28]` states) |
| **3. `FILM` 5-Rule Sieve (`subjective`)** | `2,663,172,255,744` | `29.869%` | Exact factored enumeration $63 \times 117 \times 1452 \times 12^5$ (`policies.html` `FILM=[0,0,1,1,1,0,1,0,0]`) |
| **4. `FILM` $\cap$ Ledger-Consistent *(New Exact Audit)*** | `1,105,927,357,284` | `12.404%` | Exact joint state DP (`41.527%` of `FILM`; `33.351%` of `LEDGER`-consistent) |
| **5. Balanced Castings (`aesthetic`)** | `5,112,676,800` | `0.0573%` | Exact sum of $12! / \prod m_{ij}!$ over all `138` zero-diagonal $4\times 4$ matrices with row/col sums $=3$ |
| **6. Three-Deed Openings (`openings`)** | `1,728` ($12^3$) $\to$ `589` houses | prefix ($12^3$) | `CROSSED.openings({P:.5,I:.5,E:.4})`: `0` rejections, `237` singletons, max `14` |
| **7. *By What Light* Frame-Expanded Space** | `3,790,040,669,283,834,371,506,176` valid / `5,462,981,741,978,763,773,743,437,712,768,106,496` raw | $6.938 \times 10^{-11}\%$ of $1152^{12}$ | `lab7/by-what-light/film-src/engine.js` exact packed-state DP (`completions(0, START)`) |

### 2.1 How `FILM` (`2,663,172,255,744`) Factors & Sieves

In `policies.html` (`lines 186–215, 240–250`), `FILM = [0,0,1,1,1,0,1,0,0]` enforces five hard binary exclusions (`w[7]=0, w[0]=0, w[1]=0, w[5]=0, w[8]=0`) while leaving four soft narrative preferences at `1` (`w[2]=w[3]=w[4]=w[6]=1`). Because the 5 active rules partition cleanly across independent subsets of deeds, the partition function factors without sampling:
- **Group A (`INC, KNF, GUN, TIE, STR`):**
  - `INC` (III): `12` free choices (`w[6]=1`).
  - `(KNF, STR)` (IV, XII): `KNF` perpetrator $\neq B$ (`9` pairs: `3` with victim $B$, `6` with victim $\in \{R,O,I\}$); `STR` victim $\neq B$ and $\neq \text{victim}(\text{KNF})$ $\implies 3\times 9 + 6\times 6 = 27 + 36 = \mathbf{63}$ pairs.
  - `(GUN, TIE)` (VI, VII): if `GUN` victim $= B$ (`3` pairs), `TIE` has `12` choices; if `GUN` victim $\neq B$ (`9` pairs), `TIE` victim $\neq B$ (`9` choices) $\implies 3\times 12 + 9\times 9 = 36 + 81 = \mathbf{117}$ pairs.
  - Total $Z_A = 12 \times 63 \times 117 = \mathbf{88,452}$.
- **Group B (`PRO, ASL, SED` — V, VIII, IX):** $12^3 = \mathbf{1,728}$ (`w[3]=w[4]=1`).
- **Group C (`BLK, SLA, SNO` — I, X, XI):** for each of `12` `SLA` pairs, `BLK` $\neq$ `SLA` (`11`) and `SNO` $\neq$ `SLA` (`11`) $\implies 12 \times 11 \times 11 = \mathbf{1,452}$.
- **Unconstrained (`DRG` — II):** $\mathbf{12}$.
- **Product:** $88,452 \times 1,728 \times 1,452 \times 12 = 63 \times 117 \times 1452 \times 12^5 = \mathbf{2,663,172,255,744}$.

Sequential application in `numbers.html` (`lines 165, 190–199`) matches `policy.compute` at every step:
`8,916,100,448,256` $\xrightarrow{r_7}$ `6,687,075,336,192` $\xrightarrow{r_0}$ `5,015,306,502,144` $\xrightarrow{r_1}$ `4,074,936,532,992` $\xrightarrow{r_5}$ `3,424,078,614,528` $\xrightarrow{r_8}$ `2,663,172,255,744`.

### 2.2 Forensic Discoveries Inside the Exact `LEDGER` Count (`3,316,025,558,016`)

Rebuilding `numbers.html`'s exact ledger counter from scratch exposed **three non-obvious structural laws** of `ledger.js` (`lines 75–92`) that directly affect insurance and narrative claims:

1. **Why Exactly `162` of `20,736` Four-Deed Prefixes Contradict — Only Ogiva Can Ever Commit Suicide at Deed III:**
   - At Deed III (`incitement`, `ledger.js` line 78), a victim dies iff $\text{load} = \sum_{o \neq V} (\text{fear}_{V,o} + 0.6\,\text{grudge}_{V,o} + 0.4\,\text{debt}_{V,o}) > 1.5$, scaled by `TEMPER[V]` (`lines 6, 81`).
   - Even if the same victim $V$ suffers **both** Deed I (`blackmail`: base `fear:.7, debt:.8, grudge:.6`) and Deed II (`drugging`: base `fear:.4, grudge:.3`), the maximum attainable despair load entering Deed III is:
     - **Ogiva (`O`):** $(0.49 + 0.288 + 0.32) + (0.28 + 0.144) = \mathbf{1.522 > 1.5}$ *(dies!)*
     - **Widow Roessler (`R`):** $(0.42 + 0.324 + 0.32) + (0.24 + 0.162) = \mathbf{1.466 \le 1.5}$ *(misses threshold by $0.034$ — never dies at III!)*
     - **Belindo Kid (`B`):** $0.814 + 0.272 = \mathbf{1.086 \le 1.5}$ *(never dies at III!)*
     - **Inigo (`I`):** $0.602 + 0.156 = \mathbf{0.758 \le 1.5}$ *(never dies at III!)*
   - Therefore, across the entire $12^{12}$ universe, **only Ogiva can ever die at Deed III**, and only in the exact $3 \times 3 \times 3 = \mathbf{27}$ three-deed openings where Ogiva is victim of I, II, and III (`*->O, *->O, *->O`). At Deed IV, `6` of the `12` pairs involve `O` (`6 * 27 = 162` rejected prefixes with `IV:dead`) and `6` avoid `O` (`162` surviving prefixes where `O` is already dead).
2. **Belindo Is Mathematically Immortal Across All `8,916,100,448,256` Stories — Deepening the Policy-vs-Ledger Seam:**
   - Belindo cannot die at III (`max load = 1.086 <= 1.5`), cannot die at IV (`knifing` checks `e.V !== 'B'`, line 77), and refuses XII (`strangling` has `refusedBy: 'B'`, line 20). Thus `alive.B === true` in **all `8,916,100,448,256` stories** (`0` Belindo deaths anywhere in $12^{12}$).
   - Yet Policy 4 in `policies.html` (*"Belindo: tour — Void if the widow drove Belindo to suicide"*) voids `1/12` (`8.33%`) of scenarios under the narrow reading (`III = R->B`) and `25.95%` under `FILM` + broad reading (`I, II, III, or X = R->B`), treating the *act* of incitement as fatal suicide regardless of whether Belindo dies in `ledger.js`!
3. **Exact `FILM` $\cap$ `LEDGER` Intersection (`1,105,927,357,284` Stories) & Exact False-Void Overcount:**
   - Neither `policies.html` nor `numbers.html` computes the joint intersection of the 5 subjective `FILM` rules with objective `LEDGER` consistency (`impossible.length === 0`). Our exact joint DP proves there are **`1,105,927,357,284`** stories (`12.404%` of $12^{12}$; `41.527%` of `FILM`; `33.351%` of `LEDGER`-consistent) satisfying both.
   - Within these `1,105,927,357,284` jointly admissible stories:
     - `policies.html` (`f = 1`) voids Widow Roessler's life policy (`IV = O->R` or `XII = O->R`) on **`201,336,443,748`** stories (`18.205%` void $\implies$ **`81.795%` payout share**).
     - In `ledger.js`, Ogiva *actually kills* Widow Roessler on only **`123,313,819,068`** of those stories (`11.150%` true lethal Ogiva-on-Widow rate $\implies$ **`88.850%` payout share** if actual ledger mortality were checked).
     - The remaining **`78,022,624,680`** jointly admissible stories (`38.75%` of all `FILM ∩ LEDGER` Widow-Life voids, including the screened cut's consistent neighbors `1541585260625` and `1541584246289`!) are **false voids**: Ogiva knifes an undrugged Widow at Deed IV (`O->R`), the Widow **survives** (`alive.R = true`), and `policies.html` still voids her life insurance at `f = 1`!

### 2.3 Sampled Archives (`numbers.html` 1M vs `atlasdata.js` 6,030 vs MAP-Elites 91/125) & *By What Light*

- **Two Generations of Sampled Agent Runs in `numbers.html` (`line 165`):**
  1. `D.million` (`1,000,000` stories: `333,334` practical, `333,333` hybrid, `333,333` symbolic) was generated *"under the first ledger"* (before room/light trace propagation; contradiction rates `3.78%`, `3.47%`, `4.12%`; mean believability `0.522`, `0.455`, `0.347`).
  2. `D.atlas` / `atlasdata.js` (`6,030` stories: `1,500` practical, `1,500` hybrid, `1,500` symbolic, `1,500` random, plus `10` each of I²P beam-search `author-irony`, `author-suspense`, `author-twist`) runs under the current room-and-light ledger (`63.8%–64.7%` third-party deed visibility `vi` in agent modes; `0%` contradictions and `0.685–0.796` mean believability in `author-*` modes vs `63.1%` contradictions and `0.226` mean believability in `random`).
  3. `D.elites` (`MAP-Elites` over Calvino's *Six Memos* axes: Exactitude $\times$ Multiplicity $\times$ Visibility, $5\times 5\times 5 = 125$ cells) filled **`91 / 125`** cells across `43,000` evaluations, requiring all `4` strands to hold (`contra === 0` and strand `believ > 0.30`). Its global archive champion `D.best` is **`1975006913643`** (`27A92999B923_12`, `believ = 0.9236`, `0` contradictions, `B->R` strangling kills `R` at XII), whereas `whole-house.html` links **`1541585241617`** (`20A929940A95_12`, `believ = 0.5963`, `1` contradiction `tied` at IX) as *"The most likely story"* from an unfiltered MCTS/agent search.
- ***By What Light* (`lab7/by-what-light/film-src/engine.js`):**
  - Expands each of the 12 beats from `12` pairs to $12 \text{ pairs} \times 6 \text{ rooms} \times 4 \text{ lights} \times 4 \text{ witness-subsets} = 1,152$ raw choices, yielding $1152^{12} = \mathbf{5,462,981,741,978,763,773,743,437,712,768,106,496}$ raw sequences (`~5.46e36`).
  - Forward packed-state DP over `(alive[4], tied[4], fire[1], acted[4], grudge[16])` (peaking at `85,008` states at beats VIII–IX) yields exactly **`3,790,040,669,283,834,371,506,176`** valid frame-histories (`~3.79e24`). Unlike `live/ledger.js`, `engine.js` uses `[R,O,I,B]` cast order, makes IV Knifing and XII Strangling unconditionally lethal (even on Belindo) while III Incitement is non-lethal, makes VII Tying permanent, and enforces an epistemic retaliation gate (`line 28`: after a sack's first deed, it can only act against someone it knows is guilty).

### 2.4 `CROSSED.openings({P:.5,I:.5,E:.4})` & `signature()` State-Aliasing Discovery

Running `CROSSED.openings({P:.5,I:.5,E:.4})` (`crossed.js` lines 71–85) reproduces the exact `numbers.html` inventory:
- **`1,728`** three-deed openings evaluated, **`0` rejected** (because the `27` Ogiva-suicide openings at III only trigger `impossible` if `O` is selected at IV+), partitioned into **`589` equivalence classes ("houses")**, with **`237` singletons** and **largest group size `14`**.
- Stopping-point (`cut`) distribution (maximizing runner-up uncertainty $H_k = (p_{(1)} + p_{(2)})\,p_{(2)} / p_{(1)}$ over $k \in \{3,\dots,11\}$): `{3: 6, 4: 614, 5: 41, 6: 174, 7: 80, 8: 550, 9: 108, 10: 56, 11: 99}` (bimodal concentration before Deed V Prostitution `614` and Deed IX Seduction `550`).
- **Kept vs. Omitted Fields in `signature(st, mind)` (`line 71`):**
  - *Kept (4 discrete projections per sack):* `alive[s]` (`""` vs `"dead"`), sorted `body[s]` tags, `LEDGER.dominant(st.myth[s])` (top Barthes archetype only), and `mind.intent[s]` (`"kind>target"`).
  - *Omitted (8 causal subsystems):* `st.know` (who witnessed/found deeds 0..2), `st.loc` (current rooms), `st.traces` (uncollected room evidence), continuous `st.mind` (`fear/guilt/grudge/desire/debt/pride`), continuous `st.belief` (PLoT `str`/`harm`), sub-dominant `st.myth` weights, `st.evidence` history, and `mind.stream` / `mind.acc` (Park importance below reflection threshold `14`).
- **New Discovery — "Same House, Divergent Destiny":** Out of the `352` non-singleton `signature()` groups (`589 - 237`), **`325` groups (`92.3%` of non-singleton houses!) diverge into multiple distinct deterministic greedy continuations** (`film[3..11]`) despite having the exact same `signature()` at $k=3$! For example, signature `"/coins/MISER/|/drowsy+greyed/VICTIM/|/coins/FALLEN LORD/|//IDOL/"` (`12` openings) splits into **`10` distinct continuations**: `[R->I, I->B, O->B]` (`know.O=[2], loc.R='parlour'`, continues `O->B` at IV, `cut=6`, film `1232343590237`) vs `[R->I, I->B, R->B]` (`know.O=[], know.R=[0,2], loc.R='attic'`, continues `R->B` at IV, `cut=8`, film `1176469771756`). Thus `signature()` is a *phenomenological surface quotient*, not a Markov sufficient statistic of `AGENTS.utility`.

---

## 3. Beam A (`mirror_axis`): Screened Cut `1541585241617`, Deed IX Fan, & Full 132-Neighbor Hamming Sphere

### 3.1 Baseline Replay of Screened Cut `1541585241617` (`20A929940A95_12`)

Linked on `whole-house.html` (`line 42`) as *"The most likely story"*, `1541585241617` decodes in `LEDGER` (`R,B,I,O`) to:
- `I Blackmail: R->O` (`2`) · `II Drugging: R->B` (`0`) · `III Incitement: O->B` (`A`) · `IV Knifing: O->R` (`9`) · `V Prostitution: R->O` (`2`) · `VI Gun: O->R` (`9`) · `VII Tying: O->R` (`9`) · `VIII Assault: B->I` (`4`) · `IX Seduction: R->B` (`0`) · `X Slander: O->B` (`A`) · `XI Snooping: O->R` (`9`) · `XII Strangling: B->O` (`5`).
- **Core Tensions on the Screened Cut:**
  1. **Ledger Contradiction at IX (`tied`):** At VII (`k=6`), `O->R` ties Roessler (`tiedUntil.R = 9`, blocking `R` from acting at `k=7` and `k=8`). Yet at IX (`k=8`), `R->B` has Roessler seduce Belindo while tied (`impossible = [{k:8, who:'R', why:'tied'}]`), slapping a $\times 0.05$ penalty on `STORY.rate` (`deedIxRaw = 0.0306`) and a $\times 0.02$ penalty on `AGENTS.utility` (`pieProb = 0.000571`), dragging whole-film `believ` down to **`0.596350`** (`PLAUSIBLE`), `audience.surprise[8]` to its ceiling **`1.5000`**, and breaking Roessler's Castle strand (`strandsHolding = 2`, only `B` and `O` hold; `I`'s single-card strand has `believ = 0.2739 <= 0.30`).
  2. **Widow Life Policy-vs-Ledger Contradiction at IV (`O->R`):** Because II (`R->B`) and III (`O->B`) drugged/incited *Belindo* rather than *Roessler*, `prior` on `R` at IV (`O->R`) is `['coins']` (no `'drowsy'`). Thus **Roessler survives Ogiva's knifing** (`survived = [2, 3]`, `alive = {R:true, B:true, I:true, O:false}`, only Ogiva dies at XII `B->O`), yet `policies.html` (`FILM weight = 1`) flags **`Widow Life = VOID`** (`widowDiscrepancyWithLedger = true`) and **`Belindo Tour (broad) = VOID`** (`II: R->B`).

### 3.2 Complete 132-Neighbor Hamming Sphere Classification Around `1541585241617`

Sweeping all $12 \times 11 = \mathbf{132}$ single-deed edits (`array.html`'s Hamming-1 neighborhood) around `1541585241617` yields a clean structural partition across all four investigation axes:

| Metric / Classification Axis | Count (out of 132) | Exact Slot Breakdown & Mechanism |
|---|---:|---|
| **(a) Clears `impossible` (`1 -> 0` flags)** | **`15 / 132`** (`11.4%`) | **Only 2 slots can clear `tied`:** `6` edits at **VII (`tying`)** (`R->I, R->O, B->I, B->O, I->O, O->I`) + `9` edits at **IX (`seduction`)** (all pairs with `A !== 'R'`). Every other slot (`10 * 11 = 110` edits) leaves `impossible >= 1`. |
| **(a') Worsens `impossible` (`1 -> 2..5` flags)** | **`9 / 132`** (`6.8%`) | `3` at **II** (`B->R, I->R, O->R` drug `R` $\to$ `R` dies at IV $\to$ `5` `dead` flags) + `3` at **III** (`B->R, I->R, O->R` incite `R` $\to$ `R` gets `'drowsy'`, dies at IV $\to$ `5` `dead` flags) + `3` at **VIII** (`R->B, R->I, R->O` assign tied `R` as actor at `k=7`, producing a second `tied` flag across `k=7` and `k=8`, `impossible=2`). |
| **(b) Breaks `FILM` admissibility (`weight 1 -> 0`)** | **`18 / 132`** (`13.6%`) | **I:** `1` (`O->B` matches X `SLA`); **IV:** `5` (`B->R, B->I, B->O` break `r7`; `R->O, B->O, I->O` break `r8` with XII `B->O`); **VII:** `3` (`R->B, I->B, O->B` tie `B` without VI gun on `B`, `r1`); **X:** `2` (`R->O` matches I `BLK`, `O->R` matches XI `SNO`, `r5`); **XI:** `1` (`O->B` matches X `SLA`, `r5`); **XII:** `6` (`*->B` breaks `r0`, `*->R` breaks `r8` with IV `O->R`). |
| **(a $\cap$ b) Valid in BOTH `LEDGER` (`0` flags) & `FILM` (`weight = 1`)** | **`15 / 132`** (`11.4%`) | **100% overlap with `clearsImpossible`!** All `6` clearing edits at VII and all `9` clearing edits at IX preserve `FILM weight = 1`. |
| **(c1) Flips Widow Life (`VOID -> PAY`, `f = 1`)** | **`11 / 132`** (`8.3%`) | **Exclusively at Slot IV (`knifing`):** All `11` edits away from `O->R` flip Widow Life from `VOID` to `PAY` (since XII is `B->O`, not `O->R`); `6` of the `11` keep `FILM weight = 1` (`R->B, R->I, I->R, I->B, O->B, O->I`). **Editing XII (`O->R`) keeps `VOID` (redundant second trigger).** |
| **(c2) Flips Belindo Tour Narrow (`PAY -> VOID`)** | **`1 / 132`** (`0.8%`) | **Slot III (`incitement`) `-> R->B`** (`1489987438097`). |
| **(c3) Flips Belindo Tour Broad (`VOID -> PAY`)** | **`11 / 132`** (`8.3%`) | **Exclusively at Slot II (`drugging`):** All `11` edits away from `R->B` clear the sole `R->B` broad-clause trigger (since I=`R->O`, III=`O->B`, X=`O->B`). |
| **(c4) Causes Actual Widow Death in `LEDGER` (`alive.R -> false`)** | **`9 / 132`** (`6.8%`) | `3` at **II** (`*->R`), `3` at **III** (`*->R`) [both make IV `O->R` lethal, `deadAt.R = 3`, `impossible = 5`], and `3` at **XII** (`*->R` strangling, `deadAt.R = 11`, `impossible = 1`, `FILM weight = 0` via `r8`). **0/11 edits at IV kill `R`!** |
| **(d) Cognitive / Narrative Sub-Model Shifts** | pervasive | `28/132` raise `STORY.score` (`believ > 0.59635`); `6/132` raise `CROSSED.strands` to **all `4/4` strands holding** (`4` at IX: `I->R, I->B, I->O, O->I`; `2` at VII: `R->I, B->I`); `90/132` change final Barthes dominant archetype; `101/132` change final BDI `intent`; `46/132` change Kurosawa `lies`. |

*(Exact contradiction partition across all 132 neighbors: `15` clear `impossible` to `0`, `108` keep `impossible` at `1`, and `9` worsen `impossible` (`6` to `5` via `dead` at II/III `*->R`, plus `3` to `2` via double `tied` at VIII `R->*`), summing strictly to `15 + 108 + 9 = 132`. Note that tying `B` at VII (`R->B, I->B, O->B`) transfers the single `tied` flag from `R` at IX to `B` at VIII, keeping `impossibleCount = 1` while breaking `FILM` rule `r1`.)*

#### Headline Discovery from the 132-Neighbor Sweep: **Slot VII (`B->O`) Beats Slot IX (`O->I`) on `STORY.score`, While Slot IX (`O->I`) Wins on `PIE` & `CROSSED.strands`!**

Prior inspection focused only on branching at Deed IX (`1541585260625`, `IX: O->I`, `believ = 0.788463`). Sweeping the full 132-neighbor sphere reveals **a higher-scoring single-deed neighbor at Slot VII**:

| Rank | Neighbor ID (`base12`) | Single Edit | `impossible` | `FILM` | `STORY.believ` | `PIE` geom. mean | `Audience` surprise / maxTwist | `Strands` holding (`min`) | Barthes Shift |
|---:|---|---|---:|---:|---:|---:|---|---:|---|
| *Base* | `1541585241617` (`20A929940A95`) | *(Screened Cut)* | `1` (`IX:R tied`) | `1` | `0.596350` | `0.087909` | `10.0341` / `0.4245` | `2/4` (`I:0.2739`) | `R:VICTIM, I:FALLEN LORD` |
| **#1** | **`1541584246289`** (`20A929540A95`) | **VII Tying: `O->R` $\to$ `B->O`** | **`0`** | **`1`** | **`0.791395`** | `0.140180` | **`8.9899`** / **`0.3280`** | `3/4` (`I:0.2911`) | **`R:VICTIM -> SEDUCER`** |
| **#2** | **`1541585260625`** (`20A92994BA95`) | **IX Seduction: `R->B` $\to$ `O->I`** | **`0`** | **`1`** | **`0.788463`** | **`0.160804`** | `9.0957` / `0.4245` | **`4/4` (`I:0.4973`)** | **`I:FALLEN LORD -> DREAMER`** |
| **#3** | `1541585258897` (`20A92994AA95`) | IX Seduction: `R->B` $\to$ `O->B` | `0` | `1` | `0.777060` | `0.135968` | `9.2043` / `0.4245` | `3/4` (`I:0.2739`) | *(unchanged)* |
| **#4** | `1541585255441` (`20A929948A95`) | IX Seduction: `R->B` $\to$ `I->O` | `0` | `1` | `0.766102` | `0.144183` | `9.6168` / `0.4245` | **`4/4`** (`B:0.3717`) | `I:DREAMER` |
| **#5** | `1541583997457` (`20A929440A95`) | **VII Tying: `O->R` $\to$ `B->I`** | **`0`** | **`1`** | **`0.755195`** | `0.136515` | `8.8475` / `0.3280` | **`4/4`** (`I:0.5367`) | `R:SEDUCER, I:VICTIM` |

- **Why `VII: B->O` (`1541584246289`) wins global `STORY.score` (`0.791395`):** Having the wrestler Belindo tie Ogiva (`MOTIVE.tying.B = 0.80`) leaves Roessler **untied** at IX, so Roessler's bedroom seduction `R->B` jumps from `0.0306` (tied) to `0.6126` (untied), flipping Roessler's Barthes myth from `VICTIM` to `SEDUCER`, while Ogiva sits out VIII (`B->I`) and IX (`R->B`) in rope and is untied right on schedule (`tiedUntil.O = 9`) for X (`O->B`) and XI (`O->R`)!
- **Why `IX: O->I` (`1541585260625`) wins `PIE` (`0.160804`) and `Six Memos` Archive Eligibility (`4/4` strands holding):** Under `VII: B->O`, Inigo still has only 1 deed (`VIII: B->I`, `believ = 0.2911 <= 0.30`, failing the `> 0.30` strand threshold). Under `IX: O->I`, Ogiva seducing Inigo gives Inigo a second card (`0.9029`), lifting Inigo's strand geometric mean to `0.4973 > 0.30` so all four tenants' strands hold! *(Notably, `VII: B->I` `1541583997457` ALSO achieves `4/4` strands holding at `believ = 0.755195` by adding VII Tying `B->I` to Inigo's strand!)*
- **Direct Answer on Editing IV vs VII:**
  - Editing **Deed VII** clears `tied` (`6/11` edits, all keeping `FILM = 1`), and **never** flips Widow Life (`0/11`).
  - Editing **Deed IV** **never** clears `tied` (`0/11`) and **never** kills anyone at IV (`0/11`), **but flips Widow Life (`VOID -> PAY`) on all `11/11` edits** (`6/11` keeping `FILM = 1`).
  - **No single-deed edit on `1541585241617` can simultaneously clear `impossible` (`0` flags) AND reconcile Widow Life with `LEDGER` mortality (`alive.R = true` & `Widow Life = PAY`)**: doing both requires at minimum a **Hamming-2 edit** (1 edit in `{VII, IX}` to clear `tied` + 1 edit at `IV` to clear `O->R`).

---

## 4. Beam B (`deed-iv-and-the-widow`): Controlled Recast `3399208098824` vs `3397918153736`

Unlike `1541585241617` (where Roessler survives IV), Beam B (`SCION_DH2027_Abominable_House.xml` lines 80–150) tests two **100% ledger-consistent (`impossible = []`) and `FILM`-admissible (`weight = 1`)** stories differing *only* at Slot IV (`knifing` in the candlelit kitchen, `light = 1`), after Inigo drugged Roessler in the kitchen at Deed II (`I->R`, leaving `{k:1, mat:'cup'}` in `traces.kitchen` and `'drowsy'` on `body.R`):

| Dimension | Case A: `3399208098824` (`46A957AB8548_12`) | Case B: `3397918153736` (`46A657AB8548_12`) | Causal / Interpretive Delta |
|---|---|---|---|
| **`policies.html` Scenario (`R,O,I,B`)** | `8,572,068,656,491` (`B653 A854 7AB7`) | `8,573,358,601,579` (`B656 A854 7AB7`) | Single digit `3` (`O->R`) vs `6` (`I->R`) at index 3 |
| **Deed IV (`knifing`, kitchen, candle)** | **`O->R`** (Ogiva knifes drugged Widow) | **`I->R`** (Inigo knifes drugged Widow) | Perpetrator identity only |
| **Widow Mortality in `LEDGER`** | **`alive.R = false`** (`deadAt.R = 3`) | **`alive.R = false`** (`deadAt.R = 3`) | **Identical physical outcome:** `'drowsy'` makes IV fatal in both |
| **Widow Life Policy (`policies.html`)** | **`VOID`** (`voids = true`) | **`PAY`** (`voids = false`) | **Flips `VOID -> PAY`** solely on perpetrator clause (`OW`) |
| **Kitchen Witnesses (`inhabitants`)** | **`['I']`** (Inigo remained in kitchen from II!) | **`[]`** (Ogiva was in attic from III `O->B`!) | Spatial memory: `I` lingered in kitchen after drugging `R` at II |
| **Physical Trace Found (`found` at IV)** | **`[{who:'O', k:1, mat:'cup'}]`** | **`[]`** (`I` & `R` already knew `1`!) | Ogiva enters kitchen at IV and discovers Inigo's drugging cup! |
| **Knowledge of IV (`states[4].know`)** | **`['R', 'I', 'O']`** (3 tenants) | **`['R', 'I']`** (2 tenants) | `O` knows nothing of `I`'s murder in Case B (`knowFinal.O` loses `1` and `3`!) |
| **`STORY.believ` / `PIE` geom. mean** | `0.313095` (`PLAUSIBLE`) / `0.095912` | `0.299436` (`POSSIBLE`) / `0.081760` | Crosses `0.30` tier boundary (`PLAUSIBLE -> POSSIBLE`) |
| **`CROSSED.audience` (`irony` / `maxTwist`)** | `0.5579` / `0.6223` | **`0.6407`** / `0.5542` | Higher dramatic irony in B because `I`'s murder of `R` at IV steepens the audience's hostile-intent posterior on `I` across subsequent deeds (`+0.0828` total irony) |
| **`CROSSED.strands` holding** | **`3 / 4`** (`R, I, O` hold; `B` fails) | **`2 / 4`** (`R, I` hold; `B, O` fail) | Removing `O`'s `0.55`-motive knifing drops `O`'s strand below `0.30` (`0.2676`) |
| **Barthes Final Archetypes (`R, B, I, O`)** | `CORPSE, SPY, PREDATOR, CORPSE` (`I` `PREDATOR` = `0.3755`) | `CORPSE, SPY, PREDATOR, CORPSE` (`I` `PREDATOR` = `0.4180`) | Same top archetypes at `states[12]`; both `R` and `O` end at `grey = 0.80` (`CORPSE`) |
| **Kurosawa `STORY.lies` (`I`: *"Nothing I do counts."*)** | Broken at **`k = 11`** (`XII: I->O`) | Broken at **`k = 3`** (`IV: I->R`) | **8-deed shift** in when Inigo's existential lie shatters! |

**Why Beam B Is Analytically Indispensable:** Beam A exposes **false voids** (policy says `VOID` when Roessler *lives*), whereas Beam B holds Roessler's **actual death constant** (`alive.R = false` at IV in both, `0` contradictions in both) and proves that swapping one perpetrator digit simultaneously flips insurance payout (`VOID -> PAY`), co-present witnessing (`['I']` vs `[]`), trace discovery (`O` finding `I`'s `cup`), `PLAUSIBLE -> POSSIBLE` story tier, and Kurosawa lie-breaking (`k=11 -> k=3`).

---

## 5. Beam C (`optical-darkness`): Bedroom Darkness Intervention & Line-90 Epistemic Shortcut Audit

Reproducing the exact counterfactual intervention from `Reading_Over_the_Machines_Shoulder_DH2027.pdf` on `1541585241617` — overriding `lightAt('bedroom', 8)` from `2` (*"by a lamp"*: `BASE.bedroom = 1` + Deed IX fire-clock boost `+1`) to `0` (*"in the dark"*) during Deed IX (`Seduction: R->B` in `bedroom`) while keeping the deed sequence identical — confirms every claim in the draft paper **and uncovers two deeper architectural findings**:

### 5.1 Verified Immediate & Transitive Epistemic Effects (`states[9]` $\to$ `states[12]`)

| Observable | Standard `ledger.js` (`light = 2` at IX) | Intervened `ledger.js` (`light = 0` at IX) | Verified Mechanism |
|---|---|---|---|
| **Deed IX Frame (`frames[8]`)** | `site:'bedroom', light:2, dark:false, inhabitants:['I'], found:[{who:'R', k:7, mat:'curtain'}]` | `site:'bedroom', light:0, dark:true, inhabitants:['I'], found:[]` | Inigo remains physically co-present (`loc.I === 'bedroom'` from VIII `B->I`), gated solely by `if (light >= 1)` (`lines 89–90`). |
| **Witness Suppression (`Inigo`)** | `know.I` after IX: `[2, 7, 8]` (final: `[2, 7, 8, 9]`) | `know.I` after IX: **`[2, 7]`** (final: **`[2, 7, 9]`**) | Inigo never learns `8` (`IX: R->B`); Inigo's Park memory stream drops from **`7` records to `3` records** (losing the `IX` observation plus the reflection & hostile BDI plan against `B` triggered at X when `acc.I >= 14`!). |
| **Trace Suppression (`Roessler`)** | `know.R` after IX: `[0,1,3,4,5,6,8,7]` (`8` memories) | `know.R` after IX: **`[0,1,3,4,5,6,8]`** (`7` memories) | Roessler enters bedroom at IX (`R->B`) without seeing the `curtain` left by VIII (`B->I`), so `7` is never pushed to `know.R`. |
| **NEW — Transitive Cascade at XI (`Snooping O->R`)** | `know.O` at XII: `[0,2,3,1,4,5,6,9,10,8,` **`7`** `,11]` (`vi = 7/12 = 58.33%`) | `know.O` at XII: `[0,2,3,1,4,5,6,9,10,8,11]` (**`7` lost!** `vi = 6/12 = 50.00%`) | Because XI is `O->R` (`digit 9`: Ogiva snoops on Roessler, `line 85`), Ogiva only learned about VIII (`7: B->I`) in the standard run **by stealing Roessler's bedroom curtain knowledge**! Darkening the bedroom at IX blinds *both* Roessler at IX and Ogiva at XI! |

*(Sensitivity check: setting `lightAt('bedroom', k) = 0` for **all** `k = 0..11` produces the exact same final `know` sets at `states[12]` on `1541585241617` as darkening `k = 8` alone, because VIII `B->I` had no third-party inhabitants or prior traces in the bedroom (`O` had moved to the cellar at VII `O->R`), and no deed after IX visits the bedroom!)*

### 5.2 Line-by-Line Audit of the `found` Epistemic Shortcut (`ledger.js` lines 84–95, 103–105 & `agents.js` line 40)

In `ledger.js` line 90:
```js
const found=[];if(light>=1)for(const tr of st.traces[site])for(const s2 of [e.A,e.V])if(st.alive[s2]&&!st.know[s2].includes(tr.k)){st.know[s2].push(tr.k);found.push({who:s2,k:tr.k,mat:tr.mat})}
```
Because `st.know[s2]` is a flat array of integer deed indices `0..11` with **no provenance tag**, pushing `tr.k` creates an **asymmetric half-shortcut** across the codebase:
1. **Full Culprit-and-Victim Omniscience Where `know` Is Queried Retroactively:**
   - `LEDGER.memories(L, who, k)` (`lines 103–105`) loops `for (const i of st.know[who]) { const e = L.ev[i]; ... }` — so finding a torn `curtain` (`mat:'curtain', k:7`) immediately hands Roessler `{k:7, deed:'assault', A:'B', V:'I', role:'witness', weight:0.35}` (she knows *Belindo* assaulted *Inigo*, not merely that a curtain was torn!).
   - `Snooping` (`line 85`) copies `st.know[e.V]` verbatim, propagating trace-derived omniscience to snoopers (`O` at XI).
   - `CROSSED.strands` (`line 62`) and `ATLAS.measure` (`line 18`) mark any `st.know[o].includes(k)` as third-party witness `'W'`.
2. **Silent Omission in Synchronous Per-Step Observers (`PLoT` & `Park` Stream):**
   - `ledger.js` line 95 (`for (const o of IDS) if (st.know[o].includes(e.k)) observe(st.belief[o], e, refused)`) and `agents.js` line 40 (`if (!st.know[s].includes(k)) continue`) check **only the current deed index `e.k` (`k`)**, never iterating over `found` (`tr.k`)!
   - Consequently, discovering an old trace (`tr.k < e.k`) **never updates** the finder's PLoT `belief` (`str`/`harm` about `L.ev[tr.k].A`) and **never writes** an observation into `mind.stream[s2]`! By contrast, co-present witnessing at line 89 (`e.k`) triggers *both* `PLoT` and `Park` updates immediately (which is why darkening IX leaves `STORY.score` unchanged at `0.596350` — since `I` never acts in X–XII — while shifting `CROSSED.audience` surprise from `10.034068` to `10.033446` via the 4-tenant house-mean belief in `AGENTS.utility` line 17!).

---

## 6. Competing Explanations & Boundary Conditions Audited

1. **Rival Hypothesis 1 — *"Is `1541585241617`'s `tied` flag and `VOID` discrepancy just an encoding bug between `R,B,I,O` and `R,O,I,B`?"***
   - **Refuted:** We verified the exact involution $\pi = [2,1,0,9,11,10,6,8,7,3,5,4]$. Under *both* encodings, Deed IV is physically `O->R`, Deed VII is `O->R`, and Deed IX is `R->B`. Conversely, if `20A929940A95` were misread directly as a `policies.html` (`R,O,I,B`) string without applying $\pi$, digit `9` at Slot IV would decode to `B->R` (*Belindo knifes Roessler*), violating `FILM` rule `r7` (`Belindo uses a knife`, dropping `FILM` weight to `0`). This confirms `1541585241617` was authored natively in `LEDGER` (`R,B,I,O`) coordinates.
2. **Rival Hypothesis 2 — *"Does `policies.html` simply model Calvino's story without `ledger.js`, rather than containing an unintended bug?"***
   - **Sustained as a Genuine Architectural Finding (Layered Modularity, Not a Coding Typo):** `policies.html` explicitly exposes slider `f` (*"Chance a knifing or strangling is fatal"*, default `1.00`, line 264) because its factored Group-A/B/C counter is intentionally order-free except for `GUN` before `TIE` (`line 170`). Lowering `f` in `policies.html` softens mortality *globally* across all knifings and stranglings, whereas `ledger.js` makes knifing mortality *state-contingent* on prior `'drowsy'` (`II`/`III`) while keeping strangling `100%` fatal on non-`B` victims. Thus no scalar setting of `f` in `policies.html` can ever match `ledger.js` (e.g., in `1541585241617`, IV `knifing` is `0%` fatal while XII `strangling` is `100%` fatal; across `FILM ∩ LEDGER`, `f=1` overcounts Widow-Life voids by `78,022,624,680` stories!).
3. **Rival Hypothesis 3 — *"Is `1541585241617` globally the highest-scoring story in `STORY.score`?"***
   - **Refuted:** `1541585241617` (`believ = 0.596350`) is a local MCTS rollout artifact whose prefix `I..VIII` had very high local motive scores (`0.85, 0.86, 0.80, 1.00, 1.00, 1.00, 0.95`) before colliding with the `tied` penalty at IX (`0.0306`). Within 1 Hamming step, `28` neighbors beat its `STORY.score` (peaking at `1541584246289`, `VII: B->O`, `believ = 0.791395`), and `numbers.html`'s MAP-Elites archive reaches `1975006913643` (`27A92999B923_12`, `believ = 0.923606`, `0` contradictions). The DH2027 paper must therefore call `1541585241617` **the curated default / screened cut** (linked as *"The most likely story"* on `whole-house.html`), never the global maximum of `STORY.score`.
