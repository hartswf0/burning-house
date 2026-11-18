# Reading Over the Machine's Shoulder: Editable Flour-Sack Cinema, Anticombinatorial Sieves, and the Limits of Cognitive Storytelling in Calvino's "Abominable House"

**Watson Hartsoe** · Georgia Institute of Technology  
DH2027 · Long Paper · Digital Art(s) Track

Four boarding-house residents perish in a fire, leaving behind a charred copybook whose back cover preserves twelve abominable deeds "listed in alphabetical order, like the index to the chapters," without naming who committed or suffered a single one (Calvino 1995, 156). In Italo Calvino's "The Burning of the Abominable House" (*Playboy* Italian edition, February–March 1973; trans. Tim Parks in Calvino 1995, 156–69 [US ed.: Pantheon, 176–89]), insurer Skiller hires programmer Waldemar to reconstruct the crimes among landlady Widow Roessler, wrestler Belindo Kid, disgraced aristocrat Inigo, and ex-model Ogiva, because four house policies—plus Waldemar's studio fire policy—hinge on who harmed whom. At Digital Humanities 2025, Elena Pierazzo (2025, 1014–15) posed an uncannily parallel philological question: *"What do you do with 8 thousand billion variants?"* Across 140 manuscripts of Sebastiano Chiesa's *Il Capitolo dei Frati*, Pierazzo counted $8{,}255{,}648{,}563{,}200$ combinatorial states ($2^{24} \times 3^9 \times 5^2$), clustering witnesses toward an "average manuscript" centroid. Calvino's twelve-deed copybook—assigning each heading to one of twelve ordered non-self pairs among four tenants—spans $12^{12} = 8{,}916{,}100{,}448{,}256$ raw castings ($2^{24} \times 3^{12}$), a $27:25$ prime-lattice twin of Pierazzo's archive. Even the number's textual transmission demands philology: Calvino's 1973 story and Paul Braffort's cybernetic memoir print $8{,}874{,}296{,}672{,}256 = 12^6(12^6 - 14{,}000)$, a manual multiplication slip when squaring $12^6 = 2{,}985{,}984$ that erases $41{,}803{,}776{,}000$ castings (Calvino 1995, 157; Braffort 1997, 128–39); Oulipo's *Atlas de littérature potentielle* introduces a second corruption, $8{,}874{,}296{,}662{,}256$ (Oulipo 1981, 320; Calvino 2003, 184); and English Wikipedia drops the leading digit to $874{,}296{,}672{,}256$.

Yet detective fiction and insurance law resist centroid reduction. An "average murder" neither identifies a culprit nor settles whether Ogiva voided Widow Roessler's life policy; liability lives in exact constraint-satisfying trajectories rather than cluster means (Jacomy et al. 2025, 1286–88). This paper presents and audits *The Burning of the Abominable House (PAE-04)* (Hartsoe 2026a, 2026b)—an open-source, URL-addressable browser artwork and **algorithmic edition** (Enns, Michel, and Kuczera 2025, 231–34; distinct from our separate companion room-lighting study *By What Light* [Hartsoe 2026c]). Treating programming as explicit philological theory building in Peter Naur's (1985, 253–61) sense, *PAE-04* couples four deterministic client-side instruments that intentionally refuse to commute: ($\Pi_1$) procedural HTML5 Canvas and WebAudio cinema performed by four faceless flour sacks; ($\Pi_2$) a sequential vitality, restraint, room-lighting, and trace ledger (`ledger.js`); ($\Pi_3$) a cognitive-science storytelling and Bayesian Theory-of-Mind stack (`story.js`, `agents.js`, `crossed.js`); and ($\Pi_4$) an exact factored insurance sieve (`policies.html`). Adapting Clifford Geertz's (1973, 452) account of reading cultural texts "over the shoulders" of participants, *PAE-04* reads Calvino over the machine's shoulder—confirming with Willard McCarty (2004, 254–70) that computational models illuminate literature sharpest where their projections diverge and break.

## Oulipian Anticombinatorics and Faceless Flour-Sack Stagecraft

Calvino's boarding house stands at the birth of computational literary criticism. On 8 November 1972—the same Oulipo luncheon where Perec pitched *La Vie mode d'emploi*—Calvino presented *Les mystères de la maison abominable*, and Le Lionnais proposed *"machines électroniques"* (Costagliola d'Abele 2024, 76–77, 83; Bénabou 1990, 41–44, and Costagliola d'Abele 2014, 88, 201, cited in Albani ca. 2024, 49–50, 52). After writing IBM programmer William Skyvington in January 1977 (Cronin 2017, 69–85; Barenghi 1994, 1242, cited in Albani ca. 2024, 52, 55), Calvino joined Paul Braffort at Centre Pompidou's A.R.T.A. on 15 June 1977 to test compatibility filters (`SELEC1`, `SELEC2`; Fournel 2003, 182–83; Calvino 2003, 183–87; Berkman 2022, 209–14; Roeder 2025, 1041–43). Pushing Oulipo from syntactic lipograms toward semantic consistency (Roubaud 2023, 171–76, cited in Albani ca. 2024, 50), Calvino and Braffort introduced **anticombinatorics** (*anticombinatoire*, Oulipo 1981, 319–31; Braffort 1997, 128–39) once `SELEC2` blackmailed a poisoned victim and bought a throat-slit corpse. As Dennis Duncan (2012, 94, 103–8) shows, Calvino's arc marks "a modulation from rigid structuralism to a looser approach based on the exception to the rule," shifting "from 'à la Queneau' to 'à la Perec'": computer search frees the artist to concentrate on Lucretius's *clinamen*—the creative swerve where Waldemar rescinds a rule once a staged scene demands it (Calvino 2003, 187).

