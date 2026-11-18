# Repository Bibliographic, Archival, and Quantitative Audit (`PAE-04` · *The Burning of the Abominable House*)

**Audit Scope:** Read-only forensic collation of [`Abominable_House_Submission_Draft.md`](file:///Users/gaia/burning%20house/Abominable_House_Submission_Draft.md), [`Abominable_House_Framing_Notes.md`](file:///Users/gaia/burning%20house/Abominable_House_Framing_Notes.md), [`CLAIMS.md`](file:///Users/gaia/burning%20house/CLAIMS.md) (with its JSON generator [`tools/claims.json`](file:///Users/gaia/burning%20house/tools/claims.json)), and [`paeleo/abominable-house/live/numbers.html`](file:///Users/gaia/burning%20house/paeleo/abominable-house/live/numbers.html), cross-checked against coupled downstream views ([`read.html`](file:///Users/gaia/burning%20house/read.html), [`ledger.js`](file:///Users/gaia/burning%20house/paeleo/abominable-house/live/ledger.js), [`array.html`](file:///Users/gaia/burning%20house/paeleo/abominable-house/live/array.html), [`film.html`](file:///Users/gaia/burning%20house/paeleo/abominable-house/live/film.html), [`guide.html`](file:///Users/gaia/burning%20house/paeleo/abominable-house/live/guide.html), [`paper.html`](file:///Users/gaia/burning%20house/paeleo/abominable-house/paper.html), [`index.html`](file:///Users/gaia/burning%20house/paeleo/abominable-house/index.html), [`whole-house.html`](file:///Users/gaia/burning%20house/paeleo/abominable-house/whole-house.html), [`zettle.md`](file:///Users/gaia/burning%20house/zettle.md), and [`pae04_abominable_house_scion_run.md`](file:///Users/gaia/burning%20house/pae04_abominable_house_scion_run.md)) and primary archival/print witnesses in `ESSAY-TRACES/`.  
**Write Policy:** Read-only audit; zero existing workspace files modified. Every finding below supplies exact file-and-line locators, verbatim current text, and drop-in replacement blocks.

---

## Executive Audit Matrix

| Audit ID | Audit Category | Primary Affected Files & Exact Lines | Defect / Ambiguity Identified | Verified Resolution |
| :--- | :--- | :--- | :--- | :--- |
| **A1** | **Bibliographic Split (`Calvino 1981` vs. `Braffort 1997`)** | `Abominable_House_Submission_Draft.md` (`L14, L22, L74, L137`); `Abominable_House_Framing_Notes.md` (`L67–69, L132, L145`); `CLAIMS.md` (`L10`); `tools/claims.json` (`L2`); `read.html` (`L36, L42, L71, L113`); `live/film.html` (`L128, L202`) | Conflates authorship and date under `Braffort, P. (1977 [1998]). Prose and anticombinatorics...` (or misdates Calvino's essay to `1967` in `film.html`). | Cite **Calvino (1981, pp. 319–331)** (*Atlas*; trans. Motte 1986: 143–152 / *NMR* 2003: 183–187) for the 15 June 1977 Pompidou report & constraint rules, and **Braffort (1997, *Europe* no. 815, pp. 128–139)** for the programmer's retrospective. |
| **A2a** | **Unverified Claim: *Playboy Italia* Companion Essay** | `Abominable_House_Framing_Notes.md` (`L67`) | Claims Feb. 1973 *Playboy Italia* printed the story *"alongside his essay on narrative combinatorics"*. | **Remove.** *Playboy Italia* (Feb.–Mar. 1973) printed **only** the short story; *"Prose et anticombinatoire"* originated at the 15 June 1977 Pompidou session and first appeared in *Atlas* (1981). |
| **A2b** | **Unverified Claim: `FORTRAN / APL / PL/I` for 1977 `SELEC1`/`SELEC2`** | `Abominable_House_Framing_Notes.md` (`L67`); secondary: `zettle.md` (`L1055`), `pae04_abominable_house_scion_run.md` (`L115`) | Attributes `FORTRAN/APL/PL1` to the 1977 Centre Pompidou `SELEC1`/`SELEC2` programs. | **Remove/qualify.** Neither Fournel (1981), Calvino (1981), Braffort (1997), nor BnF Arsenal `ff. 83–84` records the language or hardware of `SELEC1`/`SELEC2` (`UNKNOWN`); **APL** belongs to post-1981 **ALAMO** experiments, and `FORTRAN IV` in this corpus belongs solely to Knowles & Tenney's 1967 *House of Dust* (`numbers.html:145, 260`). |
| **A3** | **Pagination & Manuscript Provenance** | `Abominable_House_Submission_Draft.md` (`L14, L144`); `Abominable_House_Framing_Notes.md` (`L67, L149`); `CLAIMS.md` (`L9, L10`); `tools/claims.json` (`L2, L15`); `read.html` (`L36, L120`) | Cites `"February 1973, pp. 58–63"` (`"p. 61"`), mixes US `Pantheon` imprint with UK `Cape` pages (`pp. 156–169`), and omits the BnF Arsenal manuscript shelfmark. | Cite *Playboy* [Italian ed.] **year II, no. 2–3 (Feb.–Mar. 1973)** noting scholarly page discrepancy (**pp. 47–48, 58–60** per Costagliola d'Abele / D'Agostino vs. **pp. 46–49** per Cronin), pair **Cape (`pp. 156–169`)** vs. **Pantheon (`pp. 176–189`)**, and cite **BnF Arsenal `Don Paul Braffort, 1` (`ff. 53–84`)**. |
| **A4a** | **Fixed Index Chronology vs. `array.html` `ROOT`** | `Abominable_House_Submission_Draft.md` (`L14, L108`); `live/numbers.html` (`L89`); `live/ledger.js` (`L3, L99–101`); `live/array.html` (`L69, L179, L258–260, L786`) | Readers can mistake `array.html` *"deed re-rooting"* (`ROOT`) for chronological permutation, masking that `PAE-04` fixes causal execution to alphabetical index order `0..11`. | Clarify explicitly that `PAE-04`'s 12-digit address fixes chronology to Parks's alphabetical index order (leaving $12! = 479,001,600$ unvaried), while `array.html` `ROOT` rotates **tree-inspection order only**. |
| **A4b** | **Screened Cut `#1541585241617` (`0.596`) Bound-Widow Contradiction** | `Abominable_House_Submission_Draft.md` (`L98`); `paeleo/abominable-house/index.html` (`L135`); `live/film.html` (`L664, L695`); `live/guide.html` (`L147–160, L664`); `live/array.html` (`L121`); `live/ledger.js` (`L71–72, L92`) | Presents `#1541585241617` (*The Most Likely Story*, `0.596`) without disclosing that Widow Roessler acts while bound at Deed IX (`R→B` after `VII O→R`). | Document the IX bound-Widow flag (`{k:8, who:'R', why:'tied'}`) and both verified resolutions: **1-deed casting edit `#1541584246289` (`0.791`, `0` contradictions)** or **chronological reorder (`IX` before `VII`, `0` contradictions)**. |
| **A4c** | **`numbers.html` `5,112,676,800` vs. Calvino's `746,496` Symmetry** | `live/numbers.html` (`L91, L99, L101, L165, L176, L205`); mirrors: `paper.html` (`L219`), `index.html` (`L180`), `whole-house.html` (`L184`) | Labels `5,112,676,800` simply *"Calvino's symmetry"*, conflating unrestricted 3-done / 3-suffered degree balance with Calvino's stricter 4-class bijective symmetry (`746,496`). | Distinguish **`5,112,676,800`** (3 done / 3 suffered allowing repeated pairs across 138 $4\times 4$ tables, matching `SELEC2`) from **`746,496`** (`576 × (3!)^4`: all 12 pairs used once, 3 distinct objective classes done/suffered, no intra-class `X↔Y`). |

---

## 1. Bibliographic Split: Calvino (*Atlas*, 1981) vs. Braffort (*Europe*, 1997)

### Philological Rationale

*"Prose et anticombinatoire"* (*Atlas de littérature potentielle*, Paris: Gallimard, 1981, pp. 319–331; English trans. Warren F. Motte Jr., *"Prose and Anticombinatorics,"* in *Oulipo: A Primer of Potential Literature*, 1986, pp. 143–152, repr. *The New Media Reader*, 2003, pp. 183–187; excerpted in *Oulipo Compendium*, 1998, pp. 115–116) is authored by **Italo Calvino**, reporting the 15 June 1977 Centre Pompidou A.R.T.A. collaboration in which **Paul Braffort** coined the term *anticombinatoire* and wrote `SELEC1`/`SELEC2`. Conversely, Paul Braffort's own retrospective essay—recording the 1973–1977 cybernetic history, an unpublished fragment of Calvino's *L'ordre dans le crime* synopsis, and the eight-actant / fifth-policy (`P5`) analysis—is **Braffort, Paul (1997)**, *"L'ordre dans le crime : une expérience cybernétique avec Italo Calvino,"* *Europe* no. 815 (March 1997), pp. 128–139.

### Exact Loci & Drop-In Replacements

#### 1.1 [`Abominable_House_Submission_Draft.md`](file:///Users/gaia/burning%20house/Abominable_House_Submission_Draft.md#L14) (`L14`, `L22`, `L74`, `L137`)

- **Line 14 (Current):**
  > `In February 1973, responding to an **IBM** inquiry asking how far a work of fiction could be written with a computer (**Esther Calvino 1995**; **Braffort 1977 [1998]**), Italo Calvino published *"L'incendio della casa abominevole"* (*"The Burning of the Abominable House"*) in the Italian edition of *Playboy* (**Calvino 1973a**).`
- **Line 14 (Drop-in Replacement):**
  ```markdown
  In early 1973, responding to an **IBM** inquiry asking how far a work of fiction could be written with a computer (**Esther Calvino 1995**; **Braffort 1997**), Italo Calvino published *"L'incendio della casa abominevole"* (*"The Burning of the Abominable House"*) in the February–March 1973 Italian edition of *Playboy* (**Calvino 1973a**).
  ```

- **Line 22 (Current):**
  > `3. **Actuarial Anticombinatorics & Reading Over the Machine's Shoulder:** Reconnecting Oulipian anticombinatorics (**Braffort 1977 [1998]**) to Waldemar's **insurance contracts**...`
- **Line 22 (Drop-in Replacement):**
  ```markdown
  3. **Actuarial Anticombinatorics & Reading Over the Machine's Shoulder:** Reconnecting Oulipian anticombinatorics (**Calvino 1981 [2003]**; **Braffort 1997**) to Waldemar's **insurance contracts**...
  ```

- **Line 74 (Current):**
  > `In his 1967 lecture *"Cybernetics and Ghosts"* (**Calvino 1967 [1986]**) and his subsequent 1977 Centre Pompidou collaboration with Oulipo computer scientist **Paul Braffort (1977 [1998])**, Calvino explored the generative premise that *"anything in text could be otherwise."* ... Braffort therefore defined **anticombinatorics**: formal relational constraints that prune impossible histories from the burned archive...`
- **Line 74 (Drop-in Replacement):**
  ```markdown
  In his 1967 lecture *"Cybernetics and Ghosts"* (**Calvino 1967 [1986]**) and his subsequent 15 June 1977 Centre Pompidou (A.R.T.A.) collaboration with Oulipo computer scientist Paul Braffort (**Calvino 1981 [2003]**; **Braffort 1997**), Calvino explored the generative premise that *"anything in text could be otherwise."* Yet pure combinatorics quickly drowns narrative interest in exponential equivalence—a dilemma echoed at DH2025 by **Pierazzo (2025: 1014–1015)**, whose genetic edition of Manzoni's *I promessi sposi* generates `8,255,648,563,200` potential texts (virtually matching Calvino's `8,916,100,448,256`). Braffort therefore coined **anticombinatorics** (**Calvino 1981 [2003]: 185**; **Braffort 1997: 128–139**): formal relational constraints that prune impossible histories from the burned archive (**Charlesworth and Warwick 2025: 198–199**; **Cugliana et al. 2025: 209–211**).
  ```

- **Line 137 (+ insert after Line 145) (Current):**
  > `- **Braffort, P.** (1977 [1998]). Prose and anticombinatorics: Computing *The Burning of the Abominable House*. In Mathews, H. and Brotchie, A. (eds), *Oulipo Compendium*. London: Atlas Press (orig. *Atlas de littérature potentielle*, Paris: Gallimard, 1981).`
- **Line 137 & Works Cited Split (Drop-in Replacement):**
  ```markdown
  - **Braffort, P.** (1997). L'ordre dans le crime : une expérience cybernétique avec Italo Calvino. *Europe*, 815 (March): 128–139.
  ```
  *(And insert under `Calvino, I.` after `L145`)*:
  ```markdown
  - **Calvino, I.** (1981 [2003]). Prose et anticombinatoire. In Oulipo, *Atlas de littérature potentielle*. Paris: Gallimard, pp. 319–331. English trans. W. F. Motte Jr., "Prose and Anticombinatorics," in *Oulipo: A Primer of Potential Literature* (Lincoln: University of Nebraska Press, 1986, pp. 143–152), repr. in Wardrip-Fruin, N. and Montfort, N. (eds), *The New Media Reader* (Cambridge, MA: MIT Press, 2003, pp. 183–187); excerpted in Mathews, H. and Brotchie, A. (eds), *Oulipo Compendium* (London: Atlas Press, 1998, pp. 115–116).
  ```
  *(Note: Apply the identical HTML citation updates to [`read.html`](file:///Users/gaia/burning%20house/read.html#L36) at `L36`, `L42`, `L71`, and `L113`.)*

#### 1.2 [`Abominable_House_Framing_Notes.md`](file:///Users/gaia/burning%20house/Abominable_House_Framing_Notes.md#L68) (`L68`, `L69`, `L132`, `L145`)

- **Lines 68, 69, 132:** Replace `**Braffort 1977**` / `Braffort's (1977)` with `**Calvino 1981 [2003]**; **Braffort 1997**`.
- **Line 145 (Current):**
  > `- **Braffort, P.** (1977 [1998]). Prose and anticombinatorics: Computing *The Burning of the Abominable House*. In Mathews, H. and Brotchie, A. (eds), *Oulipo Compendium*. London: Atlas Press (orig. *Atlas de littérature potentielle*, Paris: Gallimard, 1981).`
- **Line 145 (Drop-in Replacement):** Replace with the split **Braffort (1997)** (*Europe* no. 815, pp. 128–139) and **Calvino (1981 [2003])** (*Atlas*, pp. 319–331 / *NMR*, pp. 183–187) entries above.

#### 1.3 Secondary Metadata Cross-Checks (`live/film.html`, `zettle.md`, `pae04_abominable_house_scion_run.md`)

- [`paeleo/abominable-house/live/film.html`](file:///Users/gaia/burning%20house/paeleo/abominable-house/live/film.html#L128) `L128` & `L202`: Currently misdates `"Italo Calvino (1967), Prose and Anticombinatorics"` (conflating its date with the November 1967 Turin lecture *"Cybernetics and Ghosts"*). Replace `(1967)` with `(1981 [1977])`.
- [`zettle.md`](file:///Users/gaia/burning%20house/zettle.md#L1065) `L1065` & [`pae04_abominable_house_scion_run.md`](file:///Users/gaia/burning%20house/pae04_abominable_house_scion_run.md#L76) `L76, L114, L148, L180`: Update `"Paul Braffort — Prose and Anticombinatorics"` to `"Italo Calvino — Prose et anticombinatoire (1977 Pompidou A.R.T.A. / 1981 Atlas, pp. 319–331, on algorithms designed with Paul Braffort; cf. Braffort 1997, Europe 815)"`.

---

## 2. Unverified Claims Flagged for Removal or Qualification

### 2.1 Spurious *Playboy Italia* Companion-Essay Claim & Unverified `FORTRAN / APL / PL1` Implementation Claim

- **Exact Locus — [`Abominable_House_Framing_Notes.md`](file:///Users/gaia/burning%20house/Abominable_House_Framing_Notes.md#L67) `L67` (Current):**
  > `- **IBM & Italian *Playboy* (Feb. 1973):** Solicited in response to an **IBM** prompt asking whether a fiction story could be written with a computer, Calvino drafted *"L'incendio della casa abominevole"* manually on paper in Paris—publishing it in the February 1973 issue of Italian *Playboy* (pp. 58–63) alongside his essay on narrative combinatorics—before collaborating with computer scientist **Paul Braffort (1977)** at the Centre Pompidou (\`Atelier de Recherches Avancées\`) on FORTRAN/APL/PL1 implementations.`

- **Audit Ruling:**
  1. **No companion essay in *Playboy Italia* (Feb.–Mar. 1973):** *Playboy* [Italian edition], year II, no. 2–3 printed **only** the short story *"L'incendio della casa abominevole"* (Costagliola d'Abele 2024: 79). Calvino's theoretical account *"Prose et anticombinatoire"* was composed four years later for the 15 June 1977 Centre Pompidou A.R.T.A. session and first printed in *Atlas de littérature potentielle* (1981, pp. 319–331).
  2. **No verified `FORTRAN`, `APL`, or `PL/I` record for 1977 `SELEC1`/`SELEC2`:** Neither Fournel (*Atlas* 1981: 298–302; *NMR* 2003: 182–183), Calvino (*Atlas* 1981: 319–331; *NMR* 2003: 183–187), Braffort (*Europe* 815, March 1997: 128–139), nor the surviving machine-output typescripts in BnF Arsenal (`Don Paul Braffort, 1, ff. 83–84`) identifies the programming language, compiler, or mainframe/minicomputer used at Orsay / Centre Pompidou A.R.T.A. for `SELEC1` and `SELEC2` (no source listing survives). **APL** is documented for later **ALAMO** (*Atelier de Littérature Assistée par la Mathématique et les Ordinateurs*, co-founded in 1981–1982 by Braffort and Jacques Roubaud) workshops, and `FORTRAN IV` in `PAE-04`'s reading list ([`live/numbers.html:145, 260`](file:///Users/gaia/burning%20house/paeleo/abominable-house/live/numbers.html#L145)) belongs solely to Alison Knowles and James Tenney's 1967 *The House of Dust*.

- **Line 67 (Drop-in Replacement for `Abominable_House_Framing_Notes.md`):**
  ```markdown
  - **IBM, Italian *Playboy* (Feb.–Mar. 1973), & the 1977 Pompidou Experiment:** First pitched at the 8 November 1972 Oulipo luncheon (where François Le Lionnais suggested using electronic computers) and written in Paris in response to an **IBM** inquiry (**Esther Calvino 1995**; **Braffort 1997**; **Costagliola d'Abele 2024: 75–79**), Calvino's short story *"L'incendio della casa abominevole"* appeared alone—without a companion theoretical essay—in the Italian edition of *Playboy*, year II, no. 2–3 (February–March 1973; cited as pp. 47–48, 58–60 by Costagliola d'Abele / D'Agostino and pp. 46–49 by Cronin 2017). Between 1975 and 15 June 1977, Calvino collaborated with Oulipo computer scientist **Paul Braffort** at Université Paris-Sud (Orsay) and the Centre Pompidou (`A.R.T.A.`) on the constraint-filtering programs `SELEC1` and `SELEC2` for *L'ordre dans le crime*, reported by **Calvino (1981: 319–331)** and **Braffort (1997: 128–139)** (preserved in **BnF Arsenal, `Don Paul Braffort, 1`, `ff. 53–84`**; the exact programming language and hardware of `SELEC1`/`SELEC2` remain unrecorded in surviving sources, whereas `APL` belongs to Braffort and Roubaud's post-1981 `ALAMO` experiments).
  ```

### 2.2 Secondary Workspace Notes to Qualify

- [`zettle.md`](file:///Users/gaia/burning%20house/zettle.md#L1055) `L1055` (Current):
  > `...and Paul Braffort's 1977 APL/Fortran implementation notes for *L'incendie de l'atelier de Paul Klee* (*La Bibliothèque Oulipienne*)...`
  - **Drop-in Qualification:** Replace with `...and the surviving dossier for Calvino and Braffort's 1977 *L'ordre dans le crime* / *L'incendie de la maison maudite* at BnF Arsenal (`Don Paul Braffort, 1, ff. 53–84`; note that `SELEC1`/`SELEC2` implementation language and source code do not survive, and APL belongs to later post-1981 ALAMO work)...`
- [`pae04_abominable_house_scion_run.md`](file:///Users/gaia/burning%20house/pae04_abominable_house_scion_run.md#L115) `L115` (Current):
  > `methods: ["FORTRAN permutation", "80-column punch cards", "anticombinatorial constraint sieving"]`
  - **Drop-in Qualification:** `methods: ["FORTRAN IV stanza permutation (Knowles & Tenney 1967 only)", "compatibility-matrix anticombinatorial sieving (SELEC1/SELEC2, language unrecorded)"]`

---

## 3. Pagination Discrepancies & Archival Manuscript Provenance (`BnF Arsenal`)

### Exact Loci & Drop-In Replacements

#### 3.1 [`Abominable_House_Submission_Draft.md`](file:///Users/gaia/burning%20house/Abominable_House_Submission_Draft.md#L144) `L144` & [`Abominable_House_Framing_Notes.md`](file:///Users/gaia/burning%20house/Abominable_House_Framing_Notes.md#L149) `L149` (and [`read.html`](file:///Users/gaia/burning%20house/read.html#L120) `L120`)

- **Current Text (`Submission_Draft.md:144` / `Framing_Notes.md:149`):**
  > `- **Calvino, I.** (1973a). L'incendio della casa abominevole. *Playboy* [Italian edition], February 1973, pp. 58–63. English trans. T. Parks, "The Burning of the Abominable House," in *Numbers in the Dark and Other Stories* (1995), New York: Pantheon, pp. 156–169.`

- **Audit Findings:**
  1. The Italian *Playboy* double issue is **year II, no. 2–3 (February–March 1973)**; published scholarship diverges between **pp. 47–48, 58–60** (Costagliola d'Abele 2024: 79 n. 18 / D'Agostino) and **pp. 46–49** (Cronin 2017: 69), whereas `"pp. 58–63"` is unverified.
  2. Pages **`156–169`** belong to the **UK edition** (**London: Jonathan Cape, 1995**); the **US edition** (**New York: Pantheon Books, 1995**) is paginated **`pp. 176–189`**.
  3. The French archival dossier at **BnF, Bibliothèque de l'Arsenal, Fonds Oulipo, `Don Paul Braffort, 1` (`ff. 53–84`)** should be cited for the 1977/1981 French witnesses (including `ff. 53–61`, the 9 excised French continuation folios, and `ff. 64–77`, the hybrid autograph/typescript draft).

- **Drop-in Replacement (`Submission_Draft.md:144` & `Framing_Notes.md:149`):**
  ```markdown
  - **Calvino, I.** (1973a). L'incendio della casa abominevole. *Playboy* [Italian edition], year II, no. 2–3 (February–March 1973) [cited as pp. 47–48, 58–60 in Costagliola d'Abele 2024: 79 n. 18 / D'Agostino; pp. 46–49 in Cronin 2017: 69; collected in *Prima che tu dica «Pronto»*, Milan: Mondadori, 1993, pp. 144–157, and *Romanzi e racconti*, vol. III, Milan: Mondadori, 1994, pp. 319–332, notes pp. 1242–1243]. English trans. T. Parks, "The Burning of the Abominable House," in *Numbers in the Dark and Other Stories*, London: Jonathan Cape, 1995, pp. 156–169 (US ed., New York: Pantheon Books, 1995, pp. 176–189). French archival dossier in BnF, Bibliothèque de l'Arsenal, Fonds Oulipo, `Don Paul Braffort, 1`, `ff. 53–84` (`ark:/12148/cc98168h/ca19869274`; collated in Costagliola d'Abele, *Chroniques italiennes web*, 47(2), 2024, pp. 73–86).
  ```

#### 3.2 [`CLAIMS.md`](file:///Users/gaia/burning%20house/CLAIMS.md#L9) (`L9`, `L10`) & [`tools/claims.json`](file:///Users/gaia/burning%20house/tools/claims.json#L2) (`L2`, `L15`)

- **Current Text (`CLAIMS.md:9–10`):**
  > `| C14 | Calvino's narrator misprints 12^12 = 8,916,100,448,256 across editions (8,874,296,672,256 in English text; 874,296,672,256 on numbers.html). *Submission Draft §1; live/numbers.html* | **open** | Submission Draft §1 notes both variants against exact BigInt 12^12 = 8,916,100,448,256; printed Pantheon 1995 page 161 and Feb 1973 Playboy p. 61 remain to be Sight-checked for exact digit typography. | Check printed Pantheon (1995) p. 161 and Italian Playboy (1973) p. 61. |`  
  > `| C01 | IBM asked how far a story could be written with a computer (Paris, 1973), and the story first appeared in the Italian edition of Playboy that year. *Submission Draft §1, §4* | **supported** | Esther Calvino's 1995 introduction to Numbers in the Dark and Paul Braffort's Oulipo account ('Prose and Anticombinatorics', 1977 [1998]) both document the 1973 IBM commission and the February 1973 Italian Playboy publication, now cited inline at §1. | Inspect physical February 1973 Italian Playboy pagination (pp. 58–63) if preparing a facsimile plate. |`

- **Drop-in Replacement for [`tools/claims.json`](file:///Users/gaia/burning%20house/tools/claims.json#L2) `L2` and `L15` (regenerating `CLAIMS.md:9–10` via `python3 tools/build_index.py`):**
  ```json
   {"id":"C01","claim":"IBM asked how far a story could be written with a computer (Paris, 1972–1973), and the story first appeared in the Italian edition of Playboy in Feb.–Mar. 1973.","where":"Submission Draft §1, §4","status":"supported","evidence":"Documented in Esther Calvino's 1995 introduction to Numbers in the Dark, Mario Barenghi's Meridiani note (Romanzi e racconti III, 1994, p. 1242), Paul Braffort's retrospective ('L'ordre dans le crime : une expérience cybernétique avec Italo Calvino', Europe no. 815, March 1997, pp. 128–139), and Costagliola d'Abele's archival study of BnF Arsenal Don Paul Braffort 1, ff. 53–84 (2024: 75–83), alongside Calvino's 1977 Pompidou report 'Prose et anticombinatoire' (Atlas de littérature potentielle, 1981, pp. 319–331).","next":"Sight-check physical Playboy Italia year II, no. 2–3 (Feb.–Mar. 1973) to resolve scholarly pagination discrepancy (pp. 47–48, 58–60 per Costagliola d'Abele / D'Agostino vs. pp. 46–49 per Cronin 2017)."},
  ```
  ```json
   {"id":"C14","claim":"Calvino's narrator misprints 12^12 = 8,916,100,448,256 across editions (8,874,296,672,256 in Italian/English text; 8,874,296,662,256 in 1981 Atlas / 2003 NMR p. 184; 874,296,672,256 online/Wikipedia).","where":"Submission Draft §1; live/numbers.html","status":"open","evidence":"Exact BigInt 12^12 = 8,916,100,448,256; Jonathan Cape 1995 p. 157 prints 8,874,296,672,256 and Atlas 1981 / NMR 2003 p. 184 prints 8,874,296,662,256; physical Playboy Italia year II no. 2–3 (Feb.–Mar. 1973) and US Pantheon 1995 (pp. 176–189) remain to be sight-checked.","next":"Sight-check physical Playboy Italia (Feb.–Mar. 1973) and Pantheon (1995, p. 177) for exact digit typography."}
  ```

---

## 4. Quantitative & Architectural Clarifications

### 4.1 Fixed Alphabetical Chronology (`PAE-04` Address Space) vs. `array.html` `ROOT` Rotation

- **Exact Code & Text Loci Verified:**
  - [`paeleo/abominable-house/live/ledger.js`](file:///Users/gaia/burning%20house/paeleo/abominable-house/live/ledger.js#L3) `L3` & `L99–101`: `ORDER=['blackmail','drugging','incitement','knifing','prostitution','gun','tying','assault','seduction','slander','snooping','strangling']`; `run(film)` maps `k = 0..11` strictly in that locked index sequence.
  - [`paeleo/abominable-house/live/numbers.html`](file:///Users/gaia/burning%20house/paeleo/abominable-house/live/numbers.html#L89) `L89`: `<p><b>Order.</b> The index is alphabetical, so the copybook does not say which deed came first. The film plays them in index order; the five rules here do not depend on order.</p>`
  - [`paeleo/abominable-house/live/array.html`](file:///Users/gaia/burning%20house/paeleo/abominable-house/live/array.html#L69) `L69, L179, L258–260, L786`: `permOrder()` places `S.aRoot` at depth 0 of the quadtree address slice, and `leafFilm(permOrder(), S.aPath)` restores canonical `film[0..11]` before calling `recompute()`.
  - [`Abominable_House_Submission_Draft.md`](file:///Users/gaia/burning%20house/Abominable_House_Submission_Draft.md#L108) `L108` (Current):
    > `- **Lens 1 — The Exact Address Map (\`array.html#address\`):** Places every one of the $12^{12}$ films at an exact position with **zero sampling** inside a recursive $4 \times 3$ grid (\`4\` doers × \`3\` victims across twelve levels), colored by exact rule-survival or policy-payout shares (\`50/63 = 79.37%\` for Widow Roessler's life policy), equipped with **deed re-rooting** (turning *"Ogiva strangles the widow"* from scattered dust when strangling is innermost into one solid block when strangling is outermost), **132 single-deed Hamming neighbours**, and exact \`BigInt\` query counts.`

- **Drop-in Replacement for `Abominable_House_Submission_Draft.md:108` (and corresponding `read.html:86`):**
  ```markdown
  - **Lens 1 — The Exact Address Map (`array.html#address`):** Places every one of the $12^{12}$ casting assignments at an exact position with **zero sampling** inside a recursive $4 \times 3$ grid (`4` doers × `3` victims across twelve levels; causal execution chronology in `ledger.js` is held fixed to Parks's twelve-slot index order, leaving the $12! = 479,001,600$ chronological permutation axis $S_{12}$—exact joint `BigInt` space $12! \times 12^{12} = 4,270,826,380,475,341,209,600$—for separate temporal variation). Colored by exact rule-survival or policy-payout shares (`50/63 = 79.37%` for Widow Roessler's life policy), the map is equipped with **inspection-tree deed re-rooting** (`ROOT`, which rotates hierarchical coordinate slicing so *"Ogiva strangles the widow"* coalesces from scattered dust into one solid block without altering causal execution order), **132 single-deed Hamming neighbours**, and exact `BigInt` query counts.
  ```

- **Drop-in Clarification for `paeleo/abominable-house/live/numbers.html:89`:**
  ```html
  <p><b>Order.</b> The copybook’s index is alphabetical because its page numbers burned away, leaving <span class="num">12! = 479,001,600</span> possible chronological orders (<span class="num">12! × 12<sup>12</sup> = 4,270,826,380,475,341,209,600</span> ordered histories). <code>PAE-04</code>’s 12-digit film address fixes causal playback to Parks’s index order (and <code>array.html</code>’s <code>ROOT</code> control rotates tree-inspection order only); the story’s five static rules do not depend on chronological order, whereas sequential ledger survival and rope locks do.</p>
  ```

---

### 4.2 Screened Cut `#1541585241617` (`0.596`) Bound-Widow Contradiction & Dual Resolution

- **Exact Code & Text Loci Verified:**
  - [`Abominable_House_Submission_Draft.md`](file:///Users/gaia/burning%20house/Abominable_House_Submission_Draft.md#L98) `L98` (`read.html:82`): `...for MCTS lookahead (*The Most Likely Story*, film 1,541,585,241,617, 3 min 23 s)...`
  - Also hardcoded as default screening address in [`paeleo/abominable-house/index.html`](file:///Users/gaia/burning%20house/paeleo/abominable-house/index.html#L135) `L135`, [`live/film.html`](file:///Users/gaia/burning%20house/paeleo/abominable-house/live/film.html#L664) `L664, L695`, [`live/guide.html`](file:///Users/gaia/burning%20house/paeleo/abominable-house/live/guide.html#L157) `L147–160, L664`, and [`live/array.html`](file:///Users/gaia/burning%20house/paeleo/abominable-house/live/array.html#L121) `L121`.
  - Verified against [`live/ledger.js`](file:///Users/gaia/burning%20house/paeleo/abominable-house/live/ledger.js#L71) `L71–72, L92` & `story.js`: `#1541585241617` decodes to `[2,0,10,9,2,9,9,4,0,10,9,5]` (`STORY.score = 0.59635` / `0.596`). At `VII Tying` (`k=6`), `O→R` sets `tiedUntil.R = 9`; at `IX Seduction` (`k=8 < 9`), Widow Roessler acts while still bound (`R→B`), recording `impossible: [{k: 8, who: 'R', why: 'tied'}]`. Among its `132` single-deed Hamming-1 neighbors, `28` score higher, led by **`#1541584246289`** (`VII: B→O`, `STORY.score = 0.79139` / `0.791`, `0` contradictions); alternatively, keeping the exact casting `#1541585241617` and permuting chronology so **`IX` executes before `VII`** yields **`0` contradictions**.

- **Drop-in Replacement for `Abominable_House_Submission_Draft.md:98` (and `read.html:82`):**
  ```markdown
  4. **BDI, Hassabis Constructive Memory, and Park's Reflection Stream:** Classical **Belief–Desire–Intention (BDI)** committed plans (**Bratman 1987**; **Rao and Georgeff 1995**) are paired with **Demis Hassabis's** thesis on constructive episodic simulation (**Hassabis et al. 2007, 2017**; **Vezhnevets et al. 2023**) for MCTS lookahead (*The Most Likely Story*, `film 1,541,585,241,617`, `3 min 23 s`, believability `0.596`—an instructive soft-heuristic specimen in which Widow Roessler acts while still bound at Deed IX after Ogiva ties her at Deed VII, a contradiction cleared either by the single-deed Hamming-1 casting repair `film 1,541,584,246,289` at `VII: B→O`, believability `0.791`, or by permuting chronology so `IX` precedes `VII`) and **Joon Sung Park et al.'s (2023)** timestamped **Observation / Reflection / Plan** stream (triggering syntheses when accumulated importance reaches `14`), structured compatibly with **GOLEM** belief states (**Pianzola et al. 2025: 200–203**). Pressing **`T ZERO`** triggers a Genettean descriptive pause (**Yeager 2025: 558–560**), displaying all twelve counterfactual branches.
  ```

---

### 4.3 `numbers.html`'s `5,112,676,800` Degree-Balance vs. Calvino's Full Aesthetic Symmetry (`746,496`)

- **Exact Loci Verified:**
  - [`paeleo/abominable-house/live/numbers.html`](file:///Users/gaia/burning%20house/paeleo/abominable-house/live/numbers.html#L99) `L99`:
    > `<aside class="side"><p><b>How the aesthetic count is exact.</b> A balanced story is a 4 × 4 table of how many times each tenant did something to each other (no diagonal), with every row and column summing to 3. There are 138 such tables. Each table can be ordered in 12! / (product of its cells’ factorials) ways. The sum is 5,112,676,800.</p></aside>`
  - [`paeleo/abominable-house/live/numbers.html`](file:///Users/gaia/burning%20house/paeleo/abominable-house/live/numbers.html#L205) `L205` (and `L165, L176`):
    > `['aesthetic','each tenant commits three deeds and suffers three','Calvino’s symmetry',sym,'exact'],`
  - Also echoed in [`paeleo/abominable-house/paper.html:219`](file:///Users/gaia/burning%20house/paeleo/abominable-house/paper.html#L219), [`paeleo/abominable-house/index.html:180`](file:///Users/gaia/burning%20house/paeleo/abominable-house/index.html#L180), and [`paeleo/abominable-house/whole-house.html:184`](file:///Users/gaia/burning%20house/paeleo/abominable-house/whole-house.html#L184).

- **Mathematical & Philological Explanation:**
  `5,112,676,800` counts 12-slot sequences in which each of the 4 tenants commits 3 deeds and suffers 3 deeds **allowing repeated perpetrator–victim pairs** across the 138 zero-diagonal $4\times 4$ integer matrices with row/column sums equal to 3 (matching the partial symmetry enforced by `SELEC2` in *NMR* 2003: 186–187). In *"Prose et anticombinatoire"* (*Atlas* 1981: 326–328; *NMR* 2003: 185–186), however, Calvino's **full Esthetic Constraints** group the 12 deeds into **4 objective classes of 3 deeds each** (*appropriation of will*, *appropriation of a secret*, *sexual appropriation*, *murder*) and require:
  1. Non-self pairs ($A \neq V$);
  2. Each tenant perpetrates 3 actions (**one on each of the 3 others**) and suffers 3 actions (**one from each of the 3 others**)—using all 12 distinct directed pairs **once each**;
  3. Each tenant's 3 perpetrated actions belong to **3 different objective classes**, and their 3 suffered actions belong to **3 different objective classes**;
  4. **No within-class commutativity** (`X→Y` and `Y→X` never appear in the same 3-deed class).  
  There are `32` valid unordered 3-pair sets per class, `576` ordered partitions of the 12 directed pairs into the 4 objective classes, and $(3!)^4 = 1,296$ assignments of the 3 pairs to the 3 labeled deeds within each class, yielding **`576 × 1,296 = 746,496`** castings (`0.00000837%` of $12^{12}$).

- **Drop-in Replacement for `paeleo/abominable-house/live/numbers.html:99`:**
  ```html
  <aside class="side"><p><b>Two exact symmetry counts: 5,112,676,800 vs. 746,496.</b> Allowing repeated pairs, a degree-balanced story (<code>SELEC2</code>) is one of 138 zero-diagonal 4 × 4 tables whose rows and columns sum to 3; ordering each in 12! / (product of cell factorials) ways gives <span class="num">5,112,676,800</span>. Imposing Calvino’s full <i>Prose et anticombinatoire</i> aesthetic rules—each of the 12 pairs used once across four 3-deed classes, one per class done and suffered, with no within-class reversal—leaves <span class="num">576 × (3!)<sup>4</sup> = 746,496</span> castings.</p></aside>
  ```

- **Drop-in Replacement for `paeleo/abominable-house/live/numbers.html:205` (adding the exact `746,496` row beside `5,112,676,800`):**
  ```javascript
   ['aesthetic (degree balance)','each tenant commits 3 deeds and suffers 3 (repeated pairs allowed)','SELEC2 degree symmetry',sym,'exact'],
   ['aesthetic (full 4-class bijection)','all 12 pairs used once across four 3-deed classes; 3 distinct classes done/suffered; no intra-class X↔Y','Calvino’s full symmetry',746496,'exact'],
  ```
  *(And in `paper.html:219`, `index.html:180`, and `whole-house.html:184`, update the row label from `"Calvino's symmetry, three deeds done and three suffered each"` to `"Degree-balanced symmetry (three done, three suffered each, repeated pairs allowed; Calvino's full 4-class pair-bijective symmetry leaves 746,496)"`.)*
