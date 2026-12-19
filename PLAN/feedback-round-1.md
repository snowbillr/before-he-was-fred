# Feedback round 1 — enumerated

Ground rule for every editorial item: re-read the cited letter pages (`PLAN/letter/pages`, `PLAN/letter/de`) before changing text.
Ground rule for every image item: never delete an image file from the repo, only stop using it.

## Homepage
1. Red kicker above the title: "Tehran to New York • 1939–1940" → years only.

## Chapter 1
2. Tehran: introduce Strauss with his first name, Justin (from the ship manifest; no letter citation needed).
3. Tehran: rewrite the Armenian-girl sentence: everyone was already impatient to leave, even her travelling companion was impatient with her.
4. Tehran: remove the story-card image.
5. Tehran: remove "This chapter is told on pages 1–2. Pages 18–19, from later in the journey, are missing."
6. Qazvin → Zanjan: replace the photo with one of the right place, or drop it.
7. Zanjan: briefly introduce the "young man" before he "came back to complain".
8. Tabriz: remove the cinema badge from the card and from the journal.

## Chapter 2
9. Tabriz: drop the note that Fritz doesn't name the travel firm.
10. Tabriz: remove "Pages 18 and 19 of the letter are missing; this stretch is recorded on pages 2–4."
11. Khoy → Maku: photo is a repeat. Replace with a different relevant one or none. (Also audit the whole site for repeated photos.)

## Chapter 3
12. Eleşkirt: say the relatives in Shanghai were likely his parents (they went to the US via Shanghai).
13. Retreat to Turkali: work in letter quotes ("we had been up there in this hell for over 2 hours", "the situation was desperate", etc.).
14. Remove the schematics from the failed crossing and successful crossing cards (keep the SVG files).

## Chapter 4
15. Title card: replace "the time they have lost is starting to count" with wording that says the delays now endanger the journey.
16. Horasan: find a photo of one or both railway lines; use the railway description as its caption.
17. Horasan → Hasankale: remove the photo; look for a better fit.
18. Hasankale → Erzurum: expand the exchange with the man who tried several languages and gave up while Fritz didn't engage (at minimum "not … at all").
19. Four hours in Erzincan: rework the opening of "What he saw:" so it doesn't undercut "it would take pages to describe".
20. Çetinkaya → Sivas: drop Gerd's name; say it was someone he knew a couple of years before, likely from Tehran or family (check the letter).
21. Sivas: remove the caption sentence "This is not a photograph of the relief trains…".
22. Eskişehir → Haydarpaşa: add a photo of the cover of the book (*Wandlungen der Liebe*) plus a description and any cultural significance.
23. Haydarpaşa Terminal: remove "Pages 18–19 are missing… journey through Greece."

## Chapter 5
24. Title card: "berth" → "passage" (or similar).
25. Haydarpaşa → Galata: "refuge" → "asylum", matching the letter.
26. Istanbul: "berths" → "passage".
27. Salonika → Thebes → Piraeus: soften "Pages 18 and 19 have never been found."
28. Same card: remove the footer note about the simplified coastline.

## Chapter 6
29. The family, together again: rework the paragraph flow so the move from Julius Plaut to the rest of the family isn't jarring; drop or rewrite "Each of them took a different road".
30. Spell it Curt everywhere (no "Kurt"), including the afterword change in #48.
31. Ernst: don't imply nobody knows how he got here; say the letter doesn't record it.
32. Fred: "a renowned philatelist".
33. Fred: rewrite the "two sons… two children… children of their own" sentence.

## Field notes
34. Every field note cites and links its sources (documentary, interviews, etc.). Audit all of them.
35. (Praise: keep the letter excerpts in field notes. No change.)
36. German-Jewish Refuge in 1930s Iran: replace the image with something more relevant.
37. Vanishing Roadside Villages: replace the image with an old Iranian roadside village.
38. Vanishing Roadside Villages: cut "Details like these help establish the sequence of stops…".
39. April 1939 Turkish plane crashes: find a better image (newspaper clipping, the victims, the aircraft, or the crash site).
40. April 1939 Turkish plane crashes: trim the funeral and governor's statement detail down to what matters for the story.
41. 1989 Erzincan earthquake: replace the numbered white boxes with a real timeline; remove the modern earthquake map.
42. Conte di Savoia: add a historical photo of the ship.

