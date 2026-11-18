# Methodological & Computational Specification (`method.md`)

## 1. Overview: Controlled Replay as Digital Humanities Method

To analyze Watson Hartsoe's PAE-04 (*The Burning of the Abominable House*, after Italo Calvino's 1973 *"L'incendio della casa abominevole"*) without conflating authorial prose, browser UI affordances, and actual state-machine execution, our method combines **exact combinatorial enumeration** with **single-variable counterfactual replay** in an isolated Node.js virtual machine (`node:vm`). Rather than sampling loosely or treating generative scores as opaque black boxes, every quantitative and interpretive claim in this study is tied to:

1. **Pinned Source Provenance:** Read-only execution against the exact browser runtime modules in `paeleo/abominable-house/live/` (`kit.js`, `ledger.js`, `story.js`, `agents.js`, `crossed.js`, `policies.html`, `player.html`, `numbers.html`, `atlas.js`, `atlasdata.js`) and the companion frame-expanded engine in `lab7/by-what-light/film-src/engine.js`, verified by SHA-256 digests.
2. **Deterministic Single-Script Reproduction:** A standalone CommonJS verification suite (`dh2027-abominable-house/reproduce.cjs`, `73,627` B) that runs **100% read-only** by default, embeds the canonical `<proof_case id="deed-iv-and-the-widow">` assertions (`121/144`, `50/63`, `3399208098824` vs `3397918153736`), and extends them to recompute all population denominators, all `1,728` three-deed openings, the complete `132`-neighbor Hamming-1 sphere around the screened cut (`1541585241617`), and the bedroom optical-darkness intervention (optionally serializing full machine-readable output via `--write-json working/replay-metrics.json`).

### Reproduction Command

From the workspace root (`/Users/gaia/burning house`):

```bash
# 100% read-only verification (writes zero files on disk):
node dh2027-abominable-house/reproduce.cjs paeleo/abominable-house/live

# Optional regeneration of structured JSON metrics:
node dh2027-abominable-house/reproduce.cjs paeleo/abominable-house/live --write-json dh2027-abominable-house/working/replay-metrics.json
```

- **Verified Environment:** Node.js `v23.6.0` (`darwin-arm64`), zero external npm dependencies (`node:assert/strict`, `node:crypto`, `node:fs`, `node:path`, `node:vm`).
- **Runtime:** ~9 seconds wall-clock for all exact BigInt dynamic programs, 1,728-opening continuations, and 132-neighbor multi-model evaluations; exits `0` iff all structural assertions pass.

### Pinned Runtime SHA-256 Manifest

| Module / File | Role in Runtime | SHA-256 Digest |
|---|---|---|
| `paeleo/abominable-house/live/ledger.js` | Deterministic 12-deed causal ledger, PLoT, Barthes, House of Dust frames | `af09d91bf71d124468d0f732f267854232a0341244f793d3f3bcdf66d07ade31` |
| `paeleo/abominable-house/live/story.js` | LEGOS motives/targets, Calvino soft laws, MCTS, Kurosawa `lies` | `e340c0bbc83579baa632503fa0fb746122b920546ff59cbf8a9a94b9a4edc842` |
| `paeleo/abominable-house/live/agents.js` | PIE utility, BDI plans, Park et al. memory stream & reflection | `8f476b139dc06b0d1e82659e6f9ea4bff60e0e6b0d56e1fb508a34307d285807` |
| `paeleo/abominable-house/live/crossed.js` | Inverse-planning `audience`, I²P `author`, Castle `strands`, `openings` | `31d01cadb96f15d2b4e3edd775fdfa751c7e7cc7ba46e4af67c9351211795456` |
| `paeleo/abominable-house/live/kit.js` | Canvas proportions & granular sound engine (`K`) | `32485768b649cccea9d441d16762a50405f9120456762b46480ead04930dd4b5` |
| `paeleo/abominable-house/live/policies.html` | Factored 3-group insurance sieve (`//CORE..//UI` SHA-256: `2684d528ff...`) | `9f0cbd3960c7fcd544884c256e0c81cadc2d8332d240ea9351b081dc59910ee9` |
| `paeleo/abominable-house/live/player.html` | Base-12 film address encoder/decoder (`enc`, `dec`, lines 89–90) | `6c53bf235062d22f1661eb0251c762f9ff54dbd4d23853c2aa699eb709b24140` |
| `paeleo/abominable-house/live/numbers.html` | Quantitative essay & precomputed `const D` archive summary | `61c93c6b77322fb989c6d17767bcad7d7cf37b983c3c6253aecef5238ecb762e` |
| `paeleo/abominable-house/live/atlasdata.js` | 6,030-story evaluation corpus + 91/125 Six Memos MAP-Elites grid | `126fdf51af242f997ba190da542c13d1e347e5695de1d8dd99ea3072f580fc37` |
| `lab7/by-what-light/film-src/engine.js` | 25-digit frame-expanded state-space DP (`By What Light`) | `599cc3b2542e20eee6bf5ac1898d8f2c23376c11d10ec6c2182b02c20b2aa8f6` |

