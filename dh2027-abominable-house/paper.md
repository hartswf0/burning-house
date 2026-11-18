# The Widow's Policy and the Wrestler's Knife: Executable Constraint Entanglement in Calvino's "Abominable House"

**Watson Hartsoe** · Georgia Institute of Technology  
DH2027 · Short Paper · Digital Art(s) Track

Four boarding-house tenants die in a fire, leaving a charred copybook indexing twelve deeds alphabetically without actors or order. In Italo Calvino's 1973 Italian *Playboy* story "The Burning of the Abominable House," insurer Skiller hires programmer Waldemar because four policies hinge on each deed's cast (Calvino 1995 [1973], 156–69). Non-self assignment yields $12^{12} = 8{,}916{,}100{,}448{,}256$ castings, misprinted as $8{,}874{,}296{,}672{,}256 = 12^6(12^6 - 14{,}000)$ in 1973 and Braffort (1997, 128–39), $8{,}874{,}296{,}662{,}256$ in Motte (Calvino 2003 [1981], 184), and $874{,}296{,}672{,}256$ in summaries. That scale rivals Pierazzo's (2025, 1014–15) $8{,}255{,}648{,}563{,}200$ manuscript variants; yet unlike traditions compressible toward a centroid, crime exclusions and voiding clauses hinge on discrete flips. *The Burning of the Abominable House (PAE-04)* models Calvino's premise as an algorithmic edition (Naur 1985, 253–61; Enns, Michel, and Kuczera 2025, 231–34)—distinct from room-lighting study *By What Light* (Hartsoe 2026c)—coupling browser flour-sack cinema with an exact policy sieve (Hartsoe 2026a, 2026b). How do single-deed recastings and global exclusions entangle staging with payouts?

## From Anticombinatorics to Four Faceless Flour Sacks

