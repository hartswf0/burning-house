# Executive Review Mirror — *PAE-04* ADHO DH2027 Portfolio (`review.md`)

> *Compact executive mirror of [reviews.md](file:///Users/gaia/burning%20house/dh2027-abominable-house/reviews.md) and [working/wave4-audit.md](file:///Users/gaia/burning%20house/dh2027-abominable-house/working/wave4-audit.md), fulfilling the `SCION_DH2027_Abominable_House.xml` review artifact contract.*

- **Target Venue:** ADHO Digital Humanities 2027 (University of Galway · Theme: *Creativity* · **Digital Art(s) Track** · Open Peer Review)
- **Author:** Watson Hartsoe · Georgia Institute of Technology
- **Gate & Review Status:** **`PASS` (`0` Unresolved Defects; `50 / 50` Cold Critic Findings + `2 / 2` Wave 4 Verifier Bounces Closed; `paeleo/` & `lab7/` `100%` Read-Only Clean)**

## 1. Final Wave 4 ADHO Discrete Scores & `select_top_k = 2` Decision

| Rank | Deliverable (`Markdown` / `PDF`) | Official / Inline Words | PDF Pages & SHA-256 | `critic-literary` | `critic-method` | `critic-arts` | **Final Mean** | Decision |
| :---: | :--- | :---: | :--- | :---: | :---: | :---: | :---: | :--- |
| **`#1`** | **Beam 3:** [long-paper.md](file:///Users/gaia/burning%20house/dh2027-abominable-house/long-paper.md) / [long-paper.pdf](file:///Users/gaia/burning%20house/dh2027-abominable-house/long-paper.pdf) | `2,799` / `2,934` (`2,500–3,000`) | `8 pp.` · `dd99ae4c10ffd4e7…` | `97.0` | `97.0` | `97.0` | **`97.00 / 100`** | **`select_top_k` #1 (Flagship Long Paper)** |
| **`#2`** | **Beam 2:** [paper.md](file:///Users/gaia/burning%20house/dh2027-abominable-house/paper.md) / [paper.pdf](file:///Users/gaia/burning%20house/dh2027-abominable-house/paper.pdf) + [ai-use.md](file:///Users/gaia/burning%20house/dh2027-abominable-house/ai-use.md) | `1,136` / `1,209` (`1,000–1,250`) | `4 pp.` · `631a01dfbc663d09…` | `97.0` | `93.0` | `93.0` | **`94.33 / 100`** | **`select_top_k` #2 (Top Short Paper)** |
| **Comp.** | **Demo:** [poster-demo.md](file:///Users/gaia/burning%20house/dh2027-abominable-house/poster-demo.md) / [poster-demo.pdf](file:///Users/gaia/burning%20house/dh2027-abominable-house/poster-demo.pdf) + [side-panel-guide.html](file:///Users/gaia/burning%20house/dh2027-abominable-house/side-panel-guide.html) | `627` / `659` (`500–750`) | `3 pp.` · `d3bed02cb1e90e3c…` | `97.0` | `96.0` | `90.0` | **`94.33 / 100`** | **Submit as Non-Overlapping Live Demo** |
| **`#3`** | **Beam 1:** [proposal.md](file:///Users/gaia/burning%20house/dh2027-abominable-house/proposal.md) / [proposal.pdf](file:///Users/gaia/burning%20house/dh2027-abominable-house/proposal.pdf) | `1,142` / `1,208` (`1,000–1,250`) | `3 pp.` · `04e2d0c1d3b718aa…` | `83.0` | `83.0` | `82.0` | **`82.67 / 100`** | **Archive (`#3`)** |

## 2. Verification & Submission Guardrails

1. **Programmatic Gatekeepers (`Exit 0`):** `node dh2027-abominable-house/working/check-all-manuscripts.cjs`, `node dh2027-abominable-house/reproduce.cjs paeleo/abominable-house/live` (read-only default, `73,627 B`, `2a04da30…`), `check-pae04.cjs`, and `reproduce-deed-iv.cjs` all pass with `0` defects and `100%` 1-to-1 reference parity (`62/62`, `29/29`, `21/21`, `20/20`).
2. **ADHO Sole-Presenting-Author & Non-Overlap Rule:** Never submit `long-paper.pdf` and `paper.pdf` concurrently (shared Deed `IV` `#3399208098824 → #3397918153736` and `78,022,624,680` false-void core). Pair **Option A** (`long-paper.pdf` + `poster-demo.pdf`), **Option B** (`poster-demo.pdf` for *PAE-04* if already sole presenting author on a paper for *By What Light*), or **Option C** (`paper.pdf` + `poster-demo.pdf`); see [author-handoff.md](file:///Users/gaia/burning%20house/dh2027-abominable-house/author-handoff.md).