Playable cinema requires an editorial freeze. Unconstrained across pairs and orders, twelve headings span $12^{12} \times 12! = 4{,}270{,}826{,}380{,}475{,}341{,}209{,}600$ histories. In `ledger.js`, *PAE-04* freezes Parks's (1995, 156) English copybook sequence (`I` *Blackmail*, `II` *Drugging*, `III` *Incitement to Suicide*, `IV` *Knifing*, `V` *Prostitution*, `VI` *Threatening with a gun*, `VII` *Tying and Gagging*, `VIII` *Rape* [staged as `assault`], `IX` *Seduction*, `X` *Slander*, `XI` *Snooping*, `XII` *Strangling*) as story time `k = 0..11`. Whereas Motte's translation of Calvino's French dossier maintains strict A–Z order (Calvino 2003, 184), Parks re-alphabetized the Italian index into English save for an accidental inversion leaving `VI` and `VII` ahead of `VIII`. Adopting Parks's sequence collapses $12!$ to $1$, maps every film bijectively to `film.html?n=<n>`, locks `VII`'s rope across `VIII–IX`, and bars chronological `Strangling → Knifing` in `ledger.js` while leaving Waldemar's shared-victim rule testable in `policies.html`.

Staging twelve violent and sexual crimes across $8.92 \times 10^{12}$ castings also poses an acute ethical and formal challenge. Diffusion video loses identity and continuity across counterfactual edits (Onal et al. 2025, 120–25), while photorealistic bodies turn sexual and lethal crimes into exploitative spectacle (Risam 2025). *PAE-04* resolves both via Frank Thomas and Ollie Johnston's (1981, 24–27) **flour sack**, projecting agency and suffering without faces via area relaxation (`deeds/07-tying.js`) and cotangent ARAP (`deeds/12-strangling.js`), broken only when `deeds/04-knifing.js` drains a slashed sack. Across `96` role-parameterized single-sack configurations over `48` character-deed rigs (`12` deeds $\times$ `4` tenants $\times$ `2` roles), audited across `17` independent SCION critic rounds and composited into `144` pair cells (`player.html`), four costume accents differentiate the cast (`Roessler #6e3a33`, `Belindo #2a2622`, `Inigo #c9b089`, `Ogiva #7a3b8f`) as physical residues (`coins, drowsy, emptied, torn, rope, gag, greyed`) accumulate across scenes. At Deed `VII`, Ivan Sutherland *Sketchpad* reticles lock horizontal constraint bands onto the bound victim; at Deed `VIII` (`deeds/08-assault.js`, scheduling zero vocal grains), a slate-blue pleated curtain (`destination-out` holdout matte) occludes the right alcove for `1.80s` (`2.95–4.75s`), erasing the victim completely while the doer slips leftward past the curtain around `t ≈ 3.9s` (resuming muted footstep grains) as a wall candle burns from `64px` to `22px`, staging trauma through refusal and duration (Charlesworth and Warwick 2025, 198–99); at Deed `IX`, John Whitney's (1980) differential harmonic motion blooms an eight-lobed polar rose as WebAudio tones converge. Although the sidebar header labels `"7 active canvas compositing levers,"` `leverComposite()` applies five Barthesian levers (`loom, shrink, grey, halo, shadow`) during `deeds/*.js`, reserving `weight` and `tempo` for `memory`, `conseq`, and `trans`.

In Calvino's story, Waldemar splits in two: "Half I'm concentrating on constructing algebraic models where factors and functions are anonymous and interchangeable, thus dismissing the faces and gestures of those four phantoms from my thoughts; and half I am identifying with the characters, evoking the scenes in a mental film packed with fades and metamorphoses" (Calvino 1995, 161; Duncan 2012, 103). Rather than hiding simulation state behind opaque output—Noah Wardrip-Fruin's (2009) *Tale-Spin effect* (*Façade*, Mateas and Stern 2005, 93–98)—or upstream of static print (Fournel 2003, 182–83), `film.html?n=<n>` puts both halves of Waldemar's mind on screen at once, pairing its `1920×1080` flour-sack stage with a `460px` algebraic sidebar (`#panel`) in a stereoscopic interface (Casavola, Colombo, and Dörk 2025, 194–97; Drucker 2014) enacting Sybille Krämer's (2023) "cultural technique of flattening." Pausing any scene in `T ZERO`—named after Calvino's (1969) split-second deduction stories—halts fabula time (Yeager 2025, 558–60) to project all twelve counterfactual actor pairs onto a $4 \times 3$ probability grid.

## Editing the Film vs. Sieving the House: Two Non-Commuting Experiments

