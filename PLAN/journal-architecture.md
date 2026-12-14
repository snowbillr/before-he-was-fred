# Journal: architecture

The journal is the reader's own record of the trip. It's an open booklet with ribbon tabs for six sections: **Field Notes**, **Food & Drink**, **Languages**, **Money**, **Kit & Pastimes**, and **Stamps** (styled as passport pages). Entries fill in as the reader scrolls past the cards where they first appear. Item-level content is in [`passport-inventory.md`](passport-inventory.md).

**The letter stays separate.** It's Fritz's document, it's opened constantly from citations, and it keeps the right-side panel. So the site has exactly two kinds of side content:

| | Letter panel | Journal |
|---|---|---|
| Whose | Fritz's (the source) | the reader's (collected and explained) |
| Opened by | citations, "Read the Full Letter" | the Journal button, inline mentions, card "Field Note" buttons, the collect notice |
| Shape | right-side panel, map stays visible | centered two-page spread over a dimmed page (one page at a time on phones) |

## 1. One content type: `JournalEntry`

Today, Field Notes are `FieldNoteEntry`. Badges would be a second type and stamps a third. Instead, every journal item is one type, told apart by `section`:

```ts
// src/journal/model.ts
export type SectionId = 'notes' | 'food' | 'languages' | 'money' | 'kit' | 'stamps'

export interface JournalEntry {
  id: string                      // globally unique slug
  section: SectionId
  title: string                   // Fritz's wording where the card uses it ("Lavash" is the agreed exception)
  subtitle?: string               // e.g. “hand towels”, “Dukh”
  paragraphs: string[]            // same rich text as cards: citations and mentions
  items?: { label: string; paragraphs: string[] }[]
  figure?: Figure
  additionalFigures?: Figure[]
  widget?: ComponentType<{ entry: JournalEntry }>   // e.g. the currency converter
  icon?: BadgeIcon                // required for food, languages, money, kit
  stamp?: StampArt                // required for stamps
}

export interface BadgeIcon { paths: string; label?: string }   // 24×24 grid, stroke only; optional text such as "oui" or "TL"
export interface StampArt { country: string; place: string; date: string; ink: string; shape: 'round' | 'oval' | 'rect' }
```

The section list itself (order, ribbon label, intro text, and whether it shows a grid of icons or a contents list) is one constant in `src/journal/sections.ts`. That keeps the per-section look in a single place.

`FieldNoteEntry` becomes `JournalEntry` with `section: 'notes'`. `FieldNoteBody` becomes `EntryBody`, and it renders every section's entries.

## 2. Where entries live

Entries follow the current Field Notes discovery pattern, so contributors already know it:

```
src/journal/
  model.ts  sections.ts  index.ts          // types, section table, discovery
  entries/<id>/entry.ts                     // journey-wide entries, images alongside
  progress.ts                               // collected-set store (§5)
  Journal.tsx  EntryBody.tsx  Badge.tsx  Stamp.tsx  JournalNotice.tsx
```

- **Journey-wide entries:** `src/journal/entries/<id>/entry.ts`, discovered with `import.meta.glob`, the folder name equal to the `id`. Every badge and stamp, and today's shared Field Notes, live here. The currency converter moves with Money into `src/journal/entries/money/` (or wherever the Money section intro lives; see §4).
- **Chapter-only Field Notes:** stay in `chapter.ts` as `journalEntries` (renamed from `fieldNoteEntries`). This keeps the rule that chapters can be written in parallel, touching only their own folder.
- **IDs are globally unique.** `index.ts` merges both sources, and validation rejects duplicates. That retires the `{ local } | { shared }` ref type: a reference is just an id.

## 3. How cards point at entries

There are two ways, and both are plain data in `chapter.ts`:

1. **Inline mentions** in card text: `{{doogh|doogh}}` or `{{lavash|“hand towels.”}}`, written as `{{entry-id|visible text}}`. They render as the "Accent + icon" link. They can sit beside `[[p03-s10]]` citations in any paragraph, including inside journal entries.
2. **Step-level refs**, for entries that aren't one word in the text:
   - `journalRefs: ['erzincan-relief']`, replacing `fieldNoteRefs`. These render as the existing card buttons, now labelled "Field Note · …", and open the journal at that entry.
   - `borderEvent.stamp: 'iran-exit'`. The existing border-event banner on the card becomes the stamp's link. Bazargan (Iranian exit), Istanbul (exit visa) and Piraeus (formalities) gain a `borderEvent` for this. That's a new `kind: 'exit'`.

Text parsing moves out of `Paragraph.tsx` into a pure tokenizer in `model.ts`:

```ts
type Token = { kind: 'text'; text: string } | { kind: 'cite'; id: SentenceId } | { kind: 'mention'; entryId: string; text: string }
export function tokenize(text: string): Token[]
```

`Paragraph` only renders tokens. The validator and the index (below) use the same tokenizer, so the three can't disagree about what a paragraph mentions.

## 4. Derived, not declared: the journal index

No entry stores where it's first seen. A pure function walks the chapters in order and works it out:

```ts
// src/journal/index.ts
export function buildJournalIndex(chapters: Chapter[], entries: JournalEntry[]): {
  firstSeen: Map<string, { chapter: number; step: string }>   // first mention, ref or stamp
  collectsAt: Map<string, string[]>                           // `${chapter}/${step}` → ids that step collects
  order: Map<SectionId, JournalEntry[]>                       // slot order = order of first appearance
}
```

Moving a mention between cards therefore moves where the badge is collected and its slot, with nothing else to update. Validation fails if an entry is never referenced, since it could never be collected.

