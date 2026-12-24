# Adding a chapter

Chapter 3 is the first consumer of the production story components. Build the other chapters in parallel by touching only your numbered directory and its assets:

| Chapter | Directory | Narrative and media brief |
| --- | --- | --- |
| 1 · Departure from Tehran | `src/chapters/01/` | `PLAN/chapters/01-*.md`, `PLAN/media/chapter-01.md` |
| 2 · The Persian Frontier | `src/chapters/02/` | `PLAN/chapters/02-*.md`, `PLAN/media/chapter-02.md` |
| 4 · Through Earthquake Ruins | `src/chapters/04/` | `PLAN/chapters/04-*.md`, `PLAN/media/chapter-04.md` |
| 5 · The Race to Naples | `src/chapters/05/` | `PLAN/chapters/05-*.md`, `PLAN/media/chapter-05.md` |
| 6 · The Atlantic Crossing | `src/chapters/06/` | `PLAN/chapters/06-*.md`, `PLAN/media/chapter-06.md` |

1. Use [Chapter 3](src/chapters/03/chapter.ts) and the [shared model](src/story/model.ts) as examples. Add `chapter.ts` with a default export ending in `satisfies Chapter`. Use the numeric chapter ID (e.g. `4` in `04`). Discovery is automatic; do not change the registry or app. The chapter menu lists available chapters and automatically adds Previous/Next between consecutive IDs. The root opens the lowest available chapter until there is a dedicated landing page.
2. Define chapter-local waypoint IDs and `coordinates: [longitude, latitude]` from [the route plan](PLAN/route.md). The route plan is only a source: the site draws its maps, the cover route and all distances from these chapter waypoints, so change the route on the site by editing them. Set `approximate: true` where the evidence is uncertain. A stop references one waypoint (`at`); a leg lists ordered waypoint IDs (`path`) including endpoints and any meaningful mid-route points. For an out-and-back the last ID can repeat a waypoint, as in Chapter 3's failed crossing. Keep approximate waypoints separate from any exact modern location. Use the same coordinate for a shared boundary stop in two chapters, but keep both chapters' data independent.
   Give the chapter a `quote`: one line of Fritz’s, word for word in quotation marks with its citation (start or end it with … if you cut the sentence), set in the typewriter face on the intro card above a short `dek`. Above it the card shows the same line in Fritz’s German, as strips cut from the scan (`quoteScan`): add the phrases to [`scripts/cut-quotes.py`](scripts/cut-quotes.py), run it, and list the files and sizes it prints. Change the two together. Keep the chapter’s first card short.