To test how local visual editing ($\Pi_1, \Pi_2, \Pi_3$) diverges from global constraint filtering ($\Pi_4$), `reproduce.cjs` executes two paired experiments across `film.html`, `ledger.js`, and `policies.html` (Table 1).

**Table 1.** Exact cardinality and Widow Roessler payout (`f = 1`, `q = 0`) across *PAE-04* sieves (`Hartsoe 2026a, 2026b`).

| Projection / Regime | Surviving Stories | Share of $12^{12}$ | `Widow: life` Payout | Key Structural / Specimen Contrast |
| :--- | ---: | ---: | ---: | :--- |
| Unconstrained `ALL` ($12^{12}$) | `8,916,100,448,256` | `100.00%` (`1/1`) | `121/144` (`84.03%`) | Base-12 space (`R,B,I,O` vs. `R,O,I,B` via $\pi$) |
| Wrestler + 4-Rule (`w[0,1,5,7]=0`) | `3,424,078,614,528` | `38.40%` (`1,573/4,096`) | `64/81` (`79.01%`) | Wrestler rules concentrate risk on `Ogiva → Roessler` |
| `FILM` 5-Rule Sieve (`+w[8]=0`) | `2,663,172,255,744` | `29.87%` (`11,011/36,864`) | `50/63` (`79.37%`) | Waldemar rule `w[8]` flips `-1/144` alone to `+2/567` |
| `LEDGER_OK` Vitality (`0` flags) | `3,316,025,558,016` | `37.19%` (`54,841/147,456`) | `85.34%` syn. / `91.65%` act. | `?n=1541585241617` (`1` `tied`) $\to$ `?n=1541585260625` (`0`) |
| Intersection `FILM ∩ LEDGER_OK` | `1,105,927,357,284` | `12.40%` | `81.79%` syn. / `88.85%` act. | `78,022,624,680` false voids; `?n=3399208098824` $\to$ `?n=3397918153736` |

First, starting from the portal's screened MCTS cut `film.html?n=1541585241617` (`20A929940A95₁₂`, believability `0.596 PLAUSIBLE`, `2/4` strands), we sweep its **132-neighbor Hamming-1 sphere**. At Deed `VII`, `Ogiva → Roessler` binds Roessler (`tiedUntil.R = 9`), yet Deed `IX` (*Seduction*) casts bound `Roessler → Belindo` under `180` green contradiction scanlines (`impossible = [{k:8, who:'R', why:'tied'}]`; Jokisch and Rojas Castro 2025, 798–99). Across all `132` single-deed edits, `15` clear `impossible` to `0` (`6` at `VII`, `9` at `IX`, all `15` keeping `FILM = 1`; `108` keep `1` flag; `9` worsen flags to `2` or `5`). Crucially, the projections disagree on the optimal repair: recasting `VII` to `Belindo → Ogiva` (`?n=1541584246289`) ranks first on `STORY.believ` (`0.791`, `3/4` strands), whereas `T ZERO`'s Deed `IX` repair `Ogiva → Inigo` (`?n=1541585260625`, `20A92994BA95₁₂`) ranks second on `believ` (`0.788`) but first on `PIE` step likelihood (`0.161`—blending `Practical/Symbolic` motive [Obeyesekere 1992; Sahlins 1995], `Individual/Collective` belief, and `Entropy` temperature $\tau = 0.08 + 1.6E$; Hartsoe 2024, `agents.js`) and uniquely lifts `CROSSED.strands` to `4/4`—preserving the reduced eight-lobed `4:3` (`8:6`) Whitney rose while sliding the victim's WebAudio pitch upward onto the doer's harmonic root one octave higher (`330 → 440 Hz` vs. `660 → 880 Hz`, adding a `3.0s` triad; `PACE='watch'` `222.3s → 224.8s`). Meanwhile, `0/132` Hamming-1 edits both clear the rope lock and flip `Widow: life` to `PAYS` (minimum distance `2`). Adapting Alison Knowles and James Tenney's (1967) *House of Dust* slots (`site, light, inhabitants, traces`), Deed `IX`'s lit bedroom also exposes an asymmetric epistemic shortcut at `ledger.js:90`: when participants discover Deed `VIII`'s `curtain` trace (`Roessler` on `#1541585241617`, cascading into `Ogiva` at Deed `XI` *Snooping* `O → R`), pushing `tr.k` into flat `st.know` grants retroactive culprit-and-victim omniscience in `memories`, `Snooping`, `strands`, and `ATLAS` while bypassing synchronous `PLoT` (`L95`) and `Park` stream (`agents.js:40`) updates.

![Figure 1A](exhibit/deed-iv-a-3399208098824.png)
![Figure 1B](exhibit/deed-iv-b-3397918153736.png)

**Figure 1.** Deed `IV` (*Knifing*, moonlit parlour under hanging lamp; `lt = 2.76s`, `filmT = 48.26s`, `PACE='cut'`, commit `2f3a56e20b4e`), both showing `Roessler`'s crimson grudge card (`MEMORIES.R.flash`, Deed `II` `I → R`). Left (`A`, `?n=3399208098824`, `Ogiva → Roessler`, `VOID`): haloed `Ogiva` extrudes a Foldès `stiletto`; witness `Inigo` and Deed `II`'s `cup` appear strictly in `A`'s chapter card and sidebar. Right (`B`, `?n=3397918153736`, `Inigo → Roessler`, `PAYS`, `0` witnesses/traces): `Inigo` (`3` `coins`, two onion-skin ghosts, cream tip arc) arches his ear blade.