---

## 2. Formal State-Space Indexing & Cast-Order Bijection

A film (or insurance scenario) assigns an ordered pair of distinct tenants $(A_k, V_k) \in \mathcal{P}$ ($|\mathcal{P}| = 4 \times 3 = 12$) to each of the 12 deeds in fixed copybook alphabetical order (`ledger.js` line 3):

$$\text{ORDER} = (\text{blackmail}_0,\ \text{drugging}_1,\ \text{incitement}_2,\ \text{knifing}_3,\ \text{prostitution}_4,\ \text{gun}_5,\ \text{tying}_6,\ \text{assault}_7,\ \text{seduction}_8,\ \text{slander}_9,\ \text{snooping}_{10},\ \text{strangling}_{11}).$$

Given a digit vector $d = (d_0, d_1, \dots, d_{11}) \in \{0,\dots,11\}^{12}$, `player.html` (`lines 89–90`) defines the big-endian base-12 bijection onto $\{0, \dots, 12^{12}-1\}$:

$$\operatorname{enc}(d) = \sum_{k=0}^{11} d_k \, 12^{11-k}, \qquad d_k = \left\lfloor \frac{n}{12^{11-k}} \right\rfloor \bmod 12.$$

Because $12^{12} = 8,916,100,448,256 < 2^{53}-1 = 9,007,199,254,740,991$, IEEE-754 double-precision integers represent every address without rounding loss.

### The Cast-Order Involution ($\pi$)

Cross-module verification requires applying an explicit coordinate bijection because PAE-04 uses **two different cast orderings** when enumerating $\mathcal{P} = \{(a,b) : a \neq b\}$:
- **Ledger / Film Bank Coordinates (`IDS = ['R','B','I','O']`):** `0:RB, 1:RI, 2:RO, 3:BR, 4:BI, 5:BO, 6:IR, 7:IB, 8:IO, 9:OR, 10:OB, 11:OI`.
- **Policy Sieve & *By What Light* Coordinates (`TS = ['R','O','I','B']`):** `0:RO, 1:RI, 2:RB, 3:OR, 4:OI, 5:OB, 6:IR, 7:IO, 8:IB, 9:BR, 10:BO, 11:BI`.

Transposing `B` and `O` induces the self-inverse digit permutation $\pi = [2, 1, 0, 9, 11, 10, 6, 8, 7, 3, 5, 4]$ ($\pi(\pi(d)) = d$). For any film $d$ in `LEDGER` coordinates, its `policies.html` digit vector is $p_k = \pi(d_k)$:
- Screened cut `1541585241617` (`20A929940A95_{12}` in `LEDGER`) maps to `150933512062` (`0253033B253A_{12}` in `policies.html`).
- Widow recast `3399208098824` vs `3397918153736` (`46A957AB8548_{12}` vs `46A657AB8548_{12}`) maps to `8572068656491` vs `8573358601579` (`B653A8547AB7_{12}` vs `B656A8547AB7_{12}`).

---

## 3. Exact Combinatorial Denominators & Dynamic Programming Derivations

Because PAE-04 juxtaposes Oulipian anticombinatorics across objective, subjective, aesthetic, prefix, and frame-expanded regimes, every denominator must be stated alongside the exact state projection that produces it:

