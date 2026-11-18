# Ouxpo × SCION Atlas (1960–Present): ALAMO's *Rimbaudelaires*, Visual Constraints & Thirteen Executable SCION Prompts

> [!IMPORTANT]
> **Interactive Single-Page Workbench:** Open [ouxpo-scion-atlas.html](ouxpo-scion-atlas.html) for the live slot-clickable **ALAMO *Rimbaudelaires* Quatrain Simulator**, Wave I–III filtering, Workshop Deck view, one-click `Copy SCION XML`, and the 13-prompt XML bundle download.

## 1. How ALAMO's *Les Rimbaudelaires* (1981–1985) Worked — and Why It Succeeded Where *SELEC2* (1977) Stalled

Founded in July 1981 by **Paul Braffort** and **Jacques Roubaud**, **ALAMO** (*Atelier de Littérature Assistée par la Mathématique et les Ordinateurs*) exhibited *Les Rimbaudelaires* under Jacques Roubaud's entry **« Prothèse »** in Jean-François Lyotard's 1985 Centre Pompidou exhibition *Les Immatériaux*. Its deterministic four-pass architecture operates as follows:

1. **Syntactic Mould Extraction (*Moule syntaxique*):** Strip Arthur Rimbaud's 1870 sonnet *"Le Dormeur du val"* (`ABAB CDCD EEF GGF` alexandrines) of all open-class *mots-pleins* (nouns, lexical verbs, adjectives, `-ment` adverbs) while freezing every closed-class *mot-outil* (determiners, prepositions, pronouns, conjunctions, auxiliaries) and caesura boundary.
2. **Typed Donor Lexicon (*Dictionnaire Baudelaire*):** Index open-class lexemes from Charles Baudelaire's *Les Fleurs du mal* by `(POS, gender, number, base_syllables, onset_class ∈ {Consonant, Vowel}, rhyme_phoneme_suffix)`.
3. **Prosodic & Morphosyntactic Propagation:** Enforce classical `6 + 6 = 12`-syllable alexandrine scansion across French *e caduc* (a word-final mute `-e` counts as `+1σ` before a consonant, elides to `0σ` before a vowel—as in `cha-ro-gn(e)‿al-tiè-[re]` matching `mon-ta-gne fiè-[re]` = `4σ`—and vanishes at hemistich/line end), ban vocalic hiatus, lock alternating M/F rhymes, and propagate head-noun gender/number agreement.
4. **Why *Rimbaudelaires* Succeeded Where *L'Ordre dans le crime* (`SELEC2`, 1977) Stalled:** Once rhyme classes and head genders are fixed, prosodic validity in *Rimbaudelaires* factors **locally by hemistich** (substituting a noun in Quatrain 1 cannot "kill" a verb in Tercet 2). In Calvino and Braffort's 1977 murder-mystery tables, `DANI POISONS ARNO` at slot 1 mutates world state (`alive.ARNO = false`), invalidating `CLEM BLACKMAILS ARNO` at slot 5. *PAE-04* unites both: `policies.html` uses ALAMO-style exact clique factorization ($63 \times 117 \times 1{,}452 \times 12^5$) while `ledger.js` supplies the 28-state Markovian memory that broke `SELEC2`.

## 2. Visual & Computational Constraint Paradigms: Oubapo, Oupeinpo, Oucipo & Ou'inpo

- **Oubapo (1992, L'Association / Thierry Groensteen's *Oupus 1* taxonomy):** Splits sequential-art rules into *generative* constraints—**iconic iteration** (Lewis Trondheim's *Psychanalyse*, repeating one photocopied panel with shifting dialogue), **plurilectural & foldable grids** (Étienne Lécroart's *Cercle vicieux* & *Contes et décomptes*, reading across rows, columns, palindromes, and physical *pliage* folds), and **99 stylistic variations** (Matt Madden's *99 Ways to Tell a Story*)—versus *transformative* constraints (iconic reduction, substitution, intercalation). In *PAE-04*, `player.html`'s `12 × 12` (`144`-cell) Deed Bank is an executable Oubapo tabular strip.
- **Oupeinpo (1980, François Le Lionnais & Thieri Foulc):** Applies **pictorial/chromatic lipograms** (banning a primary hue or anatomical feature), **anagrammatic tile dissections** (rearranging congruent polygons into a second valid scene), and **subtractive masks**. In *PAE-04*, all `96` flour-sack rigs obey an anatomical lipogram (zero faces or hands) and a 4-swatch costume restriction, while Deed `VIII` uses a Canvas `destination-out` holdout curtain.
- **Oucipo (1974, Le Lionnais) & Animated *Exercises in Style* (*PAE-03*):** Combines mathematical frame-count montage (Fibonacci shot lengths, *La Machine à tuer le temps*) with animated stylistic variations on a fixed chronicle—realized directly in upstream **PAE-03 (*The Flour Tower*)**, where six isolated SCION swarms animated one invariant `32s` (`768`-frame) 10-beat score across Reiniger cutouts, Whitney harmonics, Foldès metamorphosis, Sutherland Sketchpad constraints, pose-to-pose pencil, and soft-body physics.
- **Ou'inpo (1997, *Ouvroir d'Informatique Potentielle*):** Moves formal constraints into **source code and runtime architecture**—AST keyword lipograms, bijective `BigInt` URL-to-world unranking (`film.html?n=<n>`), zero runtime LLM black boxes, and self-measuring geometric traces (`window.PAE_TRACE`).

## 3. Chronological Atlas & Thirteen Executable SCION Prompts (1960–Present)

