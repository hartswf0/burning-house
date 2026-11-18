# ADHO DH2027 Independent Peer Review (`reviewer-method`: Computational & Reproducibility Specialist)

**Submission:** *The Flour Sack and the Sieve: Reading Calvino through an Editable Film* (`proposal-v1.md`)  
**Subagent ID:** `5e4ad3ca-8f73-4af2-9fb6-1d2ba0cb209a` (Fresh isolated context)

## Weighted ADHO Score: **7.30 / 10.00** (Weak Accept / Conditional on Reproducibility & Parameter Repairs)
- Criterion 1 (20%): **8** (`1.60`)
- Criterion 2a (20%): **6** (`1.20`)
- Criterion 3a (20%): **8** (`1.60`)
- Criterion 4 (15%): **8** (`1.20`)
- Criterion 5 (15%): **6** (`0.90`)
- Criterion 6 (10%): **8** (`0.80`)

## Key Findings & Required Repairs
1. **State All 5 Binary Film Rules & Drop Misattributed `"narrow clause"` (`MAJOR`, Criterion 2a):** Name all 5 rules explicitly in prose (`Belindo neither knifes nor is strangled; tying Belindo requires threatening Belindo with a gun; a slanderer neither snoops on nor blackmails the same target; no victim is both knifed and strangled`), giving the exact closed-form factorization $63 \times 117 \times 1{,}452 \times 12^5 = 2{,}663{,}172{,}255{,}744$. Drop `"narrow clause"` from Widow Roessler's life policy (`broad` in `policies.html` governs only Belindo's tour policy `void4`; Widow Life depends solely on `f`, `q`, and `(KNF, STR)`).
2. **Clarify `T ZERO` `fanDist` Formula vs. Post-Hoc Untied Renormalization (`MAJOR`, Criterion 2a):** Identify `PIE = (0.50, 0.50, 0.40)` in `film.html` (`fanDist`, $\tau = 0.08 + 1.6E = 0.72$, $p_i \propto U_i^{1/\tau}$), and state clearly that `T ZERO` displays unmasked weights (`0.057%` for `R→B`, `22.992%` for `O→I`, dimmed on tied cells), while `23.023%` is renormalized across the nine untied pairs.
3. **Algorithmic Terminology & Source Pinning (`MAJOR`/`MINOR`, Criteria 2a & 5):** Replace `"dynamic programming"` with `"factorized subgroup enumeration"` (`policies.html` multiplies three independent clique counts `ZA × ZB × ZC × 12`). Reword the `check-pae04.cjs` locator so `2f3a56e20b4e` modifies the pinned `PAE-04` source while `check-pae04.cjs` is bundled in the `burning-house` verification package.
4. **Pre-`IV` vs. Post-`IV` Injury & Base-12 Prefix (`MINOR`, Criterion 4):** Clarify that Roessler enters `IV` without prior injury (so she survives `IV` in `ledger.js`, though `IV` leaves her `'torn'` and `'emptied'`), and fix the base-12 prefix string in `evidence.md` (`1541585241617 = 20A929940A95₁₂`, `1541585260625 = 20A92994BA95₁₂`).