Second, isolating a pure contractual flip with zero physical contradictions, Figure 1 pairs `?n=3399208098824` (`46A957AB8548₁₂`; dual `#8572068656491` under `B ↔ O` involution $\pi$) against `?n=3397918153736` (`46A657AB8548₁₂`; dual `#8573358601579`). Because `Inigo` drugged `Roessler` at Deed `II`, `Roessler` enters Deed `IV` `drowsy` and dies at `k = 3` (`alive.R = false`, `impossible.length === 0`) in both films. Yet changing digit `3` from `Ogiva → Roessler` (`9`) to `Inigo → Roessler` (`6`) flips `Widow: life` directly from **VOID (`$0`)** to **PAYS (`100%`)**, trims `watch` runtime (`224.8s → 222.3s`, dropping `Ogiva`'s `0.35`-weight `cup` memory before Deed `VIII`), shatters Inigo's Kurosawa lie (*"Nothing I do counts"*; Kurosawa 1982, 183) eight scenes early (`k = 3` vs. `k = 11`), and nudges believability across the `0.30` tier boundary (`0.313 PLAUSIBLE → 0.299 POSSIBLE`). Two `<canvas>`-versus-DOM seams stand out: `deeds/04-knifing.js` stages a moonlit parlour under one corded shade-lamp while the DOM stanza prints `"in the kitchen / by one candle"`, and `conseq/04-knifing.js` hardcodes `Belindo` at the back door in both films while withholding `A`'s witness `Inigo` and Deed `II`'s `cup` to `A`'s `1.8s` chapter card and analytical sidebar.

![Figure 2](exhibit/fig-policies-sieve.png)

**Figure 2.** Policy Calculator (`live/policies.html`): (a) directed scenario graph and four policy bars with sweep brackets under `FILM` (`2,663,172,255,744`, `29.9%`; `Widow: life` = `79.4%`, `50/63`) beside (b) the $12 \times 12$ marginal grid marking crimson void cells (`KNF OR` `9.5%`, `STR OR` `11.1%` for `Widow: life`; `INC RB` for `Belindo: tour`) on `#150,933,512,062` (`?n=1541585241617`).

Pivoting to `policies.html` (Figure 2; Richardson and Butterworth 2025, 1034–36; Camps et al. 2025, 956–59 on planted-witness prior `q`) uncovers non-local **constraint confounding** analogous to Artjoms Šeļa, Thomas Haider, and Petr Plecháč's (2025, 116–19) finding that metrical rules mechanically warp lexical distributions. Under `FILM` (`w = [0,0,1,1,1,0,1,0,0]`, where `0` excludes violations), exact clique factorization across `{KNF, STR}` (`63`), `{GUN, TIE}` (`117`), `{BLK, SLA, SNO}` (`1,452`), and five free deeds ($12^5 = 248{,}832$) yields $Z(\text{FILM}) = 63 \times 117 \times 1{,}452 \times 12^5 = 2{,}663{,}172{,}255{,}744$ (`11,011/36,864 = 29.87%`). Imposing Belindo's wrestler rules (`w[7]=0` Belindo never knifes; `w[0]=0` nobody strangles Belindo) mentions neither Ogiva nor Roessler, yet concentrates lethal assignments onto `Ogiva → Roessler`, driving `Widow: life` (`f = 1, q = 0`) from `121/144` (`84.03%`) to `22/27` (`81.48%`) and `64/81` (`79.01%`), while slander rule `w[5]=0` trims broad `Belindo: tour` from `14,641/20,736` (`70.61%`) to `605/864` (`70.02%`; narrow `11/12`). Remarkably, Waldemar's shared-victim ban `w[8]=0` (Duncan 2012, 101–5) reverses sign: alone, `w[8]=0` *lowers* `Widow: life` (`121/144 → 5/6`, `-1/144`) by removing double-`O→R` overlap, whereas inside `FILM` it *raises* payout by `+2/567` (`64/81 → 50/63 = 79.37%`) because `R` collides with `3/9` of surviving stranglings while `B` collides with `0` (graded `WIDE` yields `10,234,807,000,704/5` mass and `125,399/158,475 = 79.13%` payout; adding suspect Skiller to arson shifts `Inigo: fire` and `Ogiva: wigs` from `3/4 = 75.0%` to `4/5 = 80.0%`). Comparing `FILM` (`2.66T`) against `ledger.js`'s 28-state vitality DP (`LEDGER_OK = 3,316,025,558,016`, `54,841/147,456 = 37.19%`—where early death incurs a `324:1` continuation penalty of `746,496` vs. `241,864,704` paths across `V–XII`, leaving `827,721,483,264` zero-death, `2,484,877,658,112` one-death, and `3,426,416,640` two-death histories) across their `1,105,927,357,284`-story intersection (`12.40%`) exposes **`78,022,624,680` syntactic false-void stories** (`38.75%` of `201,336,443,748` voids, including `?n=1541585260625` and `?n=1541584246289`, plus `#1541585241617` outside `LEDGER_OK`) where unweakened Roessler survives `IV`—lifting actual Widow payout to `91.65%` and explaining why Skiller needs Waldemar's exclusions.

## Where Cognitive Storytelling Breaks

Alongside its `LEGOS` narrative ontology export, projection $\Pi_3$ stacks probabilistic `PLoT` tug-of-war strength/harm inference (Goodman, Tenenbaum, and Gerstenberg 2015, 623–54), BDI planning with recency-importance-relevance memory streams (Park et al. 2023), Bayesian inverse-inverse planning audience curves (`surprise, twist, suspense, irony`; Baker, Saxe, and Tenenbaum 2009, 329–49; Chandra et al. 2023, 2024; Kukkonen 2020; Lem 1984, 209–32), Roland Barthes's (1972, 15–25) wrestling archetypes, and Akira Kurosawa's (1982, 183) account of egoistic self-deception. Where Axel Pichler and Janis Pagel (2025, 1011–13; Pichler and Reiter 2022) show that five frontier LLMs fail (`F1 = 0.25–0.56`) to separate story-world perception from narrator information distribution, *PAE-04* enforces that split deterministically between `st.know` and `CROSSED.audience`—only to expose three productive breakdowns where cognitive interiority collides with Oulipian structure (Figure 3).

![Figure 3](exhibit/fig-four-projections.png)

**Figure 3.** Non-commuting *PAE-04* projections: flour-sack stagecraft ($\Pi_1$, `96` role configs across `48` rigs / `144` shots), state ledger ($\Pi_2$, `3.32T`), cognitive watchers ($\Pi_3$, $12^{12}$ support), and actuarial sieve ($\Pi_4$, `2.66T`), showing their `1.11T` intersection and `78.02B` false-void gap.

First, across `~333,333` simulated stories per `PIE` dial regime in `numbers.html` (`1,000,000` total), sliding from practical self-interest (`Practical`) to symbolic Barthesian myth-casting (`Symbolic`, where Belindo wears the `BRUTE` mask) drives Belindo's share of knifings from `0.073` to `0.386` and druggings from `0.068` to `0.427` (while halving tying `0.701 → 0.359` and strangling `0.647 → 0.322`)—systematically violating the narrator's explicit law that the wrestler never resorts to knives or poison. Second, because `story.js` and `agents.js` penalize dead or bound actors with soft multipliers (`0.02–0.05`, floored at `10^-4`) so every address remains playable ($\text{Support}(\Pi_3) = \Omega \neq \text{Support}(\Pi_2)$), greedy MCTS rollout gets trapped at `?n=1541585241617` (`0.596`) with a bound seducer while `28` Hamming-1 neighbors and the `0.924` global champion of `atlas.js`'s `91`-cell *Six Memos* `MAP-Elites` archive (`43,000` evaluations alongside the `6,030`-film `MAP` scatter corpus) surpass it. Third, auditing `CROSSED.openings` across all `1,728` three-deed prefixes (`0` rejected; `27` kill Ogiva at Deed `III` where `despair = 1.522 > 1.5`, versus maxima `R: 1.466`, `B: 1.086`, `I: 0.758`) reveals `589` `signature()` equivalence classes (`352` multi-path), yet **`325/352` (`92.3%`)** diverge into distinct greedy continuations across Deeds `IV–XII` because `signature()` omits `know, loc, traces, mind, belief`, and `stream`. Each breakdown confirms the same literary insight (Calvino 1986, 3–27; Calvino 1977, 1981, 1988; Berkman 2017, 181–92; Ciula et al. 2023): cognitive storytelling models assume realist psychological interiority, whereas Calvino engineered his house as an *exterior contractual trap*—leaving Waldemar's "diagrams" to collapse under Skiller's circuit "overload" (Calvino 1995, 168–69) as unindexed `Deed XIII` (*Arson*) burns the workspace from outside the model.

## Conclusion: Executable Criticism and Perceptual Boundaries

Pairing procedural flour-sack performance with exact `BigInt` state machines and closed-form policy counters turns Lev Manovich's (2001, 218–43) opposition between database and narrative into an instrument of executable literary criticism, answering Javier Cha's (2025) call for modular, human-accountable humanities computing without runtime LLM black boxes. Keeping $\Pi_1, \Pi_2, \Pi_3$, and $\Pi_4$ non-commuting lets readers inspect simultaneously how a single digit swap alters blade geometry on stage, witness cascades in the house ledger, Bayesian irony in the watcher, and actuarial liability on Skiller's desk. Strict perceptual boundaries nonetheless apply: room witnesses and discovered props appear on chapter cards and DOM tables rather than two-sack Canvas crops (`film.html`'s Fire end-card also summarizes even `tied` violations with the hardcoded label `"a dead sack acted"`); all counts reflect explicit authored operationalizations of Calvino (1995) and Braffort (1997) rather than a hidden authorial key; and our companion viewer-ballot harness (`VTX-0.1`) has collected **`0` human ballots**, so zero empirical audience-reception claims are made here. All `50` JavaScript modules and the actuarial core (`SHA-256: 2684d528...`) run byte-for-byte identically in any browser at https://hartswf0.github.io/bolas/paeleo/abominable-house/ (pinned commit `2f3a56e20b4ecfdaa5f7522d7741729cec9ac5ee`), while the verification repository (https://github.com/hartswf0/burning-house) archives `reproduce.cjs`, the $12^{12}$ `array.html` address zoom, and an interactive field guide to every sidebar readout.