| # | Year | Workshop | Wave | Domain | Signature Constraint Paradigm |
| ---: | :--- | :--- | :--- | :--- | :--- |
| 1 | **1960** | **Oulipo** (*Ouvroir de Littérature Potentielle*) | Wave I · Le Lionnais Era | Literature | Queneau, Cent mille milliards de poèmes (1961, 10¹⁴ sonnets) & Exercices de style (1947); Perec, La Disparition (1969, e-lipogram) & La Vie mode d’emploi (1978, 10×10 Graeco-Latin bi-square + knight’s tour + clinamen). |
| 2 | **1973** | **Oulipopo** (*Ouvroir de Littérature Policière Potentielle*) | Wave I · Le Lionnais Era | Detective Fiction | Le Lionnais, "Qui est le coupable?" (Cases A–D, 1972/1973) & "Une nouvelle policière en arbre" (1967); Énigmatika no. 3 Atlas des plans de romans policiers ("topography of phantom places"); Calvino, "L’incendio della casa abominevole" (Feb–Mar 1973). |
| 3 | **1974** | **Oucipo** (*Ouvroir de Cinématographie Potentielle (+ Animated Exercises in Style)*) | Wave I · Le Lionnais Era | Cinema & Procedural Animation | La Machine à tuer le temps (collective constrained screenplay); Fibonacci frame-count montage; Grant Orchard / Studio AKA’s A Morning Stroll & PAE-03 The Flour Tower (6 formal animation lineages executing one fixed 32s / 768-frame score). |
| 4 | **1980** | **Oupeinpo** (*Ouvroir de Peinture Potentielle*) | Wave I · Le Lionnais Era | Painting & Visual Plasticity | Anagrammatic tile paintings (rearranging congruent polygons into a second valid figure); chromatic lipograms (canvases banning one primary pigment or hue sector); Carelman & Foulc’s Joconde tangential/subtractive transformations. |
| 5 | **1981** | **ALAMO** (*Atelier de Littérature Assistée par la Mathématique et les Ordinateurs*) | Wave I · Le Lionnais Era | Computing & Combinatorial Literature | Les Rimbaudelaires (1983/1985, exhibited at Lyotard’s Les Immatériaux under "Prothèse": Rimbaud’s Le Dormeur du val syntax + Baudelaire’s vocabulary); Litanie; L’Amour de l’Amour; APL/Lisp/microcomputer centon generators. |
| 6 | **1990** | **Oucuipo** (*Ouvroir de Cuisine Potentielle*) | Wave II · Independent Boom | Cuisine & Gastronomy | Lipogrammatic banquets (omitting salt, butter, heat, or ingredients containing the letter "r" across every course); palindromic 7-course tasting menus; monochromatic dinners; S+7 Escoffier transformations. |
| 7 | **1991** | **Outrapo** (*Ouvroir de Tragico-comédie Potentielle*) | Wave II · Independent Boom | Tragicomedy, Theater & Stage Blocking | Reversible plays (identical blocking/lines read forward as comedy and backward as tragedy); mid-scene role-swap relays; stage lipograms (one quadrant or doorway untouchable); lipogrammatic gesture scores. |
| 8 | **1992** | **Oubapo** (*Ouvroir de Bande Dessinée Potentielle*) | Wave II · Independent Boom | Comics & Sequential Art | Oupus 1–6 (L’Association, 1997–2015); Trondheim’s Psychanalyse (single repeated panel) & La Mouche; Lécroart’s Cercle vicieux & Contes et décomptes (multi-directional grids, palindromes, physical page-folds); Madden’s 99 Ways to Tell a Story (2005). |
| 9 | **1993** | **Ouhispo** (*Ouvroir d’Histoire Potentielle*) | Wave II · Independent Boom | History, Stemmatics & Counterfactual Archives | Treaty and chronicle rewrites under N+7 lexical shifts; isomorphic historical grafts (mapping the causal graph of one revolution onto the actors of another); constrained archival witness stemmata. |
| 10 | **1995** | **Ouphopo** (*Ouvroir de Photographie Potentielle*) | Wave II · Independent Boom | Photography & Optical Sampling | Chronometric transect walks (1 shutter release every 60 seconds along an exact compass bearing regardless of subject); mathematical multi-exposure ratios; contact-sheet Knight’s-Tour sequencing; Antonioni Blow-Up crop lattices. |
| 11 | **1997** | **Oumupo** (*Ouvroir de Musique Potentielle*) | Wave II · Independent Boom | Music & Algorithmic Harmony | Combinatorial albums whose tracks share modular pivot chords/cadences so all N! shuffle orders link seamlessly; Tom Johnson’s Narayana’s Cows & Rational Melodies; Whitney differential harmonic pitch-visual roses. |
| 12 | **1997** | **Ou'inpo** (*Ouvroir d'Informatique Potentielle*) | Wave II · Independent Boom | Informatics, Software Architecture & Constrained Code | Bilingual/polyglot source files reading simultaneously as valid executable code and constrained French/English prose; palindromic & quine state machines; lipogrammatic source ASTs (banning loops, mutation, or specific keywords); zero-black-box self-verifying artifacts. |
| 13 | **2000–2002** | **Outypopo · Ouarchpo · Ougrapo** (*Ouvroirs de Typographie, d’Architecture & de Graphisme Potentiels*) | Wave III · Design & Systems | Typography, Spatial Architecture & Graphic Systems | Ouarchpo buildings laid out so a closed Knight’s Tour visits every room once without crossing its own path; Ougrapo poster suites generated strictly from 5 fixed geometric primitives; Outypopo variable-glyph lipograms & grid-locked baseline systems. |

---

### 3.1 1960 · Oulipo (*Ouvroir de Littérature Potentielle*) — Literature

- **Wave:** Wave I · Le Lionnais Era
- **Founders & Lineage:** Raymond Queneau & François Le Lionnais (with Noël Arnaud, Jacques Bens, Claude Berge, Paul Braffort, Jacques Duchateau, Latis, Jean Lescure, Jean Queval, Albert-Marie Schmidt; later Perec, Calvino, Roubaud)
- **Signature Works:** Queneau, Cent mille milliards de poèmes (1961, 10¹⁴ sonnets) & Exercices de style (1947); Perec, La Disparition (1969, e-lipogram) & La Vie mode d’emploi (1978, 10×10 Graeco-Latin bi-square + knight’s tour + clinamen).
- **Formal Mechanism:** Syntactic (OuSin: lipogram, S+7, snowball, univocalism) and Semantic/Structural (OuSem: Graeco-Latin bi-squares, tarot grids, anticombinatorics) constraints paired with Lucretius’s clinamen (deliberate rule-bending exception).
- **Bridge to *PAE-03 / PAE-04*:** Direct foundation of PAE-04: Calvino pitched his 12-deed burned house at the 8 Nov 1972 Oulipo luncheon alongside Perec’s La Vie mode d’emploi, evolving from Llullian exhaustion ("à la Queneau") to Perecquian clinamen.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<scion_system_instruction name="SCION — Oulipo: Bi-Square Stanza Engine &amp; Verified Clinamen" version="1.0" workshop="Oulipo" year="1960">
  <launch>
    Run in BUILD+VERIFY mode inside an isolated local workspace. Zero runtime LLM calls permitted in generated artifacts; all constraint checks must execute deterministically in Node.js / browser JS.
  </launch>
  <mission>
    Construct an inspectable Oulipian potential text over an N×N Graeco-Latin bi-square (default 4×4 rooms × 4×4 object/action pairs = 16 stanzas) governed simultaneously by one syntactic constraint (strict lipogram or S+7 shift) and one explicit Perecquian clinamen (exactly 1 cell deliberately suppresses the secondary attribute, shifting global symmetry in a provable way).
  </mission>
  <constraint_grammar>
    1. Bi-Square Schedule: Two orthogonal 4×4 Latin squares L_A (inhabitant) and L_B (prop/action) so each ordered pair (a, b) appears exactly once across 16 rooms.
    2. Syntactic Rule: Enforce a strict character-level lipogram (e.g., zero occurrences of letter 'z' or 'x' in French/English, or strict forbidden-word list) verified byte-for-byte across 15/16 rooms.
    3. Intentional Clinamen: At room coordinate (r*, c*), omit L_B's mandated prop so the absence becomes the narrative clue that unlocks the text's mystery.
  </constraint_grammar>
  <olog><![CDATA[
◻ LATIN PAIR (L_A, L_B) → [Assigns unique (actor, prop) tuple per cell] → ◻ 16-ROOM MATRIX
◻ 16-ROOM MATRIX → [Filtered through lexical/character lipogram] → ◻ ADMISSIBLE STANZA BANK
◻ CLINAMEN AT (r*, c*) → [Deletes 1 scheduled prop] → ◻ DETECTABLE STRUCTURAL SWERVE
◻ VERIFIER SCRIPT → [Audits orthogonality, lipogram=0, clinamen=1] → ◻ PASS / FAIL LEDGER
  ]]></olog>
  <proof_case id="oulipo-bisquare-clinamen">
    Deliver a self-contained HTML+JS reader where hovering any cell highlights its row/column Latin invariants, swaps alternative stanza lines (Queneau 10^k strip mode), and highlights the exact single-cell clinamen anomaly.
  </proof_case>
  <builder_critic_gates>
    - Builder ≠ Critic: Critic runs standalone check-oulipo.cjs verifying (a) all 16 pairs (L_A[i][j], L_B[i][j]) are distinct, (b) zero banned characters appear in cells != (r*, c*), and (c) removing the clinamen changes the global room-inference count.
  </builder_critic_gates>
