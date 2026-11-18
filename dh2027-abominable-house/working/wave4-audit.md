# Wave 4 Repair-Verification Audit (`PAE-04` DH2027)

- **Auditor:** `verifier` · 2026-11-13
- **Scope:** Every Wave 4 patch (`#48`–`#61`) responding to the cold reviews in `reviews/critic-{arts,literary,method}.md` (`#44`–`#46`) and the coordinator's dispatch (`#47`).
- **Verdict:** **`[PASS]` — `0` unresolved defects.** `working/check-all-manuscripts.cjs` exits `0` across all 4 manuscripts, `ai-use.md`, `evidence.md`, `evidence.jsonl`, `side-panel-guide.html` and `exhibit/`. `paeleo/` and `lab7/` have `0` modified files.

## 1. Final manuscripts and PDFs

| File | Official / inline words (target) | Ref parity | PDF pages | PDF SHA-256 |
| :--- | :--- | :---: | :---: | :--- |
| `long-paper.md` | `2,799` / `2,934` (`2,680–2,830` / `≤2,940`) | 62/62 | 8 | `dd99ae4c10ffd4e7…` |
| `paper.md` | `1,136` / `1,209` (`1,115–1,155` / `≤1,210`) | 29/29 | 4 | `631a01dfbc663d09…` |
| `proposal.md` | `1,142` / `1,208` (`1,115–1,155` / `≤1,210`) | 21/21 | 3 | `04e2d0c1d3b718aa…` |
| `poster-demo.md` | `627` / `659` (`580–680` / `≤729`) | 20/20 | 3 | `d3bed02cb1e90e3c…` |

All 18 PDF pages were rasterized (`pdftoppm`) and inspected. All 4 PDFs were rendered after the last source edit (02:56 vs. 02:51). Every figure is placed correctly, there are no raw TeX tokens (the only `$` is the intended "`$0`"), and the `#55` fixes appear in the PDF text.

## 2. Defects caught in Wave 4 (all fixed and re-verified)

| Bounce | Owner | Defect | Fix |
| :--- | :--- | :--- | :--- |
| `#53 → #54` | historian | `ai-use.md:52` listed six *Six Memos* axes for a 3-D grid. The real axes are `ex/mu/vi` = Exactitude × Multiplicity × Visibility (`atlasdata.js`, `evals = 43000`, `91` cells). The §5.3 and §5.4 headings had wrong manuscript titles. | Fixed |
| `#55 → #56/57/58/59` | policy-sieve, historian, dh-comparator, cinema-eye | **`#1541585241617` was claimed to be in the `78,022,624,680` false-void class.** That class lives inside `FILM ∩ LEDGER_OK`, and `LEDGER_OK` requires `impossible = []` (`reproduce.cjs:333`). The screened cut has `impossible = [{k:8,R,tied}]`, so it is excluded. The correct in-class specimens are `1541585260625` and `1541584246289`. The error appeared in `long-paper.md:47`, `paper.md:40`, `proposal.md:42`, `side-panel-guide.html` Card 10, and `fig-four-projections.svg/png`; Wave 2 had missed it. | Fixed in all 5 places plus `evidence.md:78–80` |

## 3. Engine-verified claims, including corrections to the critics

- `reproduce.cjs` (`73,627` B, `2a04da30…`) is read-only by default. `--write-json` produces output byte-identical to `working/replay-metrics.json`.
- `STORY.mcts` uses `c = 0.35` with Park–Miller MINSTD `seed=1` (`story.js:59`), as `ai-use.md` says. critic-method's claim of "c=0.6, Math.random" is wrong.
- `logP`: `−25.42` for `#1541585241617`, `−22.10` for `#1541585260625` (critic-method had them swapped).
- `CROSSED.strands #3397918153736`: B `.249` POSS, I `.343` PLAU, O `.268` POSS. critic-method's I `.3887` is wrong.
- Deed `IV` audience at k=3: `0.80/0.29/0.81/0.06` vs. `1.01/0.26/0.81/0.13`. Screened Deed `IX` audience: `1.50/0.22/0.18/0.03`.
- The `+2.5s memory O` beat before `VIII` on `#3399208098824` is Ogiva's **witness memory of `II` (I→R, the cup)**, weight `0.35`. It is not the "guilt memory 0.357" critic-arts described.
- `T ZERO` (`tzero-ix` plate): all 12 `fanDist(8)` p values and `STORY.rate` raw values match the engine (O→I `.2299`/`.90` … R→B `.00057`/`.03`).
- `fig-policies-sieve` marginals: KNF OR `6/63`, STR OR `7/63`, derived from the 63-cell `{KNF,STR}` clique.
- PIE: Deed VII O→R moves `36.79% → 38.01%` as I goes 0→1. Deed IV I→R is I-invariant (`7.880%`). The guide widget's max error is `|Δ| = 4.9e-7`.
- `Hartsoe 2026c` commit `58d3c58…` resolves on the GitHub API (200). The `Hartsoe 2024` and *By What Light* URLs return 200.
- `side-panel-guide.html`: no external links, fonts or scripts. A headless Chrome render is clean, and every replica readout matches the engine.

## 4. Ready for re-review

All repaired files and the 4 PDFs are frozen for critic re-scoring and the final `select_top_k = 2` decision.