3. Use durable, lowercase, hyphenated step IDs: `#/chapter/4/erzurum` resolves only if the step is named `erzurum`. Leg `transport.label` is the human wording; `transport.modes` is the ordered list of icon types. The icons describe the sequence, not exact vehicle change coordinates. Add `context` below the narrative as needed. Copy is plain text with inline `[[p08-s28]]` citations (and `{{entry-id|text}}` journal mentions; see [The journal](#the-journal)), using the stable IDs from [the letter data](src/letter/pages/). Cite only IDs tied to the stated claim. Adjacent citations with nothing between them (`…the trip.[[p02-s11]][[p02-s18]]`) render as one link ("p. 2", or "pp. 14–15" across pages) that opens the letter with every cited sentence highlighted together; put a space between them only if they should stay separate links. The letter dialog resolves the scan and German/English automatically; no per-chapter letter copies are needed. Pages 18–19 are missing.
4. Give every step a `time` on its header line, beside `date`: when the step begins, as local wall-clock time `'YYYY-MM-DDTHH:MM'` (a stop's arrival, a leg's departure). `date` stays the text readers see; `time` drives the journey counters in the date ticker (time since leaving Tehran on Dec 19, 1939 at 5 p.m., when the first leg begins; cards before it read zero, and the route distance so far, in miles or kilometres). A stop's counters are as of its arrival; a leg's are as of its end, so a leg shows the next step's time and the distance including the leg. Take it from the letter, the step's `date`/`detail` or [the route plan](PLAN/route.md). Where only the day or part of the day is known, estimate (for example noon for a bare day, 19:00 for "evening") and add `timeApprox: true`; the ticker then shows `~` on counts under a week. Times use no time zone: the counters follow the local calendar. They must never run backwards, across chapters too, so a stop that shares a place and moment with the leg before it may repeat its time. The journey ends at the first stop after the last leg (New York); later cards still need a `time` (the date their card is anchored to) but the ticker holds the journey's totals there, on the finale card too. `npm run validate:chapters` rejects a missing or malformed time and one earlier than the step before it.
5. Prefer one suitable image per card. Store it with your chapter, import the file as a URL (as in Chapter 3), and supply alt text, caption, creator, source page, license and rights link. Mark modern photos as `modern: true` and distinguish illustrative images from archival evidence. Verify the rights at the original source. Leave the card text-only if no rights-cleared image fits; don't hotlink images or use root-relative asset paths.
6. Optional map water palette, steady presentation, and journey finale:
   - Set `water: 'marmara'` on a step to shift the map sea and graticule to a restrained Marmara blue (with a modest transition that respects `prefers-reduced-motion`; steps without `water` use the default parchment sea).
   - Set `steady: true` on a stop or leg for a static map presentation: the camera snaps on entry, stops omit the pulse ring, and legs draw a static active trace without the moving transport marker (the leg still joins completed traces afterward).
   - Set `finale: true` on the final chapter object (Chapter 6). When there is no next chapter, the chapter footer renders **“Restart the Journey ↺”** (navigating to the first available chapter) and **“Read the Full Letter”** (opening the shared letter dialog in page-by-page full-letter mode with surviving scans, German + English text, and the missing pp. 18–19 marker).

## The journal

The reader's journal is a booklet that opens in the same dialog as the letter. It has seven sections, defined once in [`src/journal/sections.ts`](src/journal/sections.ts) (order, ribbon label, the short word and icon its ribbon shows on phones, intro text, layout and any section widget):

| Section | `section` | Right page | Each entry needs |
| --- | --- | --- | --- |
| Field Notes | `'notes'` | contents list | no `icon`, no `stamp`; inline mentions show a shared note glyph |
| Getting There, Food & Drink, Languages, Money, Games | `'transport'`, `'food'`, `'languages'`, `'money'`, `'games'` | badge grid, 4 a row, 20 a page | an `icon` |
| Passport | `'stamps'` | stamp grid styled as passport pages | `stamp` art, no `icon` |

Getting There holds every vehicle the letter describes (the hired car, buses, the Chevrolet and Ford trucks, horse sleds, the horses, trains, the Orient Express, the Bosphorus ferry, the Piraeus motorboat and Corinth tug) and the three ships (Città di Bari, Egitto, Conte di Savoia). Games holds the games Fritz and Strauss played (Sixty-Six, playing cards, backgammon, poker, Skat). The Passport section keeps the internal id `'stamps'`; only its label and title say Passport.

Every item is one type, `JournalEntry` in [`src/journal/model.ts`](src/journal/model.ts): an `id`, a `section`, a `title`, non-empty `paragraphs`, and optionally a `subtitle` (Fritz's own word, e.g. `“Dukh”`), ordered `items` (each a `label` and non-empty `paragraphs`), one `figure` plus `additionalFigures`, a `thumbPosition` when the square thumbnail in previews and recaps should keep another part of the figure than the middle (`'top'`), a `widget` (see below), and `sources` (a list of `{ label, url }` linking the outside sources behind the text; they open in a new tab). Every Field Note that draws on anything beyond the letter lists its sources. Set `timeline: true` and give each item a `date` to draw the items as a dated vertical timeline instead of numbered boxes. Paragraphs use the same rich text as cards: `[[p08-s28]]` citations and `{{id|text}}` mentions. Use the same figure attribution and rights fields as for story cards; journal figures are not part of the cover gallery. Keep the essential story on the card even when the journal is closed.

### Where an entry lives

Every entry, whichever section it's in and however many chapters point at it, is its own folder: `src/journal/entries/<id>/entry.ts`, a default export ending in `satisfies JournalEntry`, with its images in the same folder. The folder name must equal the `id`. Discovery is automatic.

Entry IDs are lowercase and hyphenated, and unique across the whole journal (the folder names guarantee it), so anything that points at an entry uses its plain id.

### How cards point at entries

Every entry must be pointed at from at least one card, or it could never be collected. There are two ways, both plain data in `chapter.ts`:

1. **Inline mentions** in card text: `{{doogh|doogh}}` or `{{lavash|“hand towels.”}}`, written `{{entry-id|visible text}}`. They render in the "Accent + icon" style: the words in bold accent, followed by the entry's badge at text size. Field Notes have no badge, so their mentions all end in the same small note glyph (a page with a folded corner), drawn like a badge. They look the same whether or not the reader has collected the entry. Hovering one on a card with a mouse, or tapping it on a phone, shows a small preview beside it (the entry's picture, title and first paragraph, cut to four lines), with “Read more in the journal”; clicking it with a mouse goes straight to the journal. The first paragraph should therefore work as an opening on its own. Mentions are the only way to link badges and Field Notes. For a badge, wrap the word in Fritz's text: `{{doogh|doogh}}`. For a Field Note, wrap the words where the card's text comes to the note's topic: `…as {{erzincan-relief|the earthquake}} had left it`, `…which Fritz calls the {{tahir-mountains|Tahir Mountains}}`. If no phrase fits, add a short, accurate clause that introduces the topic, never a "see the field note" line. Link a note from the first card where it comes up; later cards may mention it again where it matters. Mentions also work inside journal paragraphs (a Games badge can mention another), where they are plain words until the target is collected. Mentions sit happily beside citations: `…a dish of {{pilaf|pilaf}}.[[p03-s20]]`.
2. **`borderEvent.stamp`** for stamps. Stamps are never linked by a mention alone. A step where the travelers meet a frontier formality carries `borderEvent: { kind, title, detail, stamp }`. `kind` is `'exit'`, `'crossing'`, `'control-stop'` or `'arrival'` and sets the banner's label (`'exit'` is for leaving a country without crossing into the next on the same card, as at Bazargan, Istanbul and Piraeus). `stamp` names a Passport entry. The banner is drawn as a visa slip, with the formality on the left and that stamp inked on the right, pressed over the slip's edge: a faint dashed outline until the reader collects the stamp, then the stamp itself, which lands with a short press if it is collected while the card is on screen. The whole slip is the stamp's link. Like the rest of the card it shows no unread dot; those are only in the journal. Stamps appear on cards only on their slip, never on the card's corner. Every stamp must be named by a banner, and should be collected by it: don't put a stamp's first mention on an earlier card, where it would have no slip to land on.

### The chapter recap

Each chapter but the last ends with a recap, worked out in [`src/journal/recap.ts`](src/journal/recap.ts): how many entries the reader found in the chapter and up to three they haven't opened (featured ones first, then pictured ones, then the longest). Each shows its picture (or its badge or stamp, when it has none) and title. A preview doesn't count as opening an entry.

A chapter can choose what the recap offers first with `features: ['entry-id', …]`, beside its `steps`. Each entry must be first linked in that chapter and have a `figure`. Entries aren't put forward on the cards themselves.

### Collecting and order

Readers **collect** entries as they read: an entry is added when the first card that points at it (by mention or banner) becomes the active card. Steps skipped with the chapter menu or a deep link aren't collected; selecting a mention or a slip always shows its entry and collects it quietly. Until then the entry's slot shows only a silhouette (or, for a Field Note, grey bars in place of its title) and its chapter. Choosing one, or a mention of one inside another entry, opens it after a spoiler warning (`SpoilerWarning.tsx`) that the reader accepts only once (`bhwf.journal.spoilers.v1`); that doesn't collect it. Nothing is declared per entry: `buildJournalIndex` in [`src/journal/order.ts`](src/journal/order.ts) walks the chapters in order and works out where each entry is first seen, which step collects it, and its slot order. Moving the first mention moves both. Nothing pops up when an entry is collected: it arrives **unread**, with a dot on its badge, stamp or contents line, on its section's ribbon and on the header's Journal button, until the reader opens it in the journal. Progress is kept only in the reader's browser (`localStorage`: the collected ids under `bhwf.journal.v1`, the opened ones under `bhwf.journal.read.v1`) and never in the URL; the story reads fully with nothing collected. A reader whose journal predates unread markers has everything already collected counted as read.

To start collecting from scratch while testing, run `bhwfResetJournal()` in the browser's devtools console (it works on the deployed site too). It clears `bhwf.journal.v1`, `bhwf.journal.read.v1` and `bhwf.journal.spoilers.v1` and reloads the page; `bhwfResetJournal({ place: true })` also clears the reader's saved place (`bhwf.place.v1`), so the "welcome back" offer doesn't appear. On a chapter page, the card on screen is collected again right after the reload, so reset from the cover for a truly empty journal. It lives in [`src/devtools.ts`](src/devtools.ts).

### Badge icons and stamp art

- **Icons** (`icon: { paths, label? }`) are path data on a **24 × 24 grid**, stroke only: no fills, no colors, no stroke widths. [`Badge.tsx`](src/journal/Badge.tsx) owns the stroke (1.6, round caps and joins) and the `.badge` styles own the colors and the collected, silhouette and selected states, so every badge draws alike. Keep shapes inside roughly 3–21 so the round caps aren't clipped, and keep them simple enough to read at 1.2 em inline. `label` is optional short text drawn under the icon (`'oui'`, `'TL'`, `'kran'`); when you use it, leave the bottom quarter of the grid free.
- **Stamps** (`stamp: { country, place, date, ink, shape, mark? }`) hold only words, ink and outline. `shape` is `'round'`, `'oval'` or `'rect'`; `ink` is a dark `#rrggbb` so the text stays legible on the sage page; `mark` is an optional word such as `'EXIT'` or `'ENTRY'`. [`Stamp.tsx`](src/journal/Stamp.tsx) does the layout, type size, tilt and ink texture.

### Widgets

An entry can carry an interactive `widget`: a React component kept in the entry's own folder (with any data and CSS it needs), rendered after the entry's paragraphs and passed the `entry` (see the Turkish counting card in `src/journal/entries/turkish/`). A *section* can also have a widget that stays on its left page under the intro or the open entry: Money's currency converter (`src/journal/money/`). A Money badge presets it with `converter: { currency, amount? }`.

A Getting There entry lists the legs that transport carried the travelers on, as `travelled: ['chapter/step', …]`; the entry then states the distance along them, measured from the chapter waypoints like the journey counter and shown in the reader's miles or kilometres. Editing a route updates it automatically. Legs that change transport partway (`modes` with more than one kind) have no marked changeover, so those entries give a range.

### What validation enforces

`npm run validate:chapters` (the journal half is [`scripts/journal.mjs`](scripts/journal.mjs)) fails when:

- an id isn't a lowercase slug, or is used twice anywhere in the journal, or a folder name doesn't match its entry's `id`
- `section` is unknown; a badge entry has no `icon` (or an empty `label`); a Field Note has an `icon` or `stamp`; a stamp has an `icon`, or its art lacks a country, place or date, has an ink that isn't `#rrggbb`, an unknown shape or an empty `mark`; a non-stamp has stamp art
- the title, a paragraph, a subtitle, an item label or a figure's attribution is empty, or `widget` isn't a component
- `converter` is set outside Money, names an unknown currency or a negative amount
- a citation doesn't resolve, a mention names an unknown entry or has no visible text, or a stray `[[`, `]]`, `{{` or `}}` is left after tokenizing
- a step has no `time`, a `time` that isn't `YYYY-MM-DDTHH:MM`, one earlier than the step before it (in journey order), or a `timeApprox` that isn't a boolean
- a step still has `journalRefs` (it no longer exists; mention the entry inline instead), a `borderEvent` has an unknown `kind`, no title or detail, or a `stamp` that isn't a Passport (`'stamps'`) entry
- a chapter's `features` names an entry not first linked in that chapter, one with no figure or one already featured, or the finale has `features`
- an entry (a Field Note included) is never mentioned in card text, or a stamp is never named by a `borderEvent.stamp` (a mention alone doesn't count)

`npm test` also checks the real chapters against the journal: every entry is pointed at by some card, every reference names an entry, every stamp is named by a banner, and every entry has exactly one collecting step. It doesn't mind which of the two ways links an entry.

## Checking your work

Use the repository's Node version (Node 24 here):

```sh
npm ci
npm run validate:chapters
npm test
npm run lint
npx tsc -b
npm run build
npm run preview
```

In preview, open `http://localhost:4173/before-he-was-fred/#/chapter/N/step-id` directly, then test a citation and its scan, an inline mention (a badge and a Field Note), a border banner, and the mobile layout (at phone width the journal shows one page at a time). The deployment base is `/before-he-was-fred/`. [Visual design](PLAN/visual-design.md) and [design document](PLAN/design_doc.md) are the references; `PLAN/prototype` stays separate.

## Scan calibration (separate from chapter contributions)

Scans and sentence data come directly from `src/letter/scans/` and `src/letter/pages/` (German transcriptions in `src/letter/de/`). The letter dialog does not draw highlights without measured scan geometry. Page 8 is calibrated against the original 750 × 1000 JPEG, including manually measured row anchors `[line, left, centerY, charPitch, skewPerColumn]` and a split at the shifted second portion of row 15. All values are in scan pixels, with zero-based line and column indexes. The renderer interpolates between the measured anchors. A simple straight scan can use just `left`, `top`, `linePitch`, `charPitch`, `width` and `height`; optional `lineBoxes` override individual rows. Measure and inspect against the original before adding any calibration.

All sentences on existing pages **1–7, 9–17 and 20** still need scan calibration. For Chapter 3 specifically the affected cited IDs are:

| Page | Uncalibrated sentences cited in Chapter 3 |
| --- | --- |
| 1 | `p01-s01`, `p01-s02` |
| 5 | `p05-s04`, `p05-s09`, `p05-s12`, `p05-s14`, `p05-s16`, `p05-s17`, `p05-s18`, `p05-s19`, `p05-s25`, `p05-s33`, `p05-s41`, `p05-s49` |
| 6 | `p06-s02`, `p06-s03`, `p06-s06`, `p06-s12`, `p06-s16`, `p06-s17`, `p06-s32`, `p06-s38` |
| 7 | `p07-s04`, `p07-s05`, `p07-s11`, `p07-s13`, `p07-s16`, `p07-s18`, `p07-s22`, `p07-s23`, `p07-s24`, `p07-s25`, `p07-s43` |
| 9 | `p09-s02`, `p09-s05`, `p09-s11`, `p09-s23`, `p09-s30`, `p09-s34`, `p09-s49`, `p09-s51`, `p09-s52` |
| 10 | `p10-s07`, `p10-s14`, `p10-s16`, `p10-s24`, `p10-s30` |
