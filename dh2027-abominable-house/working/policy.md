# Actuarial & Combinatorial Sieve Analysis (`PAE-04`: *The Burning of the Abominable House*)

**Specialist:** `policy-sieve` (Wave 1 Actuarial & Combinatorial Sieve Analyst)  
**Companion Machine-Readable Dataset:** `/Users/gaia/burning house/dh2027-abominable-house/working/policy-ablations.json`  
**Runtime Verified:** Node `v23.6.0` (exact `BigInt` rational arithmetic + dynamic programming cross-checked against native VM execution of `policies.html` and `ledger.js`; zero floating-point discrepancies $> 10^{-12}$ on probabilities).

---

## 1. Corpus Pin, Cast-Index Bijection, and Forensic Implementation Notes

### 1.1 Pinned Local File Hashes (`SHA-256`)

| File | SHA-256 | Role in Analysis |
| :--- | :--- | :--- |
| `paeleo/abominable-house/live/policies.html` | `9f0cbd3960c7fcd544884c256e0c81cadc2d8332d240ea9351b081dc59910ee9` | 4-group factored policy counter (`//CORE`), 9 rule weights `w[0..8]`, `FILM` & `WIDE` presets, 4 policies `payouts[0..3]` |
| `paeleo/abominable-house/live/ledger.js` | `af09d91bf71d124468d0f732f267854232a0341244f793d3f3bcdf66d07ade31` | Sequential 12-deed physical, room/light/trace, mortality, and restraint (`impossible`) state machine |
| `paeleo/abominable-house/live/numbers.html` | `61c93c6b77322fb989c6d17767bcad7d7cf37b983c3c6253aecef5238ecb762e` | Sequential 5-rule sieve (`D.rules`) and `LEDGER` consistency summary (`3,316,025,558,016`) |
| `paeleo/abominable-house/live/story.js` | `e340c0bbc83579baa632503fa0fb746122b920546ff59cbf8a9a94b9a4edc842` | Soft believability scorer (`STORY.score`) cross-checked on named Film Bank exhibits |
| `paeleo/abominable-house/whole-house.html` | `cfdcf0fc0a0e9afe0cb7d24fcb2ae27c0fb58f1716669032c394902ce0d44ae7` | Project-wide architecture & side-by-side rule-set inventory |

### 1.2 Cast-Order & Ordered-Pair Bijection (`policies.html` vs. `ledger.js` / Film Bank)

`policies.html` orders the four tenants `TS = ['R','O','I','B']` (`0: Widow Roessler, 1: Ogiva, 2: Inigo, 3: Belindo Kid`), whereas `ledger.js`, `film.html`, `player.html`, and `array.html` order them `IDS = ['R','B','I','O']`. Consequently, base-12 Film Bank digits and `policies.html` pair indices differ by a non-trivial permutation (only `RI = 1`, `IR = 6`, and `IO` / `IB` swap):

| Ordered Pair (`A -> V`) | Code | Film/Deed Bank Digit (`ledger.js` `0..11` / base-12) | `policies.html` Pair Index (`0..11`) | Contractual Role in `policies.html` |
| :--- | :---: | :---: | :---: | :--- |
| Roessler $\to$ Belindo | `RB` | `0` (`0`) | `2` (`WB`) | Voids Belindo Tour (`INC`; plus `SLA`, `BLK`, `DRG` if `broad=true`) |
| Roessler $\to$ Inigo | `RI` | `1` (`1`) | `1` | — |
| Roessler $\to$ Ogiva | `RO` | `2` (`2`) | `0` | — |
| Belindo $\to$ Roessler | `BR` | `3` (`3`) | `9` | Excluded at `KNF` by `w[7]=0` |
| Belindo $\to$ Inigo | `BI` | `4` (`4`) | `11` | Excluded at `KNF` by `w[7]=0` |
| Belindo $\to$ Ogiva | `BO` | `5` (`5`) | `10` | Excluded at `KNF` by `w[7]=0` |
| Inigo $\to$ Roessler | `IR` | `6` (`6`) | `6` | Non-voiding Deed `IV` substitute in `3397918153736` |
| Inigo $\to$ Belindo | `IB` | `7` (`7`) | `8` | Excluded at `STR` by `w[0]=0` |
| Inigo $\to$ Ogiva | `IO` | `8` (`8`) | `7` | — |
| Ogiva $\to$ Roessler | `OR` | `9` (`9`) | `3` (`OW`) | **Voids Widow Life** (`KNF` or `STR`, scaled by fatality `f`) |
| Ogiva $\to$ Belindo | `OB` | `10` (`A`) | `5` | Excluded at `STR` by `w[0]=0` |
| Ogiva $\to$ Inigo | `OI` | `11` (`B`) | `4` | Deed `IX` tie-breaking edit in `1541585260625` |

### 1.3 Two Forensic Implementation Findings in `policies.html`