## Generative AI Disclosure

Upstream studio development of *PAE-04*'s procedural Canvas 2D and WebAudio modules (`deeds/*.js`, `conseq/*.js`, `memory/*.js`, `trans/*.js`) used compiled multi-agent SCION specifications (Claude-assisted builder/critic workflows) governed by independent visual critic gates (`17` logged critic round files in `paeleo/flour-tower/critic/` where builders could not award their own pass). At browser runtime, all `50` JavaScript modules and `policies.html` execute `100%` deterministic client-side state transitions, `BigInt`/rational combinatorics, explicit utility equations, and fixed template strings with zero runtime LLM or external API calls. During preparation of this DH2027 Long Paper, multi-agent research and verification workflows assisted with archival cross-checking, standalone `Node.js` reproduction (`reproduce.cjs`, `check-pae04.cjs`), manuscript drafting, and isolated adversarial review. All mathematical results, code states, visual exhibits, and Crossref/DataCite/PDF citations were independently verified against primary sources, and the human author takes full scholarly and editorial responsibility for the work.

## References

Albani, Paolo. ca. 2024. "Calvino Oulipiano: Rules and Inventions." Translated by Claire Kolb, 49–56. Author conference offprint.

Baker, Chris L., Rebecca Saxe, and Joshua B. Tenenbaum. 2009. "Action Understanding as Inverse Planning." *Cognition* 113 (3): 329–49. https://doi.org/10.1016/j.cognition.2009.07.005.