</scion_system_instruction>
```

### 3.2 1973 · Oulipopo (*Ouvroir de Littérature Policière Potentielle*) — Detective Fiction

- **Wave:** Wave I · Le Lionnais Era
- **Founders & Lineage:** François Le Lionnais, Michel Lebrun, François Rivière, Jacques Baudou, Jean-Pierre Enard (23 Aug 1973; correspondents Paul Braffort, Paul Gayot, Pierre Boileau & Thomas Narcejac; journal Énigmatika, 1976–)
- **Signature Works:** Le Lionnais, "Qui est le coupable?" (Cases A–D, 1972/1973) & "Une nouvelle policière en arbre" (1967); Énigmatika no. 3 Atlas des plans de romans policiers ("topography of phantom places"); Calvino, "L’incendio della casa abominevole" (Feb–Mar 1973).
- **Formal Mechanism:** Exhaustive culprit matrices (Cases A–D, including Case D role transfer across commissioner, detective, victim, and culprit), locked-room topology tables, and anticombinatory elimination sieves over suspect × crime graphs.
- **Bridge to *PAE-03 / PAE-04*:** Core narrative engine of PAE-04: Widow Roessler’s burned 12-crime index over 4 suspects (8.916×10¹² castings) + insurer Skiller’s Case D role inversion and 4+1 insurance voiding clauses (policies.html).

```xml
<?xml version="1.0" encoding="UTF-8"?>
<scion_system_instruction name="SCION — Oulipopo: Case-D Mystery Sieve &amp; Phantom Floor Plan" version="1.0" workshop="Oulipopo" year="1973">
  <launch>
    Run in BUILD+AUDIT mode. Separate syntactic compatibility rules from temporal world-state rules; verify all survivor counts with exact BigInt arithmetic.
  </launch>
  <mission>
    Build an executable Oulipopo mystery workbench coupling a fixed architectural floor plan ("phantom place" lifted from a 6-room boarding house with lockable doors) to an actorless K-deed crime index and a Le Lionnais Case-D role-transfer twist (the client commissioning the inquiry enters the suspect pool at the climax).
  </mission>
  <constraint_grammar>
    1. Closed-World Hypothesis Space: N=4 suspects → P=12 ordered non-reflexive pairs across K deeds (|Ω| = 12^K).
    2. Dual Non-Commuting Sieves: Implement both (a) a static compatibility sieve Z(RULES) via exact clique factorization and (b) a sequential vitality/room-lock/witness DP |LEDGER_OK|, exposing syntactic false positives between them.
    3. Case-D Open-World Twist: Provide a planted-evidence prior q ∈ [0,1] and an N+1 commissioner suspect (Skiller archetype) whose inclusion shifts liability payouts across clauses.
  </constraint_grammar>
  <olog><![CDATA[
◻ PHANTOM FLOOR PLAN + ACTORLESS INDEX → [Spans 12^K raw castings] → ◻ CLOSED-WORLD SPACE Ω
◻ STATIC EXCLUSION RULES → [Carve factored cliques] → ◻ Z(RULES) SURVIVORS
◻ TEMPORAL VITALITY & DOOR LOCKS → [Prune post-mortem/locked acts] → ◻ |LEDGER_OK| HISTORIES
◻ CASE-D COMMISSIONER ENTRY (q > 0) → [Transfers guilt to client] → ◻ PAYOUT INVERSION
  ]]></olog>
  <proof_case id="oulipopo-false-void-gap">
    Prove at least one minimal single-deed recast (Hamming distance 1) that holds victim mortality and rule admissibility invariant while flipping contractual or criminal liability from GUILTY/VOID to INNOCENT/PAYS.
  </proof_case>
  <builder_critic_gates>
    - Critic executes reproduce-oulipopo.cjs confirming exact BigInt agreement between closed-form group products and state-machine enumeration on K<=7 prefixes, plus non-zero |RULES \ LEDGER_OK| false-void cardinality.
  </builder_critic_gates>
</scion_system_instruction>
```

### 3.3 1974 · Oucipo (*Ouvroir de Cinématographie Potentielle (+ Animated Exercises in Style)*) — Cinema & Procedural Animation

- **Wave:** Wave I · Le Lionnais Era
- **Founders & Lineage:** François Le Lionnais (founded 7 Oct 1974 as Oucinépo; revived 1997; extended into animation via Queneau’s Exercices de style variations & PAE-03/PAE-04 SCION cinema)
- **Signature Works:** La Machine à tuer le temps (collective constrained screenplay); Fibonacci frame-count montage; Grant Orchard / Studio AKA’s A Morning Stroll & PAE-03 The Flour Tower (6 formal animation lineages executing one fixed 32s / 768-frame score).
- **Formal Mechanism:** Strict invariant event-chronicle paired with constrained visual construction/movement languages (cutout pins, Whitney differential harmonics, Foldès contour interpolation, Sutherland Sketchpad constraints) and mathematical cut durations (Fibonacci frame counts, T ZERO counterfactual freeze-frames, holdout mattes).
- **Bridge to *PAE-03 / PAE-04*:** Directly embodied in PAE-03 (6-swarm animated Exercises in Style on a 32s score) and PAE-04 (film.html’s 96 flour-sack rigs, trans/*.js fades as counterfactual "perhaps", and T ZERO 4×3 pause-and-recast fan).

```xml
<?xml version="1.0" encoding="UTF-8"?>
<scion_system_instruction name="SCION — Oucipo: Animated Exercises in Style &amp; Fibonacci Montage" version="1.0" workshop="Oucipo" year="1974">
  <launch>
    Spawn K>=3 isolated builder swarms sharing ONLY the invariant frame score, audited by an independent visual/kinematic critic (builder != critic).
  </launch>
  <mission>
    Execute an animated Queneau Exercises in Style + Oucipo montage study: hold one exact 24 fps dramatic micro-chronicle (e.g., 21 seconds = 504 frames partitioned into Fibonacci shot lengths: 8, 13, 21, 34, 55, 89, 144, 89, 51 frames) strictly invariant in timing and world coordinates while each swarm builds both character geometry and motion from the bottom up in a distinct historical animation formalism.
  </mission>
  <constraint_grammar>
    1. Invariant Score &amp; Montage: Shot cuts MUST occur on the exact cumulative Fibonacci frame boundaries; every narrative beat occurs within +-6 frames of the master score.
    2. Native Formal Construction (No Style Veneers): Lineage A = Reiniger articulated silhouette pins; Lineage B = Whitney integer-ratio polar harmonics + WebAudio intervals; Lineage C = Foldès vertex-correspondence metamorphosis; Lineage D = Sutherland Sketchpad iterative geometric relaxation.
    3. Facial Lipogram &amp; Volume Conservation: Zero faces or text labels on stage; soft-body area conserved within +-6% across squash and stretch.
  </constraint_grammar>
  <olog><![CDATA[
◻ INVARIANT FIBONACCI SCORE (504 FRAMES) → [Fixes cut frames & beat coordinates] → ◻ SHARED FABULA
◻ FORMAL LINEAGE GRAMMAR → [Constructs body + motion natively] → ◻ PLAYABLE CANVAS FILM
◻ LIVE RENDER GEOMETRY → [Logs per-frame area, CoM, cut frames] → ◻ window.PAE_TRACE
◻ INDEPENDENT CRITIC GATE → [Audits trace + contact sheet] → ◻ ACCEPTED VARIATION SET
  ]]></olog>
  <proof_case id="oucipo-fibonacci-style-triptych">
    Deliver a synchronized side-by-side HTML screening room playing 3+ formal variations frame-locked at 24 fps with a live T ZERO branch switch and per-frame area/cut-boundary telemetry table.
  </proof_case>
  <builder_critic_gates>
    - Critic rejects any film that overlays a surface shader onto a generic tweened rig, misses any Fibonacci cut frame by >0 frames, or drifts outside +-6% area conservation.
  </builder_critic_gates>