Each section intro is plain data in `sections.ts`. The Money section's intro carries the converter widget. A currency badge opens with `initial={{ currency }}` passed to the converter, and the border swap passes 14 toman.

## 5. Progress: one small store

`src/journal/progress.ts` is a store built on `useSyncExternalStore`, like `preferences.ts`:

- **Storage:** a set of collected ids in `localStorage` under a versioned key (`bhwf.journal.v1`). It parses tolerantly: unknown ids are dropped and bad JSON resets to empty. It syncs across tabs through the `storage` event.
- **API:** `useCollected()`, `collect(ids)`, `useRecentlyCollected()` (for the notice), `resetJournal()`.
- **Trigger:** `ChapterShell` already computes the active step. One effect calls `collect(index.collectsAt.get(`${chapter.id}/${step.id}`))` whenever it changes. Steps the reader skips with the chapter menu or a deep link aren't collected. Steps passed by scrolling are.
- **Field Notes collect too.** A note appears in the contents once its card has been passed. Earlier ones show as blank lines marked "Ch. 4". The card button always opens the note, collected or not, and opening it also collects it.

Progress is never put in the URL, and the story is fully readable with nothing collected.

## 6. Two overlays, one coordinator

At most one overlay is open at a time. `ChapterShell` holds a single state for this, replacing `drawerView`:

```ts
// src/story/overlay.ts (pure, unit-tested)
type JournalView = { section: SectionId; entryId?: string; page?: number }
type LetterView = { mode: 'citation'; sentenceId: SentenceId } | { mode: 'full'; key: string }
type Overlay =
  | { kind: 'letter'; view: LetterView; returnTo?: JournalView }
  | { kind: 'journal'; view: JournalView }
  | null
```

- A citation inside the journal hands off to the letter: `{ kind: 'letter', view, returnTo: currentJournalView }`. "← Back to the journal" restores the same section, entry and page. This is today's field-note `returnTo` behavior, moved one level up.
- **`LetterDrawer` loses its field-note mode** and goes back to being only the letter.
- **Dialog plumbing is shared, not duplicated.** A hook, `useModalDialog({ open, onClose, initialFocus, restoreFocus })`, handles `showModal`/`close`, Esc, backdrop clicks and focus return. `LetterDrawer` and `Journal` both use it; it's pulled out of the current `LetterDrawer` code.
- Both overlays are `lazy()`-loaded, as the letter is now. The icon path data and the entry content load with the journal, not the story.

## 7. Components

| Component | Responsibility |
|---|---|
| `Journal` | booklet frame, ribbons, page turns; one page at a time below 640 px |
| `SectionPages` | left page: section intro, or the selected entry's `EntryBody`. Right page: icon grid (badge sections), stamp grid (stamps) or contents list (notes), at most 20 slots a page |
| `EntryBody` | today's `FieldNoteBody`, generalized: subtitle, paragraphs, items, figures, widget |
| `Badge` / `Stamp` | one SVG renderer each, with three states: collected, silhouette, selected. All icon styling (24 grid, stroke weight, colors) lives here, not in the data |
| `Mention` | the inline "Accent + icon" link in cards |
| `JournalButton` | top bar button with the counter |
| `JournalNotice` | the "Added to your journal" notice. It's an `aria-live` region and doesn't steal focus |

## 8. Validation and tests

`scripts/fieldNotes.mjs` becomes `scripts/journal.mjs`. It keeps today's figure and citation checks and adds:

- every id is a unique slug across journey-wide and chapter-local entries
- `section` is known, badge sections have an `icon`, stamps have `stamp`, and notes have neither
- every `{{id|text}}` mention and `journalRefs` / `borderEvent.stamp` reference resolves, and the text is non-empty
- every entry is referenced at least once
- no malformed `{{` or `}}` is left after tokenizing

Unit tests in `story.test.mjs` cover `tokenize`, `buildJournalIndex` (first appearance, slot order, a mention moved to an earlier card), the overlay reducer (citation `returnTo` and closing back to the journal) and the progress store's parsing.

## 9. Migration

Each step leaves the site working and is its own PR.

1. **Restructure with no visible change except the booklet.** Add `JournalEntry` and move `src/fieldNotes/*` to `src/journal/entries/*`. Rename `fieldNoteEntries`/`fieldNoteRefs`. Add the tokenizer, the overlay coordinator and `useModalDialog`. Strip the field-note mode out of `LetterDrawer`. Add `Journal` with only the Field Notes section, everything visible.
2. **Progress.** Add the store, collect on scroll, the top bar button, the notice, and contents lines that fill in.
3. **Food & Drink.** Add the mention tokens and `Mention`. Split the Food note into 36 entries, add the card text for the porridge, yogurt and "giant cigarette", and draw the Food icons. Retire the Food note.
4. **Languages, Money, Kit.** Same pattern, plus the converter's initial props and the Bazargan swap text. Kit takes in Sixty-Six, Skat, the wool socks, the impression trays and *Wandlungen der Liebe*.
5. **Stamps.** Add the `borderEvent` additions and `kind: 'exit'`, the stamp art, and passport styling for the section. Retire Borders & Route.
6. **Polish.** Phone single-page layout, page-turn motion with reduced-motion fallbacks, reset in the journal, and `CONTRIBUTING-chapters.md` updated to cover mentions, refs and where entries live.

## Open questions

- Should the cover page show the Journal button too (read-only, showing progress), or only chapter pages?
- Should "Read the Full Letter" stay the only way into the full letter, or should the journal get a link to it?
- Once Food & Drink, Languages and Money become badges, Roadside Villages is the only remaining note linked from many cards (22). It needs its own trim to the first mention plus the named villages. That's independent of this work.
