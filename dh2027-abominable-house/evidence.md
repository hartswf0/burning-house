# Master Multi-Beam Evidence Ledger, Deployment Freeze, & Re-Entry Dossier (`PAE-04`)

- **Maintained By:** `policy-sieve` (audited across Waves 1–4 by `verifier`)
- **Portfolio Scope (`beam_width = 3` + Poster/Demo + Interactive Inspector):**
  - **Beam 3 (Flagship Long Paper, `long-paper.md`):** *Reading Over the Machine's Shoulder: Editable Flour-Sack Cinema, Anticombinatorial Sieves, and the Limits of Cognitive Storytelling in Calvino's "Abominable House"* (`2,500–3,000w` CFP; *Anthology of Computers and the Humanities*)
  - **Beam 2 (High-Precision Short Paper, `paper.md`):** *The Widow's Policy and the Wrestler's Knife: Executable Constraint Entanglement in Calvino's "Abominable House"* (`1,000–1,250w` CFP)
  - **Beam 1 (Stagecraft & Trace-Relay Short Paper, `proposal.md`):** *The Flour Sack and the Sieve: Reading Calvino through an Editable Film* (`1,000–1,250w` CFP)
  - **Companion Exhibits:** `poster-demo.md` (`500–750w` CFP) & `side-panel-guide.html` (*Interactive Field Guide to the PAE-04 Film Bank Inspector*)

---

## 1. Corpus Freeze, Cryptographic Parity, & Verification Environment (13 November 2026)

