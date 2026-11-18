# The Ledger and the Curtain

**Worldtext, Non-Commuting Machines, and the Accountable *Clinamen* from *The Threshold* to *The Abominable House***

**Watson Hartsoe**  
Georgia Institute of Technology · Machine in the Garden / PAELEO Studio, CRASH LAB  
*Unified Meta-Essay Synthesizing PAE-00, PAE-02, PAE-03, VTX-0.1, PAE-04, Lab 7, the Ouxpo × SCION Atlas, Against the Rearview Mirror, and Reading Over the Machine's Shoulder*

---

## Abstract

Across six studio works, two archival dossiers, thirteen formal workshop specifications, and four conference papers, one argument recurs at every scale. Contemporary generative media treats friction as a defect: given a prompt, a statistical model smooths over contradictions, invents plausible surfaces, and hides the joints where choices were made. Our studio works run the opposite experiment. Drawing on the Oulipo, its sibling potential workshops, and early literary computing from Centre Pompidou to ALAMO, they build *worldtexts*—explicit, place-bound descriptions coupled to state ledgers, procedural bodies, and independent critic gates—where chance, memory, and consequence stay separately inspectable. A schoolboy stops turning a crank to judge the lesson he powers. A paper dog turns its ears toward a speaker so stillness becomes refusal rather than deafness. One faceless flour sack braces a collapsing tower across six formal animation languages; two sacks test a single changed intention beside a kerosene lamp; four sacks enact twelve burned-house crimes across 8,916,100,448,256 addressable films while stage physics, house memory, cognitive Theory-of-Mind models, and insurance clauses openly disagree. Putting formal machines side by side is valuable not because they converge on one truth, but because their disagreements expose what each theory cannot see—leaving room for a maker to answer for an exception and for a reader to check the angle and write back.

---

## 1. Against the Smooth Machine

A smooth machine erases the joint where a decision happened. Ask a contemporary language model to rewrite a poem and it silently trades an awkward noun for an agreeable synonym. Ask a video generator to restage a scene with a different culprit and the furniture, the lamp, the witnesses' coats, and the geometry of the room drift together into a plausible blur. Commercial entertainment and generative software arrive at a similar habit from opposite directions. As Denis Villeneuve observed in November 2026, studios hunt for a reliable formula so they can repeat yesterday's success in the rearview mirror, while automated pipelines average across massive training corpora so nothing jars the eye (Baron 2026). Both treat friction as an error to be smoothed away. Yet in art, law, and scholarship alike, the joint where a rule meets resistance is the exact place where meaning becomes legible.

Raymond Queneau demonstrated as much in 1967 with three peas in velvet gloves. In *Un conte à votre façon*, passage seven tucks the peas into bed wearing black gloves; readers who prefer another color are sent to passage eight, where the gloves are blue, and readers dissatisfied again are sent straight back to passage seven (Queneau 1973, 273–76). A generative system adapting that loop today would be tempted to vary the camera angle or make the peas yawn so the viewer never feels trapped. Showing the exact same shot a third time is far sharper. While every pixel holds still, the meaning of the frame flips from whimsical detail to comic proof that the audience has got itself stuck. The joke depends on keeping the rule rigid enough for the chooser to bump into it.

In an early PAELEO Studio classroom prototype, *At School*, a boy turns a hand crank to feed a textbook lesson along wires to seated pupils while a meter tallies the units of knowledge delivered (Hartsoe 2026d). So long as he cranks continuously, he is part of the transmission belt. The work begins the moment he stops cranking to read the line in front of him. In a companion promptbook exercise, *The Book Grinder*, a classroom machine stamps out the lesson that a lamp moved; viewed from the side, the lamp has not budged and a mechanical peg has slipped, inviting the pupil to cross out the stamped answer and write a correction on the page. Across every project in this archive, our goal has been to build media instruments with that side view intact—machines whose rules, memories, and omissions stay visible enough for a spectator, an editor, or a referee to contest them.

---

## 2. Two Houses in Paris and Three Problems for a Literature Machine

