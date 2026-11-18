# Independent ADHO DH2027 Peer Review (`reviewer-literature`: Literary & Oulipo Philology Specialist)

- **Manuscript Evaluated:** *The Flour Sack and the Sieve: Reading Calvino through an Editable Film* (`working/proposal-v1.md`, frozen state)
- **Subagent ID:** `52548b73-6081-4bb3-9e66-9463e4aaa24d` (Fresh isolated context)
- **Track & Format:** Digital Art(s) Track · Short Paper (`1,000–1,250` words; measured body + headings + figure caption = `~1,141` words excluding title/byline, `~1,169` words with title/byline, well within limit)
- **Theme:** *Creativity*

---

## 1. ADHO Weighted Score Table (`{0, 3, 6, 8, 10}` Scale)

| Criterion | Description | Weight | Raw Score (`{0,3,6,8,10}`) | Weighted Points |
| :--- | :--- | :---: | :---: | :---: |
| **Criterion 1** | State of knowledge & practices, with useful references | 20% | **6** | **1.20** |
| **Criterion 2a** | Advance beyond relevant work in approach, method, application, or findings | 20% | **8** | **1.60** |
| **Criterion 3a** | Methodological detail to understand what was done and why | 20% | **6** | **1.20** |
| **Criterion 4** | Broaden relevant topics, approaches, perspectives, or recognition of scholarship | 15% | **8** | **1.20** |
| **Criterion 5** | Clear structure and language for an interdisciplinary audience | 15% | **6** | **0.90** |
| **Criterion 6** | Overall recommendation | 10% | **6** | **0.60** |
| **TOTAL** | **Exact Weighted Score** | **100%** | — | **6.70 / 10.00** |

---

## 2. Philological Verification Audit (Dates, Locators, & Secondary-Source Slips)

1. **Calvino 1995 [1973], 156–69 (*Numbers in the Dark and Other Stories*, trans. Tim Parks, Jonathan Cape):**
   - **Verified:** Year (`1995`), original Italian year (`1973`, *Playboy* Italia, Feb–Mar 1973), publisher (`Jonathan Cape`), translator (`Tim Parks`), and page span (`156–69`) are accurate.
   - **Close-reading / translation-philology caveat:** In Calvino's 1973 Italian text (*"L'incendio della casa abominevole"*), the charred copybook's back cover lists twelve transitive infinitives in strict Italian alphabetical order (*Accoltellare, Diffamare, Drogare, Indurre al suicidio, Legare e imbavagliare, Minacciare con pistola, Prostituire, Ricattare, Sedurre, Spiare, Strozzare, Violentare*). Tim Parks (1995) re-ordered them to approximate an English alphabetical index (*Blackmail, Drugging, Incitement to Suicide, Knifing, Prostitution, Threatening with a Gun, Tying and Gagging, Rape, Seduction, Slander, Snooping, Strangling*). Because *PAE-04* freezes Parks's English index order as chronological story time (`I–XII`), the two-slot rope carryover (`VII Tying` → `VIII` → `IX Seduction`, `tiedUntil.R = 9`) relies on **Parks's 1995 English re-sorting**; and `proposal-v1.md` renames `VIII` (*Violentare* / *Rape*) to `"curtained assault"` without noting the lexical/staging choice.

2. **Duncan 2012, 93–109 (`101–5`) (*Comparative Literature* 64, no. 1):**
   - **BLOCKER DOI Error:** Author, title, journal, volume/issue (`64 (1)`), and full page range (`93–109`) are accurate, and Duncan's discussion falls within `101–5`. **However, the DOI (`https://doi.org/10.1215/00104124-1454145`) is non-existent.** The true Duke University Press DOI is **`https://doi.org/10.1215/00104124-1539226`**.

3. **Albani 2024, 49–56 & Costagliola d'Abele 2014, 201:**
   - **MAJOR Secondary-Source & Venue Slip:** Direct inspection of `ESSAY-TRACES/AlbaniCalvinoConferenceInglese (1).pdf` proves `Costagliola d'Abele 2014, 201` was lifted via Albani p. 52 n. 16 (truncating *L'«Oulipo» e Italo Calvino* to *L'Oulipo e Calvino*), Albani p. 52 n. 16 reads `"in a monthly meeting at François Le Lionnais"` (`8 November 1972`) before unanimous election on `14 February 1973` (not `"an Oulipo luncheon"`), and `Albani` (`pp. 49–56`, PDF mod-date May 2025) is a paginated edited publication, not an unlocated `"Conference paper"`.

4. **Calvino 2003 [1977], 183–87 & Braffort 1997, 128–39:**
   - **Braffort 1997:** Verified (*Europe* 815: 128–39).
   - **Calvino 2003 [1981]:** First published in Oulipo's *Atlas de littérature potentielle* (`Gallimard, 1981, 319–31`), translated by **Warren F. Motte Jr.** (*Oulipo: A Primer of Potential Literature*, 1986; repr. *New Media Reader* 2003, 183–87). `SELEC2` was Braffort's *pre-temporal* filter whose surviving corpse-blackmail anomaly motivated sequential constraints.

