# The Flour Sack and the Sieve: Reading Calvino through an Editable Film

**Watson Hartsoe** · Georgia Institute of Technology  
DH2027 · Short Paper · Digital Art(s) Track

Four tenants are dead. A charred copybook preserves an alphabetical index of twelve abominable deeds while leaving their perpetrators, victims, and sequence to be inferred. In Italo Calvino's 1973 story "The Burning of the Abominable House," the insurance agent Skiller hires a programmer, Waldemar, because reconstructing who did what determines which claims must pay (Calvino 1995, 156–69). *PAE-04* adapts this premise as browser cinema performed by four color-coded flour sacks (Hartsoe 2026a, 2026b). A viewer can pause any deed, recast its pair, and replay the consequences. Across twelve versions of one scene, recasting determines whether a bound character acts, who witnesses the encounter, and when a third tenant acquires evidence, while an actuarial sieve voids the same claim across all twelve. How does an editable film make the consequences of choosing, witnessing, and excluding a possible story available to close reading?

## From Pruning Stories to Replaying Them

On 8 November 1972, Calvino pitched *Les mystères de la maison abominable* at an Oulipo luncheon shortly before his election to the group in February 1973 (Albani 2024, 49, 52; Costagliola d'Abele 2014, 201). Working with Paul Braffort on computational "anticombinatorics," he tested relational filters to prune impossible histories, reporting a `SELEC2` result in which a blackmail transaction occurred after one party's throat had been cut (Braffort 1997, 128–39; Calvino 2003, 186–87). Cronin (2017, 69–85) situates Braffort's matrix filtering beside Calvino's stalled 1977 exchange with IBM programmer William Skyvington, and Berkman (2022, 209–14) traces Calvino's shifting formal constraints. Crucially, Duncan (2012, 101–5) reads Waldemar's turn from calculation to imagining a film as an exercise of judgment: Waldemar cancels his rule against stabbing a strangled victim once he pictures a staged suicide.

*PAE-04* puts a related contradiction inside a playable cut. Following Sybille Krämer's (2023) "cultural technique of flattening," faceless flour sacks stage violent and sexual headings through posture, occlusion, and persistent marks without depicting assaults on human bodies. Alison Knowles and James Tenney's computer poem *A House of Dust* (1967) combined material, place, light, and inhabitants in generated quatrains; *PAE-04* turns those four terms into state rules governing who observes a deed and who discovers its trace. Where Elena Pierazzo (2025, 1014–15) clusters 8.26 trillion manuscript combinations toward reference witnesses and Daniel Benmergui's *Storyteller* (2023) lets players swap reactive comic panels, *PAE-04* pairs the accumulated state of a continuous cut with an exact insurance counter. Following Willard McCarty (2004, 254–70), an unexpected output becomes an instrument for questioning a model's assumptions.

## A Single Edit Across Twelve Replays

The Film Bank and Deed Bank fix the twelve deeds in index order and assign one of twelve ordered non-self pairs among Widow Roessler, Belindo Kid, Inigo, and Ogiva (`R, B, I, O`) to each slot. Twelve base-12 digits address all $12^{12} = 8,916,100,448,256$ castings. At runtime, the Film Bank composes deed, consequence, memory, and transition modules against a deterministic ledger (`ledger.js`) tracking mortality, rope restraint, room illumination, material traces, and tenant knowledge. Pausing `T ZERO` offers the twelve pairings for the active deed alongside local proposal weights (`agents.js`, `crossed.js`).

Starting from address `1541585241617`—linked from the public screening labeled "The most likely story"—our check (`check-pae04.cjs`, pinned at commit `2f3a56e20b4e` and mirrored at Hartsoe 2026a) holds eleven digits fixed and replays all twelve pairings of Deed `IX` (*Seduction*). Full state through Deed `VIII` matches across every replay. Each assignment is mapped by tenant name into the Policy Calculator (`R, O, I, B` in `policies.html`) and tested against its five binary film rules and Widow Roessler's life clause. Table 1 compares the screening-linked address with its highest-ranked eligible edit.

**Table 1.** Two Deed `IX` pairings from the twelve-branch sweep, replayed in the Film Bank ledger and evaluated under the Policy Calculator's five binary film rules (`f = 1, q = 0`, narrow clause; Hartsoe 2026a, 2026b).

| Observation | Screening-linked address | Edited address |
| :--- | :--- | :--- |
| Film Bank replay | `1541585241617` | `1541585260625` |
| Deed `IX` (*Seduction*) | Roessler to Belindo | Ogiva to Inigo |
| Local `T ZERO` weight (unmasked / masked) | `0.057%` / `0%` | `22.992%` / `23.023%` |
| Ledger contradiction flag at `IX` | Tied actor (`Roessler`) | None |
| Third-party bedroom witness at `IX` | Inigo | Belindo |
| Finds Deed `VIII`'s curtain trace at `IX` | Roessler | Ogiva |
| When Ogiva learns of Deeds `VIII` and `IX` | At Deed `XI` (*Snooping*) | At Deed `IX` |
| Five-rule policy sieve | Admitted (`weight = 1`) | Admitted (`weight = 1`) |
| Widow-life clause (`fatality = 1`) | Voids at Deed `IV` | Voids at Deed `IV` |

## What the Rope Carries Across a Cut

At Deed `VII`, Ogiva binds Roessler (`tiedUntil.R = 9`), barring her from acting during the next two slots. Yet the screening-linked cut casts `Roessler → Belindo` in Deed `IX`. Each of the three `IX` pairings with Roessler acting raises a `tied` flag; the other nine finish clean. Under default motivation settings (`0.50, 0.50, 0.40`), the three tied-actor pairs retain `0.133%` of local weight (`0.057%` on `Roessler → Belindo`), while the whole-film scorer applies a soft penalty (`0.596` vs. `0.788` believability) and `T ZERO` keeps it selectable. Staging it lets the viewer inspect the rope bands and faint green contradiction scanlines in one shot (Figure 1A).

![Figure 1A](exhibit/fig1-a-1541585241617.png)
![Figure 1B](exhibit/fig1-b-1541585260625.png)

**Figure 1.** Matched crops of Deed `IX` at `141.363` seconds in `CUT` playback (`commit 2f3a56e20b4e`). Left (`A`, `1541585241617`): scanlines cross the frame as bound Roessler leans toward Belindo. Right (`B`, `1541585260625`): Ogiva and Inigo synchronize under the same `4:3` harmonic rose with Inigo's torn seam from `VIII` visible; the reading panel reports witness and trace changes.

Masking out tied actors leaves `Ogiva → Inigo` (`1541585260625`) first in local ranking (`23.023%`). Modeled on John Whitney's harmonic motion (`09-seduction.js`), both pairings share a `4:3` sway-frequency ratio (`8:6` for `Ogiva → Inigo`), blooming the same geometric rose (Figure 1B). In the edit, Inigo carries a zigzag tear from Belindo's curtained assault in `VIII` into that gesture of courtship. In the lamp-lit bedroom, the edit makes Belindo the witness and Ogiva the finder of `VIII`'s curtain. That change propagates to Deed `XI`, where Ogiva snoops on Roessler in both cuts: in `1541585241617`, she learns `VIII` and `IX` at `XI`; in `1541585260625`, she already knows both at `IX`.

## What the Sieve Pays and What a Reader Can Test

Deed `IX` falls outside the five admission rules and the two slots (`IV` *Knifing*, `XII` *Strangling*) that can void Widow Roessler's life policy. All twelve branches pass the sieve, and all twelve void her claim at `IV` (`Ogiva → Roessler`) at `fatality = 1`—even though `ledger.js` records uninjured Roessler surviving `IV` in every branch. Reading both tools on one address exposes two non-commuting rules for counting a death.

Across all $12^{12}$ assignments (`fatality = 1`, planted-list prior `0`, narrow clause), the widow's policy pays in `121/144` (`84.03%`). Under the five binary film rules—verified by dynamic programming and independent seven-slot enumeration scaled by $12^5$—it pays in `2,113,628,774,400` of `2,663,172,255,744` assignments (`50/63`, or `79.37%`). Isolating the order-independent rule against stabbing and strangling the same victim *lowers* payout from `84.03%` to `83.33%` (`5/6`) alone, yet *raises* it from `79.01%` (`64/81`) to `79.37%` when added to the other four rules: the payment effect of Waldemar's reconsidered constraint depends on prior exclusions.

These results describe modeled assignments at the pinned source; the screening's original search seed is unlogged, witness and trace disclosures appear in the reading panel outside the two-sack crop, and viewer perception without captions remains an open test. In a ten-minute talk, recasting Deed `IX` live in `T ZERO` beside the policy counter lets an audience see restraint, memory, and liability diverge—locating where reconstruction becomes authorial judgment.

## Generative AI Disclosure

*PAE-04* credits SCION agent swarms and Claude in earlier production notes and working drafts (Hartsoe 2026a). For this DH2027 submission, AI agents assisted with literature and source verification, executing and extending the pinned Node.js reproduction scripts (`check-pae04.cjs`), drafting and revising the manuscript, and running three isolated fresh-context simulated peer reviews (`reviewer-literature`, `reviewer-method`, `reviewer-art`). All numerical counts, ledger states, and bibliographic locators were programmatically verified against the pinned repository code and cited sources, and the author takes full editorial responsibility for the text and claims.

## References

Albani, Paolo. 2024. "Calvino Oulipiano: Rules and Inventions." Translated by Claire Kolb, 49–56. Conference paper.

Benmergui, Daniel. 2023. *Storyteller*. Annapurna Interactive.

Berkman, Natalie. 2022. *OuLiPo and the Mathematics of Literature*. Peter Lang.

Braffort, Paul. 1997. "L'ordre dans le crime: Une expérience cybernétique avec Italo Calvino." *Europe* 815: 128–39.

Calvino, Italo. 1995 [1973]. "The Burning of the Abominable House." In *Numbers in the Dark and Other Stories*, translated by Tim Parks, 156–69. Jonathan Cape.

Calvino, Italo. 2003 [1977]. "Prose and Anticombinatorics." In *The New Media Reader*, edited by Noah Wardrip-Fruin and Nick Montfort, 183–87. MIT Press.

Costagliola d'Abele, Michele. 2014. *L'Oulipo e Calvino*. Peter Lang.

Cronin, Susie. 2017. "Cybernetic Collaborations, Literature Machines and Italo Calvino's 'L'incendio della casa abominevole.'" *The Italianist* 37 (1): 69–85. https://doi.org/10.1080/02614340.2016.1258866.

Duncan, Dennis. 2012. "Calvino, Llull, Lucretius: Two Models of Literary Combinatorics." *Comparative Literature* 64 (1): 93–109. https://doi.org/10.1215/00104124-1454145.

Hartsoe, Watson. 2026a. *The Burning of the Abominable House (PAE-04)*. Live suite and mirror, `burning-house`. https://hartswf0.github.io/burning-house/paeleo/abominable-house/.

Hartsoe, Watson. 2026b. *PAE-04 Source Repository*, commit `2f3a56e20b4ecfdaa5f7522d7741729cec9ac5ee`. https://github.com/hartswf0/bolas/tree/2f3a56e20b4ecfdaa5f7522d7741729cec9ac5ee/paeleo/abominable-house.

Knowles, Alison, and James Tenney. 1967. *A House of Dust*. Computer-generated poem.

Krämer, Sybille. 2023. "Should We Really 'Hermeneutise' the Digital Humanities? A Plea for the Epistemic Productivity of a 'Cultural Technique of Flattening' in the Humanities." *Journal of Cultural Analytics* 7 (4). https://doi.org/10.22148/001c.55592.

McCarty, Willard. 2004. "Modeling: A Study in Words and Meanings." In *A Companion to Digital Humanities*, edited by Susan Schreibman, Ray Siemens, and John Unsworth, 254–70. Blackwell.

Pierazzo, Elena. 2025. "What Do You Do with 8 Thousand Billion Variants? Toward Structural and Quantitative Philology." In *Digital Humanities 2025: Book of Abstracts*, 1014–15. ADHO. https://zenodo.org/records/19494802.