Calvino pitched *Les mystères de la maison abominable* to Oulipo on 8 November 1972 before his 14 February 1973 election (Costagliola d'Abele 2014, 201, cited in Albani ca. 2024, 49–50, 52). Building computational "anticombinatorics" (*anticombinatoire*, Oulipo 1981, 319–31; recounted in Braffort 1997, 128–39) with Paul Braffort in 1977, he found an early `SELEC2` matrix—barring only self-crimes and count imbalances—still allowed blackmailing a slain victim, requiring sequential state rules (Calvino 2003 [1981], 186–87). Cronin (2017, 69–85) pairs Braffort's filters with Calvino's 1977 William Skyvington letters, while Berkman (2022) traces Oulipo's mathematics. Crucially, Duncan (2012, 94, 101–8) tracks Calvino's modulation from rigid structuralism ("à la Queneau") toward "the exception to the rule" ("à la Perec") and Lucretius's *clinamen*: split between "constructing algebraic models where factors and functions are anonymous and interchangeable, thus dismissing the faces and gestures of those four phantoms" and "a mental film packed with fades and metamorphoses" (Calvino 1995 [1973], 161), Waldemar rescinds his double-murder ban once he pictures staged suicide.

*PAE-04* makes both halves visible simultaneously in a stereoscopic browser instrument pairing procedural cinema with inspectable ledgers (Wardrip-Fruin 2009; Casavola, Colombo, and Dörk 2025, 194–97). Across forty-one Canvas 2D and WebAudio modules (`player.html`, `film.html`), `144` ordered-pair shots compose `96` role-parameterized single-sack configurations across `48` character-deed rigs audited over `17` independent SCION critic rounds barring builder self-certification (Hartsoe 2026a). Using flour-sack volume animation (Thomas and Johnston 1981, 24–27) and Barthesian bodily legibility (Barthes 1972, 15–25), four faceless sacks stage violent and sexual headings without human bodies—occluding Deed `VIII` behind a matte curtain (Charlesworth and Warwick 2025, 198–99) and avoiding multimodal drift (Onal et al. 2025, 120–25). Meanwhile, Knowles and Tenney's (1967) *A House of Dust* slots—material, site, light, inhabitants—become stateful witnessing rules (`ledger.js`) flattened onto 2D tables (Krämer 2023) that turn discrepancies into critical instruments (McCarty 2004, 254–70).

## One Recast Blade, Two Actuarial Worlds

As an authored operationalization, *PAE-04* freezes Parks's English copybook order (`I–XII`, inverting `VI–VII` ahead of `VIII` *Rape* while keeping `IV` *Knifing* before `XII` *Strangling*; Calvino 1995 [1973], 156)—trading $12!$ chronological permutations for a base-12 address over Widow Roessler, Belindo Kid, Inigo, and Ogiva (`R, B, I, O` in `ledger.js`, mapped via involution π to `R, O, I, B` in `policies.html`). Via `reproduce.cjs` (Hartsoe 2026a; commit `2f3a56e20b4e` in Hartsoe 2026b), we fix eleven digits after Deed `II` (`Inigo→Roessler` drugging, `Roessler` `'drowsy'`) and recast Deed `IV` (*Knifing*) from `Ogiva→Roessler` (`film.html?n=3399208098824`, `46A957AB8548₁₂`) to `Inigo→Roessler` (`?n=3397918153736`, `46A657AB8548₁₂`).

**Table 1.** Controlled Deed `IV` (*Knifing*) recast (`f=1, q=0`; Hartsoe 2026a, 2026b).

| Metric | `3399208098824` (`O→R`) | `3397918153736` (`I→R`) |
| :--- | :--- | :--- |
| `policies` | `8572068656491` | `8573358601579` |
| `alive.R`, flags | `false` (`k=3`), `0` | `false` (`k=3`), `0` |
| Rig, `conseq` | Stiletto (`halo=0.537`), `'erase'` | Ear-blade (`coins`), `'flee'` |
| Witness, `cup` | `Inigo`, `Ogiva` (`224.8s`) | `none`, `none` (`222.3s`) |
| `believ`, lie | `0.313`, `k=11` | `0.299`, `k=3` |
| `FILM`, Widow | `1`, **VOID** | `1`, **PAYS** |

In both cuts, Roessler dies at `k=3`, her collapsed sack persists through `V–XII` (`0` `impossible` flags, `FILM=1`), yet Skiller's `Widow: life` policy—voided if Ogiva kills Roessler—flips from **VOID** to **PAYS** (Table 1). On canvas (Figure 1), purple-wigged `Ogiva` (`IDOL` `halo=0.537`) extends a straight Foldès stiletto (`'erase'`), whereas slumped tan `Inigo` (`3` `coins`, `halo=0`) arches his ear into a curved blade (`'flee'`), spilling flour under Roessler's crimson-framed oak-catalogue grudge card (`MEMORIES.R.flash`, recalling `II`). Two stage-ledger seams appear: `04-knifing.js` renders a moonlit night parlour under a corded shade-lamp while DOM prints `"in the kitchen / by one candle"`, and `conseq/04` summons `Belindo` at the doorway in both takes while witness `Inigo` and `Ogiva` finding `II`'s `cup` appear strictly on the `1.8s` chapter card and DOM `#panel`—adding a `2.5s` `memory O` beat before `VIII` in `WATCH` (`224.8s` vs. `222.3s`) as `Inigo` breaks his Kurosawa (1982, 183) protective lie (`"Nothing I do counts"`) at `k=3` rather than `k=11`. Conversely, recasting non-lethal Deed `IX` (*Seduction*, `1541585241617→1541585260625`, `Roessler→Belindo` to `Ogiva→Inigo`) clears `VII`'s rope lock (`1→0`) under an eight-lobed `4:3` Whitney (1980) rose (`440→880 Hz`), shifting `VIII`'s `curtain` find from `Roessler` to `Ogiva` before `XI` (*Snooping*) while keeping `Widow: life` voided at `IV`.

![Figure 1A](exhibit/deed-iv-a-3399208098824.png)
![Figure 1B](exhibit/deed-iv-b-3397918153736.png)

**Figure 1.** Matched Deed `IV` (*Knifing*) frames at `48.26s` in `CUT` playback (`lt=2.76s`, commit `2f3a56e20b4e`). Left (`A`, `#3399208098824`): purple-wigged `Ogiva` (`IDOL` halo) drives a straight stiletto into maroon-topped `Roessler`, spilling flour beneath her crimson-framed oak-catalogue grudge card (`MEMORIES.R.flash` recalling Deed `II`). Right (`B`, `#3397918153736`): slumped tan `Inigo` (`3` coins) swings his arched ear-blade ahead of two translucent full-contour onion-skin ghosts and one cream blade-tip arc into the identical moonlit night-parlour death, flipping `Widow: life` from `VOID` to `PAYS`.

## Why the Wrestler's Rules Cost the Widow

Scaling to `policies.html` (Richardson and Butterworth 2025, 1034–36) shows how local exclusions warp ensemble liability. Five `FILM` rules—barring Belindo from knifing (`w[7]`), anyone from strangling Belindo (`w[0]`), tying Belindo without a gun (`w[1]`), a slanderer snooping on or blackmailing the same victim (`w[5]`), and knifing plus strangling one victim (`w[8]`)—factor into $63\times117\times1{,}452\times12^5 = 2{,}663{,}172{,}255{,}744$ stories (`11,011/36,864 = 29.87%`). Cancelling non-murder cliques shifts `Widow: life` (`f=1, q=0`) from `121/144` (`84.03%`) to `64/81` (`79.01%`) under Belindo's wrestler rules (`w[7], w[0], w[1]`, unchanged by `w[5]`), then to `50/63` (`79.37%`, `2,113,628,774,400` casts) under all five rules. Belindo's taboos name neither Ogiva nor Roessler yet concentrate murder mass onto `Ogiva→Roessler`, exemplifying formal-constraint confounding (Šeļa, Haider, and Plecháč 2025, 116–19). Moreover, Waldemar's double-murder ban `w[8]` flips sign: alone it lowers payout (`121/144→5/6 = 83.33%`), whereas atop Rules 1–4 it raises payout by `+2/567` (`64/81→50/63`), pruning `Ogiva→Roessler` pairs faster than safe pairs.

Crucially, `policies.html` and `ledger.js` do not commute. Intersecting `FILM` with `ledger.js` vitality (`3,316,025,558,016` zero-contradiction casts, `37.19%`) leaves `1,105,927,357,284` legal films (`12.40%`), where `policies.html` voids `201,336,443,748` casts against `123,313,819,068` true `Ogiva→Roessler` kills—exposing `78,022,624,680` false-void stories (`38.75%`), including `#1541585260625` and `#1541584246289`, where unweakened Roessler survives Ogiva's knife (like `#1541585241617` outside `LEDGER_OK`). Under planted-index prior $q$, $\mathrm{Pay}_q = q + (1-q)(1-v)$ (`policies.html`): whenever $v > 0$, $\partial\mathrm{Pay}_q/\partial q = v > 0$ because a planted copybook triggers no exclusion before Scene 13 (*Arson*) burns the frame (Chandra et al. 2024, 54–70). Captionless legibility remains untested (`0` `VTX-0.1` ballots) and witness text stays off-canvas; in a ten-minute Galway talk with high-contrast callout slides, live `T ZERO` recasting beside `policies.html` lets audiences watch formal exclusions price a life.

## Generative AI Disclosure

*PAE-04*'s forty-one procedural Canvas 2D and WebAudio animation modules (`deeds/*.js`, `conseq/*.js`, `memory/*.js`, `trans/*.js`) were authored from compiled SCION studio specifications audited across `17` logged independent critic rounds (`flour-tower/critic/`) in which builder agents could not self-certify passes; at browser runtime, *PAE-04* executes strictly deterministic JavaScript state, rational-fraction, and utility calculations (`ledger.js`, `story.js`, `agents.js`, `crossed.js`, `policies.html`) with zero runtime LLM or external API calls (Hartsoe 2026a, 2026b). For this DH2027 Short Paper, multi-agent research and verification tools assisted with archival collation, Node.js reproduction (`dh2027-abominable-house/reproduce.cjs`, `dh2027-abominable-house/check-pae04.cjs`), manuscript drafting, and adversarial fact/citation auditing. Every numerical count, rational fraction, code state, visual frame, and bibliographic record was programmatically and manually verified against primary sources, and the author assumes full scholarly and editorial responsibility for the submission.

## References

Albani, Paolo. ca. 2024. "Calvino Oulipiano: Rules and Inventions." Translated by Claire Kolb, 49–56. Conference proceedings offprint.

Barthes, Roland. 1972 [1957]. "The World of Wrestling." In *Mythologies*, selected and translated by Annette Lavers, 15–25. New York: Hill and Wang.

Berkman, Natalie. 2022. *OuLiPo and the Mathematics of Literature*. Bern: Peter Lang. https://doi.org/10.3726/b16721.

Braffort, Paul. 1997. "L'ordre dans le crime : une expérience cybernétique avec Italo Calvino." *Europe* 815: 128–39.

Calvino, Italo. 1995 [1973]. "The Burning of the Abominable House." In *Numbers in the Dark and Other Stories*, translated by Tim Parks, 156–69. London: Jonathan Cape. (US ed.: New York: Pantheon Books, 1995, 176–89.)

Calvino, Italo. 2003 [1981]. "Prose and Anticombinatorics." Translated by Warren F. Motte Jr. In *The New Media Reader*, edited by Noah Wardrip-Fruin and Nick Montfort, 183–87. Cambridge, MA: MIT Press.

Casavola, Silvia, Gabriele Colombo, and Marian Dörk. 2025. "Stereoscopic Journals: An archive interface entangling diary segments with photo series." In *Digital Humanities 2025: Book of Abstracts*, edited by Gimena del Rio Riande, Manuel Portela, Daniel Alves, and Joana Vieira Paulino, 194–97. Lisbon: NOVA FCSH / ADHO. https://doi.org/10.5281/zenodo.19494802.

Chandra, Kartik, Tzu-Mao Li, Joshua Tenenbaum, and Jonathan Ragan-Kelley. 2024. "Storytelling as Inverse Inverse Planning." *Topics in Cognitive Science* 16 (1): 54–70. https://doi.org/10.1111/tops.12710.

Charlesworth, Ellen, and Claire Warwick. 2025. "Embracing absence in the digital humanities." In *Digital Humanities 2025: Book of Abstracts*, 198–99. Lisbon: NOVA FCSH / ADHO. https://doi.org/10.5281/zenodo.19494802.

Costagliola d'Abele, Michele. 2014. *L'Oulipo e Calvino*. Bern: Peter Lang.

Cronin, Susie. 2017. "Cybernetic Collaborations, Literature Machines and Italo Calvino's 'L'incendio della casa abominevole.'" *The Italianist* 37 (1): 69–85. https://doi.org/10.1080/02614340.2016.1258866.

Duncan, Dennis. 2012. "Calvino, Llull, Lucretius: Two Models of Literary Combinatorics." *Comparative Literature* 64 (1): 93–109. https://doi.org/10.1215/00104124-1539226.

Enns, Sebastian, Maximilian Michel, and Andreas Kuczera. 2025. "Algorithmic Edition." In *Digital Humanities 2025: Book of Abstracts*, 231–34. Lisbon: NOVA FCSH / ADHO. https://doi.org/10.5281/zenodo.19494802.

Hartsoe, Watson. 2026a. *The Burning of the Abominable House (PAE-04): Live Mirror and DH2027 Verification Archive* (`burning-house`, commit `7d180ad6fb0d6e1924bdc232cab19d49a64ae159`). https://github.com/hartswf0/burning-house.

Hartsoe, Watson. 2026b. *PAE-04: The Burning of the Abominable House* (`bolas`, pinned commit `2f3a56e20b4ecfdaa5f7522d7741729cec9ac5ee`; live deployment `https://hartswf0.github.io/bolas/paeleo/abominable-house/`). https://github.com/hartswf0/bolas/tree/2f3a56e20b4ecfdaa5f7522d7741729cec9ac5ee/paeleo/abominable-house.

Hartsoe, Watson. 2026c. *By What Light* (`Lab 7 · Film 29/32`, `2700-fa26`, commit `58d3c5808f1bcdd193a55ad776e55b05ce93f82d`). https://hartswf0.github.io/2700-fa26/LAB%207%20-%20CLASSES/by-what-light/.

Knowles, Alison, and James Tenney. 1967. *A House of Dust*. FORTRAN IV computer poem; artist's book, Cologne: Verlag Gebrüder König, 1968.

Krämer, Sybille. 2023. "Should we really 'hermeneutise' the Digital Humanities? A plea for the epistemic productivity of a 'cultural technique of flattening' in the Humanities." *Journal of Cultural Analytics* 7 (4). https://doi.org/10.22148/001c.55592.

Kurosawa, Akira. 1982. *Something Like an Autobiography*. Translated by Audie E. Bock. New York: Alfred A. Knopf.

McCarty, Willard. 2004. "Modeling: A Study in Words and Meanings." In *A Companion to Digital Humanities*, edited by Susan Schreibman, Ray Siemens, and John Unsworth, 254–70. Oxford: Blackwell. https://doi.org/10.1002/9780470999875.ch19.

Naur, Peter. 1985. "Programming as Theory Building." *Microprocessing and Microprogramming* 15 (5): 253–61. https://doi.org/10.1016/0165-6074(85)90032-8.

Onal, Ugur, Sanem Sariel, Metin Sezgin, and Ergun Akleman. 2025. "Comparing Human and AI Performance in Visual Storytelling through Creation of Comic Strips: A Case Study." In *Digital Humanities 2025: Book of Abstracts*, 120–25. Lisbon: NOVA FCSH / ADHO. https://doi.org/10.5281/zenodo.19494802.

Oulipo. 1981. *Atlas de littérature potentielle*. Paris: Gallimard.

Pierazzo, Elena. 2025. "What do you do with 8 thousand billion variants? Toward structural and quantitative philology." In *Digital Humanities 2025: Book of Abstracts*, 1014–15. Lisbon: NOVA FCSH / ADHO. https://doi.org/10.5281/zenodo.19494802.

Richardson, Andrew, and Alex Butterworth. 2025. "'Flow Filter': Introducing an upstream exploratory visualisation and filtering of large and detailed datasets." In *Digital Humanities 2025: Book of Abstracts*, 1034–36. Lisbon: NOVA FCSH / ADHO. https://doi.org/10.5281/zenodo.19494802.

Šeļa, Artjoms, Thomas Haider, and Petr Plecháč. 2025. "The Unnatural Language of Poetic Meters, Or Why You Should Be Afraid of Counting Words." In *Digital Humanities 2025: Book of Abstracts*, 116–19. Lisbon: NOVA FCSH / ADHO. https://doi.org/10.5281/zenodo.19494802.

Thomas, Frank, and Ollie Johnston. 1981. *The Illusion of Life: Disney Animation*. New York: Abbeville Press.

Wardrip-Fruin, Noah. 2009. *Expressive Processing: Digital Fictions, Computer Games, and Software Studies*. Cambridge, MA: MIT Press.

Whitney, John. 1980. *Digital Harmony: On the Complementarity of Music and Visual Art*. Peterborough, NH: Byte Books.