1. **Unconstrained Copybook Space ($12^{12} = 8,916,100,448,256$):** All ordered-pair assignments over 12 deeds.
2. **Subjective `FILM` Sieve ($2,663,172,255,744 = 29.869\%$ of $12^{12}$):**
   `policies.html` (`lines 186–215`) factors the 12 deeds into four independent blocks under `FILM = [0,0,1,1,1,0,1,0,0]`:
   - Group A (`INC, KNF, GUN, TIE, STR`): $12_{\text{INC}} \times 63_{(\text{KNF},\text{STR})} \times 117_{(\text{GUN},\text{TIE})} = 88,452$, enforcing `PER(KNF) != B`, `VIC(STR) != B`, `VIC(STR) != VIC(KNF)`, and `VIC(TIE) = B => VIC(GUN) = B`.
   - Group B (`PRO, ASL, SED`): $12^3 = 1,728$.
   - Group C (`BLK, SLA, SNO`): $12_{\text{SLA}} \times 11_{\text{BLK}\neq\text{SLA}} \times 11_{\text{SNO}\neq\text{SLA}} = 1,452$.
   - Free (`DRG`): $12$.
   - Product: $63 \times 117 \times 1452 \times 12^5 = 2,663,172,255,744$. Under `f = 1, q = 0, ars = [1,1,1,1,0], broad = false`, Widow Roessler's life-policy payout share shifts from $(11/12)^2 = \mathbf{121/144} \approx 84.028\%$ (unconstrained) to $\mathbf{50/63} \approx 79.365\%$ (`13/63` of the `63` admissible `(KNF, STR)` pairs assign `O->R` at `KNF` (`7` pairs) or `STR` (`6` pairs), which are mutually exclusive under `r8`).