5. **Cronin 2017, Berkman 2022, Pierazzo 2025, McCarty 2004, Knowles & Tenney 1967, Benmergui 2023, Krämer 2023:**
   - **Krämer 2023:** Conceptually misapplied to flour-sack violence; Krämer's *"cultural technique of flattening"* theorizes **2D diagrammatic/tabular spatialization** (which fits *PAE-04*'s `4×12` strand tableau, `T ZERO` grid, and `12×12` policy counter), whereas expressive non-human sack performance belongs to Thomas & Johnston's (1981) Disney flour-sack animation tradition.

---

## 3. Structured Issue Table

criterion and score | quoted passage or exhibit locator | severity (BLOCKER / MAJOR / MINOR) | strongest objection | concrete repair | strength to preserve | what would change the verdict
--- | --- | --- | --- | --- | --- | ---
Criterion 1: `6` (also Criterion 6: `6`) | `proposal-v1.md`, lines 55 & 75 (`10.1215/00104124-1454145`) | **BLOCKER** | Non-existent DOI paired with AI-verification claim. | Replace with verified Crossref DOI `https://doi.org/10.1215/00104124-1539226` and state verification scope accurately. | Duncan (2012, 101–5) is the exact right literary interlocutor. | Verified DOI + accurate AI statement lifts C1 toward `8`.
Criterion 3a: `6` | `proposal-v1.md`, lines 18, 77–79 (`check-pae04.cjs, pinned at commit 2f3a56e20b4e`) | **BLOCKER** | `check-pae04.cjs` is in `burning-house/dh2027-abominable-house/`, not in `bolas` commit `2f3a56e20b4e` (where `policies.html` also 404s on Pages). | Distinguish the `bolas` artwork pin (`2f3a56e20b4e`) from the `burning-house` companion verification archive (`dh2027-abominable-house/check-pae04.cjs` and live `policies.html`). | Pinning SHA-256 hashes and dual enumeration is exemplary computational philology. | Accurate repository/path attribution lifts C3a to `8`.
Criterion 1: `6` | `proposal-v1.md`, lines 10, 59, 71 (`Albani 2024`, `Costagliola d'Abele 2014`) | **MAJOR** | Secondary-source title truncation, `"luncheon"` vs. `"monthly meeting at François Le Lionnais"`, and unlocated `"Conference paper"` venue. | Fix meeting phrasing (`8 November 1972` monthly meeting; `14 February 1973` unanimous admission), give full *L'«Oulipo» e Italo Calvino* title with honest `cited in` (or verified venue for Albani). | Archival 1972–73 Oulipo dates ground the essay immediately. | Clean bibliographic provenance lifts C1 to `8–10`.
Criterion 2a: `8` (and Criterion 3a: `6`) | `proposal-v1.md`, lines 10, 16, 47–49 | **MAJOR** | Fixing Parks's English index (`I–XII`) forecloses `Strangling → Knifing` permutations; `IV` survival rule and `w[8]` sign-flip mechanism are left unexplained. | Frame fixing Parks's English index as an artistic constraint trading $12!$ permutations for shared base-12 addresses; explain non-Belindo knifing survival and Belindo-exclusion concentration onto `Ogiva → Roessler`. | Non-commuting mortality models and non-monotonic payout flip are genuinely novel findings. | Naming the index trade-off and causal mechanisms lifts C2a toward `10` and C3a to `8`.
Criterion 1: `6` (and Criterion 5: `6`) | `proposal-v1.md`, lines 12, 43 (`Krämer 2023`, `curtained assault`) | **MAJOR** | Krämer's flattening is 2D tabular inscription, not flour-sack character abstraction; `VIII` (*Rape* / *Violentare*) → `assault` is unremarked. | Credit Johnston & Thomas (1981) for flour-sack animation, apply Krämer (2023) to *PAE-04*'s 2D tabular views, and note `VIII` (*Rape*) is staged behind a curtain as `assault`. | Intelligent artistic handling of transgressive headings. | Theoretical precision + candor lifts C1 and C5.
Criterion 1: `6` | `proposal-v1.md`, lines 10, 69 (`Calvino 2003 [1977]`, `SELEC2`) | **MINOR** | Use `[1981]`, credit Warren F. Motte Jr., and note `SELEC2` was pre-temporal. | Update citation and 1-clause `SELEC2` description. | Concrete cut-throat blackmail anomaly sets up `PAE-04` vividly. | Cleans up Oulipo genealogy.
Criterion 2a: `8` / Criterion 5: `6` | `proposal-v1.md`, lines 6, 47, 51 & `Figure 1` | **MINOR** | Contrast `IX` (narrative shift under invariant policy void) with `IV` (`3399208098824 → 3397918153736`, direct payout flip); gloss `T ZERO`, `PIE`, shared `'torn'` glyph, and remove off-crop reading panel claim from Fig. 1 caption. | Add 1-clause `IV` contrast and gloss UI/visual markers cleanly. | Paragraph 1 (`"Four tenants are dead..."`) is strongest in draft—preserve. | Lifts C5 and C6 to `8–10`.

