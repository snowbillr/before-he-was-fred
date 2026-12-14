# Passport: badge inventory

Working inventory for the "passport" feature. Readers collect items as they scroll past the card where each one first appears. The passport collects badges from four shared Field Notes that repeat across many cards: **Food & Drink** (37 card links today), **Languages** (14), **Money** (8) and **Borders & Route** (5). A fifth section, **Kit & Pastimes**, collects gear and pastimes and takes in five one-off notes.

Decisions so far:

- **Wording:** badge labels use Fritz's words where the card does. Lavash is the agreed exception: the badge says "Lavash", and his "hand towels" appears as the subtitle.
- **Collecting:** a badge is collected when its first-appearance card **scrolls into the active position**. No click is needed. Clicking an inline icon opens the passport to that badge.
- **Inline links ("Accent + icon"):** every mention in card text is a link in bold accent text, followed by the badge icon at full text size, level with the text. Before collection the word is plain ink and the icon is grey.
- **Where it renders:** an open passport booklet: a centered two-page spread with section ribbons, as in the prototype's Booklet option. It reuses the side drawer's `<dialog>`, so focus handling, Esc and the back path work the same. Only the dialog's shape changes. See *Implementation notes*.
- **Stamps** are illustrations, not reproductions. The section intro says so.
- **Empty slots:** uncollected badges show as **silhouettes**. Their names are hidden, and only the chapter number shows ("Ch. 3").
- **Saving progress:** progress is stored in localStorage, with a reset option. The always-visible passport button shows a counter.

Column key: **First seen** is `chapter · step id`, the card that collects the badge. **Later mentions** are other cards that get the inline icon, but those cards don't collect anything. ⚠ means the item is in the Field Note but not in any card's text yet, so a card needs a short phrase added before the item can be collected there.

---

## 1. Food & Drink (36)