1. **Stateful Arson-Prior Mutation Across UI Preset Buttons (`75.0%` vs. `80.0%`):**
   - On initial page load (`policies.html` line 252), state initializes to `st = { w: [0,0,1,1,1,0,1,0,0], f: 1, ars: [1,1,1,1,1], q: 0, broad: false }`, giving **five** equal arsonist weights (including Skiller `ars[4] = 1`), so Inigo Fire (`[0]`) and Ogiva Wigs (`[2]`) each display **`4/5 = 80.0%`**.
   - Clicking `#preBase` (*"No rules (baseline)"*, line 273) sets `st.w = [1..1]` **and** mutates `st.ars = [1,1,1,1,0]` (zeroing Skiller's arson weight), so Fire and Wigs drop to **`3/4 = 75.0%`**.
   - Clicking `#preNarr` (*"The film's five rules"*, line 271) or `#preWide` (*"The story's wider rules"*, line 272) thereafter mutates **only** `st.w`, retaining whichever `st.ars` vector was active prior to the click (`80.0%` on fresh load vs. `75.0%` after visiting Baseline; cf. `whole-house.html` lines 193, 195: *"75.0% · 80.0% with Skiller"*). All tables below and `policy-ablations.json` report **both** `ars = [1,1,1,1,0]` (4-tenant prior) and `ars = [1,1,1,1,1]` (5-way prior with Skiller).
2. **IEEE-754 Summation Rounding Drift on `WIDE` (`...140` vs. Exact `...141`):**
   - For `#preWide` (`WIDE = [0, 0, 0.2, 0, 0.2, 0, 0.1, 0, 0.5] = [0, 0, 1/5, 0, 1/5, 0, 1/10, 0, 1/2]`), exact `BigInt` rational enumeration yields:
     $$Z(\text{WIDE}) = \frac{10,234,807,000,704}{5} = 2,046,961,400,140.8 \quad (\text{nearest integer: } 2,046,961,400,141).$$
   - Because `0.2` and `0.1` are non-terminating binary floats and `compute()` accumulates `ZA` sequentially across $12^5 = 248,832$ loop iterations, `policies.html` computes `r.Z = 2046961400140.4253` (drift $-0.3747$ across the `.5` midpoint), causing `Math.round(r.Z)` on line 304 to render **`2,046,961,400,140`**. All normalized policy shares on `WIDE` remain accurate to $< 2 \times 10^{-16}$.

---

## 2. Named Presets & Sequential Sieve (`f = 1, q = 0`)

### 2.1 All Named Presets Across All Four Policies

| Preset (`w[0..8]`) | Exact Weighted Count `Z` (and Share of $12^{12}$) | `[0]` Inigo: Fire (`4-ten` / `5-way`) | `[1]` Widow: Life (Exact Fraction & `%`) | `[2]` Ogiva: Wigs (`4-ten` / `5-way`) | `[3]` Belindo: Tour (`broad=false`) | `[3]` Belindo: Tour (`broad=true`) | 4-Policy Liability Sum (`4-ten, narrow` / `broad`) |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Baseline (`#preBase`)** `[1,1,1,1,1,1,1,1,1]` | `8,916,100,448,256` (`1/1` = `100.0000%`) | `3/4` (`75.0%`) / `4/5` (`80.0%`) | **`121/144`** (`84.0278%`) `7,492,001,071,104` | `3/4` (`75.0%`) / `4/5` (`80.0%`) | **`11/12`** (`91.6667%`) `8,173,092,077,568` | **`14641/20736`** (`70.6067%`) `6,295,361,998,848` | `469/144` (`3.2569`) / `63169/20736` (`3.0463`) |
| **Film's 5 Rules (`#preNarr`, `FILM`)** `[0,0,1,1,1,0,1,0,0]` | `2,663,172,255,744` (`11011/36864` = `29.8692%`) | `3/4` (`75.0%`) / `4/5` (`80.0%`) | **`50/63`** (`79.3651%`) `2,113,628,774,400` | `3/4` (`75.0%`) / `4/5` (`80.0%`) | **`11/12`** (`91.6667%`) `2,441,241,234,432` | **`605/864`** (`70.0231%`) `1,864,836,419,328` | `809/252` (`3.2103`) / `18107/6048` (`2.9939`) |
| **Story's Wider Rules (`#preWide`, `WIDE`)** `[0,0,.2,0,.2,0,.1,0,.5]` | `10234807000704/5` = `2,046,961,400,140.8` (`36561239/159252480` = `22.9580%`) | `3/4` (`75.0%`) / `4/5` (`80.0%`) | **`125399/158475`** (`79.1286%`) | `3/4` (`75.0%`) / `4/5` (`80.0%`) | **`5795/6339`** (`91.4182%`) | **`318725/456408`** (`69.8334%`) | `1015973/316950` (`3.2055`) / `34112153/11410200` (`2.9896`) |
| **All 9 Hard Rules (`all 0s`)** `[0,0,0,0,0,0,0,0,0]` | `1,699,032,360,960` (`126445/663552` = `19.0558%`) | `3/4` (`75.0%`) / `4/5` (`80.0%`) | **`271/342`** (`79.2398%`) `1,346,308,654,080` | `3/4` (`75.0%`) / `4/5` (`80.0%`) | **`11/12`** (`91.6667%`) `1,557,446,330,880` | **`605/864`** (`70.0231%`) `1,189,715,999,280` | `2195/684` (`3.2091`) / `49127/16416` (`2.9926`) |

### 2.2 Sequential 5-Rule Sieve Progression (`numbers.html` Order)

In `numbers.html` (`D.rules`), the five `FILM` rules are applied sequentially in the order `w[7] -> w[0] -> w[1] -> w[5] -> w[8]`:

| Step | Rule Added (`w[i] = 0`) | Surviving Stories `Z` | Stories Removed at Step | Share of $12^{12}$ | `[1]` Widow Life (`f=1, q=0`) | `[3]` Tour (`narrow` / `broad`) |
| :---: | :--- | ---: | ---: | :---: | :---: | :---: |
| `0` | *(Unfiltered $12^{12}$)* | `8,916,100,448,256` | — | `1/1` (`100.0000%`) | `121/144` (`84.0278%`) | `11/12` / `14641/20736` (`70.6067%`) |
| `1` | `+ w[7]`: Belindo does not use a knife | `6,687,075,336,192` | `-2,229,025,112,064` | `3/4` (`75.0000%`) | `22/27` (`81.4815%`) | `11/12` / `14641/20736` (`70.6067%`) |
| `2` | `+ w[0]`: Nobody strangles Belindo | `5,015,306,502,144` | `-1,671,768,834,048` | `9/16` (`56.2500%`) | `64/81` (`79.0123%`) | `11/12` / `14641/20736` (`70.6067%`) |
| `3` | `+ w[1]`: Belindo tied only after gun on him | `4,074,936,532,992` | `-940,369,969,152` | `117/256` (`45.7031%`) | `64/81` (`79.0123%`) | `11/12` / `14641/20736` (`70.6067%`) |
| `4` | `+ w[5]`: No blackmail/snooping by slanderer on victim | `3,424,078,614,528` | `-650,857,918,464` | `1573/4096` (`38.4033%`) | `64/81` (`79.0123%`) | `11/12` / `605/864` (`70.0231%`) |
| `5` | `+ w[8]`: Nobody strangled was also knifed (`FILM`) | `2,663,172,255,744` | `-760,906,358,784` | `11011/36864` (`29.8692%`) | **`50/63` (`79.3651%`)** | `11/12` / `605/864` (`70.0231%`) |

---

## 3. Complete 1-Rule Ablations (`w[0..8]`) & All $2^5 = 32$ `FILM` Subsets

### 3.1 Leave-One-In Ablations from Baseline (`w[i] = 0`, all other $w_j = 1$)

*(Inigo Fire `[0]` and Ogiva Wigs `[2]` remain invariant at `3/4 = 75.0%` (`ars=[1,1,1,1,0]`) or `4/5 = 80.0%` (`ars=[1,1,1,1,1]`) across all deed-rule vectors `w`.)*

| Rule | UI Description (`policies.html`) | Clique | In `FILM`? | Admissible `Z` | Share of $12^{12}$ | `[1]` Widow Life (`Δ` vs. `121/144`) | `[3]` Tour Narrow | `[3]` Tour Broad (`Δ` vs. `14641/20736`) |
| :---: | :--- | :---: | :---: | ---: | :---: | :---: | :---: | :---: |
| `w[0]` | Belindo is strangled | `A` | Yes | `6,687,075,336,192` | `3/4` (`75.00%`) | **`22/27`** (`81.4815%`, `-2.5463 pp`) | `11/12` | `14641/20736` (`0`) |
| `w[1]` | Belindo tied with no gun threat on him | `A` | Yes | `7,244,331,614,208` | `13/16` (`81.25%`) | `121/144` (`84.0278%`, `0`) | `11/12` | `14641/20736` (`0`) |
| `w[2]` | Gun threat on pair already knifed/strangled | `A` | No | `7,492,001,071,104` | `121/144` (`84.03%`) | **`37/44`** (`84.0909%`, **`+0.0631 pp`**) | `11/12` | `14641/20736` (`0`) |
| `w[3]` | Seduction and assault by the same pair | `B` | No | `8,173,092,077,568` | `11/12` (`91.67%`) | `121/144` (`84.0278%`, `0`) | `11/12` | `14641/20736` (`0`) |
| `w[4]` | Prostitution after seduction/assault, same pair | `B` | No | `7,492,001,071,104` | `121/144` (`84.03%`) | `121/144` (`84.0278%`, `0`) | `11/12` | `14641/20736` (`0`) |
| `w[5]` | Slanderer also snoops/blackmails same person | `C` | Yes | `7,492,001,071,104` | `121/144` (`84.03%`) | `121/144` (`84.0278%`, `0`) | `11/12` | **`605/864`** (`70.0231%`, `-0.5835 pp`) |
| `w[6]` | One victim knifed, strangled and incited | `A` | No | `8,358,844,170,240` | `15/16` (`93.75%`) | **`151/180`** (`83.8889%`, `-0.1389 pp`) | `11/12` | `14641/20736` (`0`) |
| `w[7]` | Belindo uses a knife | `A` | Yes | `6,687,075,336,192` | `3/4` (`75.00%`) | **`22/27`** (`81.4815%`, `-2.5463 pp`) | `11/12` | `14641/20736` (`0`) |
| `w[8]` | One victim both strangled and knifed | `A` | Yes | `6,687,075,336,192` | `3/4` (`75.00%`) | **`5/6`** (`83.3333%`, `-0.6944 pp`) | `11/12` | `14641/20736` (`0`) |

### 3.2 Single-Rule Toggle Ablations Around `FILM` (`w[i] = 1 - FILM[i]`) & Leave-One-Out from `all 0s`

Toggling each $i \in \{0..8\}$ from `FILM` tests **leave-one-out** on the 5 active `FILM` rules ($0 \to 1$) and **add-one-in** on the 4 inactive rules ($1 \to 0$), which is the exact operation `policies.html` lines 298–299 runs to draw the black sensitivity brackets (`[64/81, 22/27]` on Widow Life; `[605/864, 14641/20736]` on Broad Tour):

| Rule | Toggle Around `FILM` (`[0,0,1,1,1,0,1,0,0]`) | `Z` (Toggle from `FILM`) | `[1]` Widow Life (`Δ` vs. `50/63`) | `[3]` Tour (`narrow` / `broad`) | Leave-One-Out from `all 0s` (`Z` / Widow / TourN) |
| :---: | :--- | ---: | :---: | :---: | :--- |
| `w[0]` | **Drop `w[0]`** (`0 -> 1`) | `3,424,078,614,528` (`1573/4096`) | **`65/81`** (`80.2469%`, `+0.8818 pp`) | `11/12` / `605/864` | `2,175,953,725,440` / `117/146` (`80.1370%`) / `11/12` |
| `w[1]` | **Drop `w[1]`** (`0 -> 1`) | `3,277,750,468,608` (`847/2304`) | `50/63` (`79.3651%`, `0`) | `11/12` / `605/864` | `2,086,530,969,600` / `50/63` (`79.3651%`) / `11/12` |
| `w[2]` | Add `w[2]` (`1 -> 0`) | `2,224,187,817,984` (`2299/9216`) | **`271/342`** (`79.2398%`, `-0.1253 pp`) | `11/12` / `605/864` | `2,034,367,695,360` / `50/63` (`79.3651%`) / `11/12` |
| `w[3]` | Add `w[3]` (`1 -> 0`) | `2,441,241,234,432` (`121121/442368`) | `50/63` (`79.3651%`, `0`) | `11/12` / `605/864` | `1,868,935,597,056` / `271/342` (`79.2398%`) / `11/12` |
| `w[4]` | Add `w[4]` (`1 -> 0`) | `2,237,804,464,896` (`1332331/5308416`) | `50/63` (`79.3651%`, `0`) | `11/12` / `605/864` | `2,038,838,833,152` / `271/342` (`79.2398%`) / `11/12` |
| `w[5]` | **Drop `w[5]`** (`0 -> 1`) | `3,169,395,081,216` (`91/256`) | `50/63` (`79.3651%`, `0`) | `11/12` / **`14641/20736`** | `2,021,988,925,440` / `271/342` (`79.2398%`) / `11/12` |
| `w[6]` | Add `w[6]` (`1 -> 0`, subsumed by `w[8]=0`) | `2,663,172,255,744` (`11011/36864`) | `50/63` (`79.3651%`, `0`) | `11/12` / `605/864` | `1,699,032,360,960` / `271/342` (`79.2398%`) / `11/12` |
| `w[7]` | **Drop `w[7]`** (`0 -> 1`) *(upper bracket)* | `3,424,078,614,528` (`1573/4096`) | **`22/27`** (`81.4815%`, `+2.1164 pp`) | `11/12` / `605/864` | `2,190,857,518,080` / `359/441` (`81.4059%`) / `11/12` |
| `w[8]` | **Drop `w[8]`** (`0 -> 1`) *(lower bracket)* | `3,424,078,614,528` (`1573/4096`) | **`64/81`** (`79.0123%`, **`-0.3527 pp`**) | `11/12` / `605/864` | `2,079,079,073,280` / `2645/3348` (`79.0024%`) / **`763/837`** |

> **Perpetrator–Victim Duality Breaking (`65/81` vs. `66/81 = 22/27`):** Alone, `w[0]=0` (*Belindo not strangled*, a **victim** restriction) and `w[7]=0` (*Belindo does not knife*, a **perpetrator** restriction) are perfectly dual (`Z = 3/4`, Widow Life `= 22/27`). Dropping either one from `FILM` leaves the exact same scenario count `Z = 3,424,078,614,528` ($Z_{KS} = 81$), yet **different Widow payouts** (`65/81` when dropping `w[0]` vs. `66/81 = 22/27` when dropping `w[7]`). Because `w[8]=0` (`VIC[k] != VIC[s]`) couples **victims** rather than perpetrators, keeping `w[7]=0` (`PER[k] != B`) skews `KNF` victims toward Belindo (`3/9` on `B`, `2/9` each on `R, O, I`), leaving `s = OW` (`VIC[s] = R`) $9 - 2 = 7$ non-colliding `KNF` choices plus $9$ `STR` choices when `k = OW` ($16/81$ void $\implies 65/81$ pay). Keeping `w[0]=0` (`VIC[s] != B`) keeps `STR` symmetric over `{R, O, I}` (`3/9` each), giving $9 + 6 = 15/81$ void $\implies 66/81 = 22/27$ pay.

### 3.3 Complete Enumeration of All $2^5 = 32$ Binary Subsets of `FILM` (`{w[0], w[1], w[5], w[7], w[8]}`)

With $w_2 = w_3 = w_4 = w_6 = 1$, every subset factors cleanly as $Z = Z_{KS}(w_0, w_7, w_8) \times Z_{GT}(w_1) \times Z_C(w_5) \times 12^5$ (where $12^5 = 248,832$, Narrow Tour is identically `11/12`, and Fire/Wigs equal `3/4` under 4-tenant arson or `4/5` with Skiller):

| ID | Mask (`w8 w7 w5 w1 w0`) | Active Rules (`= 0`) | Admissible Scenarios `Z` | Share of $12^{12}$ | Factored Cliques `Z_KS × Z_GT × Z_C` | `[1]` Widow Life (`f=1, q=0`) | `[3]` Broad Tour (`f=1, q=0`) |
| --: | :---: | :--- | ---: | :---: | :---: | :---: | :---: |
| `0` | `00000` | `[]` *(Baseline)* | `8,916,100,448,256` | `1/1` (`100.0000%`) | `144 × 144 × 1728` | `121/144` (`84.0278%`) | `14641/20736` (`70.6067%`) |
| `1` | `00001` | `[w0]` | `6,687,075,336,192` | `3/4` (`75.0000%`) | `108 × 144 × 1728` | `22/27` (`81.4815%`) | `14641/20736` (`70.6067%`) |
| `2` | `00010` | `[w1]` | `7,244,331,614,208` | `13/16` (`81.2500%`) | `144 × 117 × 1728` | `121/144` (`84.0278%`) | `14641/20736` (`70.6067%`) |
| `3` | `00011` | `[w0, w1]` | `5,433,248,710,656` | `39/64` (`60.9375%`) | `108 × 117 × 1728` | `22/27` (`81.4815%`) | `14641/20736` (`70.6067%`) |
| `4` | `00100` | `[w5]` | `7,492,001,071,104` | `121/144` (`84.0278%`) | `144 × 144 × 1452` | `121/144` (`84.0278%`) | `605/864` (`70.0231%`) |
| `5` | `00101` | `[w0, w5]` | `5,619,000,803,328` | `121/192` (`63.0208%`) | `108 × 144 × 1452` | `22/27` (`81.4815%`) | `605/864` (`70.0231%`) |
| `6` | `00110` | `[w1, w5]` | `6,087,250,870,272` | `1573/2304` (`68.2726%`) | `144 × 117 × 1452` | `121/144` (`84.0278%`) | `605/864` (`70.0231%`) |
| `7` | `00111` | `[w0, w1, w5]` | `4,565,438,152,704` | `1573/3072` (`51.2044%`) | `108 × 117 × 1452` | `22/27` (`81.4815%`) | `605/864` (`70.0231%`) |
| `8` | `01000` | `[w7]` *(Seq. 1)* | `6,687,075,336,192` | `3/4` (`75.0000%`) | `108 × 144 × 1728` | `22/27` (`81.4815%`) | `14641/20736` (`70.6067%`) |
| `9` | `01001` | `[w0, w7]` *(Seq. 2)* | `5,015,306,502,144` | `9/16` (`56.2500%`) | `81 × 144 × 1728` | **`64/81` (`79.0123%`)** | `14641/20736` (`70.6067%`) |
| `10` | `01010` | `[w1, w7]` | `5,433,248,710,656` | `39/64` (`60.9375%`) | `108 × 117 × 1728` | `22/27` (`81.4815%`) | `14641/20736` (`70.6067%`) |
| `11` | `01011` | `[w0, w1, w7]` *(Seq. 3)* | `4,074,936,532,992` | `117/256` (`45.7031%`) | `81 × 117 × 1728` | `64/81` (`79.0123%`) | `14641/20736` (`70.6067%`) |
| `12` | `01100` | `[w5, w7]` | `5,619,000,803,328` | `121/192` (`63.0208%`) | `108 × 144 × 1452` | `22/27` (`81.4815%`) | `605/864` (`70.0231%`) |
| `13` | `01101` | `[w0, w5, w7]` *(Insurer Min)* | `4,214,250,602,496` | `121/256` (`47.2656%`) | **`81 × 144 × 1452`** | **`64/81` (`79.0123%`)** | **`605/864` (`70.0231%`)** |
| `14` | `01110` | `[w1, w5, w7]` | `4,565,438,152,704` | `1573/3072` (`51.2044%`) | `108 × 117 × 1452` | `22/27` (`81.4815%`) | `605/864` (`70.0231%`) |
| `15` | `01111` | `[w0, w1, w5, w7]` *(Seq. 4)* | `3,424,078,614,528` | `1573/4096` (`38.4033%`) | `81 × 117 × 1452` | **`64/81` (`79.0123%`)** | `605/864` (`70.0231%`) |
| `16` | `10000` | `[w8]` | `6,687,075,336,192` | `3/4` (`75.0000%`) | `108 × 144 × 1728` | **`5/6` (`83.3333%`)** | `14641/20736` (`70.6067%`) |
| `17` | `10001` | `[w0, w8]` | `5,015,306,502,144` | `9/16` (`56.2500%`) | `81 × 144 × 1728` | `22/27` (`81.4815%`) | `14641/20736` (`70.6067%`) |
| `18` | `10010` | `[w1, w8]` | `5,433,248,710,656` | `39/64` (`60.9375%`) | `108 × 117 × 1728` | `5/6` (`83.3333%`) | `14641/20736` (`70.6067%`) |
| `19` | `10011` | `[w0, w1, w8]` | `4,074,936,532,992` | `117/256` (`45.7031%`) | `81 × 117 × 1728` | `22/27` (`81.4815%`) | `14641/20736` (`70.6067%`) |
| `20` | `10100` | `[w5, w8]` | `5,619,000,803,328` | `121/192` (`63.0208%`) | `108 × 144 × 1452` | `5/6` (`83.3333%`) | `605/864` (`70.0231%`) |
| `21` | `10101` | `[w0, w5, w8]` | `4,214,250,602,496` | `121/256` (`47.2656%`) | `81 × 144 × 1452` | `22/27` (`81.4815%`) | `605/864` (`70.0231%`) |
| `22` | `10110` | `[w1, w5, w8]` | `4,565,438,152,704` | `1573/3072` (`51.2044%`) | `108 × 117 × 1452` | `5/6` (`83.3333%`) | `605/864` (`70.0231%`) |
| `23` | `10111` | `[w0, w1, w5, w8]` | `3,424,078,614,528` | `1573/4096` (`38.4033%`) | `81 × 117 × 1452` | `22/27` (`81.4815%`) | `605/864` (`70.0231%`) |
| `24` | `11000` | `[w7, w8]` | `5,015,306,502,144` | `9/16` (`56.2500%`) | `81 × 144 × 1728` | **`65/81` (`80.2469%`)** | `14641/20736` (`70.6067%`) |
| `25` | `11001` | `[w0, w7, w8]` | `3,900,793,946,112` | `7/16` (`43.7500%`) | `63 × 144 × 1728` | **`50/63` (`79.3651%`)** | `14641/20736` (`70.6067%`) |
| `26` | `11010` | `[w1, w7, w8]` | `4,074,936,532,992` | `117/256` (`45.7031%`) | `81 × 117 × 1728` | `65/81` (`80.2469%`) | `14641/20736` (`70.6067%`) |
| `27` | `11011` | `[w0, w1, w7, w8]` | `3,169,395,081,216` | `91/256` (`35.5469%`) | `63 × 117 × 1728` | `50/63` (`79.3651%`) | `14641/20736` (`70.6067%`) |
| `28` | `11100` | `[w5, w7, w8]` | `4,214,250,602,496` | `121/256` (`47.2656%`) | `81 × 144 × 1452` | `65/81` (`80.2469%`) | `605/864` (`70.0231%`) |
| `29` | `11101` | `[w0, w5, w7, w8]` | `3,277,750,468,608` | `847/2304` (`36.7622%`) | `63 × 144 × 1452` | `50/63` (`79.3651%`) | `605/864` (`70.0231%`) |
| `30` | `11110` | `[w1, w5, w7, w8]` | `3,424,078,614,528` | `1573/4096` (`38.4033%`) | `81 × 117 × 1452` | `65/81` (`80.2469%`) | `605/864` (`70.0231%`) |
| `31` | `11111` | `[w0, w1, w5, w7, w8]` (`FILM`) | `2,663,172,255,744` | `11011/36864` (`29.8692%`) | `63 × 117 × 1452` | **`50/63` (`79.3651%`)** | **`605/864` (`70.0231%`)** |

---

## 4. Clique Factorization, Exact Cancellation Proof, and Coupling Breaks

### 4.1 Proof of Independent Clique Cancellation (`117`, `1,452`, `12^5`)

Across all nine rules $w = (w_0, \dots, w_8)$ in `policies.html`, the scenario weight $W(\mathbf{d}; w)$ over $\Omega = \{0,\dots,11\}^{12}$ factors strictly into four disjoint deed cliques:
$$W(\mathbf{d}; w) = w_A(d_{\text{INC}}, d_{\text{KNF}}, d_{\text{GUN}}, d_{\text{TIE}}, d_{\text{STR}}) \cdot w_B(d_{\text{PRO}}, d_{\text{ASL}}, d_{\text{SED}}) \cdot w_C(d_{\text{BLK}}, d_{\text{SLA}}, d_{\text{SNO}}) \cdot \underbrace{w_D(d_{\text{DRG}})}_{\equiv 1}.$$
Whenever $w_2 = 1$ (no `GUN` coupling to `KNF`/`STR`) and $w_6 = 1$ (no `INC` coupling to `KNF`/`STR`)—which holds across Baseline, `FILM`, and all 32 subsets in §3.3—$w_A$ splits further into three independent sub-cliques:
$$w_A(i, k, g, t, s) = \underbrace{1}_{\text{INC } (12)} \cdot w_{KS}(k, s; w_0, w_7, w_8) \cdot w_{GT}(g, t; w_1).$$
Under `FILM` (`[0,0,1,1,1,0,1,0,0]`):
1. **`{KNF, STR}` (`w[0]=w[7]=w[8]=0`):** $9 \times 9 = 81$ pairs survive Belindo's exclusions (`PER[k] != B`, `VIC[s] != B`), minus $3 \times (2 \times 3) = 18$ shared-victim pairs on `{R, O, I}` (`VIC[k] = VIC[s]`), leaving **$Z_{KS} = 63$** (of which $6$ have `k = OW`, $7$ have `s = OW`, $0$ have both $\implies 50$ pay).
2. **`{GUN, TIE}` (`w[1]=0`):** $12 \times 12 = 144$ pairs minus $9 \times 3 = 27$ pairs with `VIC[g] != B` and `VIC[t] = B`, leaving **$Z_{GT} = 117$**.
3. **`{BLK, SLA, SNO}` (`w[5]=0`):** $12$ choices for `SLA` $\times 11$ (`BLK != SLA`) $\times 11$ (`SNO != SLA`) = **$Z_C = 1,452$**.
4. **Five unconstrained slots `{DRG, INC, PRO, ASL, SED}`:** $12 \times 12 \times 12^3 = \mathbf{12^5 = 248,832}$.

Multiplying gives $Z(\text{FILM}) = 63 \times 117 \times 1,452 \times 12^5 = 10,702,692 \times 248,832 = \mathbf{2,663,172,255,744}$, and paying scenarios for Widow Life equal $50 \times 117 \times 1,452 \times 12^5 = \mathbf{2,113,628,774,400}$.

**Cancellation Lemma:** Let $\Omega = \Omega_1 \times \Omega_2$ carry product weight $W(x_1, x_2) = W_1(x_1) W_2(x_2)$ with $Z_2 = \sum_{x_2 \in \Omega_2} W_2(x_2) > 0$. For any clause indicator $\Phi(x_1)$ depending solely on $\Omega_1$:
$$\mathbb{E}_W[\Phi] = \frac{\sum_{x_1 \in \Omega_1} \sum_{x_2 \in \Omega_2} \Phi(x_1) W_1(x_1) W_2(x_2)}{\sum_{x_1 \in \Omega_1} \sum_{x_2 \in \Omega_2} W_1(x_1) W_2(x_2)} = \frac{\left(\sum_{x_1} \Phi(x_1) W_1(x_1)\right) \cancel{Z_2}}{\left(\sum_{x_1} W_1(x_1)\right) \cancel{Z_2}} = \mathbb{E}_{W_1}[\Phi].$$
- For **Widow Life**, $\Phi_{\text{Widow}}(k, s)$ depends only on `{KNF, STR}`, so $Z_{GT} = 117$, $Z_C = 1,452$, and $12^5 = 248,832$ cancel identically: $\frac{2,113,628,774,400}{2,663,172,255,744} = \frac{50}{63}$.
- For **Belindo Broad Tour**, $\Phi_{\text{Tour,broad}}(i, b, sl, drg) = 1 - \mathbf{1}[i \neq WB]\mathbf{1}[b \neq WB \land sl \neq WB]\mathbf{1}[drg \neq WB]$ touches Group C (`BLK, SLA`), so $Z_{KS} = 63$ and $Z_{GT} = 117$ cancel while **`w[5]=0` (`1,452` vs `1,728`) does NOT cancel**: forbidding `SLA = BLK` eliminates the $12 \times 11 / 1,728 \to 0$ overlap where the widow both blackmails and slanders Belindo (`b = sl = WB`), raising $p_C$ from $23/144$ (`15.9722%`) to $242/1,452 = 1/6$ (`16.6667%`) and lowering Broad Tour payout from $14,641/20,736$ (`70.6067%`) to $\frac{11}{12} \cdot \frac{5}{6} \cdot \frac{11}{12} = \frac{605}{864}$ (`70.0231%`).

### 4.2 Exact Coupling-Break Counterexamples Inside `policies.html`

Clique cancellation fails the instant a bridge rule in Group A (`w[2] < 1` or `w[6] < 1`) connects sub-cliques:
1. **`w[2]=0` bridges `{GUN, TIE}` (`w[1]`) into `{KNF, STR}`:** Setting $w_2 = 0$ alone (`g != k && g != s`) rewards identical-pair attacks $k = s$ ($11$ legal gun choices vs. $10$ when $k \neq s$), raising the `OW = OW` double-attack weight and nudging Widow Life **up** from $121/144$ (`84.0278%`) to **`37/44` (`84.0909%`)**. Adding $w_1 = 0$ (*Belindo tied only after gun*) on top of $w_2 = 0$ **now moves Widow Life** down to **`1,321/1,573` (`83.9797%`)**, because `{GUN, TIE}` gives weight $12$ when `VIC[g] = B` vs. $9$ when `VIC[g] != B`, penalizing `OW` (`VIC = R != B`) relative to attacks on Belindo!
2. **`w[6]<1` bridges `INC` into `{KNF, STR}`:** When $w_0 = 0$ and $w_6 = 0$ ($w_8 = 1$), shared victims `VIC[k] = VIC[s]` occur only on `{R, O, I}` (never `B`), so penalizing `VIC[i] = VIC[k] = VIC[s]` pushes `INC` mass **onto `VIC[i] = B`** (including `R -> B`), lowering Narrow Belindo Tour from `11/12` (`91.6667%`) to **`41/45` (`91.1111%`)** (and to **`5,795/6,339` (`91.4182%`)** in `WIDE`, where $w_8 = 0.5 > 0$ and $w_6 = 0.1 < 1$).

---

## 5. Proof of the Waldemar `Rule 5` (`w[8]`) Non-Monotonic Sign-Flip

In Calvino's story, Waldemar initially forbids stabbing and strangling the same victim (`w[8] = 0`), then reconsiders (`w[8]: 0 -> 1`) upon realizing a murderer could knife an already-strangled corpse to stage a cover-up. Across the 32 `FILM` subsets (§3.3), imposing `w[8] = 0` exhibits a **four-regime phase transition** governed strictly by the two Belindo rules `(w[0], w[7])` (invariant across all 4 settings of `(w[1], w[5])`):

| Belindo Regime `(w[0], w[7])` | Widow Life with `w[8] = 1` (Shared Victim Allowed) | Widow Life with `w[8] = 0` (Shared Victim Forbidden) | Exact Shift $\Delta \operatorname{Pay}_1 = \operatorname{Pay}_1(w_8=0) - \operatorname{Pay}_1(w_8=1)$ | Direction of Imposing `w[8] = 0` |
| :--- | :---: | :---: | :---: | :--- |
| **Neither (`w0=1, w7=1`)** | `121/144` (`84.0278%`) | `5/6 = 90/108` (`83.3333%`) | **`-1/144`** (`-0.6944 pp`) | **Lowers payout** (helps insurer) |
| **Knife rule only (`w0=1, w7=0`)** | `22/27 = 66/81` (`81.4815%`) | `65/81` (`80.2469%`) | **`-1/81`** (`-1.2346 pp`) | **Lowers payout further** (helps insurer) |
| **Strangle rule only (`w0=0, w7=1`)** | `22/27 = 66/81` (`81.4815%`) | `22/27 = 66/81` (`81.4815%`) | **`0/1`** (`0.0000 pp`) | **Exact zero** (neutral) |
| **Both Belindo rules (`w0=0, w7=0`)** | `64/81` (`79.0123%`) | `50/63` (`79.3651%`) | **`+2/567`** (`+0.3527 pp`) | **SIGN FLIP: Raises payout** (hurts insurer!) |

### Algebraic Mechanism (Inclusion–Exclusion vs. Asymmetric Victim Collision)

By inclusion–exclusion at fatality $f = 1$, $\operatorname{void}_2 = P(k = OW) + P(s = OW) - P(k = OW \land s = OW)$:
1. **Unconstrained (`w0=1, w7=1`):** Victim symmetry keeps both marginals fixed at $P(k = OW) = P(s = OW) = \frac{9}{108} = \frac{1}{12}$ when conditioning on `VIC[k] != VIC[s]`, so the marginal sum stays $\frac{1}{12} + \frac{1}{12} = \frac{1}{6}$, while the double-attack overlap drops from $\frac{1}{144}$ to $0$. Losing the overlap increases voiding from $\frac{23}{144}$ to $\frac{24}{144} = \frac{1}{6}$, cutting Widow payout by **$-\frac{1}{144}$**.
2. **Both Belindo rules active (`w0=0, w7=0`):** Before imposing `w[8]=0`, `KNF` lands on victims `(R, O, I, B)` with probabilities $(\frac{2}{9}, \frac{2}{9}, \frac{2}{9}, \frac{3}{9})$, whereas `STR` lands on `(R, O, I, B)` with probabilities $(\frac{3}{9}, \frac{3}{9}, \frac{3}{9}, 0)$. Overall non-collision probability is $1 - 3(\frac{2}{9})(\frac{3}{9}) - (\frac{3}{9})(0) = \frac{7}{9}$ ($63/81$ pairs).
   - Conditioning on `VIC[k] != VIC[s]` **penalizes `k = OW` (`VIC[k] = R`)**: `R` collides with $\frac{3}{9}$ of `STR` pairs (retaining only $\frac{6}{9} < \frac{7}{9}$), so $P(k = OW)$ **shrinks** from $\frac{1}{9} = \frac{7}{63}$ down to **$\frac{6}{63}$**.
   - Meanwhile, `s = OW` (`VIC[s] = R`) collides with $\frac{2}{9}$ of `KNF` pairs (retaining $\frac{7}{9}$, matching the population average because `VIC[k]=B` never collides!), so $P(s = OW)$ remains **$\frac{7}{63}$**.
   - Conditioning therefore shrinks the marginal sum $P(k=OW) + P(s=OW)$ by $-\frac{1}{63} = -\frac{9}{567}$, **outweighing** the $+\frac{1}{81} = +\frac{7}{567}$ loss of the double-attack overlap by net $-\frac{2}{567}$ voiding (**$+\frac{2}{567}$ payout**).
   - **For arbitrary fatality $f \in (0, 1]$ and planted prior $q \in [0, 1)$:**
     $$\operatorname{Pay}_1(\text{FILM}, f, q) - \operatorname{Pay}_1(\text{4-rules}, f, q) = (1 - q)\left(\frac{2f}{9} - \frac{f^2}{81} - \frac{13f}{63}\right) = (1 - q)\frac{f(9 - 7f)}{567} > 0.$$
     Hence the sign-flip holds strictly for **every** positive fatality rate $f \in (0, 1]$.

---

## 6. Exact Closed-Form Sensitivity Formulas (`f`, `q`, `ars[0..4]`)

Let $\mathbf{a} = (a_0, a_1, a_2, a_3, a_4) \ge 0$ denote the arsonist weights for `(Roessler, Ogiva, Inigo, Belindo, Skiller)` with $S = \sum_{j=0}^4 a_j$ and normalized prior $\pi_j = a_j / S$ ($\pi_j = 1/5$ if $S = 0$). Let $p_1(w)$ and $p_2(w)$ denote the `wA`-weighted probabilities that **exactly one** or **both** of `{KNF, STR}` equal `OW` (`Ogiva -> Roessler`). Then for all $f, q \in [0, 1]$:

1. **Planted-Index Mixture Operator (All 4 Policies):**
   $$\operatorname{Pay}_m(w, f, q, \mathbf{a}) = q + (1 - q)\bigl(1 - \operatorname{Void}_m(w, f, \mathbf{a})\bigr) = 1 - (1 - q)\operatorname{Void}_m(w, f, \mathbf{a}).$$
2. **`[0]` Inigo Fire & `[2]` Ogiva Wigs:**
   $$\operatorname{Pay}_0(q, \mathbf{a}) = 1 - (1 - q)\frac{a_2}{a_0 + a_1 + a_2 + a_3 + a_4}, \qquad \operatorname{Pay}_2(q, \mathbf{a}) = 1 - (1 - q)\frac{a_1}{a_0 + a_1 + a_2 + a_3 + a_4}.$$
3. **`[1]` Widow Roessler Life (Quadratic in $f$ when $w_8 > 0$; Strictly Linear in $f$ when $w_8 = 0$):**
   $$\operatorname{Pay}_1(w, f, q) = 1 - (1 - q)\Bigl[\bigl(p_1(w) + 2p_2(w)\bigr)f - p_2(w)f^2\Bigr] = \begin{cases} q + (1 - q)\left(1 - \frac{f}{12}\right)^2 & \text{Baseline } (p_1 = \frac{11}{72},\; p_2 = \frac{1}{144}), \\[4pt] 1 - (1 - q)\frac{f}{6} & \text{Only } w_8 = 0 \; (p_1 = \frac{1}{6},\; p_2 = 0), \\[4pt] q + (1 - q)\left(1 - \frac{f}{9}\right)^2 & \text{4-Rules without } w_8 \; (p_1 = \frac{16}{81},\; p_2 = \frac{1}{81}), \\[4pt] 1 - (1 - q)\frac{13}{63}f & \text{`FILM` 5-Rules } (p_1 = \frac{13}{63},\; p_2 = 0), \\[4pt] 1 - (1 - q)\frac{68,043 f - 1,891 f^2}{316,950} & \text{`WIDE` } (p_1 = \frac{64,261}{316,950},\; p_2 = \frac{1,891}{316,950}), \\[4pt] 1 - (1 - q)\frac{8,357 f - 315 f^2}{54,841} & \text{`LEDGER\_OK` syntactic } (p_1 = \frac{7,727}{54,841},\; p_2 = \frac{315}{54,841}). \end{cases}$$
4. **`[3]` Belindo Tour (`narrow` and `broad`):**
   $$\operatorname{Pay}_3^{\text{narrow}}(w, q) = 1 - (1 - q)p_{\text{Inc}}(w) \stackrel{w_6=1}{=} \frac{11 + q}{12}, \qquad \operatorname{Pay}_3^{\text{broad}}(w, q) = q + (1 - q)\frac{11}{12}\bigl(1 - p_{\text{Inc}}(w)\bigr)\bigl(1 - p_C(w)\bigr).$$

### Fatality Sensitivity Sweep (`q = 0`)

| Fatality `f` | Baseline `1 - (24f - f^2)/144` | 4-Rules (No `w[8]`) `1 - (18f - f^2)/81` | `FILM` 5-Rules `1 - 13f/63` | `WIDE` `1 - (68043f - 1891f^2)/316950` | Waldemar Flip `FILM - 4-Rules` |
| :---: | :---: | :---: | :---: | :---: | :---: |
| `0` | `1/1` (`100.0000%`) | `1/1` (`100.0000%`) | `1/1` (`100.0000%`) | `1/1` (`100.0000%`) | `0` (`0.0000 pp`) |
| `1/4` | `2209/2304` (`95.8767%`) | `1225/1296` (`94.5216%`) | `239/252` (`94.8413%`) | `4800919/5071200` (`94.6703%`) | `+29/9072` (`+0.3197 pp`) |
| `1/2` | `529/576` (`91.8403%`) | `289/324` (`89.1975%`) | `113/126` (`89.6825%`) | `226721/253560` (`89.4151%`) | `+11/2268` (`+0.4850 pp`) |
| `3/4` | `225/256` (`87.8906%`) | `121/144` (`84.0278%`) | `71/84` (`84.5238%`) | `1423901/1690400` (`84.2346%`) | `+5/1008` (`+0.4960 pp`) |
| `1` | `121/144` (`84.0278%`) | `64/81` (`79.0123%`) | `50/63` (`79.3651%`) | `125399/158475` (`79.1286%`) | `+2/567` (`+0.3527 pp`) |

---

## 7. Cross-Sieve Comparison: Non-Commuting Denominators (`FILM` vs. `LEDGER_OK`)

### 7.1 Closed-Form Algebraic Proof of `3,316,025,558,016` (`numbers.html`)

In `ledger.js`, `LEDGER.run(film).states[12].impossible.length === 0` (`LEDGER_OK`) requires that no dead tenant acts or is acted upon, and that the victim of Deed `VII` (`tying`, `k=6`, setting `tiedUntil[V] = 9`) does not **act** (`e.A === tiedV`) at Deed `VIII` (`k=7`) or Deed `IX` (`k=8`). Exact 4-deed prefix enumeration (`k=0..3`, $12^4 = 20,736$ beginnings) plus state-compressed dynamic programming over `k=4..11` reproduces `numbers.html` to the last digit and yields a complete closed-form derivation:

1. **Deeds `I–III` (`1,728` openings):** Deed `III` (`incitement`) kills `V` iff prior load `fear + 0.6*grudge + 0.4*debt > 1.5`. Even when the same victim suffers both Deed `I` (`blackmail`) and Deed `II` (`drugging`), maximal loads are `O: 1.522 > 1.5`, `R: 1.466`, `B: 1.086`, `I: 0.758`. Thus **only Ogiva can die at Deed `III`**, in exactly $3 \times 3 \times 3 = \mathbf{27}$ three-deed prefixes.
2. **Deed `IV` (`knifing`, `20,736` four-deed prefixes):**
   - Each of the $27$ `O`-dead openings rejects the $6$ Deed `IV` pairs involving `O` ($27 \times 6 = \mathbf{162}$ impossible prefixes $\implies 20,736 - 162 = \mathbf{20,574}$ valid prefixes) and admits $6$ pairs among `{R, B, I}` ($\mathbf{162}$ valid prefixes with `O` dead; none kill a second tenant at `IV` because only `O` was drugged at `II` or greyed/drowsy at `III`).
   - Deed `IV` kills a living non-Belindo target (`V != 'B'`) iff `'drowsy'` is in `body[V]` from Deed `II` (`drugging`, $1/4$) **or** Deed `III` (`incitement`, which also pushes `'drowsy'`, $1/4$), giving $1 - (3/4)^2 = 7/16$ of $1,728 = 756$ openings for `R` and `I` ($756 \times 3 = \mathbf{2,268}$ fatal knifings each of `R` and `I`) and $(756 - 27) \times 3 = \mathbf{2,187}$ fatal knifings of `O`.
   - Total valid 4-deed prefixes with **1 early death**: $N_1 = 162 + 2,268 + 2,268 + 2,187 = \mathbf{6,885}$.
   - Total valid 4-deed prefixes with **0 early deaths**: $N_0 = 20,574 - 6,885 = \mathbf{13,689}$.
3. **Deeds `V–XII` (`324:1` Continuation Survivorship Ratio):**
   - If **0 tenants died by `IV`** (`alive = 1111`), Deeds `V, VI, VII, X, XI, XII` each admit $12$ pairs and Deeds `VIII, IX` each admit $12 - 3 = 9$ pairs (`A != tiedV`): $12^6 \times 9^2 = \mathbf{241,864,704}$ continuations per prefix.
   - If **1 tenant died by `IV`** (always leaving `B` plus 2 others alive), Deeds `V, VI, VII, X, XI, XII` admit $3 \times 2 = 6$ pairs and Deeds `VIII, IX` admit $6 - 2 = 4$ pairs: $6^6 \times 4^2 = \mathbf{746,496}$ continuations per prefix (a **`324:1` survivorship penalty** against early deaths!).
   - **Exact Total & Death Partition (`numbers.html` verified):**
     $$|\text{LEDGER\_OK}| = 13,689 \times 241,864,704 + 6,885 \times 746,496 = 3,310,885,933,056 + 5,139,624,960 = \mathbf{3,316,025,558,016} = \frac{54,841}{147,456} \cdot 12^{12}\; (37.1914\%).$$
     - `0 deaths`: $13,689 \times 12^5 \times 9^2 \times 3 = \mathbf{827,721,483,264}$ (`13,689 / 54,841 = 24.9613%`)
     - `1 death`: $13,689 \times 12^5 \times 9^2 \times 9 + 6,885 \times 6^5 \times 4^2 \times 2 = \mathbf{2,484,877,658,112}$ (`123,286 / 164,523 = 74.9354%`)
     - `2 deaths`: $6,885 \times 6^5 \times 4^2 \times 4 = \mathbf{3,426,416,640}$ (`170 / 164,523 = 0.1033%`)

### 7.2 Exact Venn Partition & Opposite-Sign Payout Shift Across Sieves

| Population / Sieve Regime | Exact Scenario Count `Z` | Share of $12^{12}$ (Reduced Fraction & `%`) | `[1]` Widow Life — Syntactic Clause (`O->R` at `KNF`/`STR`, `f=1`) | `[1]` Widow Life — Actual `ledger.js` Mortality by `O` | `[3]` Belindo Tour (`narrow`) | `[3]` Belindo Tour (`broad`) |
| :--- | ---: | :---: | :---: | :---: | :---: | :---: |
| **Raw Space (`12^12`)** | `8,916,100,448,256` | `1/1` (`100.0000%`) | **`121/144` (`84.0278%`)** | *(ill-posed on dead-actor paths)* | `11/12` (`91.6667%`) | `14641/20736` (`70.6067%`) |
| **`FILM` 5-Rules (`policies.html`)** | `2,663,172,255,744` | `11011/36864` (`29.8692%`) | **`50/63` (`79.3651%`)** *(−4.66 pp)* | *(ill-posed on dead-actor paths)* | `11/12` (`91.6667%`) | `605/864` (`70.0231%`) |
| **`LEDGER_OK` (`impossible.length === 0`)** | `3,316,025,558,016` | `54841/147456` (`37.1914%`) | **`46799/54841` (`85.3358%`)** *(**+1.31 pp**)* | **`50264/54841` (`91.6541%`)** *(**+7.63 pp**)* | **`49221/54841` (`89.7522%`)** | **`2000417/2961414` (`67.5494%`)** |
| **`LEDGER_OK ∩ FILM` (Both Sieves)** | **`1,105,927,357,284`** | `276481839321 / 2229025112064` (`12.4037%`) | **`930649088 / 1137785347` (`81.7948%`)** | **`1010919278 / 1137785347` (`88.8497%`)** | **`3082904425 / 3413356041` (`90.3189%`)** | **`20843480960 / 30720204369` (`67.8494%`)** |
| `FILM \ LEDGER_OK` *(incl. `1541585241617`)* | `1,557,244,898,460` | `17.4655%` (`58.4733%` of `FILM`!) | — | — | — | — |
| `LEDGER_OK \ FILM` | `2,210,098,200,732` | `24.7877%` (`66.6490%` of `LEDGER_OK`) | — | — | — | — |
| `LEDGER_OK ∪ FILM` | `4,873,270,456,476` | `54.6570%` | — | — | — | — |

**Why `LEDGER_OK` and `FILM` Push Widow Life in Opposite Directions:**
1. **`58.47%` of `FILM` histories violate `ledger.js` consistency** (`1,557,244,898,460` of `2,663,172,255,744`), including PAE-04's own published *"most likely story"* `1541585241617` (which sits in `FILM \ LEDGER_OK` due to `tied` Roessler acting at `IX`, while its `IX` recast `1541585260625` and both Deed `IV` recasts `3399208098824` and `3397918153736` sit in `LEDGER_OK ∩ FILM`). Moreover, in `1541585241617` and `1541585260625`, `policies.html` voids Widow Life (`O->R` at `IV`, `f=1`) even though **Roessler survives the entire film in `ledger.js`**!
2. **Opposite-Sign Actuarial Movement (`79.37%` vs. `85.34%` / `91.65%`):** Whereas `FILM` **lowers** Widow Life by `-4.66 pp` (restricting Belindo pushes mass onto `Ogiva -> Roessler`), `LEDGER_OK` **raises** Widow Life by **`+1.31 pp` syntactically (`85.34%`)** and **`+7.63 pp` under actual ledger mortality (`91.65%`)**! Because fatal Deed `IV` knifings of Roessler (`756` prefixes) suffer the **`324:1` continuation penalty** across Deeds `V–XII`, `LEDGER_OK` purges early fatal attacks on Roessler (`fatal KNF = O->R` survives in only $756 \times 746,496 = \mathbf{564,350,976} / 3,316,025,558,016 = 28 / 164,523 = \mathbf{0.0170\%}$ of `LEDGER_OK` histories, whereas `non-fatal KNF = O->R` accounts for $945 \times 241,864,704 = \mathbf{228,562,145,280} / 3,316,025,558,016 = 3,780 / 54,841 = \mathbf{6.8927\%}$, and `fatal STR = O->R` at `XII` accounts for $\mathbf{276,189,336,576} / 3,316,025,558,016 = 13,703 / 164,523 = \mathbf{8.3289\%}$).
3. **Why `LEDGER_OK` Moves Narrow Belindo Tour (`91.67% -> 89.75%`):** In `ledger.js`, Deed `III` (`incitement`) adds `'drowsy'` to its victim. When `INC = R->B`, `'drowsy'` lands on **Belindo**—who **cannot die** when knifed at Deed `IV`—sparing `R, I, O` from `'drowsy'` and avoiding the `324:1` Deed `IV` mortality penalty! Thus `R->B` enjoys higher continuation survivorship, inflating `pInc` from `1/12` (`8.3333%`) to `5,620 / 54,841` (`10.2478%`) and cutting Belindo's Narrow Tour payout to `49,221 / 54,841` (`89.7522%`).

---

## 8. Mutation Operator `invert_goal`: Skiller's Actuarial Incentive & Competing Explanation

### 8.1 Quantifying Insurer Liability & the Skiller Noise Paradox

Applying `invert_goal` reverses perspective from detective truth-seeking to **minimizing total expected insurer payout** $\mathcal{L} = \sum_{m=0}^3 \operatorname{Pay}_m$:
1. **Which Rules Save the Insurer Money (vs. Actuarial Theatre)?**
   - **High-yield exclusions (`w[0]`, `w[7]`):** Each Belindo exclusion alone discards `25.00%` of $12^{12}$ and saves **`11/432 = 2.5463 pp`** on Widow Life; together (`[w0, w7]`) they save **`65/1296 = 5.0154 pp`** (`121/144 -> 64/81`, `84.0278% -> 79.0123%`).
   - **Secondary broad-clause exclusion (`w[5]`):** Discards `15.97%` of $12^{12}$, saves `0 pp` on Widow Life and Narrow Tour, and saves **`121/20,736 = 0.5835 pp`** on Broad Tour.
   - **Pure actuarial theatre (`w[1]`, `w[3]`, `w[4]`):** Together discard trillions of histories (`w[1]` alone discards `1.672 trillion = 18.75%`) while saving **`0/1 = 0.0000 pp`** across all four policies!
   - **Counterproductive exclusions (`w[2]` alone; `w[8]` atop `[w0, w7]`):** Adding `w[2]=0` alone *costs* the insurer `+1/1584 = +0.0631 pp`, and adding `w[8]=0` atop `[w0, w7]` *costs* the insurer `+2/567 = +0.3527 pp`. Conversely, **when Waldemar relaxes `w[8]` from `0` to `1`** to accommodate a staged stabbing-after-strangling, his "detective insight" **inadvertently saves his insurer employer `2/567 = 0.3527 pp`** (`50/63 -> 64/81`), achieving the global insurer minimum across all 32 `FILM` subsets at **`[w0, w5, w7]` (`subset 13`: Widow `64/81 = 79.0123%`, Broad Tour `605/864 = 70.0231%`, total savings `43/768 = 5.5990 pp` of unit face value)**!
2. **The Skiller Noise & Arson Paradox (`q` and `ars[4]`):**
   - Because $\frac{\partial \operatorname{Pay}_m}{\partial q} = +\operatorname{Void}_m \ge 0$, **raising planted-list suspicion $q$ monotonically hurts the insurer** (moving 4-policy narrow payout from `809/252 = 3.2103` at $q = 0$ to `4.0000` at $q = 1$): under the burden-of-proof clause (`policies.html` Note 6), a planted index proves no exclusion, forcing all four policies to pay `100%`.
   - Similarly, on Fire + Wigs ($\operatorname{Pay}_0 + \operatorname{Pay}_2 = 2 - (1-q)\frac{a_1 + a_2}{S}$), **adding Skiller as an arson suspect (`a_4 > 0`) hurts the insurer**: Fire + Wigs rises from `1.50` (`4-tenant uniform`) to `1.60` (`5-way with Skiller`) to **`2.00` (`100%` on both)** if Skiller himself lit the fire (`ars = [0,0,0,0,1]`), whereas concentrating suspicion on `{Ogiva, Inigo}` (`ars = [0,1,1,0,0]`) drives Fire + Wigs to its mathematical floor of **`1.00`**.
   - **Actuarial Synthesis of Calvino's Ending:** Skiller *cannot* profit by discrediting the copybook ($q \to 1$) or exposing his own arson ($a_4 \to 1$), *nor* by letting a programmer filter via physical world-state survival (`LEDGER_OK`, which lifts Widow Life to `85.34%` / `91.65%`). Skiller profits **only** if a second programmer treats the index as genuine ($q = 0$), overlooks Skiller's arson ($a_4 = 0$), and enforces subjective character constraints on Belindo (`w[0]=w[7]=0`) under a syntactic sieve!

### 8.2 Strongest Competing Explanation & Discriminating Check

- **Competing Explanation (Uniform Support Renormalization & Index-Order Artifact, Not Targeted Manipulation):**  
  A methodological critic can argue that neither `FILM`'s downward shift (`84.03% -> 79.37%`) nor `LEDGER_OK`'s upward shift (`84.03% -> 85.34%`) encodes targeted bias toward or away from `Ogiva -> Roessler`. First, under `[w0, w7]`, **every** surviving pair in $\{KNF, STR\}$ sees its joint mass renormalize uniformly from $1/144$ to $1/81$; `Inigo -> Roessler` and `Roessler -> Ogiva` rise by the exact same factor (`23/144 -> 13/63` under `FILM`) as `Ogiva -> Roessler`. What converts symmetric support shrinkage into insurer profit is solely the **asymmetric contractual predicate** (`isVoid` testing `OW` alone). Second, in Calvino's 1973 text the surviving copybook index is **alphabetical** rather than chronological; `LEDGER_OK`'s `324:1` survivorship penalty against fatal Deed `IV` knifings—and its `89.75%` drop on Belindo's Tour via `'drowsy'` propagation from Deed `III` to Deed `IV`—is an emergent artifact of `ledger.js` equating alphabetical slot order (`I..XII`) with physical time!
- **Discriminating Check:** Permuting chronological order across the $12! = 479,001,600$ deed orderings leaves `policies.html`'s `w[0], w[5], w[7], w[8]` counts and Widow Life (`50/63 = 79.3651%`) **strictly invariant** (only `w[1]` references order: gun before tying), whereas `LEDGER_OK`'s denominator and Widow Life share vary strongly with where `knifing`, `strangling`, and `tying` sit in the 12-step timeline (placing `knifing` at slot `XI` and `strangling` at `XII` eliminates 7 of the 8 post-knifing survival steps, collapsing the `324:1` penalty to `2:1`). Thus PAE-04's fixed index-order playback must be interpreted as an explicit **artistic and procedural convention** of the Film Bank rather than a reconstruction of chronological crime time in Calvino's story.