## Journal
43. Food & drink: an image on every item's page. Prefer story-relevant images, then general ones.
44. Food & drink: redraw the calf's head SVG.
45. New section "Modes of Transportation" (better name TBD): Chevrolet truck, Ford truck, trains, sleds, horses, buses, boats, etc. Move the ship entries here from Field Notes, keeping all their content.
46. Kit & Pastimes: remove the whole section and its story links (boots, ski cap and gloves, pocketknife, backgammon, 66, photo albums, radio, socks, …). Move the good photos and captions onto the relevant story cards.
47. Socks (now on a story card via #46): better image, from the Khinalig State Cultural Reserve or something about jorab socks.
48. New "Games" section: 66, Skat (the most significant), poker, backgammon, plus any others the letter mentions. Replace the MS-Paint-looking Unter image.
49. Rename "Stamps" to "Passport".
50. Passport intro: remove "Each stamp is added when you reach the card…".
51. Languages › Turkish: remove the picture, keep the 1–10 table, remove "He gives neither the list nor how far they learned to count."

## Functional (after the editorial work)
52. Journal: remove the "Reset journal" button.
53. Journal: clicking the selected badge deselects it and returns to the section's intro page.
54. Story cards: merge several same-page citations at the end of a sentence into one link that highlights all the sentences. **Discuss first** (depends on #55).
55. Letter scans: only page 8 of 18 has calibrated highlights. Calibrate the rest.
56. Pictures we stop using: don't delete them. **Discuss**: collage or gallery of every image found.
57. Map backgrounds: make the plain tan maps more visually interesting.
58. "Added to your journal" toast: move it, replace it with "unread" markers, or remove it. Entries still unlock on scroll. **Discuss**.
59. All source links open in a new tab.
60. Letter reader: continuous scrolling instead of Next buttons, keeping translations and highlights. **Discuss**.
61. Show passport stamps on the relevant story cards too.
62. Cover: replace "From the archive" with Fritz's photo and signature, cropped from the Declaration of Intention in `public/documents/fritz-riesenfeld-naturalization-papers.pdf`.

## Added after the first pass
63. Chapter 6 › Fred: give the closing section more weight. When the reader reaches it, the card rises large and centred in the middle of the screen, with Fritz's photo at the top (the same crop as #62).
64. Bug, Journal › Money: selecting a currency adds its section above the converter instead of replacing the one already there. Clicking back and forth between currencies stacks several sections on the left page. Fix it so only the selected currency's section shows.
65. Fred finale: when the final Fred card rises to the middle of the screen and the map fades, fade every picture in the repo into the background behind it, covering the map. The user isn't sure about this and wants to see it first; build it as a separate, easily reverted PR.
66. Captions: every caption says by itself how its image relates to the story, positively ("of the kind Strauss carried", "a samovar like the one Abdil kept", "the liner Fritz and Strauss missed"), never "this is not…", with no framing note elsewhere and no separate labels. Each stated relation is checked against the letter and the image's source record. Fritz's own papers and dated photos of the actual places stay as they are.

## Decisions on the discussion items
- #54 Citations: calibrate the scans first (#55), then merge same-page citations into one link that highlights every cited sentence.
- #58 Toast: remove the toast. Show an "unread" marker on newly unlocked entries in the journal and on the header's Journal link. Entries still unlock as the reader scrolls to them.
- #60 Scrolling letter: one continuous scroll through every page, each with its translation, plus jump-to-page links. Build it after calibration so the highlights carry over.
- #56 Unused pictures: no gallery. The unused images stay in the repo, and the Fred finale collage (#65) shows them. Nothing is deleted from the repo.
- #12 Shanghai: not his parents. The letter is written to his parents, who were still in Tehran, and the same sentence toasts Aunt Lottchen. The card keeps "the loved ones in Shanghai", unnamed, and notes that the family's own road later ran through Shanghai.
- #30 Curt: reversed after the user checked a genealogy page. The brother was born Kurt Riesenfeld and later changed his name to Curt Reed. The story says "Kurt" for his early life and notes that he later went by Curt Reed; the Army records keep "Curt Reed" (the Ritchie Boys entry: Private Curt Reed, born Kurt Riesenfeld).
- Plauts: Fritz's parents were Wilhelm Riesenfeld and Anna Plaut (source: https://www.thekesters.net/Genealogy/Muhsam_II.html). His mother was born a Plaut, which is how the family connected with the Plauts in the US; Julius Plaut of Brooklyn later swore as Fritz's witness. The card says she was born a Plaut and the Plauts were her family, without naming how Julius was related.

## Proposed PR sequence
| PR | Scope | Items |
|---|---|---|
| A | Story text edits (no images) | 1–3, 5, 7, 9–10, 12–13, 15, 18–20, 23–33 |
| B | Story images: swaps, removals, additions; repeat-photo audit | 4, 6, 11, 14, 16–17, 21–22, 42 (ship photo, placed in its new home after D) |
| C | Field notes: sources and links, rewrites, earthquake timeline | 34, 36–41 |
| D | Journal restructure: drop Kit & Pastimes and cinema, add Games and Transportation, Passport rename, Turkish | 8, 45–51 |
| E | Food & drink images and calf's head | 43–44 |
| F | Journal behaviour: reset button, deselect, toast and unread, currency bug | 52–53, 58, 64 |
| G | Small functional: new-tab links, stamps on cards, cover signature, Fred finale | 59, 61–63 |
| H | Letter: calibrate pages, then consolidated citations, then scrolling reader | 55, 54, 60 |
| I | Map backgrounds | 57 |
| J | Image gallery: **dropped** (the Fred finale collage, #65, shows the unused images) | 56 |
| K | Captions state each image's relation to the story | 66 |

Each PR is done by its own agent session and checked by the orchestrating session before it is put up for review. A, C, D and E edit different files and can run in parallel. B follows A, because both edit the chapter files. F follows D, because both touch the journal. H runs as three PRs in sequence.