</scion_system_instruction>
```

### 3.4 1980 · Oupeinpo (*Ouvroir de Peinture Potentielle*) — Painting & Visual Plasticity

- **Wave:** Wave I · Le Lionnais Era
- **Founders & Lineage:** François Le Lionnais & Thieri Foulc (late 1980; with Jacques Carelman, Jean Dewasne, Enrico Baj, Aline Gagnaire, Guillaume Bottazzi, Tristan Bastit)
- **Signature Works:** Anagrammatic tile paintings (rearranging congruent polygons into a second valid figure); chromatic lipograms (canvases banning one primary pigment or hue sector); Carelman & Foulc’s Joconde tangential/subtractive transformations.
- **Formal Mechanism:** Plastic, geometric, and chromatic constraints operating directly on pictorial primitives: bijective tile dissections, strict K-swatch palette lipograms, constant-area figure-ground inversions, and subtractive holdout occlusion.
- **Bridge to *PAE-03 / PAE-04*:** Governs PAE-04’s visual ethic: strict 4-accent costume palette (#6e3a33, #2a2622, #c9b089, #7a3b8f), anatomical lipogram (faceless sacks), and Deed VIII’s slate-blue destination-out holdout curtain erasing the alcove victim.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<scion_system_instruction name="SCION — Oupeinpo: Anagrammatic Canvas &amp; Chromatic Lipogram" version="1.0" workshop="Oupeinpo" year="1980">
  <launch>
    Run in BUILD+VERIFY mode. Output a zero-dependency HTML5 Canvas / SVG diptych with deterministic pixel-histogram and bijection verification.
  </launch>
  <mission>
    Create an interactive Oupeinpo anagrammatic painting under a simultaneous chromatic lipogram: partition a W×H canvas into N=16 congruent polygonal or rectangular tiles such that Identity Permutation Π_0 renders Scene A (before the crime) and Involution Permutation Π_1 rearranges those exact 16 unchanged tiles—without altering a single pixel inside any tile—into Scene B (the aftermath), while strictly banning one primary hue sector across every pixel.
  </mission>
  <constraint_grammar>
    1. Pixel-Exact Tile Conservation: Every tile T_i under Π_1 is a pure rigid motion (translation + optional 90°/180° rotation) of tile T_i under Π_0; zero overpainting, alpha blending, or post-hoc touchup allowed.
    2. Chromatic Lipogram: Convert every rendered pixel (R,G,B) to HSL; assert 0 pixels fall inside the forbidden hue arc (e.g., [195°, 255°] pure blue lipogram) or restrict strictly to K=4 named hex pigments.
    3. Seam Continuity: Shared edges in BOTH Π_0 and Π_1 must match boundary luminance within ΔL <= 0.08 across >=75% of interior seams so both compositions cohere optically.
  </constraint_grammar>
  <olog><![CDATA[
◻ 16 PAINTED TILES (4-SWATCH PALETTE) → [Arranged by identity Π_0] → ◻ COMPOSITION A (BEFORE)
◻ EXACT SAME 16 TILES → [Permuted rigidly by involution Π_1] → ◻ COMPOSITION B (AFTERMATH)
◻ PIXEL & SEAM AUDITOR → [Verifies Δpixels=0 & bannedHue=0] → ◻ window.OUPEINPO_CHECK
  ]]></olog>
  <proof_case id="oupeinpo-tile-involution">
    Provide an animated glide-permutation slider morphing tiles continuously from Π_0 to Π_1 alongside a live pixel-checksum table proving byte-for-byte tile conservation and 0.00% banned-hue usage.
  </proof_case>
  <builder_critic_gates>
    - Critic computes SHA-256 over each tile's ImageData in State A vs. State B (inverse-rotated) and verifies 16/16 exact hash matches plus legible figure-ground silhouette contrast in both states.
  </builder_critic_gates>
</scion_system_instruction>
```

### 3.5 1981 · ALAMO (*Atelier de Littérature Assistée par la Mathématique et les Ordinateurs*) — Computing & Combinatorial Literature