| # | Badge | Fritz's word / card text | First seen | Later mentions | Icon idea |
|---|---|---|---|---|---|
| F1 | Borscht | "borscht and tea" | 1 · qazvin | — | bowl with steam, beet |
| F2 | Tea | "borscht and tea" | 1 · qazvin | 1·tabriz, 2·tabriz-to-khoy ("nine glasses"), 2·khoy-to-maku, 2·maku-to-bazargan, 3·taslicay, 3·eleskirt, 3·turkali-retreat, 3·tahir-crossing, 4·horasan-to-hasankale, 4·cetinkaya, 4·eskisehir | tulip glass on saucer |
| F3 | Hot milk | "delicious hot milk" (the "tea break") | 1 · taserkand | — | mug with steam |
| F4 | Roast chicken | "roast chicken … good and cheap" | 1 · mianeh | 2·bazargan | roast bird |
| F5 | Fried potatoes | "fried potatoes" | 1 · mianeh | 2·bazargan | potato |
| F6 | Partridge | "a serving of partridge" | 2 · tabriz | — | partridge |
| F7 | Sheep's cheese | "sheep's cheese" | 2 · tabriz-to-khoy | 2·maku-to-bazargan | cheese block |
| F8 | Lavash ("hand towels") | "sheets of flatbread that Fritz called 'hand towels'" | 2 · tabriz-to-khoy | 2·bazargan, 3·tahir-crossing, 4·horasan-to-hasankale | folded sheet of bread |
| F9 | Kebab | "kebab and doogh" | 2 · khoy | — | skewer |
| F10 | Doogh ("Dukh") | "doogh, a tart yogurt drink" | 2 · khoy | — | glass with froth |
| F11 | Pistachios | "dug a few pistachios out of their bag" | 2 · khoy-to-maku | — | split shell |
| F12 | Mutton-fat porridge | ⚠ note only: "flour, sugar and mutton fat" | 2 · khoy-to-maku (supper with the Chevrolet men) | — | bowl and spoon |
| F13 | Yogurt | ⚠ note only | 2 · khoy-to-maku | — | clay pot |
| F14 | "Like a giant cigarette" | ⚠ note only: bread rolled around cheese, yogurt or porridge | 2 · khoy-to-maku | — | rolled flatbread |
| F15 | Samovar | "Among its few furnishings was a samovar" | 2 · bazargan | — | samovar |
| F16 | Pilaf | "pilaf" | 2 · bazargan | — | mound of rice on plate |
| F17 | Grapes | "grapes" | 2 · bazargan | — | bunch of grapes |
| F18 | "Unappetizing chunks of meat" | "with even more unappetizing egg over it" | 3 · kizildize | — | tin bowl |
| F19 | Roast mutton | "the only edible thing" | 3 · eleskirt | — | joint on bone |
| F20 | Coffee | "The gendarmes made coffee and tea" | 3 · turkali-retreat | 5·piraeus-to-brindisi | cezve (coffee pot) |
| F21 | Melted snow | "drinking melted snow from a shared tin bowl" | 3 · turkali | — | tin bowl, snowflake |
| F22 | Calf's head | "its lightly roasted head" | 3 · turkali | — | calf's head |
| F23 | Honey | "tea, flatbread, and honey" | 3 · tahir-crossing | — | honey pot |
| F24 | Cocoa | "cocoa and cake" | 4 · erzurum | — | cup with cocoa |
| F25 | Cake | "cocoa and cake" | 4 · erzurum | — | slice of cake |
| F26 | Spicy sausages | "spicy hard sausages that seemed to be made of felt" | 4 · erzurum-to-landslide | — | sausage links |
| F27 | Dar-tschy | "a hot red cinnamon-tasting drink he called Dar-tschy" | 4 · erzurum-to-landslide | — | cup and cinnamon stick |
| F28 | River water | "using his shaving-water heater as a cup" | 4 · erzurum-to-landslide | — | small heater cup, ripple |
| F29 | Smoked meat | "smoked meat" | 4 · cetinkaya | — | hanging cured meat |
| F30 | Biscuits | "biscuits" | 4 · cetinkaya | — | round biscuit |
| F31 | Peanuts | "peanuts" | 4 · cetinkaya | — | peanut shell |
| F32 | Figs | "figs" | 4 · cetinkaya | — | halved fig |
| F33 | Ankara beer | "a bottle of 'excellent Ankara beer'" | 4 · ankara | — | beer bottle |
| F34 | Fruit | "stocked up on fruit" | 4 · eskisehir | — | apple and pear |
| F35 | Rolls | "coffee and rolls aboard the Egitto" | 5 · piraeus-to-brindisi | — | bread roll |
| F36 | The liner's menus | "eating his way up and down the menus" | 6 · the-atlantic | — | folded menu card |

