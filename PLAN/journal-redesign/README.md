# Journal redesign

Feedback round 2, items 1 and 2: the journal felt clunky, and the 2-column grid of white boxes in entries like Buses had to go. This folder holds the critique, the four prototype rounds that led to the design, and the final screenshots.

**Status: built.** The final design is the default, with no flags. The prototype flags (`?jd`, `rib`, `cover`, `m`, `lab`) and `src/journal/journal-variants.css` are gone. The round screenshots below show prototypes, so their flags no longer work.

## Final design

| Field Notes | Buses |
|---|---|
| ![](final/desktop-field-notes.webp) | ![](final/desktop-buses.webp) |
| **Money** | **Skat** |
| ![](final/desktop-money.webp) | ![](final/desktop-skat.webp) |
| **Passport** | |
| ![](final/desktop-passport.webp) | |

| | Buses | Money | Passport |
|---|---|---|---|
| 390 px | ![](final/phone-390-buses.webp) | ![](final/phone-390-money.webp) | ![](final/phone-390-passport.webp) |
| 360 px | ![](final/phone-360-buses.webp) | ![](final/phone-360-money.webp) | ![](final/phone-360-passport.webp) |

* **A leather-bound book.** The cover is grained leather, CSS only: an inline SVG noise filter plus gradients, no image files. It has rubbed lighter corners, a blind-stamped rule inset around the edge, and a deep shadow on the dimmed page. The paper shows a page block (stacked page edges) and a gutter shadow toward the spine. The dialog's own box is transparent, and `.overlay-inner::before` paints the cover.
* **Equal pages.** The two pages are exactly the same width (`1fr 1fr`; it used to be `1.15fr 1fr`), and the gutter sits on the cover's centre line. Measured with [`measure-pages.cjs`](measure-pages.cjs): 568 / 568 px at 1440, 544 / 544 at 1180, 466 / 466 at 1024.
* **Ribbons hang below the book.** One ribbon per section comes out from under the paper, crosses the cover's bottom edge and hangs over the dimmed page. They are oxblood linen with a gilt stitch down each side; the open section's ribbon is cream and hangs longest. Unread dots are gilt (red on the cream ribbon). The ribbon labels pass WCAG AA, at about 6:1 or better.
* **The open space closes the journal.** The ribbon row's own box is the space under the cover. It is marked `data-overlay-backdrop`, and `OverlayFrame` closes on a click there as it does on the backdrop. Ribbons, the cover and the pages don't close it. Escape, focus return and keyboard order are unchanged: the ribbons still come first after the close button.
* **No white boxes.** Entry items (Buses, Trains, Skat, Sixty-Six) have run-in heads after a small `* * *` break, in the page's own measure. Badges are drawn on the paper in a thin ring, with no card; the open one gets a red ring, and an unread dot sits on the ring's shoulder. The converter's priced items read across as a menu line. The phone "Introduction" link is a ruled line, not a box. The redundant "Journal" kicker and the entry's section kicker are gone; the open ribbon names the section.
* **Phones.** The sheet keeps 14 px of leather on each side (12 px below 375 px wide) and still ends above the screen's foot, so the ribbons hang out of it. All seven fit across with no scrolling. Each has an icon, drawn like the badges, and a short word: Notes, Travel, Food, Speech, Money, Games, Passport. The full names stay in the accessible names ("Languages, 5 of 5 found"). The unread dot sits on the icon's shoulder. Below 375 px wide every short label drops one size together. Ribbons are at least 44 px wide and tall.
* **Motion.** Ribbons lengthen on hover over 0.18 s. Page turns are unchanged. With `prefers-reduced-motion` everything is instant.

Screenshots: [`shoot-final.mjs`](shoot-final.mjs). Every entry is collected, and skat, poker, tahir-mountains, cocoa and german are unread.

## Round 1: critique and three directions

The before screenshots are 1440×900 (desktop) and 390×844 (phone). Every entry is collected, and four are left unread so the dots show. [`shoot.mjs`](shoot.mjs) took them, along with the round 1 prototypes, which used `?jd=a|b|c` before the `#`.

### What makes it feel clunky

Desktop, as it is now:

| Field Notes | Buses |
|---|---|
| ![](before/desktop-1-notes-contents.webp) | ![](before/desktop-4b-buses-scrolled.webp) |
| **Getting There grid** | **Passport** |
| ![](before/desktop-3-transport-grid.webp) | ![](before/desktop-7-passport.webp) |