To build forward without staring into the rearview mirror, media archaeology goes back to unfinished machines and puts their abandoned constraints back to work (Huhtamo and Parikka 2011; Jang and Bolter 2026). When Queneau and François Le Lionnais founded the Oulipo in 1960, they jokingly called earlier writers who had stumbled onto formal devices "plagiarists by anticipation," obliging the modern inventor to read past experiments closely before claiming a new form (Le Lionnais 1986, 26–28). Twelve years later, on 8 November 1972, a single Oulipo luncheon in Paris brought together two architectural fictions that define opposite poles of potential literature (Costagliola d'Abele 2024, 76–77; Bénabou 1990, 41–44). At one end of the table, Georges Perec presented the standing ten-by-ten cutaway apartment block that became *Life A User's Manual*, furnished by Graeco-Latin bi-squares and traversed by a knight's tour (Perec 1978). At the other end, Italo Calvino—carrying a detective premise Queneau had already described by telephone to Le Lionnais as a game with billions of solutions—presented a boarding house that had burned to the ground, killing all four tenants and leaving behind only twelve alphabetical crime headings on the charred cover of a landlady's copybook. Le Lionnais approved Calvino's mystery on the spot and proposed bringing in electronic computers.

Why did Perec's standing house become a masterpiece of twentieth-century prose within six years, whereas Calvino's burned house remained unfinished across thirteen years of notes, letters to IBM programmer William Skyvington in January 1977, public computer runs with Paul Braffort at the Centre Pompidou on 15 June 1977, and renewed correspondence in October 1981 (Cronin 2017, 69–85; Braffort 1997, 128–39; Costagliola d'Abele 2024, 79–83)? A 1994 retrospective by Paul Braffort and Jacques Jouet on ALAMO—the computing workshop Braffort co-founded with Jacques Roubaud in July 1981—supplies the exact technical answer by separating literary software into three levels of difficulty (Braffort and Jouet 1994).

| ALAMO Tier (Braffort & Jouet 1994) | Formal Operation | Historical Benchmark | Studio Realization |
| :--- | :--- | :--- | :--- |
| **Level 1 · Recombination** | Independent slot selection without cross-slot blocking | Queneau's $10^{14}$ sonnets (1961); Bourguet's signed terminal | `player.html` (144 deed cells) & Ouxpo shuffle suites |
| **Level 2 · Mold Filling** | Local grammatical, prosodic, or geometric tests | ALAMO's *Rimbaudelaires* (1985); Lescure's S+7 | Live *Rimbaudelaire* lab & factored cliques (`policies.html`) |
| **Level 3 · Plot Implication** | Action in Scene $k$ mutates bodies, rooms & knowledge in $k+m$ | Stalled in 1977 (`SELEC1` self-crimes; `SELEC2` dead actors) | `PAE-00` trust, `VTX-0.1` trace, `PAE-04` `ledger.js` (3.32T) & *By What Light* |

At Level 1, a machine permutes interchangeable strips. At Level 2, exemplified by ALAMO's 1985 *Rimbaudelaires*, the machine strips Arthur Rimbaud's sonnet *"Le Dormeur du val"* down to its closed-class grammatical skeleton and refills the open slots from Charles Baudelaire's *Les Fleurs du mal* under strict French alexandrine meter, elision, and rhyme rules. Because replacing a noun in the first quatrain never kills or ties up a verb in the final tercet, Level 2 constraints factor locally; early microcomputers handled them effortlessly.

Calvino's burned house demanded Level 3, where an event in one scene restricts who is alive, free, or informed in every scene thereafter. Working with static compatibility matrices at the Centre Pompidou in 1977, Calvino and Braffort explicitly deferred dynamic character change for a later day (Calvino 2003, 186). Even when they balanced roles—reducing $12^{12}$ raw castings to 5,112,676,800 degree-balanced lists or 746,496 four-class aesthetic configurations—their second printout (`SELEC2`) still allowed Clem to blackmail Arno four lines after Dani had poisoned him, and allowed Clem to buy Dani two lines after Baby had slit her throat (Calvino 2003, 187).

Even more telling is what Michele Costagliola d'Abele's (2024, 83) folio audit uncovered in Braffort's archive at the Bibliothèque de l'Arsenal (`Don Paul Braffort, 1, ff. 53–84`). Calvino had translated the *entire* 1973 Italian story *"The Burning of the Abominable House"* into French, yet when he assembled *"Prose and Anticombinatorics"* for the 1981 *Atlas de littérature potentielle*, he severed nine manuscript leaves (`ff. 53–61`) right after paragraph seven. Those nine suppressed leaves contain programmer Waldemar's confession that his mind splits in two—half building anonymous algebraic models, half *"identifying with the characters, evoking the scenes in a mental film packed with fades and metamorphoses"* (Calvino 1995, 161; Duncan 2012, 103)—along with the moment his mental cinema pictures a strangled corpse stabbed afterward to fake suicide, overturning his own logical rule, and the moment insurer Skiller turns out to be an accomplice inside the burned house (Le Lionnais's Case D role transfer). Everything Calvino cut to make his 1981 computer report look clean was the exact friction where cinema, deceit, and temporal consequence broke his static tables.

---

## 3. Worldtext on the Sill: From a State Name to a Visible Gesture

How do you build a Level 3 machine without burying its joints inside an inscrutable neural network? Adapting W. J. T. Mitchell's (1994) *imagetext* and Hannes Bajohr's (2024, 77–90) *operative ekphrasis*, our studio method—PAELEO (*Promptable Augmented Environments Language for Ekphrastic Operations*)—treats a **worldtext** as an explicit description pinned to a place that governs behavior across three strictly separated registers: **chance** (declared exogenous draws or authored alternatives), **memory** (world traces, selective character knowledge, and production provenance), and **consequence** (irreversible state transitions that narrow later action).

The studio tested this architecture along a deliberate ladder of complexity before returning to Calvino's boarding house:

```mermaid
flowchart LR
    P0["PAE-00 & PAE-02: The Threshold<br/>1 dog at a doorway · memory of refusals<br/>2,009,205 checks & 287 hashed frames"] --> P3["PAE-03: The Flour Tower<br/>1 faceless sack · 6 formal lineages<br/>32s score & 17 blind critic rounds"]
    P3 --> VTX["VTX-0.1: Minimum Viable Video-Text<br/>2 sacks & 1 lamp · 1-line goal patch<br/>46 causal paths & blind ballot gate"]
    VTX --> P4["PAE-04 & Lab 7: Abominable House<br/>4 sacks · 12 deeds · 12^12 addressable films<br/>Stage + Ledger + Minds + Insurance Sieve"]
```

1. **One Dog at a Doorway (`PAE-00` & `PAE-02`, *The Threshold*):** An operator chooses where to stand, whether the door is open, and how to call a paper dog across a sill. Two dogs starting at identical `0.5` trust hear the same invitation, yet a dog carrying three stored refusals takes `4.1` seconds to approach instead of `1.5` (`2,009,205` automated frame-and-state checks). More importantly, an early cut exposed the gulf between a variable and a performance: when the dog stayed put, its stillness could equally mean it had not heard. Only when the animator turned the dog's head and ears toward the voice, looked in, turned away, and rested its chin on its paws did `lying down` become **visible refusal**. In `PAE-02` (*SCION 54*), rebuilding that threshold from home-movie footage logged `287` hash-verified intermediate images, allowing an independent critic round to catch where a lowered head vanished behind the forelegs while still proving its documentary source.
2. **One Flour Sack Across Six Formal Languages (`PAE-03`, *The Flour Tower*):** Taking up the spirit of Oucipo (`1974`) and animated *Exercises in Style*, six isolated SCION builder swarms received one shared `32`-second (`768`-frame) chronicle: a half-empty Disney flour sack (Thomas and Johnston 1981, 24–27) flinches from a slicing knife, props up a leaning flour tower, catches a falling penny, and gathers the scattered flour into itself. Each swarm had to construct both sack and motion natively in its own historical formalism—Lotte Reiniger silhouette pins, John Whitney differential harmonics, Péter Foldès contour metamorphosis, Ivan Sutherland *Sketchpad* constraint relaxation, pose-to-pose pencil, or soft-body continuum—while exporting live area-conservation measurements (`window.PAE_TRACE`) to an independent critic (`17` logged rounds in which builders could never pass their own work).
3. **Two Sacks and One Changed Line (`VTX-0.1`):** Before scaling to twelve crimes, `VTX-0.1` isolated a minimal counterfactual laboratory: two faceless sacks in one lamp-lit room, frame-locked identically through frame `77`, diverging solely on a **one-line root goal change**—reaching to steady a neighbor versus tipping the kerosene lamp—propagating across `46` causal traces to flip both a scorched doorway mark and an insurance verdict.

---

## 4. Reading Over Four Non-Commuting Shoulders

`PAE-04` (*The Burning of the Abominable House*) brings every rung of that ladder—and Paul Fournel's (2003, 182–83) dream of moving literary computing from upstream authorial filtering into reader-operated play—to bear on Calvino's burned index. Freezing Tim Parks's (1995, 156) twelve-deed copybook order turns each of the $12^{12}$ = 8,916,100,448,256 possible castings (whose print transmission from Calvino's 1973 manual multiplication slip 8,874,296,672,256 through the 1981 *Atlas* typo 8,874,296,662,256 to Wikipedia's dropped digit 874,296,672,256 forms a miniature stemma of its own) into a deterministic, URL-addressable browser film.

Crucially, `PAE-04` puts **both halves of Waldemar's suppressed split mind** on screen at once—and refuses to force its four formal models to agree:

1. **Procedural Stagecraft (Π₁):** Four faceless flour sacks (`96` role rigs composited into `144` pair cells, with zero runtime generative AI) stage weight, dread, and aftermath through volume-conserving deformation, Foldès stilettos vs. curved ear blades, Sutherland rope reticles, and Whitney's eight-lobed `4:3` polar rose coupled to WebAudio octave shifts (`440 Hz → 880 Hz`). Pausing in `T ZERO` halts story time to fan out all twelve counterfactual castings for the current deed—turning Waldemar's cinematic dissolve into an interactive operator for *"perhaps."*
2. **Sequential House Ledger (Π₂, `3,316,025,558,016` legal histories):** Operationalizes the Level 3 state transitions Calvino deferred in 1977—tracking mortality, two-deed rope restraint, room illumination, props, and snooped secrets. Testing our public baseline film (`#1,541,585,241,617`) proves that casting ($12^{12}$) and chronology ($12!$) are independent axes: under Parks's inverted English index, Widow Roessler tries to seduce Belindo while still bound (`180` green scanlines); swapping `Seduction` ahead of `Tying` clears the contradiction with zero actor edits, whereas restoring strict English alphabetical order kills Ogiva before she can tie anyone.
3. **Actuarial Sieve (Π₄, `2,663,172,255,744` five-rule stories):** Solves Skiller's four insurance policies via exact `BigInt` clique factorization, proving two non-local surprises that no summary centroid (Pierazzo 2025, 1014–15) could preserve:
   - *Constraint confounding (Šeļa, Haider, and Plecháč 2025, 116–19):* Barring wrestler Belindo from using a knife (`6,687,075,336,192` stories alone) and from being strangled mentions neither Ogiva nor Widow Roessler, yet concentrates murder onto `Ogiva → Roessler`, driving the widow's rational life-policy payout down from `121/144` (`84.03%`) to `64/81` (`79.01%`).
   - *Waldemar's staged-suicide sign reversal & false voids:* Enforcing Waldemar's ban on knifing and strangling the same victim *lowers* the widow's payout alone (`-1/144`), yet *raises* it inside the five-rule sieve (`64/81 → 50/63 = 79.37%`)—meaning that when Waldemar's `"mental film"` talks him into relaxing that rule for staged suicide, **he inadvertently saves Skiller's insurance company money!** Intersecting the static sieve with the vitality ledger (`1,105,927,357,284` stories) further uncovers **`78,022,624,680` syntactic false voids** where static rules void a policy for a stabbing the unweakened widow actually survived, while a single Deed `IV` recast (`#3,399,208,098,824 → #3,397,918,153,736`) flips payout from `$0` to `100%` without changing who dies.
4. **Cognitive Watchers Breaking on Oulipian Exteriority (Π₃):** Stacking Bayesian inverse-inverse planning (Chandra et al. 2024, 54–70), `PLoT` tug-of-war inference (Goodman, Tenenbaum, and Gerstenberg 2015, 623–54), generative-agent memory streams (Park et al. 2023), Barthesian wrestling masks (Barthes 1972, 15–25), and Kurosawa's protective lies (Kurosawa 1982, 183) enforces story-world focalization deterministically where frontier LLMs fail (Pichler and Pagel 2025, 1011–13)—yet breaks in three instructive ways: symbolic `BRUTE` myth-casting drives Belindo's knifing share from `0.073` to `0.386` against the narrator's explicit ban; soft-penalized rollout gets trapped in a bound seduction; and `325` of `352` three-deed equivalence houses (`92.3%`) diverge downstream because hidden room knowledge outruns summary state. Cognitive storytelling assumes psychological interiority; Calvino built an *exterior contractual trap*.

Adapting Clifford Geertz's (1973, 452) phrase, reading Calvino *over the machine's shoulder* illuminates the story sharpest precisely where stage, ledger, cognitive mind, and actuarial table refuse to commute (McCarty 2004, 254–70; Naur 1985, 253–61).

---

## 5. Two Kinds of Absence: The Skipped Room and the Drawn Curtain

A recurring temptation in digital humanities and generative art is to treat every gap as missing data waiting to be imputed. Comparing Perec's two Parisian projects in *Against the Rearview Mirror* teaches a subtler distinction (Charlesworth and Warwick 2025, 198–99). Between 1969 and 1975, Perec wrote `133` of `288` planned observational and memory texts for *Lieux* before abandoning the project (Perec 2022). Photographs can reconstruct a 1970s Paris street corner for a modern visitor, yet nobody can supply Perec's unwritten afternoon; that gap is an **empirical absence**. Conversely, *Life A User's Manual* announces a ten-by-ten grid of `100` rooms and ends at chapter `99` because a child bites the corner off a biscuit: a simulation that dutifully sent its camera into the hundredth square would destroy the book's decisive gesture. That gap is an **authored structural refusal**.

Our archive enforces both kinds of honesty at once:

- **Authored Refusal (The Flour Sack and the Curtain):** Where Guido Crepax's July 1994 comic adaptation restored human faces and eroticized bodies to Waldemar's four phantoms inside static panels, `PAE-04` enforces an Oupeinpian anatomical lipogram—four faceless canvas sacks—and at Deed `VIII` (*Rape* / `assault`) draws a slate-blue pleated holdout curtain (`destination-out`) across the alcove for `1.80` seconds while a wall candle burns down in vocal silence, refusing to turn sexual violence into figurative spectacle (Risam 2025). Companion work *By What Light* (Hartsoe 2026c) turns shut doors and extinguished candles into the very bitmask governing witness testimony.
- **Empirical Honesty (The Open Ledger):** Wherever an engineering seam or empirical gap exists in our own tools—`2,009,205` passing checks versus `2,009,021` printed on `PAE-00`'s case page; five of seven Barthesian levers active inside `leverComposite()`; a parlour lamp on `<canvas>` beside `"in the kitchen"` in the DOM stanza; or **`0` human viewer ballots** collected so far in `VTX-0.1`'s blind-test harness—we publish the discrepancy in [CLAIMS.md](file:///Users/gaia/burning%20house/CLAIMS.md) rather than papering over it. Jacques Roubaud (1981) slyly inserted the word *parfois* ("sometimes") into his rule that Oulipian work discloses its constraints; in computational criticism, keeping an honest ledger is what distinguishes an instrument from an illusion.

---

## 6. Check the Angle and Write Back: The Accountable *Clinamen*

Across thirteen potential workshops spanning `1960` to the present—from Oulipo, Oulipopo, Oucipo, Oupeinpo, and ALAMO through Outrapo, Oubapo, Ouhispo, Ouphopo, Oumupo, Ou'inpo, and Ouarchpo, now compiled into thirteen executable SCION specifications in [ouxpo-scion-atlas.html](file:///Users/gaia/burning%20house/dh2027-abominable-house/ouxpo-scion-atlas.html)—constraints never replace the artist. As Dennis Duncan (2012, 94, 103–8) shows, Calvino's encounter with Oulipo and Centre Pompidou computing marked a shift from rigid structuralist exhaustion (*"à la Queneau"*) toward the rule-bending exception (*"à la Perec"*). Delegating combinatory drudgery to a machine frees the human maker for Lucretius's ***clinamen***.

Yet across these works, *clinamen* means something stricter than random noise or model temperature. Noise requires no courage and leaves nobody responsible. A true *clinamen* is **an exception a maker chooses to admit or preserve—and stands ready to answer for**: Perec skipping room one hundred, Waldemar overturning his double-weapon rule once he imagines a staged suicide, Calvino burning the studio down with unindexed Deed `XIII` (*Arson*), or a director keeping the shot that moved them while showing the critic every rule it bent.

That is the single proposition uniting *Against the Rearview Mirror*, *Reading Over the Machine's Shoulder*, *The Widow's Policy and the Wrestler's Knife*, and every live browser instrument in `burning-house`: **do not ask a machine to smooth away the seam between word, rule, image, and consequence. Build a world explicit enough to give a consequential answer—and leave the reader inside it enough room to pause the frame, test the rule, check the angle, and write back.**

---

## References

Albani, Paolo. ca. 2024. "Calvino Oulipiano: Rules and Inventions." Translated by Claire Kolb, 49–56. Author conference offprint.

Bajohr, Hannes. 2024. "Operative Ekphrasis: The Collapse of the Text/Image Distinction in Multimodal AI." *Word & Image* 40 (2): 77–90.

Baron, Zach. 2026. "Denis Villeneuve on Finishing *Dune*, Casting James Bond, and Why 'Reality Is Unbeatable.'" *GQ*, November 17, 2026.

Barthes, Roland. 1972 [1957]. "The World of Wrestling." In *Mythologies*, translated by Annette Lavers, 15–25. Hill and Wang.

Bénabou, Marcel. 1990. "Si par une nuit d'hiver un oulipien." *Magazine littéraire* 274: 41–44.

Braffort, Paul. 1997. "L'ordre dans le crime : une expérience cybernétique avec Italo Calvino." *Europe* 815: 128–39.

Braffort, Paul, and Jacques Jouet. 1994. "ALAMO, une expérience de douze ans." ALAMO / Centre Pompidou working paper, May 1994.

Calvino, Italo. 1986 [1967]. "Cybernetics and Ghosts." In *The Uses of Literature*, translated by Patrick Creagh, 3–27. Harcourt Brace Jovanovich.

Calvino, Italo. 1995 [1973]. "The Burning of the Abominable House." In *Numbers in the Dark and Other Stories*, translated by Tim Parks, 156–69. Jonathan Cape. (US ed.: Pantheon Books, 1995, 176–89.)

Calvino, Italo. 2003 [1981]. "Prose and Anticombinatorics." Translated by Warren F. Motte Jr. In *The New Media Reader*, edited by Noah Wardrip-Fruin and Nick Montfort, 183–87. MIT Press.

Chandra, Kartik, Tzu-Mao Li, Joshua Tenenbaum, and Jonathan Ragan-Kelley. 2024. "Storytelling as Inverse Inverse Planning." *Topics in Cognitive Science* 16 (1): 54–70. https://doi.org/10.1111/tops.12710.

Charlesworth, Ellen, and Claire Warwick. 2025. "Embracing absence in the digital humanities." In *Digital Humanities 2025: Book of Abstracts*, 198–99. ADHO. https://doi.org/10.5281/zenodo.19494802.

Costagliola d'Abele, Michele. 2024. "La contribution de Calvino à l'esthétique oulipienne : la primauté de l'ordre sur le chaos du hasard." *Chroniques italiennes web* 47 (2): 73–86.

Cronin, Susie. 2017. "Cybernetic Collaborations, Literature Machines and Italo Calvino's 'L'incendio della casa abominevole.'" *The Italianist* 37 (1): 69–85. https://doi.org/10.1080/02614340.2016.1258866.

Duncan, Dennis. 2012. "Calvino, Llull, Lucretius: Two Models of Literary Combinatorics." *Comparative Literature* 64 (1): 93–109. https://doi.org/10.1215/00104124-1539226.

Fournel, Paul. 2003 [1981]. "Computer and Writer: The Center Pompidou Experiment." Translated by Warren F. Motte Jr. In *The New Media Reader*, edited by Noah Wardrip-Fruin and Nick Montfort, 182–83. MIT Press.

Geertz, Clifford. 1973. "Deep Play: Notes on the Balinese Cockfight." In *The Interpretation of Cultures*, 412–53. Basic Books.

Goodman, Noah D., Joshua B. Tenenbaum, and Tobias Gerstenberg. 2015. "Concepts in a Probabilistic Language of Thought." In *The Conceptual Mind*, edited by Eric Margolis and Stephen Laurence, 623–54. MIT Press.

Hartsoe, Watson. 2026a. *The Burning of the Abominable House (PAE-04): Live Mirror and DH2027 Verification Archive* (`burning-house`). https://github.com/hartswf0/burning-house.

Hartsoe, Watson. 2026b. *PAE-04: The Burning of the Abominable House* (`bolas`, commit `2f3a56e20b4ecfdaa5f7522d7741729cec9ac5ee`). https://hartswf0.github.io/bolas/paeleo/abominable-house/.

Hartsoe, Watson. 2026c. *By What Light* (`Lab 7 · Film 29/32`). https://hartswf0.github.io/2700-fa26/LAB%207%20-%20CLASSES/by-what-light/.

Hartsoe, Watson. 2026d. *Against the Rearview Mirror: Worldtext, Formal Friction, and the Paleofuture of the Literature Machine* (citing *PAE-00: The Threshold*, *PAE-02: SCION 54*, *Oulipo SCION*, *PÆLEO — The Future Is Old*, and *Past Futures of the Book*). PAELEO Studio, CRASH LAB.

Huhtamo, Erkki, and Jussi Parikka, eds. 2011. *Media Archaeology: Approaches, Applications, and Implications*. University of California Press.

Jang, Soyoun, and Jay David Bolter. 2026. "Historicising Speculative Design with McLuhan's Tetrad." In *Proceedings of DRS2026*.

Kurosawa, Akira. 1982. *Something Like an Autobiography*. Translated by Audie E. Bock. Alfred A. Knopf.

Le Lionnais, François. 1986 [1962]. "Lipo: First Manifesto." In *Oulipo: A Primer of Potential Literature*, edited and translated by Warren F. Motte Jr., 26–28. University of Nebraska Press.

McCarty, Willard. 2004. "Modeling: A Study in Words and Meanings." In *A Companion to Digital Humanities*, edited by Susan Schreibman, Ray Siemens, and John Unsworth, 254–70. Blackwell.

Mitchell, W. J. T. 1994. *Picture Theory: Essays on Verbal and Visual Representation*. University of Chicago Press.

Naur, Peter. 1985. "Programming as Theory Building." *Microprocessing and Microprogramming* 15 (5): 253–61.

Park, Joon Sung, Joseph O'Brien, Carrie Jun Cai, Meredith Ringel Morris, Percy Liang, and Michael S. Bernstein. 2023. "Generative Agents: Interactive Simulacra of Human Behavior." In *Proceedings of UIST '23*, Article 2, 1–22. ACM.

Perec, Georges. 1978. *La Vie mode d'emploi*. Hachette.

Perec, Georges. 2022. *Lieux*. Edited by Jean-Luc Joly. Seuil.

Pichler, Axel, and Janis Pagel. 2025. "Investigating Conceptual Plasticity: On Detecting a Re-Conceptualization of Focalization with Large Language Models." In *Digital Humanities 2025: Book of Abstracts*, 1011–13. ADHO.

Pierazzo, Elena. 2025. "What do you do with 8 thousand billion variants? Toward structural and quantitative philology." In *Digital Humanities 2025: Book of Abstracts*, 1014–15. ADHO.

Queneau, Raymond. 1973 [1967]. *Un conte à votre façon*. In Oulipo, *La Littérature potentielle*, 273–76. Gallimard.

Risam, Roopika. 2025. Closing Keynote in *Digital Humanities 2025: Book of Abstracts*, 7. ADHO.

Roubaud, Jacques. 1981. "Deux principes parfois respectés par les travaux oulipiens." In Oulipo, *Atlas de littérature potentielle*, 81–89. Gallimard.

Šeļa, Artjoms, Thomas Haider, and Petr Plecháč. 2025. "The Unnatural Language of Poetic Meters, Or Why You Should Be Afraid of Counting Words." In *Digital Humanities 2025: Book of Abstracts*, 116–19. ADHO.

Thomas, Frank, and Ollie Johnston. 1981. *The Illusion of Life: Disney Animation*. Abbeville Press.