3. **Objective `LEDGER`-Consistent Space ($3,316,025,558,016 = 37.191\%$ of $12^{12}$):**
   A film is ledger-consistent iff `states[12].impossible.length === 0` (no dead actor/victim at lines 70, and no tied actor during the next two deeds at line 72). Because continuous affect (`fear, grudge, debt`) governs lethality only at Deed III (`incitement`, line 78) and `'drowsy'` governs lethality at Deed IV (`knifing`, line 77), exact enumeration executes all $12^4 = 20,736$ four-deed prefixes in full (`20,574` consistent; `162` rejected at IV due to the exact $3^3 = 27$ `*->O, *->O, *->O` openings where Ogiva's despair load reaches $1.522 > 1.5$ at III) and compresses steps `V..XII` (`k = 4..11`) via BigInt dynamic programming over `(aliveMask, tiedTenant)` (`[4,4,13,13,13,13,13,28]` states), partitioning strictly into `827,721,483,264` zero-death (`24.96%`), `2,484,877,658,112` one-death (`74.94%`), and `3,426,416,640` two-death (`0.10%`) stories (`0` Belindo deaths across all $12^{12}$).
4. **Joint `FILM` $\cap$ `LEDGER`-Consistent Space ($1,105,927,357,284 = 12.404\%$ of $12^{12}$):**
   Tracking `(aliveMask, d0_BLK, knfVictim, knfIsOR, tiedTenant)` across our exact DP yields `1,105,927,357,284` stories satisfying *both* the 5 narrative `FILM` rules and zero ledger contradictions. On this intersection, `policies.html` (`f=1`) voids Widow Life on `201,336,443,748` stories (`81.795%` pay), whereas Ogiva actually kills the Widow in `ledger.js` on `123,313,819,068` stories (`88.850%` pay), quantifying an exact **`78,022,624,680`-story false-void gap** (`38.75%` of `FILM ∩ LEDGER` voids).
5. **Aesthetic Symmetry Space ($5,112,676,800 = 0.0573\%$ of $12^{12}$):**
   Enumerating all $4\times 4$ non-negative integer matrices $M$ with $M_{ii} = 0$ and $\sum_j M_{ij} = \sum_i M_{ij} = 3$ yields `138` valid interaction tables; summing multinomial permutations $\sum_M 12! / \prod_{i,j} M_{ij}!$ gives `5,112,676,800`.
6. **Three-Deed Opening Quotient (`1,728` prefixes $\to$ `589` houses):**
   `CROSSED.openings({P:.5,I:.5,E:.4})` groups all $12^3 = 1,728$ openings (`0` rejected at $k < 3$) by `signature(st, mind)` (`alive`, sorted `body` tags, dominant Barthes `myth`, and BDI `intent`), omitting `know`, `loc`, `traces`, continuous `mind`, `belief`, and `stream`. In `325 / 352` non-singleton groups (`92.3%`), omitted epistemic/affective state causes members of the same "house" to diverge under deterministic greedy continuation.
7. ***By What Light* Frame-Expanded Space ($3,790,040,669,283,834,371,506,176$ of $1152^{12}$):**
   `lab7/by-what-light/film-src/engine.js` treats room (`6`), light (`4`), and witness bitmask (`4`) as per-beat choices ($1152^{12} \approx 5.46 \times 10^{36}$ raw) and counts valid trajectories by exact packed-state DP over `(alive[4], tied[4], fire[1], acted[4], grudge[16])` under unconditional `KNIFING`/`STRANGLING` mortality, permanent `TYING`, and an epistemic retaliation rule (`s.acted >> a & 1 => s.g & bit(a,b)`).

---

## 4. Formal Specification of the Runtime Sub-Models

### 4.1 Causal Ledger, House of Dust Frames & Epistemic Propagation (`ledger.js`)

- **Conditional Lethality (`lines 75–79`):**
  - `knifing` ($k=3$): fatal iff $V \neq \text{B}$ and $\text{priorBody}(V) \cap \{\text{rope}, \text{emptied}, \text{torn}, \text{drowsy}\} \neq \emptyset$ (at $k=3$, reachable solely via `'drowsy'` from `drugging` $k=1$ or `incitement` $k=2$).
  - `incitement` ($k=2$): fatal iff $\sum_{o \neq V} (\text{fear}_{V,o} + 0.6\,\text{grudge}_{V,o} + 0.4\,\text{debt}_{V,o}) > 1.5$ (satisfied solely for $V = \text{O}$ after I+II on `O`).
  - `strangling` ($k=11$): refused when $V = \text{B}$; otherwise unconditionally fatal.
- **Spatial & Optical Frame (`lines 59–64, 87–91`):**
  Each deed $k$ moves $A$ and $V$ from their prior rooms (`HOME = {R:'parlour', B:'cellar', I:'attic', O:'bedroom'}`) to deterministic room $\text{SITE}[\text{deed}_k]$ with illumination
  $$\operatorname{lightAt}(\text{site}, k) = \min\!\big(3,\ \text{BASE}[\text{site}] + \mathbb{I}[k \ge 8] + \mathbb{I}[k \ge 10]\big),$$
  where $\text{BASE} = \{\text{parlour}:2,\ \text{kitchen}:1,\ \text{stairwell}:0,\ \text{cellar}:0,\ \text{bedroom}:1,\ \text{attic}:1\}$.
- **Four Knowledge Channels & the Line-90 Trace Shortcut (`lines 84–90`):**
  1. *Participation / Public Slander (`line 84`):* $A, V$ (or all 4 tenants if `slander`) append $k$ to `st.know`.
  2. *Snooping (`line 85`):* At $k=10$, $A$ copies every index in `st.know[V]`.
  3. *Lit Witnessing (`lines 88–89`):* If $\text{light} \ge 1$, every living bystander $o \notin \{A,V\}$ with $\text{loc}[o] = \text{site}$ appends $k$ to `st.know[o]`.
  4. *Lit Trace Discovery (`line 90`):* If $\text{light} \ge 1$, for every un-faded trace `{k: tr.k, mat}` in `st.traces[site]` (`flower` and `keyhole` fade after 2 steps), living $s_2 \in \{A, V\}$ appends `tr.k` directly to `st.know[s2]`. Because `st.know` stores bare deed indices without provenance, `LEDGER.memories` and `snooping` treat trace discovery as full knowledge of `L.ev[tr.k].A` and `V`, whereas synchronous observers (`PLoT` at `ledger.js:95` and `Park` stream at `agents.js:40`) check only the current step index $k$ and silently skip `tr.k`.

### 4.2 Cognitive, Semiotic & Narrative Scoring Engines (`ledger.js`, `story.js`, `agents.js`, `crossed.js`)

1. **PLoT Tug-of-War Beliefs (`ledger.js` lines 23–29):** Every tenant $o$ who knows current deed $k$ updates Gaussian-approximated strength $(\mu, v)$ and Kalman-filtered harm $(\mu_h, v_h)$ with observation $y = \mathbb{I}[\neg\text{refused}]$ and $p = \sigma(\mu_A - \mu_V)$:
   $$\mu_A \leftarrow \mu_A + 0.9\,v_A(y - p), \qquad \mu_V \leftarrow \mu_V - 0.9\,v_V(y - p), \qquad \mu_{h,A} \leftarrow \mu_{h,A} + \frac{v_{h,A}}{v_{h,A}+0.3}\big(h_{\text{obs}} - \mu_{h,A}\big).$$
2. **Barthes Mythologies & Animation Levers (`ledger.js` lines 31–46, 96–97):** Each deed convexly mixes role shifts `SHIFT[deed]` into 15-archetype vectors (`alpha = 0.35`, or `0.80` into `CORPSE` on death, plus `0.50` into `GHOST` on post-mortem contradiction), driving 7 continuous animation/sound levers (`loom`, `weight`, `tempo`, `halo`, `shadow`, `shrink`, `grey`).
3. **LEGOS / Calvino Story Believability (`story.js` lines 24–58):** Scores each event $r_k = \operatorname{clip}_{[0,1]}(s_k)$ from trait `MOTIVE[d][A]`, `TARGET[d][V]`, mortality/rope penalties ($\times 0.02, 0.03, 0.05$), physical overpowering $\sigma(1.4(b_A - b_V) + 1.6\,\mathbb{I}[\text{weak}])$, Calvino flow-chart multipliers, affect (`grudge, fear, guilt, desire`), and `PREDATOR` myth. Whole-film believability is the geometric mean $B(f) = \exp\!\big(\frac{1}{12}\sum_{k=0}^{11} \ln \max(10^{-4}, r_k)\big)$, tiered into `PREPOSTEROUS` ($\le .05$), `POSSIBLE` ($\le .30$), `PLAUSIBLE` ($\le .70$), `PROBABLE` ($\le .95$), and `CERTAIN` ($>.95$).
4. **PIE Utility, BDI Commitment & Park Memory Stream (`agents.js` lines 15–54):** Under dials $(P, I, E)$, practical utility $P_{\text{util}}$ (blending house-mean and own PLoT beliefs via $I$) and symbolic Barthes utility $S_{\text{util}}$ combine with BDI plan commitment $C \in \{0.3, 0.4, 1, 2.2\}$:
   $$U(s \to v \mid k) = \max(10^{-4}, P_{\text{util}})^P \cdot \max(10^{-4}, S_{\text{util}})^{1-P} \cdot C \cdot \text{legalityPenalties}, \qquad P_{\text{PIE}}(i \mid k) \propto U_i^{1/\tau},\ \tau = 0.08 + 1.6\,E.$$
   Known deeds enter `mind.stream[s]`; whenever accumulated importance `mind.acc[s] >= 14` for a living sack, `reflect()` resets `acc[s] = 0`, writes up to two reflections, and commits a BDI `intent[s]` (`hostile`, `win`, or `amend`) toward the most salient alter.
5. **Inverse-Planning Audience, Castle Strands, Six Memos & Kurosawa Lies (`crossed.js`, `atlas.js`, `story.js`):**
   - `CROSSED.audience` maintains per-sack Bayesian posteriors over 10 BDI hypotheses (`null` + $3\text{ kinds} \times 3\text{ targets}$, prior `.2` on `null`, drift $\varepsilon = 0.06$, `AUD_PIE = {P:.5,I:.5,E:.3}`), measuring per-deed `surprise` $= \min(1.5, -\log_{12} \hat{p}_i)$, `twist` $= \sum_s D_{\text{KL}}(q_s' \parallel q_s)$, `suspense` $= H_2(p_{\text{next lethal kills}})$, and dramatic `irony` $= P_{\text{aud}}(A\text{ hostile to }V)\cdot(1 - \text{clip}_{[0,1]}(\text{belief}_V[A].\text{harm}))$.
   - `CROSSED.strands` computes each tenant's participant geometric-mean believability (`holds` iff $n>0$, $\text{believ} > 0.30$, and `contra === 0`); `ATLAS.measure` pairs `exactitude` ($\min_s \text{believ}_s$) with `multiplicity` $\exp(H(\text{doer counts}))$ and `visibility` (share of deeds known to a third party at $k=12$); `STORY.lies` identifies the first deed while alive that shatters each tenant's protective lie (`R: "Possession equals safety."`, `B: "Strength makes me safe."`, `I: "Nothing I do counts."`, `O: "Being looked at is being safe."`).

---

## 5. Three-Beam Controlled Counterfactual Design

To isolate causal mechanisms cleanly without confounding multiple edits, our study pairs three orthogonal single-intervention designs (`beam_width = 3`):

| Beam | Target Baseline | Controlled Single-Step Intervention | Primary Analytical Payoff |
|---|---|---|---|
| **Beam A (`mirror_axis`)** | Screened cut `1541585241617` (`20A929940A95_{12}`) | Exhaustive **`132`-neighbor Hamming-1 sweep** (all $12 \times 11$ single-digit edits across `I..XII`), including all 12 branches at IX | Maps the local topology around the curated cut: proves **only `15/132` edits** (`6` at VII, `9` at IX) clear `impossible` (all `15` preserving `FILM=1`), uncovers **`1541584246289` (`VII: B->O`, `believ=0.7914`)** vs **`1541585260625` (`IX: O->I`, `believ=0.7885`, `4/4` strands)**, and proves no Hamming-1 edit both clears `tied` and resolves the Widow Life false-void discrepancy. |
| **Beam B (`deed-iv-and-the-widow`)** | Consistent `FILM`-valid `3399208098824` (`46A957AB8548_{12}`) | Single-digit perpetrator swap at **Deed IV** (`O->R` $\to$ `I->R` = `3397918153736`, `46A657AB8548_{12}`) with `'drowsy'` held fixed from II (`I->R`) | Holds physical mortality (`alive.R = false` at IV) and consistency (`impossible = []`, `FILM = 1`) **strictly constant** while flipping Widow Life (`VOID -> PAY`), kitchen witnessing (`['I'] -> []`), `cup` trace discovery (`true -> false`), story tier (`PLAUSIBLE -> POSSIBLE`), and Inigo's Kurosawa lie-break (`k=11 -> k=3`). |
| **Beam C (`optical-darkness`)** | Screened cut `1541585241617` (`20A929940A95_{12}`) | Single-line environmental intervention in `ledger.js` (`lightAt('bedroom', 8): 2 -> 0`) with all 12 deeds held fixed | Isolates Knowles/Tenney optical framing from deed choice: suppresses Inigo's witnessing of IX (`stream: 7 -> 3`), suppresses Roessler's `curtain` trace discovery of VIII (`7`), **transitively blinds Ogiva to VIII during XI Snooping (`O->R`)**, and demonstrates the `ledger.js:90` untyped-index epistemic shortcut vs `PLoT`/`Park` synchronous observers. |

---

## 6. Methodological Scope & Limitations

1. **Rule-Table Internalism:** All `STORY`, `AGENTS`, and `CROSSED` quantities (`believ`, `surprise`, `twist`, `suspense`, `irony`) are deterministic functions of Hartsoe's hand-authored rule tables and priors, not empirical human-reader ratings (`numbers.html` line 160). We treat them as inspectable formal poetics ("reading over the machine's shoulder"), never as psychometric ground truth.
2. **Modular Non-Isomorphism Across Pages:** `policies.html` (order-free factored sieve with scalar lethality slider `f`), `live/ledger.js` (stateful 12-step room-and-light machine with conditional lethality), and `lab7/by-what-light` (25-digit frame-choice DP with retaliation gating) are deliberately distinct formalizations of Calvino's story. Cross-page comparisons are valid only when mediated through the explicit $\pi$ cast-order bijection and denominator table documented above.
3. **Read-Only Non-Interference:** `reproduce.cjs` executes source files in memory via `node:vm` without modifying `paeleo/` or `lab7/`, ensuring zero mutation of the archival object under study.