Barenghi, Mario. 1994. "Note e notizie sui testi: *L'incendio della casa abominevole*." In Italo Calvino, *Romanzi e racconti*, vol. 3, edited by Claudio Milanini, Mario Barenghi, and Bruno Falcetto, 1239–45. Mondadori.

Barthes, Roland. 1972 [1957]. "The World of Wrestling." In *Mythologies*, translated by Annette Lavers, 15–25. Hill and Wang.

Bénabou, Marcel. 1990. "Si par une nuit d'hiver un oulipien." *Magazine littéraire* 274: 41–44.

Berkman, Natalie. 2017. "« Comment j'ai écrit un de mes livres » : La double genèse de *Si par une nuit d'hiver un voyageur* d'Italo Calvino." *Genesis* 45: 181–92. https://doi.org/10.4000/genesis.2993.

Berkman, Natalie. 2022. *OuLiPo and the Mathematics of Literature*. Peter Lang. https://doi.org/10.3726/b16721.

Braffort, Paul. 1997. "L'ordre dans le crime : une expérience cybernétique avec Italo Calvino." *Europe* 815: 128–39.

Calvino, Italo. 1969 [1967]. *t zero*. Translated by William Weaver. Harcourt Brace Jovanovich.

Calvino, Italo. 1977 [1973]. *The Castle of Crossed Destinies*. Translated by William Weaver. Harcourt Brace Jovanovich.

Calvino, Italo. 1981 [1979]. *If on a winter's night a traveler*. Translated by William Weaver. Harcourt Brace Jovanovich.

Calvino, Italo. 1986 [1967]. "Cybernetics and Ghosts." In *The Uses of Literature*, translated by Patrick Creagh, 3–27. Harcourt Brace Jovanovich.

Calvino, Italo. 1988. *Six Memos for the Next Millennium*. Translated by Patrick Creagh. Harvard University Press.

Calvino, Italo. 1995 [1973]. "The Burning of the Abominable House." In *Numbers in the Dark and Other Stories*, translated by Tim Parks, 156–69. Jonathan Cape. (US ed.: Pantheon Books, 1995, 176–89.)

Calvino, Italo. 2003 [1981]. "Prose and Anticombinatorics." Translated by Warren F. Motte Jr. In *The New Media Reader*, edited by Noah Wardrip-Fruin and Nick Montfort, 183–87. MIT Press.

Camps, Jean-Baptiste, Kelly Christensen, Ulysse Godreau, and Théo Moins. 2025. "One tree to Yule them all? Reflexions on intertextuality and text transmission." In *Digital Humanities 2025: Book of Abstracts*, 956–59. ADHO. https://doi.org/10.5281/zenodo.19494802.

Casavola, Silvia, Gabriele Colombo, and Marian Dörk. 2025. "Stereoscopic Journals: An archive interface entangling diary segments with photo series." In *Digital Humanities 2025: Book of Abstracts*, 194–97. ADHO. https://doi.org/10.5281/zenodo.19494802.

Cha, Javier. 2025. "DeepPast and Modular AI for Multiscale Historical Inquiry." Opening Keynote in *Digital Humanities 2025: Book of Abstracts*, 6–7. ADHO. https://doi.org/10.5281/zenodo.19494802.

Chandra, Kartik, Tzu-Mao Li, Joshua Tenenbaum, and Jonathan Ragan-Kelley. 2023. "Acting as Inverse Inverse Planning." In *ACM SIGGRAPH 2023 Conference Proceedings*, Article 64, 1–12. ACM. https://doi.org/10.1145/3588432.3591510.