- **Runtime:** `Node.js v23.6.0` (macOS; deterministic zero-network verification via `reproduce.cjs`, `check-pae04.cjs`, `reproduce-deed-iv.cjs`, and `working/check-all-manuscripts.cjs`).
- **Venue Contract (`manifest.md` §3):** ADHO Digital Humanities 2027 (University of Galway, 28 June – 3 July 2027), Theme: *Creativity*, Designation: **Digital Art(s) Track**, Deadline: **20 November 2026, 23:59 AoE** (**Open Peer Review** per `dh2027.adho.org/dh-2027-faq/`, permitting unredacted author metadata, live URLs, and self-citations; captions count toward word limits; table cells, references, and mandatory Generative AI Disclosure excluded).
- **Portfolio-Wide Citation Keys & Deployment Parity (`manifest.md` §§1–5):**
  - **DH2027 Verification Archive & Research Mirror (`Hartsoe 2026a`):** `https://github.com/hartswf0/burning-house` (`https://hartswf0.github.io/burning-house/`, commit `7d180ad6fb0d6e1924bdc232cab19d49a64ae159`, matching local `/Users/gaia/burning house/` byte-for-byte).
  - **Canonical PAE-04 Live Artwork Hub (`Hartsoe 2026b`):** `https://hartswf0.github.io/bolas/paeleo/abominable-house/` (`hartswf0/bolas`, pinned PR #14 merge commit `2f3a56e20b4ecfdaa5f7522d7741729cec9ac5ee`, live `main` HEAD `d57bb5972afc6c4bf82d156f58581501b6cb511d`).
  - **Companion Optical-Witness Study (`Hartsoe 2026c`):** *By What Light* (`Lab 7 · Film 29/32`, `2700-fa26`, commit `58d3c5808f1bcdd193a55ad776e55b05ce93f82d`, `https://hartswf0.github.io/2700-fa26/LAB%207%20-%20CLASSES/by-what-light/`, strictly firewalled external sibling study).
  - **Verified Byte-Identical Core (`50` `.js` modules + `policies.html` `//CORE`):** Every one of the **`50` `.js` modules** in `paeleo/abominable-house/live/` (`9` engine/scoring modules, `12` `deeds/*.js`, `12` `conseq/*.js`, `4` `memory/*.js`, `13` `trans/*.js`) and the executable actuarial slice `policies.html` `//CORE` (`lines 177–238`) are **100% byte-identical** across local workspace, `bolas` pin `2f3a56e20b4e`, `bolas` `main` `d57bb5972a`, live `bolas` Pages, and live `burning-house` Pages.
  - **URL Routing & HTML Wrapper Discipline:** `live/film.html` (`lines 682–685`) parses **`live/film.html?n=<addr>`** via `URLSearchParams(location.search)` (ignoring URL fragments, so `film.html?n=` is mandatory for deterministic deep links). `live/reorder.html` exists exclusively on `bolas` (`PR #17`), whereas `live/array.html` Views `5 ADDRESS` / `6 BEHAVIOUR` (`array.html#<addr>`) exist exclusively on `burning-house`. All paper claims anchor to the shared modules (`film.html`, `player.html`, `numbers.html`, `policies.html`).

### Pinned Cryptographic Digests (`SHA-256`)

| Module / Slice | Bytes | Verified `SHA-256` Digest |
| :--- | ---: | :--- |
| `live/ledger.js` | `12,149` | `af09d91bf71d124468d0f732f267854232a0341244f793d3f3bcdf66d07ade31` |
| `live/story.js` | `10,085` | `e340c0bbc83579baa632503fa0fb746122b920546ff59cbf8a9a94b9a4edc842` |
| `live/agents.js` | `8,710` | `8f476b139dc06b0d1e82659e6f9ea4bff60e0e6b0d56e1fb508a34307d285807` |
| `live/crossed.js` | `9,560` | `31d01cadb96f15d2b4e3edd775fdfa751c7e7cc7ba46e4af67c9351211795456` |
| `live/atlas.js` | `20,635` | `f06f388f47a70963fb35a8459838ca62930a9e0cda6a84773d88ccebb03ab528` |
| `live/atlasdata.js` | `1,064,461` | `126fdf51af242f997ba190da542c13d1e347e5695de1d8dd99ea3072f580fc37` |
| `live/kit.js` | `4,640` | `32485768b649cccea9d441d16762a50405f9120456762b46480ead04930dd4b5` |
| `live/deeds/04-knifing.js` | `30,246` | `bf164545932a5b375745014694b22fb89deefff21d7a60b52883f837156d902f` |
| `live/deeds/09-seduction.js` | `23,068` | `dbb99dd3785f89e781d783c83ce2b8f43b302e74292158732826bec04213f4f0` |
| `live/policies.html` (`//CORE`, `L177–238`) | `3,418` | `2684d528ff3ee1ee2984788c782ca4411dbc4f43664577808f15ab9e91d59c0f` |
| `live/policies.html` (`bolas` full HTML) | `22,150` | `bbabf6d05d285273bc7fbdddcff155d4f98b9b21f642725b26d0aec00f7aadad` |
| `live/policies.html` (`burning-house` full HTML) | `22,502` | `9f0cbd3960c7fcd544884c256e0c81cadc2d8332d240ea9351b081dc59910ee9` |
| `dh2027-abominable-house/reproduce.cjs` | `73,627` | `2a04da30c11c4451c220a3f67f6b22f0416bce93429c2279bb9e720327b6f1cf` |
| `dh2027-abominable-house/check-pae04.cjs` | `9,067` | `697923770252fa737919f2f8faf51f50527c7273886ae5a56dfe0148bf3e4ecc` |
| `dh2027-abominable-house/reproduce-deed-iv.cjs` | `3,171` | `24748ccaea5ca82967aefe7297f8419959057e12d653564629cfc7c60a5f0094` |

---

## 2. Four Non-Commuting Projections ($\Pi_1 \dots \Pi_4$) & Address Involution ($\pi$)

`PAE-04` maps every base-12 address $n \in \{0, \dots, 12^{12}-1\}$ through four formal projections whose deliberate failure to commute anchors all three paper beams (`exhibit/fig-four-projections.png`):

1. **$\Pi_1$ · Rendered Flour-Sack Stage (`deeds/*.js`, `conseq/*.js`, `memory/*.js`, `trans/*.js`, `kit.js`):** `144` playable ordered-pair shots composed from `96` role-parameterized single-sack configurations across `48` character-deed rigs, where `leverComposite()` consumes `5` of `#panel`'s `7` displayed Barthesian archetype levers (`loom`, `shrink`, `grey`, `halo`, `shadow`) during `deeds/*.js` (`weight` and `tempo` act in `memory`/`conseq`/`trans`), paired with WebAudio synthesis and `180` green scanlines (`rgba(120,220,150,.06)`) on `(impossible)` beats, while third-party room witnesses and trace discoveries live on the `1.8s` chapter card and `460px` DOM `#panel`.
2. **$\Pi_2$ · Physical & Epistemic House Ledger (`ledger.js`):** Tracks mortality (`alive`), rope lock (`tiedUntil = k + 3`), body marks (`body`), Knowles–Tenney room/light occupancy (`SITE`, `lightAt`), persistent room `traces`, and flat `know` arrays (`|LEDGER_OK| = 3,316,025,558,016`, `37.1914%` of $12^{12}$).
3. **$\Pi_3$ · Cognitive Storytelling & Watcher Stack (`story.js`, `agents.js`, `crossed.js`, `atlas.js`):** Computes geometric-mean modal believability (`STORY.score`, tier cutoffs `0.05 / 0.30 / 0.70 / 0.95`, plus UCT `STORY.mcts`), `PIE` proposal probabilities (`agents.js`, Hartsoe 2024 *Growing Entanglements*: `P` Practical [Obeyesekere] $\leftrightarrow$ Symbolic [Sahlins/Barthes], `I` Individual $\leftrightarrow$ Collective PLoT, `E` Entropy $\tau = 0.08 + 1.6E$ in $p_i \propto U_i^{1/\tau}$), Chandra et al. (2024) / Baker, Saxe, & Tenenbaum (2009) Bayesian watcher curves (`CROSSED.audience`: base-12 capped `surprise`, summed-KL `twist`, Shannon-entropy `suspense`, and `irony`), Park et al. (2023) `O/R/P` memory streams, Kurosawa (1982) `lies`, and *Castle* `strands` / `openings`.
4. **$\Pi_4$ · Anticombinatorial Actuarial Sieve (`policies.html`):** Prices Calvino's four boarding-house contracts (`[0] Inigo: fire`, `[1] Widow: life`, `[2] Ogiva: wigs`, `[3] Belindo: tour` narrow/broad) over $12^{12}$ under `9` graded rule weights (`|FILM| = 2,663,172,255,744`, `29.8692%` of $12^{12}$; `|FILM ∩ LEDGER_OK| = 1,105,927,357,284`, `12.4037%`).

- **Cast-Order Bijection ($\pi$):** `ledger.js` / `film.html` index `IDS = ['R','B','I','O']`, whereas `policies.html` indexes `TS = ['R','O','I','B']` (`B <-> O` swap), inducing the self-inverse digit involution $\pi = [2, 1, 0, 9, 11, 10, 6, 8, 7, 3, 5, 4]$.

---

## 3. Deterministic Reproduction Suite

```bash
# 1. Full master reproduction (read-only by default; pass --write-json working/replay-metrics.json to refresh JSON)
node dh2027-abominable-house/reproduce.cjs "paeleo/abominable-house/live"

# 2. Beam 1 focused Deed IX 12-branch sweep & 7-slot independent Widow Life cross-check
node dh2027-abominable-house/check-pae04.cjs "paeleo/abominable-house/live" > dh2027-abominable-house/proof-output.json

# 3. Beam 2 focused Deed IV controlled perpetrator flip (3399208098824 -> 3397918153736)
node dh2027-abominable-house/reproduce-deed-iv.cjs "paeleo/abominable-house/live" > dh2027-abominable-house/reentry-deed-iv-output.json

# 4. Programmatic portfolio gatekeeper (word-count windows, banned-string scan, CL-01..CL-14 DAG, PNG/SVG headers, HTML links)
node dh2027-abominable-house/working/check-all-manuscripts.cjs
```

### Canonical Specimen Films Across Beams 1–3 (`live/film.html?n=<addr>`)

| Specimen Role | `film.html?n=` Address (`base-12`) | `policies.html` Dual (`base-12`) | `impossible` | `STORY.believ` (`Strands`) | `WATCH` / `CUT` | `FILM` | `Widow: life` (`f=1, q=0`) |
| :--- | :--- | :--- | :---: | :---: | :---: | :---: | :--- |
| **Screened Cut (`IX: R->B`)** | **`1541585241617`** (`20A929940A95₁₂`) | **`150933512062`** (`0253033B253A₁₂`) | `1` (`IX: R tied`) | `0.596350` (`2/4`) | `222.3s` / `203.4s` | `1` | **VOID** *(False Void outside `LEDGER_OK`: `R` survives `IV`)* |
| **Deed `IX` Edit (`IX: O->I`)** | **`1541585260625`** (`20A92994BA95₁₂`) | **`150933515518`** (`0253033B453A₁₂`) | `0` | `0.788463` (`4/4`, `#1` `PIE`) | `224.8s` / `203.4s` | `1` | **VOID** *(False Void in `78.02B` `FILM ∩ LEDGER_OK`)* |
| **#1 `believ` Neighbor (`VII: B->O`)** | **`1541584246289`** (`20A929540A95₁₂`) | **`150935253886`** (`025303AB253A₁₂`) | `0` | `0.791395` (`3/4`) | `222.3s` / `203.4s` | `1` | **VOID** *(False Void in `78.02B` `FILM ∩ LEDGER_OK`)* |
| **Deed `IV` Void (`IV: O->R`)** | **`3399208098824`** (`46A957AB8548₁₂`) | **`8572068656491`** (`B653A8547AB7₁₂`) | `0` | `0.313095` (`3/4`) | `224.8s` / `203.8s` | `1` | **VOID (`$0`)** *(True Fatal `O->R`)* |
| **Deed `IV` Pays (`IV: I->R`)** | **`3397918153736`** (`46A657AB8548₁₂`) | **`8573358601579`** (`B656A8547AB7₁₂`) | `0` | `0.299436` (`2/4`) | `222.3s` / `203.8s` | `1` | **PAYS (`100%`)** *(True Fatal `I->R`)* |

---

## 4. Master Audited Claim Ledger (`CL-01` – `CL-14`)

Synchronized 1-for-1 with `dh2027-abominable-house/evidence.jsonl`:

| ID | Beams | Type | Status | Verified Statement & Exact Numbers | Primary Locators & Verification Command |
| :--- | :---: | :---: | :---: | :--- | :--- |
| **`CL-01`** | `1, 2, 3, P` | `STRUCTURAL` | `reproduced` | Fixing Tim Parks's (1995, Cape 156 [Pantheon 176]) printed English copybook order (`I–XII`, alphabetical from `Blackmail` to `Strangling` save for Parks's accidental inversion leaving `VI` *Threatening with a gun* and `VII` *Tying and gagging* ahead of `VIII` *Rape*, while keeping `IV` *Knifing* alphabetically ahead of `XII` *Strangling*) collapses $12^{12} \times 12! = 4{,}270{,}826{,}380{,}475{,}341{,}209{,}600$ to $12^{12} = 8{,}916{,}100{,}448{,}256$ base-12 castings, resolving the 4-witness print stemma (`8,874,296,672,256 = 12^6(12^6-14,000)` manual multiplication slip in Calvino 1973 / Parks 1995 / Braffort 1997; `8,874,296,662,256` in *Atlas* 1981: 320 / Motte 2003: 184; `874,296,672,256` on Wikipedia). | `live/ledger.js:3-4`; `live/numbers.html:72-74,165`; `working/literary.md` · `node dh2027-abominable-house/reproduce.cjs` |
| **`CL-02`** | `1, 2, 3, P` | `STRUCTURAL` | `reproduced` | All `50` PAE-04 `.js` modules and `policies.html` `//CORE` (`SHA-256: 2684d528...`) serve live with byte-identical parity across `burning-house` (`Hartsoe 2026a`, `7d180ad6fb`) and `bolas` (`Hartsoe 2026b`, `2f3a56e20b4e` / `d57bb5972a`), composing `144` ordered-pair shots from `96` role-parameterized single-sack configurations across `48` character-deed rigs (`17` independent critic rounds) and applying `5` of `7` archetype levers in `leverComposite()` during `deeds/*.js`. | `manifest.md`; `live/film.html:497-504`; `live/player.html`; `live/policies.html:177-238` · `node dh2027-abominable-house/reproduce.cjs` |
| **`CL-03`** | `1, 3, P, G` | `MEASURED` | `reproduced` | Screened cut `live/film.html?n=1541585241617` (`20A929940A95₁₂`; dual `150933512062`) binds Widow Roessler at `VII` (`O->R`, `tiedUntil.R = 9`) and casts `R->B` at `IX`, raising `{k:8, who:'R', why:'tied'}` (`180` green scanlines; Fire card `film.html:587` prints `"a dead sack acted"`), scoring `STORY.believ = 0.596350` (`2/4` strands), and voiding `Widow: life` at `IV` even though unweakened `R` survives `IV` in `ledger.js`. | `index.html:135`; `live/ledger.js:70-79`; `live/film.html:511,587,682-685` · `node dh2027-abominable-house/check-pae04.cjs` |
| **`CL-04`** | `1, 3, P, G` | `MEASURED` | `reproduced` | Across all `12` Deed `IX` branches (`3` `R->*` tied at `0.133%` total `T ZERO` weight; `0.057%` on `R->B`) and all `132` Hamming-1 neighbors of `1541585241617`, exactly `15/132` clear `impossible` (`6` at `VII`, `9` at `IX`, all keeping `FILM = 1`; `108` keep `1`; `9` worsen to `2` or `5`), splitting `#1` `believ` (`1541584246289`, `VII: B->O`, `0.791395`, `3/4` strands) from `#1` `PIE` (`live/film.html?n=1541585260625`, `IX: O->I`, `0.160804`, `believ = 0.788463`, `22.992%` raw `T ZERO` / `23.023%` analytical untied renormalization, `4/4` strands), with `0/132` both clearing `tied` and flipping `Widow: life`. | `live/agents.js:6,17,33,58`; `working/replay.md`; `reproduce.cjs` · `node dh2027-abominable-house/reproduce.cjs` |
| **`CL-05`** | `1, 3, G` | `MEASURED` | `reproduced` | Recasting `IX` from `R->B` (`1541585241617`) to `O->I` (`1541585260625`) under the hanging lamp and `6` concentric rotating Whitney harmonic phase-rings preserves the reduced eight-lobed `4:3` polar rose (`gcd(8,6)=2`) while shifting WebAudio unison up one octave as the victim's pitch slides onto the doer's root (`Belindo` `330->440 Hz` `A4` onto `Roessler`; `Inigo` `660->880 Hz` `A5` onto `Ogiva`), clears `180` green scanlines, swaps bedroom witness (`I -> B`) and `VIII` `curtain` finder (`R -> O`), shifts `O`'s knowledge of `VIII, IX` from `XI` to `IX`, and inserts a `2.5s` `memory O` beat at `X` (`WATCH` `222.3s -> 224.8s`; `FAST` `174.3s -> 176.8s`; `CUT` `203.4s`). | `live/deeds/09-seduction.js:230-239,296-309,341-387`; `exhibit/fig1-*.png` · `node dh2027-abominable-house/check-pae04.cjs` |
| **`CL-06`** | `1, 2, 3, G` | `MEASURED` | `reproduced` | Recasting Deed `IV` (*Knifing*) from `O->R` (`live/film.html?n=3399208098824`, dual `8572068656491`) to `I->R` (`3397918153736`, dual `8573358601579`) after `II: I->R` drugging keeps `alive.R = false` at `k=3`, `impossible = []`, and `FILM = 1` invariant while flipping `Widow: life` from `VOID` (`$0`) to `PAYS` (`100%`), swapping Foldès `stiletto` + `'erase'` for curved `ear` blade + `'flee'`, dropping `#panel` witness (`['I'] -> []`) and `O`'s `cup` trace (`WATCH` `224.8s -> 222.3s`), lowering `believ` (`0.313095 -> 0.299436`), and shifting `Inigo`'s Kurosawa lie break (`k=11 -> k=3`). | `live/deeds/04-knifing.js`; `exhibit/deed-iv-*.png`; `reproduce-deed-iv.cjs` · `node dh2027-abominable-house/reproduce-deed-iv.cjs` |
| **`CL-07`** | `1, 2, 3, P` | `MEASURED` | `reproduced` | Under `policies.html`'s authored 5-rule `FILM` preset (`[0,0,1,1,1,0,1,0,0]`), subgroup factorization reduces $12^{12}$ to $Z(\text{FILM}) = 63 \times 117 \times 1{,}452 \times 12^5 = 2{,}663{,}172{,}255{,}744$ (`11,011/36,864 = 29.8692%`), graded `WIDE` yields exact rational `10,234,807,000,704 / 5 = 2,046,961,400,140.8` (`36,561,239/159,252,480 = 22.9580%`; IEEE-754 rounds to `...140`), and all `9` hard exclusions leave `1,699,032,360,960` (`126,445/663,552 = 19.0558%`). | `live/policies.html:177-238`; `working/policy.md`; `working/policy-ablations.json` · `node dh2027-abominable-house/reproduce.cjs` |
| **`CL-08`** | `1, 2, 3, P` | `MEASURED` | `reproduced` | At `f=1, q=0`, `Widow: life` pays `121/144` (`84.0278%`) unconstrained, `22/27` (`81.4815%`) under `w[7]=0`, `64/81` (`79.0123%`) under `w[7]=w[0]=0` (invariant under `w[1]` and `w[5]`), and `50/63` (`79.3651%`, `2,113,628,774,400 / 2,663,172,255,744`) under `FILM` (`Belindo: tour` broad `14,641/20,736 -> 605/864`, narrow `11/12`; `Inigo: fire` & `Ogiva: wigs` `3/4` on 4-tenant arson prior or `4/5` on 5-way prior). Waldemar's `w[8]=0` lowers `Widow: life` alone (`121/144 -> 5/6 = -1/144`) yet reverses sign inside Rules 1–4 (`64/81 -> 50/63 = +2/567 = +0.3527 pp`). | `live/policies.html:177-249`; `working/policy.md`; `exhibit/fig-policies-sieve.png` · `node dh2027-abominable-house/check-pae04.cjs` |
| **`CL-09`** | `1, 2, 3, P` | `MEASURED` | `reproduced` | Exact 28-state DP over `ledger.js` (`impossible.length === 0`, where only `Ogiva` dies at `III Incitement` across `27` openings with despair `1.522 > 1.5` vs. max `R: 1.466, B: 1.086, I: 0.758`, and early `IV` deaths incur a `324:1` continuation penalty) yields `|LEDGER_OK| = 3,316,025,558,016` (`54,841/147,456 = 37.1914%`), lifting `Widow: life` to `46,799/54,841` (`85.3358%` syntactic; `50,264/54,841 = 91.6541%` actual mortality); across `|FILM ∩ LEDGER_OK| = 1,105,927,357,284` (`12.4037%`), `201,336,443,748` syntactic voids exceed `123,313,819,068` fatal `O->R` stories by **`78,022,624,680` false voids** (`81.7948%` vs. `88.8497%`). | `live/ledger.js:68-80`; `live/numbers.html:74`; `working/policy.md`; `exhibit/fig-four-projections.png` · `node dh2027-abominable-house/reproduce.cjs` |
| **`CL-10`** | `3, G` | `MEASURED` | `reproduced` | `ledger.js:90` (`found`) appends discovered `tr.k` directly to flat `st.know[person]` (feeding `memories`, `XI Snooping`, `strands`, and `ATLAS`) while skipping synchronous `PLoT` (`L95`) and `Park` stream (`agents.js:40`) updates: on `1541585241617`, `Roessler`'s `IX` discovery of `VIII`'s `curtain` cascades into `Ogiva` at `XI Snooping` (`O->R`, `11/12` deeds known), and on `3399208098824`, `Ogiva`'s `IV` discovery of `II`'s `cup` inserts a `+2.5s` `memory O` beat before `VIII` without updating `belief` or `stream`. | `live/ledger.js:85-95`; `live/agents.js:40`; `working/replay.md` · `node dh2027-abominable-house/reproduce.cjs` |
| **`CL-11`** | `3, G` | `MEASURED` | `reproduced` | `CROSSED.openings({P:0.5, I:0.5, E:0.4})` partitions all `1,728` 3-deed prefixes (`0` rejected) into `589` `signature()` houses (`237` singletons, `352` multi-path up to size `14`), and **`325 / 352` (`92.3295%`)** multi-path houses diverge into distinct greedy continuations across Deeds `IV–XII` because `signature()` omits `know`, `loc`, `traces`, `mind`, `belief`, and `stream`. | `live/crossed.js:71-85`; `working/replay.md` · `node dh2027-abominable-house/reproduce.cjs` |
| **`CL-12`** | `3, G` | `MEASURED` | `reproduced` | Across `1,000,000` first-ledger runs in `numbers.html` (`333,334` Practical, `333,333` Hybrid, `333,333` Symbolic), shifting `PIE` from `Practical` to `Symbolic` (`BRUTE`) drives `Belindo`'s knifing share `0.073 -> 0.386` and drugging `0.068 -> 0.427` (tying `0.701 -> 0.359`, strangling `0.647 -> 0.322`), violating the wrestler exclusion; in `atlasdata.js` (`6,030` room-and-light stories; `MAP-Elites` `91/125` *Six Memos* cells, champion `1975006913643` at `believ = 0.9236`), agent visibility is `63.8%–64.7%`. | `live/numbers.html:165`; `live/atlasdata.js`; `CLAIMS.md` (`C10`) · `node dh2027-abominable-house/reproduce.cjs` |
| **`CL-13`** | `1, 2, 3, G` | `INSPECTED` | `reproduced` | In both micro-edit pairs (`1541585241617 -> 1541585260625` and `3399208098824 -> 3397918153736`), `deeds/*.js` stages strictly two-character (`A, V`) Canvas motion (`conseq/04-knifing.js` summons `Belindo` at the doorway in both Deed `IV` takes without updating `know.B`), placing third-party witnesses and trace discoveries on the `1.8s` chapter card and right-hand DOM `#panel`. | `live/deeds/04-knifing.js`; `live/conseq/04-knifing.js:28-32`; `working/cinema.md` · `node dh2027-abominable-house/reproduce.cjs` |
| **`CL-14`** | `1, 2, 3, P` | `BOUNDARY` | `open_boundary` | **Counterexamples & Scope Firewall:** Neither `STORY.score`, `CROSSED.audience`, nor `VTX-0.1` (`0` collected ballots; `CLAIMS.md` `C13`) measures human comprehension without captions; `1541585241617`'s MP4 ranking seed is unlogged; physical sight-checks of 1973 Italian *Playboy* and 1995 Pantheon typography remain open (`C14`); `ledger.js` and `policies.html` are explicit authored operationalizations; and companion study *By What Light* (`Hartsoe 2026c`, `hartswf0/2700-fa26`) is strictly firewalled. | `CLAIMS.md` (`C09, C13, C14`); `manifest.md`; `working/wave1-audit.md` · `node dh2027-abominable-house/working/check-all-manuscripts.cjs` |

---

## 5. Re-Entry Seeds & Future Verification Hooks

1. **Seed A · Empirical Caption-Free Spectator Protocol (`CLAIMS.md` `C13`):** Collect unbriefed human viewer ballots testing whether flour-sack silhouettes, `5`-lever posture shifts, and `180` green scanlines communicate role, restraint, and contradiction without intertitle cards or `#panel` text.
2. **Seed B · Variable-Chronology Permutations (`live/reorder.html` on `bolas`):** Extend the fixed-Parks $12^{12}$ Vitality/Policy intersection (`1,105,927,357,284`) to sample across Calvino's $12!$ chronological permutations—specifically quantifying regimes where `Strangling` precedes `Knifing` as a post-mortem staged suicide.
3. **Seed C · Sibling Architectural-Lighting Firewall (*By What Light*, `Hartsoe 2026c`, `hartswf0/2700-fa26`):** Maintained strictly as a separate companion project (`ESSAY-TRACES/DH2027_Abominable_House.pdf`) with zero engine or prose overlap inside the `PAE-04` DH2027 portfolio.
