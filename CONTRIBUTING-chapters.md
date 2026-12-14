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
2. Define chapter-local waypoint IDs and `coordinates: [longitude, latitude]` from [the route plan](PLAN/route.md). Set `approximate: true` where the evidence is uncertain. A stop references one waypoint (`at`); a leg lists ordered waypoint IDs (`path`) including endpoints and any meaningful mid-route points. For an out-and-back the last ID can repeat a waypoint, as in Chapter 3's failed crossing. Keep approximate waypoints separate from any exact modern location. Use the same coordinate for a shared boundary stop in two chapters, but keep both chapters' data independent.
3. Use durable, lowercase, hyphenated step IDs: `#/chapter/4/erzurum` resolves only if the step is named `erzurum`. Leg `transport.label` is the human wording; `transport.modes` is the ordered list of icon types. The icons describe the sequence, not exact vehicle change coordinates. Add `context` below the narrative as needed. Copy is plain text with inline `[[p08-s28]]` citations, using the stable IDs from [the letter data](PLAN/letter/pages/). Cite only IDs tied to the stated claim. The letter dialog resolves the scan and German/English automatically; no per-chapter letter copies are needed. Pages 18–19 are missing.
4. Prefer one suitable image per card. Store it with your chapter, import the file as a URL (as in Chapter 3), and supply alt text, caption, creator, source page, license and rights link. Mark modern photos as `modern: true` and distinguish illustrative images from archival evidence. Verify the rights at the original source. Leave the card text-only if no rights-cleared image fits; don't hotlink images or use root-relative asset paths.
5. Optional map water palette, steady presentation, and journey finale:
   - Set `water: 'marmara'` on a step to shift the map sea and graticule to a restrained Marmara blue (with a modest transition that respects `prefers-reduced-motion`; steps without `water` use the default parchment sea).
   - Set `steady: true` on a stop or leg for a static map presentation: the camera snaps on entry, stops omit the pulse ring, and legs draw a static active trace without the moving transport marker (the leg still joins completed traces afterward).
   - Set `finale: true` on the final chapter object (Chapter 6). When there is no next chapter, the chapter footer renders **“Restart the Journey ↺”** (navigating to the first available chapter) and **“Read the Full Letter”** (opening the shared letter dialog in page-by-page full-letter mode with surviving scans, German + English text, and the missing pp. 18–19 marker).

Optional Field Notes are **journal entries** (`JournalEntry` in [`src/journal/model.ts`](src/journal/model.ts)) with `section: 'notes'`. They appear in the reader's journal, a booklet that opens in the same dialog as the letter. Decide where an entry lives:

- **Only this chapter uses it:** define it in the chapter's own `journalEntries` array.
- **More than one chapter uses it, or it covers the whole journey** (food, languages, stamps, distance): create `src/journal/entries/<id>/entry.ts` with a default export ending in `satisfies JournalEntry`, and keep its images in that folder. The directory name must match the `id`. Discovery is automatic. If a chapter-local entry starts being needed elsewhere, move it here.

Entry IDs are lowercase, hyphenated and **unique across the whole journal** (journey-wide and every chapter's `journalEntries`), so a step points at an entry by its plain id: `journalRefs: ['erzincan-relief', 'food-and-drink']`, in reading order, without repeats. Each ref renders as a "Field Note · <title>" button on the card that opens the journal at that entry. Every entry must be referenced by at least one step; the journal's contents list orders entries by the first card that references them, so moving a ref moves the entry. Link an entry from the first card where it comes up rather than from every card that touches the topic.

Readers **collect** entries as they read: an entry is added to their journal when the first card that references it becomes the active card (scrolling past it, or opening its Field Note button). Until then its contents line is blank apart from its chapter. Nothing is declared per entry; `buildJournalIndex` in [`src/journal/order.ts`](src/journal/order.ts) works out where each entry is first seen, so moving the first reference moves where it's collected. Progress is kept only in the reader's browser (`localStorage`, key `bhwf.journal.v1`) and never in the URL; the story reads fully with nothing collected.

Each entry has an `id`, `section: 'notes'`, a `title`, non-empty `paragraphs`, and optionally a `subtitle`, ordered `items` (each with a `label` and non-empty `paragraphs`) and one `figure` (plus `additionalFigures`). Field Notes never set `icon` or `stamp`; those belong to later journal sections. Use the same plain-text citation syntax and figure attribution and rights fields as for story cards. Journal figures are not part of the cover gallery. Keep the essential story on the card even when the journal is closed.

An entry can also carry an interactive `widget`: a React component kept in the entry's own folder (with any data and CSS it needs) and set as `widget: MyComponent`. The journal renders it after the paragraphs and passes it the `entry`; see `src/journal/entries/money-on-the-journey/` for the currency converter.

**Border banners and stamps.** A step where the travelers meet a frontier formality carries `borderEvent: { kind, title, detail, stamp }`. `kind` is `'exit'`, `'crossing'`, `'control-stop'` or `'arrival'` and sets the banner's label. `stamp` names a Stamps entry (`section: 'stamps'`, with `stamp: StampArt` and no `icon`): the whole banner becomes that stamp's link and the card collects it. Every stamp must be named by a banner. `StampArt` holds only the words, ink and outline; `src/journal/Stamp.tsx` draws them.

The Distance entry (`src/journal/entries/distance/`) is measured from every chapter's waypoints and legs when the site loads, so editing a route updates it automatically.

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

In preview, open `http://localhost:4173/before-he-was-fred/#/chapter/N/step-id` directly, then test a citation and its scan, a card's Field Note button, and the mobile layout. The deployment base is `/before-he-was-fred/`. [Visual design](PLAN/visual-design.md) and [design document](PLAN/design_doc.md) are the references; `PLAN/prototype` stays separate.

## Scan calibration (separate from chapter contributions)

Scans and sentence data come directly from `PLAN/images/pages/` and `PLAN/letter/pages/`. The letter dialog does not draw highlights without measured scan geometry. Page 8 is calibrated against the original 750 × 1000 JPEG, including manually measured row anchors `[line, left, centerY, charPitch, skewPerColumn]` and a split at the shifted second portion of row 15. All values are in scan pixels, with zero-based line and column indexes. The renderer interpolates between the measured anchors. A simple straight scan can use just `left`, `top`, `linePitch`, `charPitch`, `width` and `height`; optional `lineBoxes` override individual rows. Measure and inspect against the original before adding any calibration.

All sentences on existing pages **1–7, 9–17 and 20** still need scan calibration. For Chapter 3 specifically the affected cited IDs are:

| Page | Uncalibrated sentences cited in Chapter 3 |
| --- | --- |
| 1 | `p01-s01`, `p01-s02` |
| 5 | `p05-s04`, `p05-s09`, `p05-s12`, `p05-s14`, `p05-s16`, `p05-s17`, `p05-s18`, `p05-s19`, `p05-s25`, `p05-s33`, `p05-s41`, `p05-s49` |
| 6 | `p06-s02`, `p06-s03`, `p06-s06`, `p06-s12`, `p06-s16`, `p06-s17`, `p06-s32`, `p06-s38` |
| 7 | `p07-s04`, `p07-s05`, `p07-s11`, `p07-s13`, `p07-s16`, `p07-s18`, `p07-s22`, `p07-s23`, `p07-s24`, `p07-s25`, `p07-s43` |
| 9 | `p09-s02`, `p09-s05`, `p09-s11`, `p09-s23`, `p09-s30`, `p09-s34`, `p09-s49`, `p09-s51`, `p09-s52` |
| 10 | `p10-s07`, `p10-s14`, `p10-s16`, `p10-s24`, `p10-s30` |