Chandra, Kartik, Tzu-Mao Li, Joshua Tenenbaum, and Jonathan Ragan-Kelley. 2024. "Storytelling as Inverse Inverse Planning." *Topics in Cognitive Science* 16 (1): 54–70. https://doi.org/10.1111/tops.12710.

Charlesworth, Ellen, and Claire Warwick. 2025. "Embracing absence in the digital humanities." In *Digital Humanities 2025: Book of Abstracts*, 198–99. ADHO. https://doi.org/10.5281/zenodo.19494802.

Ciula, Arianna, Øyvind Eide, Cristina Marras, and Patrick Sahle. 2023. *Modelling Between Digital and Humanities: Thinking in Practice*. Open Book Publishers. https://doi.org/10.11647/OBP.0369.

Costagliola d'Abele, Michele. 2014. *L'Oulipo e Calvino*. Peter Lang.

Costagliola d'Abele, Michele. 2024. "La contribution de Calvino à l'esthétique oulipienne : la primauté de l'ordre sur le chaos du hasard." *Chroniques italiennes web* 47 (2): 73–86.

Cronin, Susie. 2017. "Cybernetic Collaborations, Literature Machines and Italo Calvino's 'L'incendio della casa abominevole.'" *The Italianist* 37 (1): 69–85. https://doi.org/10.1080/02614340.2016.1258866.

Drucker, Johanna. 2014. *Graphesis: Visual Forms of Knowledge Production*. Harvard University Press.

Duncan, Dennis. 2012. "Calvino, Llull, Lucretius: Two Models of Literary Combinatorics." *Comparative Literature* 64 (1): 93–109. https://doi.org/10.1215/00104124-1539226.

Enns, Sebastian, Maximilian Michel, and Andreas Kuczera. 2025. "Algorithmic Edition." In *Digital Humanities 2025: Book of Abstracts*, 231–34. ADHO. https://doi.org/10.5281/zenodo.19494802.

Fournel, Paul. 2003 [1981]. "Computer and Writer: The Center Pompidou Experiment." Translated by Warren F. Motte Jr. In *The New Media Reader*, edited by Noah Wardrip-Fruin and Nick Montfort, 182–83. MIT Press.

Geertz, Clifford. 1973. "Deep Play: Notes on the Balinese Cockfight." In *The Interpretation of Cultures*, 412–53. Basic Books.

Goodman, Noah D., Joshua B. Tenenbaum, and Tobias Gerstenberg. 2015. "Concepts in a Probabilistic Language of Thought." In *The Conceptual Mind*, edited by Eric Margolis and Stephen Laurence, 623–54. MIT Press. https://doi.org/10.7551/mitpress/9383.003.0035.

Hartsoe, Watson. 2024. *Growing Entanglements: Captain Cook, Cultural Rationality, and Seven Small Worlds* (*Probabilistic Cultural Systems Ontology*, Fall 2024). https://hartswf0.github.io/elsewhere/watson-hartsoe-site/aphoristic-social-models/index.html.

Hartsoe, Watson. 2026a. *The Burning of the Abominable House (PAE-04): Live Mirror and DH2027 Verification Archive* (`burning-house`, commit `7d180ad6fb0d6e1924bdc232cab19d49a64ae159`). https://github.com/hartswf0/burning-house.

