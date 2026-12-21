# Journal: architecture

> **Status:** built in six PRs (#42–#46 and step 6, "Polish"). The sections below are the plan as written, with **As built** notes where the code differs; [What was built](#what-was-built-deviations-from-the-plan) at the end collects them. For contributing, [`CONTRIBUTING-chapters.md`](../CONTRIBUTING-chapters.md) is the current reference.

The journal is the reader's own record of the trip. It's an open booklet with ribbon tabs for six sections: **Field Notes**, **Food & Drink**, **Languages**, **Money**, **Kit & Pastimes**, and **Stamps** (styled as passport pages). Entries fill in as the reader scrolls past the cards where they first appear. Item-level content is in [`passport-inventory.md`](passport-inventory.md).

**The letter stays separate.** It's Fritz's document and the journal is the reader's, so they have separate content. They share one presentation, though: both open as a **centered dialog over a dimmed page**, and the right-side panel goes away. Readers learn one behavior, with the same close button, Esc, backdrop click, phone full-screen sheet and back path.

| | Letter | Journal |
|---|---|---|
| Whose | Fritz's (the source) | the reader's (collected and explained) |
| Opened by | citations, "Read the Full Letter", the journal's "Fritz's letter" link | the Journal button, inline mentions, card "Field Note" buttons |
| Inside the shared frame | one wide page: scan on top, German and English side by side | two-page spread with section ribbons |

This changes `visual-design.md` §6, which says the map and story stay visible beside the letter panel. They now sit dimmed behind it. That doc gets updated in migration step 1.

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

**As built:** `StampArt` also has an optional `mark` (`'EXIT'`, `'ENTRY'`…), and Money badges carry `converter?: { currency, amount? }` to preset the converter. `widget` exists on entries (the Turkish counting card) *and* on sections (`JournalSection.widget`, Money's converter, which stays on the left page under the intro or the open entry).

The section list itself (order, ribbon label, intro text, and whether it shows a grid of icons or a contents list) is one constant in `src/journal/sections.ts`. That keeps the per-section look in a single place.

`FieldNoteEntry` becomes `JournalEntry` with `section: 'notes'`. `FieldNoteBody` becomes `EntryBody`, and it renders every section's entries.

## 2. Where entries live

Entries follow the current Field Notes discovery pattern, so contributors already know it:

```
src/journal/
  model.ts  sections.ts  index.ts          // types, section table, discovery
  entries/<id>/entry.ts                     // journey-wide entries, images alongside
  progress.ts                               // collected-set store (§5)
  Journal.tsx  EntryBody.tsx  Badge.tsx  Stamp.tsx
```

- **Journey-wide entries:** `src/journal/entries/<id>/entry.ts`, discovered with `import.meta.glob`, the folder name equal to the `id`. Every badge and stamp, and today's shared Field Notes, live here. The currency converter moves with Money into `src/journal/entries/money/` (or wherever the Money section intro lives; see §4).
- **Chapter-only Field Notes:** stay in `chapter.ts` as `journalEntries` (renamed from `fieldNoteEntries`). This keeps the rule that chapters can be written in parallel, touching only their own folder.
- **As built:** the converter lives in `src/journal/money/` (component, CSS and `currency.ts`) and is the Money section's widget, not an entry.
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

**As built:** `tokenize` and `mentionedIds` live in `src/story/model.ts` (beside the citation types), not in the journal's `model.ts`. `Paragraph` only renders tokens. The validator and the index (below) use the same tokenizer, so the three can't disagree about what a paragraph mentions.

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

**As built:** `buildJournalIndex` lives in `src/journal/order.ts` (with `stepReferences` and `stepJournalEntries`); `src/journal/index.ts` does discovery and exports the merged `journalEntries` and the built `journalIndex`.

Moving a mention between cards therefore moves where the badge is collected and its slot, with nothing else to update. Validation fails if an entry is never referenced, since it could never be collected.

Each section intro is plain data in `sections.ts`. The Money section's intro carries the converter widget. A currency badge opens with `initial={{ currency }}` passed to the converter, and the border swap passes 14 toman.

## 5. Progress: one small store

`src/journal/progress.ts` is a store built on `useSyncExternalStore`, like `preferences.ts`:

- **Storage:** a set of collected ids in `localStorage` under a versioned key (`bhwf.journal.v1`). It parses tolerantly: unknown ids are dropped and bad JSON resets to empty. It syncs across tabs through the `storage` event.
- **Feedback round 1:** the notice and the reset control are gone. Collected entries are unread until opened: `useUnread()`, `markRead(id)` (the journal calls it whenever it shows an entry), stored under `bhwf.journal.read.v1`; when that key has never been written, everything already collected counts as read. `resetJournal()` stays on the store for the tests only.
- **API (before round 1):** `useCollected()`, `collect(ids)`, `useRecentlyCollected()` (for the notice), `resetJournal()`. Two small additions from step 2: `collect(ids, { announce: false })` collects quietly (a card's Field Note button, so the notice doesn't pop up behind the dialog), and `dismissRecent()` lets the notice clear the batch it showed. `createProgressStore(known, storage)` is exported so the store is unit-tested with a fake or throwing storage.
- **Trigger:** `ChapterShell` already computes the active step. One effect calls `collect(index.collectsAt.get(`${chapter.id}/${step.id}`))` whenever it changes. Steps the reader skips with the chapter menu or a deep link aren't collected. Steps passed by scrolling are.
- **Field Notes collect too.** A note appears in the contents once its card has been passed. Earlier ones show as blank lines marked "Ch. 4". The card button always opens the note, collected or not, and opening it also collects it.

Progress is never put in the URL, and the story is fully readable with nothing collected.

## 6. Two overlays, one coordinator

At most one overlay is open at a time. `ChapterShell` holds a single state for this, replacing `drawerView`:

```ts
// src/story/overlay.ts (pure, unit-tested)
type JournalView = { section: SectionId; entryId?: string; page?: number }
// As built, also: pane?: 'intro' (the phone's intro page) and
// resume?: { scroll: { left; right; spread }; citationIndex? } (see below)
type LetterView = { mode: 'citation'; sentenceId: SentenceId } | { mode: 'full'; key: string }
type Overlay =
  | { kind: 'letter'; view: LetterView; returnTo?: JournalView }
  | { kind: 'journal'; view: JournalView }
  | null
```

- A citation inside the journal hands off to the letter: `{ kind: 'letter', view, returnTo: currentJournalView }`. "← Back to the journal" restores the same section, entry and page. This is today's field-note `returnTo` behavior, moved one level up.
- **As built:** the hand-off saves `resume` in `returnTo`: the scroll of both pages and of the spread (phones scroll the spread, not the pages) and which citation was used. Back restores all of it and focuses that citation, or the "Fritz's letter" link when the trip started there. The same applies to the journal's "Fritz's letter" link, and the phone's intro page (`pane: 'intro'`) comes back too.
- **`LetterDrawer` becomes `Letter`.** It loses its field-note mode, so it's only the letter again, and it moves from the side panel into the shared frame.
- **One frame for both.** An `OverlayFrame` component owns the `<dialog>`: `showModal`/`close`, Esc, backdrop clicks, focus return, the top action row (close, plus "← Back to the journal" when there's a `returnTo`), size, and the phone full-screen sheet. It's pulled out of the current `LetterDrawer` code. `Letter` and `Journal` only render what goes inside it.
- **The journal links to the letter.** A "Fritz's letter" link in the journal opens the full letter with `returnTo` set to the journal, so Back returns to the same journal page.
- Both overlays are `lazy()`-loaded, as the letter is now. The icon path data and the entry content load with the journal, not the story.

## 7. Components

| Component | Responsibility |
|---|---|
| `OverlayFrame` | the shared `<dialog>`: open and close, Esc, backdrop, focus, action row, size, phone sheet |
| `Letter` | the citation view and the full-letter reader, inside the frame (today's `LetterDrawer` content) |
| `Journal` | booklet frame, ribbons, page turns; one page at a time below 640 px. **As built** it also renders both pages itself (left: section intro or the selected entry's `EntryBody`, plus any section widget; right: contents list, badge grid or stamp grid, at most 20 slots a page); there is no separate `SectionPages` |
| `turn.ts` | **As built:** pure `journalPane` / `journalTurn` (which page shows on a phone, and what a view change animates) and `playTurn` (Web Animations; a fade with reduced motion) |
| `JournalReset` | **As built:** "Reset journal…" at the foot of the contents page, with a confirm step |
| `EntryBody` | today's `FieldNoteBody`, generalized: subtitle, paragraphs, items, figures, widget |
| `Badge` / `Stamp` | one SVG renderer each, with three states: collected, silhouette, selected. All icon styling (24 grid, stroke weight, colors) lives here, not in the data |
| `Mention` | the inline "Accent + icon" link in cards |
| `JournalButton` | top bar button with the counter. It also shows on the cover page, but only once something has been collected |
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

1. **Restructure.** Add `JournalEntry` and move `src/fieldNotes/*` to `src/journal/entries/*`. Rename `fieldNoteEntries`/`fieldNoteRefs`. Add the tokenizer, the overlay coordinator and `OverlayFrame`. Move the letter into the centered frame and strip its field-note mode. Add `Journal` with only the Field Notes section, everything visible, plus the "Fritz's letter" link. Add an always-visible "Read Fritz's letter" link to the cover page that opens the full letter in the same dialog. Update `visual-design.md` §6. Also trim Roadside Villages to a single `journalRefs` entry on its first card (Ch. 1 · taserkand), dropping the other 21.
2. **Progress.** Add the store, collect on scroll, the top bar button, the notice, and contents lines that fill in.
3. **Food & Drink.** Add the mention tokens and `Mention`. Split the Food note into 36 entries, add the card text for the porridge, yogurt and "giant cigarette", and draw the Food icons. Retire the Food note.
4. **Languages, Money, Kit.** Same pattern, plus the converter's initial props and the Bazargan swap text. Kit takes in Sixty-Six, Skat, the wool socks, the impression trays and *Wandlungen der Liebe*.
5. **Stamps.** Add the `borderEvent` additions and `kind: 'exit'`, the stamp art, and passport styling for the section. Retire Borders & Route.
6. **Polish.** Phone single-page layout, page-turn motion with reduced-motion fallbacks, reset in the journal, and `CONTRIBUTING-chapters.md` updated to cover mentions, refs and where entries live.

## What was built (deviations from the plan)

- **Steps 1–5 as planned, with these differences:** the tokenizer sits in `src/story/model.ts` and the index builder in `src/journal/order.ts` (§3, §4). The converter is the Money *section's* widget in `src/journal/money/`, preset by a badge's `converter` field (§1, §2). `StampArt` gained `mark`. Badge-section silhouettes show the icon greyed with the chapter; Field Notes show blank ruled lines. `collect` gained `{ announce: false }` and the store gained `dismissRecent()` (§5). `JournalView` gained `resume` and, in step 6, `pane` (§6). `Journal` renders both pages itself (§7).
- **Phone layout (step 6):** below 640 px one page shows at a time. The *contents* page (the grid or list, with the section name) comes first and has an "Introduction" button ("Introduction and converter" in Money) so the intro and converter are always reachable, even with nothing collected. A reading page (the intro or an entry) has "← Badges" / "← Contents" / "← Stamps" back to the contents. The ribbons become a 3 × 2 grid of tabs so all six stay visible. The spread is the one scroller. (Feedback round 2 replaced the tabs: all seven ribbons now hang below the sheet with an icon and a short word each; see [`journal-redesign/`](journal-redesign/README.md).)
- **Page turns (step 6):** a new section slides the spread in from the side of its ribbon; a new grid page swings the grid in from the spine; on phones, moving between contents and a reading page slides that page; on wider screens a new entry fades the left page. 280 ms (180 ms for the fade), like the dialog. With `prefers-reduced-motion` each is a 160 ms opacity fade with no movement. They run on the Web Animations API, so nothing remounts.
- **Desktop fit (step 6):** stamp slots are sized to the frame's height so all eight fit at 1440 × 900, and any page that still scrolls fades its bottom edge (`data-more`) so a cut-off row reads as "more below".
- **Reset (step 6):** "Reset journal…" sits at the foot of the contents page, quiet until used. It asks first ("Keep my journal" has focus; Esc backs out without closing the journal), then calls `resetJournal()`, returns to the section's contents and announces the result in a status line. It's hidden when nothing is collected. On the cover the Journal button stays for the visit once shown, so focus has somewhere to return after a reset.
- **Accessibility (step 6):** grids are labelled lists ("Badges, page 2 of 2"), collected slots name their chapter for screen readers, the pager's page number is a polite live region, phone page switches move focus to the new page's title (or back to the slot that was open), and the right page's heading includes the section name. Tab order follows the DOM: close, ribbons, left page, right page.

## Settled questions

- **Cover page:** the Journal button shows there once at least one entry is collected. It's hidden for first-time visitors.
- **The letter from the cover page:** the cover always links to the full letter ("Read Fritz's letter"), opening it in the shared dialog. This doesn't depend on journal progress, and it lands in step 1.
- **The full letter:** the journal links to it ("Fritz's letter"), in addition to the finale's "Read the Full Letter".
- **Roadside Villages:** linked only from the first card where it comes up. That saves 21 card links, and it happens in step 1.
- **Letter presentation:** a centered dialog in the same frame as the journal, not a side panel.
- **Field Notes are linked inline (round 2):** `journalRefs` and the card's "Field Note · …" buttons are gone. A Field Note is linked like every other entry, by an inline `{{id|text}}` mention where the card's text comes to its topic, and the mention ends in a shared note glyph because notes have no badge. Stamps stay linked only by `borderEvent.stamp`.