1. **The ribbons crowd the book.** Seven ribbons run the full height of the right edge, almost touching each other, and they butt straight against the paper. The cover shows 18 px on the left and none on the right, so the book looks pushed against the frame. The labels are vertical (head-tilt reading), and the counts and unread dots squeeze in beside them. This is the "no space between the sections and the border" the feedback noticed.
2. **It reads as web boxes, not paper.** Item boxes (Buses, Trains, Skat, Sixty-Six), badge slots, the converter's priced items and, on phones, the "Introduction" button are all white bordered rectangles. On a cream page they look like UI cards stuck to the paper. In the 2-column item grid the boxes take whatever height their text needs, so the columns are ragged (Buses: one tall, one short, then one alone). Each box has a narrow measure of about 30 characters, which makes the text hard to read.
3. **Too many small red labels.** Before the reader reaches any text, the left page has the red kicker "JOURNAL", the title, the red "5 OF 5 FOUND", and on the right the red "CONTENTS" or "BADGES". Every one of them is the same 12 px typewriter in red capitals, so none of them leads.
4. **Unbalanced density.** The left page holds a wall of text (Skat, Buses, Money with its converter) while the right page is mostly empty below a short list or grid, with "Fritz's letter →" alone at the foot. Nothing marks the pages as pages: there are no running heads or folios and no margins beyond the padding, so it looks like two scrolling panels with a shadow between them.
5. **Page turns.** A new section slides the whole spread 14 px sideways, which reads as a panel swap rather than a turn. A new entry just fades the left page. Both are fine, but with nothing else to say "book" they add little. (With reduced motion every turn is a short fade, which is correct.)
6. **Phones.** The 3 × 3 tab grid (with Passport alone on the last row) takes about 180 px, over a fifth of the screen, before any content. Below it there's no book cue at all, just a cream page.

Phone, as it is now:

| Contents | Field Note | Buses | Money | Passport |
|---|---|---|---|---|
| ![](before/phone-1-notes-contents.webp) | ![](before/phone-2-fieldnote.webp) | ![](before/phone-4-buses.webp) | ![](before/phone-5b-money-intro.webp) | ![](before/phone-7-passport.webp) |

Common to all three directions:

* **The book gets air.** The cover shows evenly on every side, and the sections move to an edge where they don't press against the paper.
* **No white boxes.** Entry items become ruled text in the page's own measure. Badges sit on the paper in a thin ring, with no card behind them, and the open one gets a red ring. The converter's priced items become a single-column price list with dotted leaders. The converter itself stays a panel, since it is a tool, but a lighter one.
* **Fewer red labels.** The redundant "JOURNAL" kicker goes.

### A · Index tabs on top

Section tabs sit like file-folder index tabs along the top edge of the book. They share the row of the "Back to the map" button, so they cost no height. The open tab is paper-coloured and joins its page. Inactive tabs are dark cover cloth. Labels read horizontally, with the count beside them. Entry items become a **ruled, numbered list**: a hairline between items, a small red ring with the item's number hanging in the margin, a bold typewriter head and full-width text. On phones the tabs become one row of index tabs that scrolls sideways, about 40 px instead of 180 px.

| Buses | Getting There grid | Money |
|---|---|---|
| ![](a/desktop-4b-buses-scrolled.webp) | ![](a/desktop-3-transport-grid.webp) | ![](a/desktop-5-money.webp) |
| **Skat** | **Passport** | **Field Notes** |
| ![](a/desktop-6-games-skat.webp) | ![](a/desktop-7-passport.webp) | ![](a/desktop-1-notes-contents.webp) |

| Contents | Buses | Buses (scrolled) | Money | Passport |
|---|---|---|---|---|
| ![](a/phone-1-notes-contents.webp) | ![](a/phone-4-buses.webp) | ![](a/phone-4b-buses-scrolled.webp) | ![](a/phone-5b-money-intro.webp) | ![](a/phone-7-passport.webp) |

*Tradeoff:* the most familiar and the most legible. Seven tabs just fit one row at 1180 px; at about 1024 px wide they would need smaller type or a shorter label ("Food" instead of "Food & Drink").

### B · Field-journal page grid

The pages are laid out like a printed field journal: wider outer margins, a faint red margin rule on the left page, a **running head** on each page ("JOURNAL · GETTING THERE", "BADGES · 13 OF 13 FOUND", which replaces the small red labels) and a **folio** (page number) at the foot. The sections become a **thumb index cut into the fore-edge**: paper-coloured tabs that are part of the page block, not red ribbons on the cover. The page edges show as a stack, and the open section's tab matches the page. Entry items use **side-heads**: the item's label (I., II., III.) sits in a margin column, and the text runs in the main measure beside it, with a dotted rule between items. On phones the sections become a single line of running index text across the top of the sheet (open one underlined), and the side-heads stack above their text.