Hartsoe, Watson. 2026b. *PAE-04: The Burning of the Abominable House* (`bolas`, pinned commit `2f3a56e20b4ecfdaa5f7522d7741729cec9ac5ee`; live deployment https://hartswf0.github.io/bolas/paeleo/abominable-house/). https://github.com/hartswf0/bolas/tree/2f3a56e20b4ecfdaa5f7522d7741729cec9ac5ee/paeleo/abominable-house.

Hartsoe, Watson. 2026c. *By What Light* (`Lab 7 · Film 29/32`, `2700-fa26`, commit `58d3c5808f1bcdd193a55ad776e55b05ce93f82d`). https://hartswf0.github.io/2700-fa26/LAB%207%20-%20CLASSES/by-what-light/.

Jacomy, Mathieu, Matilde Ficozzi, Anders K. Munk, Dario Rodighiero, Johan I. Søltoft, Sarah Feldes, Ainoa Pubill Unzeta, Barbara N. Carreras, and Paul Girard. 2025. "The irreductionist hermeneutics of the Grounded AI Map." In *Digital Humanities 2025: Book of Abstracts*, 1286–88. ADHO. https://doi.org/10.5281/zenodo.19494802.

Jokisch, Jan Niklas, and Antonio Rojas Castro. 2025. "Revisiting Network Analysis in Drama: Operational Challenges and Methodological Insights." In *Digital Humanities 2025: Book of Abstracts*, 798–99. ADHO. https://doi.org/10.5281/zenodo.19494802.

Knowles, Alison, and James Tenney. 1967 [1968]. *A House of Dust*. Gebrüder König.

Krämer, Sybille. 2023. "Should we really 'hermeneutise' the Digital Humanities? A plea for the epistemic productivity of a 'cultural technique of flattening' in the Humanities." *Journal of Cultural Analytics* 7 (4). https://doi.org/10.22148/001c.55592.

Kukkonen, Karin. 2020. *Probability Designs: Literature and Predictive Processing*. Oxford University Press. https://doi.org/10.1093/oso/9780190050955.001.0001.

Kurosawa, Akira. 1982. *Something Like an Autobiography*. Translated by Audie E. Bock. Alfred A. Knopf.

Lem, Stanisław. 1984 [1973]. "Todorov's Fantastic Theory of Literature." Translated by Robert Abernathy. In *Microworlds*, edited by Franz Rottensteiner, 209–32. Harcourt Brace Jovanovich.

Manovich, Lev. 2001. *The Language of New Media*. MIT Press.

Mateas, Michael, and Andrew Stern. 2005. "Structuring Content in the Façade Interactive Drama Architecture." In *Proceedings of the First AAAI Conference on Artificial Intelligence and Interactive Digital Entertainment (AIIDE-05)*, 93–98. AAAI Press.

McCarty, Willard. 2004. "Modeling: A Study in Words and Meanings." In *A Companion to Digital Humanities*, edited by Susan Schreibman, Ray Siemens, and John Unsworth, 254–70. Blackwell. https://doi.org/10.1002/9780470999875.ch19.

Naur, Peter. 1985. "Programming as Theory Building." *Microprocessing and Microprogramming* 15 (5): 253–61. https://doi.org/10.1016/0165-6074(85)90032-8.

Obeyesekere, Gananath. 1992. *The Apotheosis of Captain Cook: European Mythmaking in the Pacific*. Princeton University Press.

Onal, Ugur, Sanem Sariel, Metin Sezgin, and Ergun Akleman. 2025. "Comparing Human and AI Performance in Visual Storytelling through Creation of Comic Strips: A Case Study." In *Digital Humanities 2025: Book of Abstracts*, 120–25. ADHO. https://doi.org/10.5281/zenodo.19494802.

Oulipo. 1981. *Atlas de littérature potentielle*, 319–31. Gallimard.

Park, Joon Sung, Joseph O'Brien, Carrie Jun Cai, Meredith Ringel Morris, Percy Liang, and Michael S. Bernstein. 2023. "Generative Agents: Interactive Simulacra of Human Behavior." In *Proceedings of UIST '23*, Article 2, 1–22. ACM. https://doi.org/10.1145/3586183.3606763.

Pichler, Axel, and Janis Pagel. 2025. "Investigating Conceptual Plasticity: On Detecting a Re-Conceptualization of Focalization with Large Language Models." In *Digital Humanities 2025: Book of Abstracts*, 1011–13. ADHO. https://doi.org/10.5281/zenodo.19494802.

Pichler, Axel, and Nils Reiter. 2022. "From Concepts to Texts and Back: Operationalization as a Core Activity of Digital Humanities." *Journal of Cultural Analytics* 7 (4). https://doi.org/10.22148/001c.57195.

Pierazzo, Elena. 2025. "What do you do with 8 thousand billion variants? Toward structural and quantitative philology." In *Digital Humanities 2025: Book of Abstracts*, 1014–15. ADHO. https://doi.org/10.5281/zenodo.19494802.

Richardson, Andrew, and Alex Butterworth. 2025. "'Flow Filter': Introducing an upstream exploratory visualisation and filtering of large and detailed datasets." In *Digital Humanities 2025: Book of Abstracts*, 1034–36. ADHO. https://doi.org/10.5281/zenodo.19494802.

Risam, Roopika. 2025. Closing Keynote in *Digital Humanities 2025: Book of Abstracts*, 7. ADHO. https://doi.org/10.5281/zenodo.19494802.

Roeder, Torsten. 2025. "Retrocomputing as an Integral Part of Digital Humanities Practice?" In *Digital Humanities 2025: Book of Abstracts*, 1041–43. ADHO. https://doi.org/10.5281/zenodo.19494802.

Roubaud, Jacques. 2023. "Calvino e la ricerca dell'Oulipo semantico." In *Italo Calvino: Percorsi potenziali*, edited by Raffaele Aragona, 171–76. In Riga Edizioni.

Sahlins, Marshall. 1995. *How "Natives" Think: About Captain Cook, For Example*. University of Chicago Press.

Šeļa, Artjoms, Thomas Haider, and Petr Plecháč. 2025. "The Unnatural Language of Poetic Meters, Or Why You Should Be Afraid of Counting Words." In *Digital Humanities 2025: Book of Abstracts*, 116–19. ADHO. https://doi.org/10.5281/zenodo.19494802.

Thomas, Frank, and Ollie Johnston. 1981. *The Illusion of Life: Disney Animation*. Abbeville Press.

Wardrip-Fruin, Noah. 2009. *Expressive Processing: Digital Fictions, Computer Games, and Software Studies*. MIT Press.

Whitney, John. 1980. *Digital Harmony: On the Complementarity of Music and Visual Art*. Byte Books.

Yeager, Sean A. 2025. "Postclassical Time Maps: Theory and Interpretation." In *Digital Humanities 2025: Book of Abstracts*, 558–60. ADHO. https://doi.org/10.5281/zenodo.19494802.