Considered and left out: generic "bread" (it's everywhere, and Lavash covers flatbread), the Armenian girl's "baskets of provisions", Karaköse's "substantial meal", and the station-restaurant food in Istanbul, which is unnamed.

---

## 2. Languages (5)

One badge per language actually spoken on the journey. Each entry gathers that language's moments; the card mentions it where it first comes up. (Revised from an earlier list of 17 phrase-and-moment badges: pointing at the pots, talking with hands, "Doctor", the guestbook, "Thanks be to Allah…", "the holy land" and "Galata" are no longer badges and stay as plain card text; the gestures are told inside the Turkish entry.)

| # | Badge | Moments gathered in the entry | First seen | Later mentions | Icon idea |
|---|---|---|---|---|---|
| L1 | German | the letter itself ("My beloved parents!"); Strauss's "Prosit Neujahr, Fritz"; the officer at Türkali, the police official in Erzurum, the railway official in Istanbul who spoke German | 1 · tehran | 3·turkali ("a little German") | speech bubble "ja" |
| L2 | French | Rabinowitsch interprets in Tabriz; the customs director at Bazargan; "what sounded like French" out of Hasankale; the night-time policeman in Erzurum | 2 · tabriz | 2·bazargan, 4·hasankale-to-erzurum | speech bubble "oui" |
| L3 | English | the English-speaking man at the Tabriz bazaar; the "Istanbul welcomes you!" poster | 2 · tabriz | — | speech bubble "yes" |
| L4 | Persian | "Salam aleikum" to the director; Ismael interpreting at Gürbulak because nobody spoke Persian; the villager at Taşlıçay; the hotel keepers at Karaköse | 2 · bazargan | 3·taslicay | bubble with Persian script |
| L5 | Turkish | pointing at pots in Bayazit and talking with hands at Taşlıçay; the numbers bir–on (with a 1–10 counting card in the entry); Fritz's word list | 3 · taslicay | — | tally card "1 bir" |

---|---|---|---|---|---|
| L1 | German: the letter itself | "My beloved parents!" | 1 · tehran | — | typewriter key "Ä" |
| L2 | French | Rabinowitsch "interpreted in French" | 2 · tabriz | 2·bazargan (the director), 4·hasankale-to-erzurum ("what sounded like French"), 4·erzurum (the policeman) | speech bubble "oui" |
| L3 | English | "asked for an English-speaking man at the bazaar" | 2 · tabriz | — | speech bubble "yes" |
| L4 | "Salam aleikum" | Fritz greeted the director | 2 · bazargan | — | hand on heart |
| L5 | Ismael interprets | "Nobody at Turkish customs spoke Persian … so Ismael interpreted" | 2 · gurbulak | — | two linked bubbles |
| L6 | Pointing at the pots | "peered into the twenty or so pots … and pointed" | 2 · into-the-snow | — | pointing hand over pot |
| L7 | Talking with hands | "talked with their hands over tea" | 3 · taslicay | 4·erzurum ("gestured that they couldn't help") | two open hands |
| L8 | Some Persian | "One villager spoke some Persian" | 3 · taslicay | 3·broken-axle, 3·karakose (hotel keepers) | bubble with Persian script |
| L9 | Turkish numbers, bir–on | "learning the Turkish numbers" | 3 · taslicay | — | tally card "1 bir". Expands into a 1–10 counting card |
| L10 | Fritz's word list | "making a word list" | 3 · taslicay | — | notebook page |
| L11 | "Prosit Neujahr, Fritz" | Strauss's New Year's greeting | 3 · eleskirt | — | raised tea glass, "1940" |
| L12 | A little German | "One of the officers … spoke a little German" | 3 · turkali | 4·erzurum (the officer), 5·istanbul-to-pythion (the railway official) | bubble "ja" |
| L13 | "Doctor" | "villagers crowded the 'Doctor'" | 3 · tahir-crossing | — | pocketknife |
| L14 | The guestbook | "asked them to sign a guestbook first" | 3 · tahir-crossing | — | open book with pen |
| L15 | "Thanks be to Allah…" | "…and his colleagues from the other religions!" | 3 · delal | — | small house with "!" |
| L16 | "Istanbul welcomes you!" | the poster at the station | 5 · istanbul-to-pythion | — | poster |
| L17 | "The holy land" | his name for America as they neared it | 6 · the-atlantic | — | horizon with skyline |

Optional: "Galata", the handwritten correction to the typescript's "Pera" (5 · haydarpasa-to-galata). This one is about the typescript, not the spoken journey, so it may not belong here.

---

## 3. Money (9)

| # | Badge | Card text | First seen | Later mentions | Icon idea |
|---|---|---|---|---|---|
| M1 | Kran | "charged them 8 kran" | 1 · qazvin | 2·tabriz-to-khoy ("two kran"), 2·khoy ("three kran") | silver coin |
| M2 | Toman | "130 toman for a ride to Trabzon" | 2 · tabriz | 2·bazargan, 3·karakose | 10-rial (= 1 toman) note |
| M3 | Shahi | "they added ten shahi" | 2 · tabriz-to-khoy | — | small copper coin |
| M4 | The Iraqi banknote | "sold Fritz an Iraqi banknote for ten toman" | 2 · bazargan | — | banknote with "?" denomination |
| M5 | The border swap | ⚠ note only: 14 toman → 7 lira | 2 · bazargan | — | two notes and arrows |
| M6 | Turkish lira | "9 lira" | 3 · karakose | 4·erzurum (boots, "4.50 lira"), 5·istanbul-deadline | 1-lira note |
| M7 | The 25-lira fine | "a 25-lira fine … waived" | 5 · istanbul-deadline | — | gavel and note, struck through |
| M8 | Drachma | "Out of Greek money" | 5 · piraeus | — | drachma note |
| M9 | U.S. dollars | "paid the porters and the motorboat in dollars" | 5 · piraeus | — | dollar note |

The currency converter stays as one shared widget at the top of the Money section, always usable. Opening a currency badge (kran, toman, shahi, lira, drachma, dollars) sets the converter to that currency. The border swap badge sets it to 14 toman → lira, using the swap rate the converter already has (`TOMAN_PER_LIRA_BAZARGAN`). The converter needs an optional `initialCurrency` / `initialAmount` prop for this.

---

## 4. Stamps: border crossings (8)

The stamps are illustrations, not reproductions of anything in Fritz's passport. The section intro should say so. Gürbulak is the one place the letter says something went into their passports: customs entered their money, silver and collection there.

| # | Stamp | Date | Collected at | Card text |
|---|---|---|---|---|
| S1 | Iran: exit, Bazargan | Dec 23, 1939 | 2 · bazargan | Iranian customs, the director, the bags closed |
| S2 | Turkey: entry, Gürbulak | Dec 23, 1939 | 2 · border-crossing | "Customs listed their money, silver, and collection in their passports" |
| S3 | Turkey: exit visa and expulsion order, Istanbul | Jan 19, 1940 | 5 · istanbul-deadline | "exit visas—together with an expulsion order" |
| S4 | Greece: entry, Pythion | Jan 20, 1940 | 5 · pythion | customs seal the trunks |
| S5 | Greece: exit, Piraeus | Jan 22, 1940 | 5 · piraeus | "Fritz handled the formalities" |
| S6 | Italy: entry, Brindisi | Jan 23, 1940 | 5 · piraeus-to-brindisi | "passport and baggage checks" |
| S7 | Gibraltar: British control | Jan 26, 1940 | 6 · gibraltar | "British authorities came aboard" |
| S8 | United States: arrival, New York | Feb 1, 1940 | 6 · new-york | the skyline, the manifest |

S2, S4, S6, S7 and S8 use the cards' existing `borderEvent` banners; S2 and S6 sit on the crossing legs (Bazargan → Gürbulak, Piraeus → Brindisi), where those banners already were. S1, S3 and S5 got new `kind: 'exit'` banners. Each banner names its stamp in `borderEvent.stamp`.

---

## 5. Kit & Pastimes (19)

This section takes in five one-off notes (Sixty-Six, Skat, wool socks, impression trays, *Wandlungen der Liebe*). Their text becomes the badge info, and their buttons come off the cards.

| # | Badge | First seen |
|---|---|---|
| K1 | The radio set | 1 · qazvin |
| K2 | Fritz's postage stamps | 1 · mianeh-to-tabriz |
| K3 | The cinema | 1 · tabriz |
| K4 | Patterned wool socks | 2 · khoy (local note) |
| K5 | The photo albums | 2 · bazargan |
| K6 | Sixty-Six | 3 · kizildize (shared note) |
| K7 | Mountain boots | 3 · night-drive |
| K8 | Strauss's ski cap and two left gloves | 3 · broken-axle |
| K9 | Backgammon | 3 · karakose |
| K10 | The gramophone | 3 · turkali |
| K11 | Strauss's pocketknife | 3 · tahir-crossing |
| K12 | The multi-tool | 3 · tahir-crossing |
| K13 | Dental impression trays | 4 · erzurum (local note) |
| K14 | Galoshes | 4 · erzurum-to-landslide |
| K15 | Poker | 4 · erzincan-to-cetinkaya |
| K16 | Gerd's knitted gloves | 4 · cetinkaya-to-sivas |
| K17 | *Wandlungen der Liebe* | 4 · eskisehir-to-haydarpasa (local note) |
| K18 | The Turkish bath | 5 · istanbul |
| K19 | Skat | 6 · naples-to-gibraltar (local note) |

---

## Totals

| Section | Badges | Silhouette slots per chapter (1–6) |
|---|---|---|
| Food & Drink | 36 | 5 · 12 · 6 · 11 · 1 · 1 |
| Languages | 5 | 1 · 3 · 1 · 0 · 0 · 0 |
| Money | 9 | 1 · 4 · 1 · 0 · 3 · 0 |
| Stamps | 8 | 0 · 2 · 0 · 0 · 4 · 2 |
| Kit & Pastimes | 19 | 3 · 2 · 7 · 5 · 1 · 1 |
| **Total** | **77** | |

## Card text changes needed (⚠)

The four ⚠ items keep full passport entries. Each needs a phrase in card text so it has an inline link and a step that collects it:

- **2 · khoy-to-maku:** name the supper. One phrase covers F12–F14, e.g. "…took them to supper: bread torn and rolled around cheese, yogurt or mutton-fat porridge 'like a giant cigarette.'" with [[p03-s16]][[p03-s17]].
- **2 · bazargan:** add the 14-toman-for-7-lira swap after the Iraqi note [[p04-s16]].

## Implementation notes

- **Inline token:** extend `src/story/Paragraph.tsx` alongside `[[pNN-sNN]]` citations with something like `{{food:doogh|doogh}}`. The token gives the badge id and the visible text.
- **Data:** one record per badge: `id`, `section`, `label`, `subtitle?` (Fritz's word), `first: { chapter, step }`, `paragraphs` (with citations), `icon`. The four Field Notes lose their per-step `fieldNoteRefs`. Their opening paragraphs become each section's intro in the passport.
- **Rendering:** add a `{ mode: 'passport'; section; badge?; page? }` view to `DrawerView` in `src/story/LetterDrawer.tsx`. In that mode the same `<dialog>` gets a `booklet` class: centered, `min(960px, 100% - 2rem)` wide, with a dimmed backdrop over the map and story. The other modes keep the right-side panel. The always-visible passport button and the inline icons both call `openDrawer({ mode: 'passport', … })`. Collecting while the booklet is closed only updates the button's counter and shows a brief notification.
- **Left page:** the section title, intro and progress. Selecting a badge replaces the intro with that badge's info: paragraphs with citations, plus any figure moved over from the old Field Note (samovar, lavash, doogh, banknotes). The left page scrolls on its own. In Money, the currency converter sits below the info. A currency badge sets the converter to its currency; the border swap sets it to 14 toman.
- **Right page:** the slot grid, 4 columns, up to 20 slots a page. Longer sections turn pages with corner arrows: Food has 2 pages, Kit has 1. Kit has 19 badges, so it fits one 20-slot page. Ribbons on the outer edge switch sections.
- **Citations from a badge:** a citation can't open a second dialog over the booklet. Instead the dialog changes from booklet to letter panel, with `returnTo` set to the passport view (section, badge, page). Closing the letter goes back to the booklet at the same badge, as field-note citations already do.
- **Phones (< 640 px):** one page at a time, full screen. The ribbons become a row of tabs at the top. The slot page shows first; tapping a badge turns to its info page, and Back returns to the slots.
- **What goes away:** the Food & Drink, Languages, Money and Borders & Route notes, plus the five Kit notes, stop being card buttons. Their content moves into passport section intros and badge info. The drawer gains a mode, and the story cards lose most of their Field Note buttons.
- **Fixed slot order:** sorted by first appearance, so slots fill left to right as the reader travels.