| Buses | Getting There grid | Money |
|---|---|---|
| ![](b/desktop-4b-buses-scrolled.webp) | ![](b/desktop-3-transport-grid.webp) | ![](b/desktop-5-money.webp) |
| **Skat** | **Passport** | **Field Notes** |
| ![](b/desktop-6-games-skat.webp) | ![](b/desktop-7-passport.webp) | ![](b/desktop-1-notes-contents.webp) |

| Contents | Buses | Buses (scrolled) | Money | Passport |
|---|---|---|---|---|
| ![](b/phone-1-notes-contents.webp) | ![](b/phone-4-buses.webp) | ![](b/phone-4b-buses-scrolled.webp) | ![](b/phone-5b-money-intro.webp) | ![](b/phone-7-passport.webp) |

*Tradeoff:* the most "book" of the three and the calmest, but the thumb-index labels are still vertical, and the folios are decorative (the journal has no real page numbers; the prototype derives them from the section and entry).

### C · Bookmark ribbons below, run-in facts

The sections are silk bookmark ribbons that **hang out of the bottom of the book**, each its own muted colour with a forked tail. The open section's ribbon hangs longest. Labels read horizontally. The paper has even cover margins on three sides. Entry items become **run-in heads**, like a diarist's notes: a small `* * *` break, then "**The night bus to Khoy** — Out of Tabriz they rode…" as continuous paragraphs. That is the most compact option and has no grid at all. The converter's priced items read across as one line of a menu card. On phones the ribbons become a bar along the bottom of the sheet, within reach of the thumb, which leaves the whole top of the screen for the page.

| Buses | Getting There grid | Money |
|---|---|---|
| ![](c/desktop-4b-buses-scrolled.webp) | ![](c/desktop-3-transport-grid.webp) | ![](c/desktop-5-money.webp) |
| **Skat** | **Passport** | **Field Notes** |
| ![](c/desktop-6-games-skat.webp) | ![](c/desktop-7-passport.webp) | ![](c/desktop-1-notes-contents.webp) |

| Contents | Buses | Buses (scrolled) | Money | Passport |
|---|---|---|---|---|
| ![](c/phone-1-notes-contents.webp) | ![](c/phone-4-buses.webp) | ![](c/phone-4b-buses-scrolled.webp) | ![](c/phone-5b-money-intro.webp) | ![](c/phone-7-passport.webp) |