- **Wave:** Wave I · Le Lionnais Era
- **Founders & Lineage:** Paul Braffort & Jacques Roubaud (July 1981; with Marcel Bénabou, Michel Bottin, Jean-Pierre Balpe, Pierre Lusson, Simone Balazard)
- **Signature Works:** Les Rimbaudelaires (1983/1985, exhibited at Lyotard’s Les Immatériaux under "Prothèse": Rimbaud’s Le Dormeur du val syntax + Baudelaire’s vocabulary); Litanie; L’Amour de l’Amour; APL/Lisp/microcomputer centon generators.
- **Formal Mechanism:** Three-stage computational littérature assistée: (1) syntactic mould extraction (freezing closed-class mots-outils), (2) typed lexical/prosodic feature dictionaries (POS, gender, number, syllable count, elision/hiatus, rhyme phoneme), and (3) deterministic constraint propagation emitting billions of valid centons.
- **Bridge to *PAE-03 / PAE-04*:** Direct sequel to Calvino & Braffort’s 1977 Pompidou A.R.T.A. run: PAE-04 combines ALAMO-style exact factored lookup cliques (policies.html) with the stateful Markovian ledger (ledger.js) that 1977 Boolean tables lacked.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<scion_system_instruction name="SCION — ALAMO: Rimbaudelaire Syntactic-Mould &amp; Prosodic Centon Engine" version="1.0" workshop="ALAMO" year="1981">
  <launch>
    Run in BUILD+VERIFY mode. Zero LLMs at runtime: build an explicit phonological/morphosyntactic feature dictionary and exact constraint solver in pure JavaScript.
  </launch>
  <mission>
    Implement a complete, verifiable ALAMO Rimbaudelaire prosthesis engine across all 14 lines of a canonical fixed-form poem (Arthur Rimbaud's 1870 alexandrine sonnet "Le Dormeur du val", ABAB CDCD EEF GGF, or an English iambic-pentameter sonnet), stripping all open-class content words into typed slots and refilling them exclusively from a second author's verified corpus (Charles Baudelaire's Les Fleurs du mal) under exact meter, hiatus/elision, rhyme, and gender/number agreement constraints.
  </mission>
  <constraint_grammar>
    1. Frozen Syntactic Skeleton: Every closed-class function word (article, preposition, pronoun, conjunction, auxiliary) and punctuation mark of the host sonnet remains 100% verbatim in position.
    2. Donor Lexicon Purity: 100% of substituted nouns, adjectives, verbs, and -ment adverbs must carry a verified line citation to the donor corpus (e.g., Fleurs du mal poem # and line #).
    3. Exact Scansion &amp; Agreement Solver: Enforce 6+6=12 syllables per alexandrine (accounting for French mute-e elision before vowels, +1 before consonants, 0 at hemistich/line end), zero unlawful hiatus, alternating M/F rhyme classes, and co-referential gender/number propagation across clauses.
  </constraint_grammar>
  <olog><![CDATA[
◻ HOST SONNET (RIMBAUD) → [Strips open-class lexemes] → ◻ TYPED SYNTACTIC MOULD M(S_1..S_k)
◻ DONOR CORPUS (BAUDELAIRE) → [Indexed by POS, gender, σ, onset, rhyme] → ◻ FEATURE LEXICON D
◻ CONSTRAINT SOLVER (M ⋈ D) → [Prunes meter, hiatus & agreement clashes] → ◻ EXACT CENTON SPACE Z
◻ SEED / SLOT ADDRESS n ∈ [0, Z-1] → [Bijective unranking] → ◻ VERIFIED RIMBAUDELAIRE SONNET
  ]]></olog>
  <proof_case id="alamo-14-line-rimbaudelaire">
    Deliver an interactive workbench displaying exact cardinality Z (via BigInt DP over rhyme/gender bindings), per-line 12-syllable hemistich breakdown, donor poem citations on hover, and URL-addressable centon numbers ?n=<rank>.
  </proof_case>
  <builder_critic_gates>
    - Critic runs check-alamo.cjs sampling 1,000 unranked sonnets across [0, Z-1] and asserting 14/14 lines scan to exactly 6+6=12 syllables, 0 hiatus violations, exact rhyme suffixes, and 100% cited donor lexemes.
  </builder_critic_gates>
</scion_system_instruction>
```

### 3.6 1990 · Oucuipo (*Ouvroir de Cuisine Potentielle*) — Cuisine & Gastronomy

- **Wave:** Wave II · Independent Boom
- **Founders & Lineage:** François Caradec & friends of Oulipo (1990; building on Harry Mathews’s Oulipian recipes in Atlas de littérature potentielle)
- **Signature Works:** Lipogrammatic banquets (omitting salt, butter, heat, or ingredients containing the letter "r" across every course); palindromic 7-course tasting menus; monochromatic dinners; S+7 Escoffier transformations.
- **Formal Mechanism:** Treating ingredients, Maillard/thermal state transitions, textures, and course ordering as discrete algebraic operations subject to lipograms, palindromic symmetry, and conservation laws.
- **Bridge to *PAE-03 / PAE-04*:** Echoes Deed II (Drugging’s spiked cup trace left in the kitchen of ledger.js) and PAE-03’s conservation of flour across packed tower, scattered plate, and rising sack.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<scion_system_instruction name="SCION — Oucuipo: Palindromic &amp; Lipogrammatic Banquet Solver" version="1.0" workshop="Oucuipo" year="1990">
  <launch>
    Run in BUILD+VERIFY mode. Model culinary technique as a typed chemical/physical state machine with verifiable nutritional, thermal, and lexical constraints.
  </launch>
  <mission>
    Design an executable Oucuipo 7-course menu generator and kitchen-ledger simulator governed simultaneously by (1) a strict ingredient/phonemic lipogram (e.g., zero dairy/allium AND zero ingredient names containing a chosen letter), (2) a palindromic sensory trajectory across Courses 1..7 (temperature, pH acidity, and texture vectors satisfy C_k == C_{8-k}), and (3) zero-waste mass conservation across prep trims and stocks.
  </mission>
  <constraint_grammar>
    1. Palindromic Vector Symmetry: Each course k ∈ {1..7} has a measured tuple (Temp_C, pH, Crunch_0_5, Dominance_Profile); enforce |V(C_k) - V(C_{8-k})| <= tolerance while never repeating the same dish.
    2. Dual Lipogram: Ban one foundational culinary family (e.g., zero lipids/fats or zero direct flame) AND one orthographic letter across every canonical French/English ingredient noun.
    3. Trim-to-Stock Conservation: Byproduct trims from Courses 1–3 MUST enter the broth/reduction ledger of Courses 4–7 so discarded edible mass <= 3%.
  </constraint_grammar>
  <olog><![CDATA[
◻ INGREDIENT & TECHNIQUE GRAPH → [Filtered by orthographic + culinary lipogram] → ◻ LEGAL PANTRY
◻ 7-COURSE SEQUENCE → [Constrained by C_k ≈ C_{8-k} sensory palindrome] → ◻ SYMMETRIC BANQUET
◻ PREP TRIM LEDGER → [Routes peelings/reductions forward] → ◻ MASS-CONSERVED KITCHEN TRACE
  ]]></olog>
  <proof_case id="oucuipo-palindrome-feast">
    Build an interactive menu &amp; prep-DAG sheet showing sensory radar symmetry (1↔7, 2↔6, 3↔5 around pivot 4), ingredient lipogram audit, and gram-for-gram mass balance.
  </proof_case>
  <builder_critic_gates>
    - Critic script verifies 0 banned letters in ingredient list, exact palindromic symmetry within bounds, culinary edibility/plausibility of pH+temp pairings, and <=3% unallocated trim mass.
  </builder_critic_gates>
</scion_system_instruction>
```

### 3.7 1991 · Outrapo (*Ouvroir de Tragico-comédie Potentielle*) — Tragicomedy, Theater & Stage Blocking

- **Wave:** Wave II · Independent Boom
- **Founders & Lineage:** Stanley Chapman, Milie von Bariter, Cosima Schmetterling, Jean-Pierrearse (founded 6 April 1991 in London/Paris — first workshop created after Le Lionnais’s 1984 death)
- **Signature Works:** Reversible plays (identical blocking/lines read forward as comedy and backward as tragedy); mid-scene role-swap relays; stage lipograms (one quadrant or doorway untouchable); lipogrammatic gesture scores.
- **Formal Mechanism:** Applying formal permutations to live theatrical embodiment: temporal inversion of entrances/exits, actor-character bijective swaps at bell cues, co-presence witness matrices (Solomon Marcus), and physical restraint rules.
- **Bridge to *PAE-03 / PAE-04*:** Directly maps onto PAE-04’s stage blocking: 4 actors permuting across 12 deeds, Barthesian wrestling masks (BRUTE, MISER, IDOL, BASTARD), and Jokisch & Rojas Castro’s (2025) bound/dead bodies onstage.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<scion_system_instruction name="SCION — Outrapo: Reversible Tragicomic Stage &amp; Role-Swap Blocking Engine" version="1.0" workshop="Outrapo" year="1991">
  <launch>
    Run in BUILD+VERIFY mode. Couple a Solomon Marcus stage co-presence matrix to a 2D blocking stage that plays identically forward (farce) and time-reversed (tragedy).
  </launch>
  <mission>
    Construct an executable Outrapo 9-beat chamber play for 4 actors across 3 connected rooms where (1) playing Beats 1→9 stages a comic misunderstanding in which every prop transfer is an apparent gift, while (2) playing the EXACT same dialogue tokens and physical prop trajectories in reverse order 9→1 stages a premeditated betrayal, and (3) at Beat 5 a bell triggers a cyclic role permutation (A→B→C→D→A).
  </mission>
  <constraint_grammar>
    1. Bi-Directional Causal Validity: Every prop handoff P(u → v at beat k) must be physically continuous under time reversal P(v → u at beat 10-k) without teleporting props or actors across closed doors.
    2. Epistemic Focalization Split: Maintain explicit per-actor knowledge sets know[actor] strictly derived from room co-presence; dramatic irony must invert sign between 1→9 and 9→1.
    3. Midpoint Role Permutation: Actor bodies keep their stage positions at Beat 5 while vocal/mask assignments permute by a 4-cycle.
  </constraint_grammar>
  <olog><![CDATA[
◻ 9-BEAT DIALOGUE & PROP LEDGER → [Played 1→9] → ◻ COMIC GIFT TRAJECTORY
◻ IDENTICAL LEDGER → [Time-inverted 9→1] → ◻ TRAGIC THEFT TRAJECTORY
◻ CO-PRESENCE MATRIX → [Tracks room witnesses & irony] → ◻ DUAL FOCALIZATION PROOF
  ]]></olog>
  <proof_case id="outrapo-palindromic-blocking">
    Deliver a split-view stage blocking player with a Forward (Comedy) / Reverse (Tragedy) toggle, live co-presence matrix, and prop-continuity verifier.
  </proof_case>
  <builder_critic_gates>
    - Critic verifies zero prop/room discontinuities in both directions (1→9 and 9→1) and confirms irony polarity flips across the reversal.
  </builder_critic_gates>
</scion_system_instruction>
```

### 3.8 1992 · Oubapo (*Ouvroir de Bande Dessinée Potentielle*) — Comics & Sequential Art

- **Wave:** Wave II · Independent Boom
- **Founders & Lineage:** L’Association co-founders & theorists (28 Oct / Nov 1992): Patrice Killoffer, Lewis Trondheim, Jean-Christophe Menu, Mattt Konture, François Ayroles, Anne Baraou, Gilles Ciment, Thierry Groensteen, Étienne Lécroart (joined later by Matt Madden)
- **Signature Works:** Oupus 1–6 (L’Association, 1997–2015); Trondheim’s Psychanalyse (single repeated panel) & La Mouche; Lécroart’s Cercle vicieux & Contes et décomptes (multi-directional grids, palindromes, physical page-folds); Madden’s 99 Ways to Tell a Story (2005).
- **Formal Mechanism:** Groensteen’s two-part taxonomy: (A) Generative constraints—iconic iteration (fixed drawing, changing balloons), plurilectural/tabular grids (rows, columns, diagonals), reversible sequences, physical pliages (folding out panels); (B) Transformative constraints—iconic reduction, substitution, and intercalation.
- **Bridge to *PAE-03 / PAE-04*:** player.html’s 12×12 (144-cell) Deed Bank is an executable Oubapo tabular strip; chapter intertitles + two-sack panels stage sequential comic closure across counterfactual castings.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<scion_system_instruction name="SCION — Oubapo: Plurilectural 4×4 Comic Grid &amp; Physical Pliage Alibi" version="1.0" workshop="Oubapo" year="1992">
  <launch>
    Run in BUILD+VERIFY mode. Render crisp vector/Canvas sequential panels with zero external image assets; verify narrative coherence along every declared reading axis.
  </launch>
  <mission>
    Create an interactive Oubapo 4×4 (16-panel) comic page combining Étienne Lécroart's plurilectural grid + pliage (fold) constraint with Lewis Trondheim's iconic iteration: the 4 rows read left-to-right as 4 witness testimonies, the 4 columns read top-to-bottom as the chronological timeline of 4 rooms, and folding Columns 2 &amp; 3 inward (aligning Column 1 directly against Column 4) forms a valid 4×2 8-panel comic that exposes the culprit's alibi lie.
  </mission>
  <constraint_grammar>
    1. Triple Reading Validity: Every row (4 panels), every column (4 panels), AND the folded 4×2 outer seam (Col 1 → Col 4) must satisfy eye-line match, spatial horizon continuity, and grammatical speech-balloon flow.
    2. Iconic Iteration Anchor: The 4 diagonal panels (1,1), (2,2), (3,3), (4,4) must use the EXACT same vector line drawing (byte-identical SVG path commands), changing meaning solely via speech balloons and adjacent panel context.
    3. Pliage Seam Alignment: At the vertical fold line between Col 1's right edge and Col 4's left edge, wall molding, table edge, and shadow vectors must align within <=1px so the folded page forms single continuous rooms.
  </constraint_grammar>
  <olog><![CDATA[
◻ 4×4 PANEL MATRIX → [Read along rows 1..4] → ◻ FOUR WITNESS ACCOUNTS
◻ 4×4 PANEL MATRIX → [Read along columns 1..4] → ◻ FOUR ROOM CHRONOLOGIES
◻ DIAGONAL (k, k) → [Locks byte-identical SVG drawing] → ◻ TRONDHEIM ICONIC ITERATION
◻ FOLD OPERATOR (HIDE COLS 2–3) → [Joins Col 1 seam to Col 4 seam] → ◻ EXPOSED ALIBI COMIC
  ]]></olog>
  <proof_case id="oubapo-foldable-alibi-grid">
    Deliver a self-contained HTML comic sheet with Row / Column / Diagonal-Highlight / Fold-Page (CSS 3D or SVG hinge) controls and automated seam-alignment verification.
  </proof_case>
  <builder_critic_gates>
    - Critic verifies (a) SHA-256 equality of the 4 diagonal panel vector paths, (b) <=1px y-coordinate delta on all shared horizon/prop strokes across the Col 1 ↔ Col 4 fold seam, and (c) distinct causal resolution after folding.
  </builder_critic_gates>
</scion_system_instruction>
```

### 3.9 1993 · Ouhispo (*Ouvroir d’Histoire Potentielle*) — History, Stemmatics & Counterfactual Archives

- **Wave:** Wave II · Independent Boom
- **Founders & Lineage:** Jean-ymar de Thou & Ouxpo historians (1993; showcased at Ouxpo sessions & Bibliothèque nationale presentations)
- **Signature Works:** Treaty and chronicle rewrites under N+7 lexical shifts; isomorphic historical grafts (mapping the causal graph of one revolution onto the actors of another); constrained archival witness stemmata.
- **Formal Mechanism:** Formal counterfactual historiography: separating documented primary witnesses from unobserved transmission branches, applying explicit rule perturbations to diplomatic/legal clauses, and propagating institutional consequences.
- **Bridge to *PAE-03 / PAE-04*:** Directly parallels PAE-04’s 4-witness textual stemma of Calvino’s 8,874,296,672,256 carry slip (1973 Playboy → 1981 Atlas → 1995 Parks → Wikipedia) and Camps et al. (2025) / Pierazzo (2025) quantitative philology.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<scion_system_instruction name="SCION — Ouhispo: Counterfactual Treaty Sieve &amp; Witness Stemma Simulator" version="1.0" workshop="Ouhispo" year="1993">
  <launch>
    Run in AUDIT+BUILD mode. Strictly distinguish attested historical primary witnesses from counterfactual branch simulations (never fabricate archival shelfmarks).
  </launch>
  <mission>
    Construct an inspectable Ouhispo counterfactual archival workbench around a real, public-domain multi-clause historical pact or charter: model its K clauses as formal obligation edges among N signatories, trace its real textual transmission variants (stemma codicum), and allow controlled single-clause N+7 / role-transposition edits that recompute downstream alliance cascades and treaty defaults.
  </mission>
  <constraint_grammar>
    1. Epistemic Stamp Separation: Tag every datum explicitly as [ATTESTED WITNESS], [REPRODUCED CLAUSE LOGIC], or [COUNTERFACTUAL PERTURBATION].
    2. Clause Consequence Graph: Encode mutual-defense, indemnity, and voiding triggers as a deterministic directed graph so flipping 1 clause propagates non-locally across third-party signatories.
    3. Witness Contamination Prior: Include an explicit scribal-error / forged-witness parameter q ∈ [0,1] modeling how a single copied corruption alters historical attribution.
  </constraint_grammar>
  <olog><![CDATA[
◻ ATTESTED TREATY CLAUSES & STEMMA → [Encoded as obligation graph] → ◻ BASELINE HISTORICAL EQUILIBRIUM
◻ SINGLE-CLAUSE PERTURBATION → [Propagates via alliance/default rules] → ◻ COUNTERFACTUAL CASCADE
◻ EPISTEMIC AUDITOR → [Verifies zero conflation of fact vs branch] → ◻ REVIEWABLE OUHISPO EDITION
  ]]></olog>
  <proof_case id="ouhispo-single-clause-cascade">
    Demonstrate one single-word or single-signatory transposition that leaves local bilateral terms intact while inverting a third-party coalition outcome, with full provenance table.
  </proof_case>
  <builder_critic_gates>
    - Critic verifies 100% of [ATTESTED WITNESS] citations against real historical texts and confirms deterministic graph recomputation under every single-clause toggle.
  </builder_critic_gates>
</scion_system_instruction>
```

### 3.10 1995 · Ouphopo (*Ouvroir de Photographie Potentielle*) — Photography & Optical Sampling

- **Wave:** Wave II · Independent Boom
- **Founders & Lineage:** Inspired by Denis Roche’s photo-autobiographical rules & formalized in 1995 within the Ouxpo constellation (extended digitally by Philippe De Jonckheere’s Désordre)
- **Signature Works:** Chronometric transect walks (1 shutter release every 60 seconds along an exact compass bearing regardless of subject); mathematical multi-exposure ratios; contact-sheet Knight’s-Tour sequencing; Antonioni Blow-Up crop lattices.
- **Formal Mechanism:** Replacing subjective "decisive moment" framing with exogenous spatiotemporal, geometric, or optical sampling laws (fixed shutter intervals, aperture progressions, crop-zoom octaves, and contact-sheet permutations).
- **Bridge to *PAE-03 / PAE-04*:** Connects Calvino’s 25 Sept 1965 letter to Antonioni on Blow-Up to PAE-03/PAE-04’s automated headless-Chrome frame-accurate contact-sheet strips and exhibit PNG plates (deed-iv-a vs deed-iv-b at lt = 2.76s).

```xml
<?xml version="1.0" encoding="UTF-8"?>
<scion_system_instruction name="SCION — Ouphopo: Algorithmic Contact-Sheet &amp; Blow-Up Optical Lattice" version="1.0" workshop="Ouphopo" year="1995">
  <launch>
    Run in BUILD+VERIFY mode. Generate synthetic procedural scene optics (ray-cast / Canvas 2D) and sample strictly according to declared camera-law intervals.
  </launch>
  <mission>
    Build an interactive Ouphopo optical sampling instrument over a 3D/2.5D procedural courtyard room containing a hidden forensic trace: instead of free camera control, restrict observation strictly to a 6×6 (36-frame) contact sheet governed by a rigid chronometric + geometric rule (e.g., camera advances 10° in azimuth and +1.5s in time per frame while focal length doubles every 6th frame), challenging the viewer to reconstruct the unseen event from partial optical slices.
  </mission>
  <constraint_grammar>
    1. Exogenous Shutter Law: Zero manual framing overrides; frame index m ∈ {0..35} deterministically fixes (t_m, azimuth_m, focalLength_m, exposure_m).
    2. Blow-Up Enlargement Tradeoff: Zooming into silver-halide grain on any frame increases spatial magnification 2^k while increasing Poisson shot noise proportionally, creating a measurable legibility threshold.
    3. Contact-Sheet Permutation: Allow reordering the 36 frames by Room Sector, Light Level, or Knight's Tour without altering any captured exposure.
  </constraint_grammar>
  <olog><![CDATA[
◻ PROCEDURAL COURTYARD EVENT → [Sampled by rigid (t_m, θ_m, f_m) law] → ◻ 36-FRAME CONTACT SHEET
◻ ENLARGEMENT OPERATOR (2^k) → [Trades field-of-view for grain noise] → ◻ TRACE VISIBILITY WINDOW
◻ OCCLUSION LEDGER → [Computes exact line-of-sight rays per frame] → ◻ GROUND-TRUTH WITNESS AUDIT
  ]]></olog>
  <proof_case id="ouphopo-blowup-contact-sheet">
    Prove via ray-cast visibility audit that the hidden prop transfer is optically unoccluded in exactly 3 of the 36 rule-governed frames and occluded in 33/36.
  </proof_case>
  <builder_critic_gates>
    - Critic verifies every frame's camera matrix matches the formula for index m and confirms the ray-occlusion ledger matches actual rendered pixels.
  </builder_critic_gates>
</scion_system_instruction>
```

### 3.11 1997 · Oumupo (*Ouvroir de Musique Potentielle*) — Music & Algorithmic Harmony

- **Wave:** Wave II · Independent Boom
- **Founders & Lineage:** Co-founded in 1997 around composers, musicologists, and Oulipians (building on Paul Braffort’s algorithmic songs, Tom Johnson’s self-similar music, Moreno Andreatta’s math-music formalisms, and later Ici d’Ailleurs Oumupo remix editions)
- **Signature Works:** Combinatorial albums whose tracks share modular pivot chords/cadences so all N! shuffle orders link seamlessly; Tom Johnson’s Narayana’s Cows & Rational Melodies; Whitney differential harmonic pitch-visual roses.
- **Formal Mechanism:** Modular pitch-class transition invariants (every cue begins and ends on compatible voice-leading pivot states), integer-ratio phase canons, rhythmic palindromes, and harmonic lipograms (omitting pitch classes or intervals).
- **Bridge to *PAE-03 / PAE-04*:** Directly implemented in PAE-04’s WebAudio engine (snd.js & deeds/09-seduction.js): recasting Deed IX from R→B (#1541585241617) to O→I (#1541585260625) preserves the 4:3 Whitney rose while shifting harmonic unison up 1 exact octave (440 Hz A4 → 880 Hz A5).

```xml
<?xml version="1.0" encoding="UTF-8"?>
<scion_system_instruction name="SCION — Oumupo: N!-Shuffleable Harmonic Cells &amp; Whitney Audio-Visual Canon" version="1.0" workshop="Oumupo" year="1997">
  <launch>
    Run in BUILD+VERIFY mode using deterministic WebAudio synthesis (OfflineAudioContext verifiable) coupled to integer-ratio Canvas polar geometry.
  </launch>
  <mission>
    Compose and synthesize an Oumupo 6-cell combinatorial suite (6!=720 playback permutations) in which (1) every permutation π ∈ S_6 links seamlessly across cell boundaries with zero parallel fifths/octaves and <=2 semitones max voice-leading motion per voice, (2) one pitch class is strictly banned throughout (pitch-class lipogram), and (3) each cell's frequency ratios drive a synchronized John Whitney differential polar curve.
  </mission>
  <constraint_grammar>
    1. Universal Boundary Pivot: Every cell c ∈ {1..6} opens on boundary sonority H_in and resolves onto H_out such that for ALL ordered pairs (c_i, c_j), voice-leading cost L1(H_out(c_i), H_in(c_j)) <= 4 semitones with 0 forbidden parallels.
    2. Pitch-Class Lipogram: Across all scheduled MIDI/Hz events in all 6 cells, pitch class p* (e.g., C# / pc 1) has exact count 0.
    3. Exact Audio-Visual Ratio Coupling: Visual petal ratio n:d in Canvas MUST equal the reduced integer frequency ratio f_victim : f_doer in WebAudio.
  </constraint_grammar>
  <olog><![CDATA[
◻ 6 VOICE-LEADING CELLS (PC LIPOGRAM) → [Permuted across all 720 orders] → ◻ SEAMLESS SUITE SPACE S_6
◻ INTEGER FREQUENCY RATIO (n:d) → [Drives WebAudio oscillators + polar rose] → ◻ AUDIO-VISUAL HARMONY
◻ CONTRAPUNTAL AUDITOR → [Checks all 36 ordered cell junctions] → ◻ 36/36 VOICE-LEADING PASS
  ]]></olog>
  <proof_case id="oumupo-720-permutation-player">
    Deliver an interactive WebAudio + Whitney polar-rose player allowing instant drag-reordering or random permutation across all 720 orders, with a live 6×6 junction voice-leading matrix.
  </proof_case>
  <builder_critic_gates>
    - Critic script checks all 36 ordered transitions (including self-loops if enabled) for 0 parallel 5ths/8ves, 0 banned pitch-class events, and exact Hz-to-geometry ratio parity.
  </builder_critic_gates>
</scion_system_instruction>
```

### 3.12 1997 · Ou'inpo (*Ouvroir d'Informatique Potentielle*) — Informatics, Software Architecture & Constrained Code

- **Wave:** Wave II · Independent Boom
- **Founders & Lineage:** Baptized in 1997 within the Ouxpo constellation (Laurentino, Olivier Salon, Thomasz; extending esoteric/constrained programming, literate code, and Naurian theory-building)
- **Signature Works:** Bilingual/polyglot source files reading simultaneously as valid executable code and constrained French/English prose; palindromic & quine state machines; lipogrammatic source ASTs (banning loops, mutation, or specific keywords); zero-black-box self-verifying artifacts.
- **Formal Mechanism:** Applying formal constraints directly to the medium of computation itself—AST node-type lipograms, byte-budget ceilings, bijective URL-to-execution rank codecs, and mandatory runtime self-verification.
- **Bridge to *PAE-03 / PAE-04*:** Defines PAE-04’s engineering contract: 50 pure client-side JS modules with 0 external dependencies, bijective 12¹² BigInt URL unranking (?n=<n>), SHA-256 module parity, and check-all-manuscripts.cjs.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<scion_system_instruction name="SCION — Ou'inpo: AST-Constrained Bijective Engine &amp; Dual-Read Source" version="1.0" workshop="Ou'inpo" year="1997">
  <launch>
    Run in BUILD+AUDIT mode. Enforce source-code AST constraints programmatically via a standalone parser/tokenizer gatekeeper.
  </launch>
  <mission>
    Engineer a working, interactive combinatorial puzzle or micro-simulation in JavaScript whose source code simultaneously obeys three Ou'inpo informatics constraints: (1) an AST keyword lipogram (zero 'for', 'while', 'do', 'let', or 'var' tokens—pure recursion, map/reduce, and 'const' bindings only), (2) a bijective BigInt state codec mapping every integer rank n ∈ [0, Z-1] to a unique valid configuration in O(K) time, and (3) self-hosting introspection displaying its own live AST token audit alongside the running canvas.
  </mission>
  <constraint_grammar>
    1. Keyword &amp; Mutation Lipogram: Tokenize the entire script source; assert exact count 0 for ['var', 'let', 'for', 'while', 'do', 'switch', 'class'] and 0 assignment mutations ('+=', '-=', '++', '--').
    2. Bijective Rank/Unrank Law: For 10,000 sampled ranks n ∈ [0, Z-1], assert rank(unrank(n)) === n and isValid(unrank(n)) === true.
    3. Zero External Runtime Dependencies: Single self-contained file <= 16,384 bytes total, deterministic across runs.
  </constraint_grammar>
  <olog><![CDATA[
◻ PURE FUNCTIONAL SOURCE (AST LIPOGRAM) → [Tokenized at load & in CLI] → ◻ 0 BANNED TOKENS PROOF
◻ BIGINT RANK n ∈ [0, Z-1] → [unrank(n) ↔ rank(state)] → ◻ BIJECTIVE EXECUTION STATE
◻ SELF-INTROSPECTION PANEL → [Displays own AST & SHA-256] → ◻ TRANSPARENT OU'INPO ARTIFACT
  ]]></olog>
  <proof_case id="ouinpo-pure-bijective-artifact">
    Deliver one <=16 KB HTML/JS artifact + check-ouinpo.cjs verifying 0 banned tokens, <=16,384 byte size, and 10,000/10,000 rank(unrank(n)) === n round-trips.
  </proof_case>
  <builder_critic_gates>
    - Critic runs lexical/AST check (rejecting regex comments/strings tricks) and verifies exact round-trip bijection and zero runtime errors.
  </builder_critic_gates>
</scion_system_instruction>
```

### 3.13 2000–2002 · Outypopo · Ouarchpo · Ougrapo (*Ouvroirs de Typographie, d’Architecture & de Graphisme Potentiels*) — Typography, Spatial Architecture & Graphic Systems

- **Wave:** Wave III · Design & Systems
- **Founders & Lineage:** Early-2000s Design & Spatial Systems Wave (Ouarchipo/Ouarchpo architectural constraints, Outypopo typographic rules, Ougrapo 5-primitive graphic design systems)
- **Signature Works:** Ouarchpo buildings laid out so a closed Knight’s Tour visits every room once without crossing its own path; Ougrapo poster suites generated strictly from 5 fixed geometric primitives; Outypopo variable-glyph lipograms & grid-locked baseline systems.
- **Formal Mechanism:** Spatial, topological, and typographic system rules: Hamiltonian / Knight’s-Tour circulation graphs over floor plans, minimal shape-alphabet grammars (K=5 primitives under affine transforms), and strict baseline/modular-scale matrices.
- **Bridge to *PAE-03 / PAE-04*:** Unites Perec’s 1972/1978 cutaway house, Knowles & Tenney’s 1967 House of Dust rooms in ledger.js, array.html’s 12¹² zoomable address treemap, and our companion architectural lighting piece By What Light (Hartsoe 2026c).

```xml
<?xml version="1.0" encoding="UTF-8"?>
<scion_system_instruction name="SCION — Ouarchpo × Ougrapo × Outypopo: Knight's-Tour House &amp; 5-Primitive Poster System" version="1.0" workshop="Outypopo / Ouarchpo / Ougrapo" year="2000-2002">
  <launch>
    Run in BUILD+VERIFY mode. Couple topological graph verification (Hamiltonian Knight's Tour) with strict SVG primitive-count and typographic grid audits.
  </launch>
  <mission>
    Design an integrated architectural floor plan, wayfinding poster series, and typographic specimen sheet governed simultaneously by all three Design-Wave workshops: (1) Ouarchpo—an orthogonal building of M×N rooms whose doorways permit a closed Hamiltonian tour under a generalized knight/leap step rule, (2) Ougrapo—every room's wayfinding poster is constructed from at most K=5 fixed geometric primitives (circle, right triangle, 1:3 bar, half-arc, square) with conserved total ink area, and (3) Outypopo—every room title is set on a strict modular baseline grid using a constructed geometric display alphabet built from those exact same 5 primitives.
  </mission>
  <constraint_grammar>
    1. Closed Architectural Tour (Ouarchpo): Doorway adjacency graph G=(V,E) MUST admit a verified Hamiltonian cycle visiting all |V| rooms exactly once and returning to Room 0.
    2. 5-Primitive Graphic Grammar (Ougrapo): Every poster SVG may instantiate ONLY <use href="#prim-1..5"> references under rigid/scale transforms; raw <path> freehand drawing is forbidden, and total ink coverage must stay within 28% +- 3% per poster.
    3. Shared-Primitive Display Type (Outypopo): All A–Z / 0–9 glyphs in the specimen header must be composed exclusively from the same 5 primitives on an 8×8 unit em-square.
  </constraint_grammar>
  <olog><![CDATA[
◻ M×N FLOOR PLAN GRAPH → [Admits closed Hamiltonian leap cycle] → ◻ OUARCHPO CIRCULATION TOUR
◻ 5 CANONICAL SVG PRIMITIVES → [Instantiated with 28% ink conservation] → ◻ OUGRAPO ROOM POSTERS
◻ SAME 5 PRIMITIVES ON 8×8 EM GRID → [Constructs A–Z / 0–9 glyphs] → ◻ OUTYPOPO SPECIMEN TYPE
  ]]></olog>
  <proof_case id="ouarchpo-5-primitive-building">
    Deliver an interactive cutaway floor-plan &amp; poster explorer stepping room-by-room along the closed tour while auditing SVG <use> node counts, ink coverage %, and glyph legibility.
  </proof_case>
  <builder_critic_gates>
    - Critic script parses the DOM/SVG asserting 0 unauthorized <path>/<polygon> elements outside <defs>, verifies Hamiltonian cycle length === |V| with distinct vertices, and measures rasterized ink ratio within [25%, 31%] across all posters.
  </builder_critic_gates>
</scion_system_instruction>
```