*Tradeoff:* the most playful, and the run-in heads suit short items well, but long items (Skat's rules) lose the at-a-glance structure a separate head gives. The colours introduce a palette the site doesn't otherwise use; it could be all oxblood shades instead.

### Mixing

The parts are independent: tabs/ribbons (A top, B fore-edge, C bottom), page furniture (B's running heads and folios), and item style (A numbered list, B side-heads, C run-in). For example, A's top tabs with B's running heads and side-heads would work.

All the other screenshots, the same pages for each option, are in `before/`, `a/`, `b/` and `c/`.

## Round 2: direction C, ribbon palettes and covers

The user picked C but found the rainbow ribbons off theme. This round keeps C's layout and adds three changes:

* **The ribbons hang outside the book.** The dialog's own box is transparent now, and the cover is painted by `.overlay-inner::before`, which stops `--hang` (76 px; 60 px on phones) short of the dialog's foot. The ribbons come out from under the paper, cross the cover's bottom edge and fall over the dimmed page below. The open section's ribbon hangs longest.
* **Three palettes.**
* **Two cover treatments.**

Flags: `?jd=c&rib=1|2|5&cover=cloth|leather` (a `cover` flag on its own uses palette 1). [`shoot-round2.mjs`](shoot-round2.mjs) regenerates the shots.

Prototype caveat: a click on the open space below the cover doesn't close the dialog yet. The final build would handle that.

### Ribbon palettes (cloth cover)

| | Desktop, Buses spread | Phone |
|---|---|---|
| **1 · All one red.** Oxblood silk (`#6e1f1f`, a shade lighter than the cover) with a soft sheen; the open ribbon turns accent red. Paper-coloured labels and unread dots. | ![](round-2/rib1-cloth-desktop-buses.webp) | ![](round-2/rib1-cloth-phone-buses.webp) |
| **2 · Cream linen.** `#e3dac7` with a fine weave and dark ink labels; the open ribbon turns accent red with light text. Red unread dots. | ![](round-2/rib2-cloth-desktop-buses.webp) | ![](round-2/rib2-cloth-phone-buses.webp) |
| **5 · Red with a gilt edge.** Oxblood with a thin gilt stitch line (`#c9a24e`) down each side; the open ribbon is cream with the same gilt and red label. Gold unread dots. | ![](round-2/rib5-cloth-desktop-buses.webp) | ![](round-2/rib5-cloth-phone-buses.webp) |

The label text passes WCAG AA in every state, about 6:1 or better (the counts included; e.g. 1 open: `#f6efe1` on `#a11d1d`; 2: `#57493f` on `#e3dac7`; 5 open: `#6b4f1d` on `#efe5cf`).

**My pick: 5.** It stays in the site's red, and the gilt makes the ribbons read as bookbinding rather than UI. The cream open ribbon marks the current section more clearly than a brighter red does, and it echoes the paper it comes out of.

### Covers (palette 5)

Both covers also give the paper a visible **page block** (stacked page edges under the spread) and a deeper **gutter shadow**. Both use only CSS gradients and one inline SVG noise filter, with no image files, and add no motion.

| | Cloth (restrained) | Leather (richer) |
|---|---|---|
| | Book-cloth weave on oxblood, a slight bevel (light top edge, dark bottom), a soft shadow on the backdrop. | Grained, darker leather with rubbed lighter corners, a vignette, a blind-stamped rule inset around the edge, and a deeper shadow. The page block also shows at the sides. |
| Buses | ![](round-2/cover-cloth-desktop-buses.webp) | ![](round-2/cover-leather-desktop-buses.webp) |
| Money | ![](round-2/cover-cloth-desktop-money.webp) | ![](round-2/cover-leather-desktop-money.webp) |
| Passport | ![](round-2/cover-cloth-desktop-passport.webp) | ![](round-2/cover-leather-desktop-passport.webp) |
| Phone | ![](round-2/cover-cloth-phone-buses.webp) | ![](round-2/cover-leather-phone-buses.webp) |

## Round 3: leather cover with linen gilt ribbons

The user picked the **leather** cover, and for the ribbons **palette 5's colours with palette 2's linen texture**. Flags: `?jd=c&rib=6&cover=leather`. The phone ribbons are unchanged and on hold while their discoverability is discussed.

* **Ribbon 6:** oxblood ribbons with a gilt stitch line down each side and a woven linen texture, matte, without the silk sheen. The open one is cream linen with the gilt and a red label. Label contrast is the same as palette 5 (AA, about 6:1 or better).
* **Equal pages:** the left page was wider because the base spread was set to `grid-template-columns: 1.15fr 1fr`. That was a deliberate 15% extra for the reading page, and it showed. Round 3 uses `1fr 1fr`. The page-edge stack and the gutter shadows are box-shadows and add no width. Measured with Playwright ([`measure-pages.cjs`](measure-pages.cjs), reduced motion so no turn is mid-slide), on Getting There, Money and Passport:

| Viewport | Left page | Right page | Gutter x | Cover centre x |
|---|---|---|---|---|
| 1440 | 568.00 | 568.00 | 712.50 | 712.50 |
| 1180 | 544.00 | 544.00 | 582.50 | 582.50 |
| 1024 | 466.00 | 466.00 | 504.50 | 504.50 |

  The current site, for comparison, at 1440: left 602.27, right 523.72, gutter at 743.77 against a cover centre of 712.50.

| Buses | Money |
|---|---|
| ![](round-3/leather-rib6-desktop-buses.webp) | ![](round-3/leather-rib6-desktop-money.webp) |
| **Passport** | **Phone (ribbons on hold)** |
| ![](round-3/leather-rib6-desktop-passport.webp) | ![](round-3/leather-rib6-phone-buses.webp) |

(Fix after the first round-3 push: the equal-pages rule had also applied on phones and put both pages side by side there. It is now desktop only (`width > 640px`), and `round-3/leather-rib6-phone-buses.webp` has been retaken.)

### Phone navigation (`&m=1…5`)

These are mock-ups of how to make the sections easier to discover on a phone than the sideways-scrolling ribbons. They all use the leather cover and rib 6: `?jd=c&rib=6&cover=leather&m=1`, and so on. Screenshots are the Buses entry at 390×844 ([`shoot-mobile.mjs`](shoot-mobile.mjs)).

| 1 · All seven fit | 2 · Two staggered rows | 3 · Scroll hint | 4 · Sections ribbon (closed) | 4 · (open) | 5 · Thumb index |
|---|---|---|---|---|---|
| ![](round-3/mobile/m1-buses.webp) | ![](round-3/mobile/m2-buses.webp) | ![](round-3/mobile/m3-buses.webp) | ![](round-3/mobile/m4-buses.webp) | ![](round-3/mobile/m4-buses-open.webp) | ![](round-3/mobile/m5-buses.webp) |

1. **All seven fit, with icons.** Seven narrower ribbons (about 49 px wide, 66 px hanging; the open one 78 px), each with an icon and a short label: Notes, Travel, Food, Languages, Money, Games, Passport. Nothing scrolls. The full name and count are still there for screen readers. "LANGUAGES" is the tightest fit, at 8 px type.
2. **Two staggered rows.** Full labels and counts. Notes, Food, Money and Passport hang short in front; Getting There, Languages and Games hang longer from behind them, in the gaps, so reading left to right still follows section order. It costs about 40 px more height under the book than option 1.
3. **Visible scroll hint.** The same scrolling row as before, but the ribbon cut off at the right edge fades out, a cream chevron sits on it, and on first open the row nudges left and back once (1.2 s; none with `prefers-reduced-motion`, which is why the screenshot is still). The chevron doesn't yet hide at the end of the row.
4. **One ribbon that opens the rest.** A single cream "Sections · Getting There ▾" ribbon hangs below the book. Tapping it opens a contents card of all seven sections (icon, name, count, unread dot, the current one marked), set on the book's paper above the ribbon. Choosing one closes it. This is the tidiest look, but it hides the other sections behind a tap, and the card isn't yet modal (no Esc or outside tap to close).
5. **Thumb index (my alternative).** Like a dictionary's thumb index, small linen tabs with icons stick out of the page's outer edge, down the right-hand side. All seven are always in view, at your thumb, and nothing hangs below the book, so the page gets the full height back. The page is about 42 px narrower, and the tabs are 36 × 54 px (42 px wide when open), just under the 44 px guideline.

**My pick: 1.** It keeps the ribbons hanging out of the book like the desktop, shows every section at once without a tap or a scroll, and the icons match the badges' drawing style. 5 is the strongest non-ribbon option.

All five show the dimmed story through the gap below the sheet. With the ribbons hanging there the space can look busy; the final version could darken it further on phones.

## Round 4: phone option 1, refined

The user picked phone option 1 (all seven ribbons fit, with icons and short labels), with three changes. Flags: `?jd=c&rib=6&cover=leather&m=1&lab=a|b|c|d|e`. Screenshots are the Buses entry at 390 and 360 px wide, at 2× ([`shoot-round4.mjs`](shoot-round4.mjs), which also measures every label against its ribbon).

1. **The Languages label.** Five candidates:
   - (a) "Lang."
   - (b) "Words"
   - (c) "Tongues"
   - (d) "Languages", with *every* label set one step smaller and tighter (7 px; 6.2 px below 375 px wide)
   - (e) "Speech", my suggestion: a plain six-letter word, about the size of "Travel" and "Games"

   At 360 px, "Passport" overflowed too, in every variant. So below 375 px all labels drop one size (8 → 7 px), the same for every ribbon. With that, nothing overflows at either width. The script prints label width against space; the tightest are "Passport" 31/36 px and (d) "Languages" 31/36 px at 360. (d)'s 6.2 px type is very small, which is its cost.
2. **The unread dot** now sits on the icon's top-right shoulder, like a notification badge, clear of the gilt stitching. Languages is left unread in these shots to show it.
3. **More leather around the page:** the cover shows 14 px each side (12 px below 375 px wide), with the "Back to the map" row as the top margin (about 38 px). The text measure stays about 330 px at 390 (about 300 px at 360).

All labels, both widths (top five rows 390 px, bottom five 360 px):

![](round-4/ribbon-bars-all.webp)

| | (a) Lang. | (b) Words | (c) Tongues | (d) Languages, all smaller | (e) Speech |
|---|---|---|---|---|---|
| 390 | ![](round-4/lab-a-390.webp) | ![](round-4/lab-b-390.webp) | ![](round-4/lab-c-390.webp) | ![](round-4/lab-d-390.webp) | ![](round-4/lab-e-390.webp) |
| 360 | ![](round-4/lab-a-360.webp) | ![](round-4/lab-b-360.webp) | ![](round-4/lab-c-360.webp) | ![](round-4/lab-d-360.webp) | ![](round-4/lab-e-360.webp) |

**My pick: (e) "Speech"** or (b) "Words". Both are whole words at the shared size. "Lang." is the only abbreviation among the labels, "Tongues" sounds archaic, and (d) shrinks every label to save one.
