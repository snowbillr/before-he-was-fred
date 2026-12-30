# Visual Design: Map-Led Scrollytelling, "Archive Typewriter"

This is the chosen look and feel for the site. It replaces the split-view layout and the Merriweather/Inter palette described in earlier versions of `design_doc.md`. Where they disagree, this file wins. `design_doc.md` still owns the content model, data schemas, citation rules and scope.

Reference material:

* **Screenshots:** [`visual-reference/`](visual-reference/) (desktop 1440×900, mobile 390×844).
* **Prototype:** [`prototype/`](prototype/): a throwaway Vite app of Chapter 3 in this design. Run it with `cd PLAN/prototype && npm install && npm run dev`. Use it to see the motion and timing. Do not import from it; reimplement cleanly (see [What not to copy](#9-what-not-to-copy-from-the-prototype)).

| | |
|---|---|
| ![Chapter intro](visual-reference/01-chapter-intro.png) | ![Stop](visual-reference/02-stop.png) |
| ![Leg](visual-reference/03-leg.png) | ![Letter panel](visual-reference/05-letter-panel.png) |

---

## 1. Concept

The map is the stage. A full-viewport orthographic globe sits behind everything and moves with the reader. The story is a column of cards that scroll over the map, one card per step (stop or leg). Each card that reaches the middle of the screen becomes the active step: the globe flies to it, a leg's route line draws itself, and a large date in the corner updates. Citations open the original letter in a centered dialog over the dimmed map, the same frame the reader's journal uses.

Tone: a family archive. Warm paper and dark ink, typewritten headings that echo Fritz's typescript, and one red for the route. The typewriter face does the period work, so the colors stay quiet.

## 2. Page anatomy (one chapter)

Desktop (≥ 1024 px):

1. **Globe:** `position: fixed; inset: 0; z-index: 0`. Fills the viewport.
2. **Top bar** (fixed, transparent, `z-30`): site title left ("BEFORE HE WAS FRED"), chapter position right ("CHAPTER 3 OF 6", muted). Both 12 px typewriter, uppercase, `letter-spacing: 0.2em`.
3. **Progress bar:** a 2 px line along the very top. Track `line`, fill `accent`, width `(activeIndex + 1) / stepCount`, 700 ms transition.
4. **Date ticker** (fixed bottom-right, `z-20`, `pointer-events: none`): the active step's date in the heading face (~48 px, bold, 90% opacity). Below it, 12 px uppercase muted: the transport mode for a leg, the place name for a stop. Below that, 13 px `muted`, tabular figures: the journey counters, time since leaving Tehran (from each step's `time`) and route distance so far (`2½ hrs since Tehran · 87 mi`). The distance is a button (the only part that takes the pointer) that switches miles and kilometres, remembered in `localStorage` (`bhwf.units.v1`). Changing numbers count up over 700 ms, or jump with `prefers-reduced-motion`. A leg's counters are as of its end (the next stop's time and the distance including the leg). Behind the finale veil the date and place fade out and the counters stay, as a small two-line paper label ("TEHRAN TO NEW YORK" / "43 days · 7,448 mi") narrow enough for the margin beside the centred Fred card. Below 1024 px, where the Fred card fills the width, the corner chip hides at the finale and the same totals sit in the flow under the card.
5. **Chapter intro:** a full-height section with one card (`paper` at 85% + backdrop blur, ~36 rem wide, left-aligned with the story column). Kicker "CHAPTER 3" (accent, uppercase, tracked); title (heading face, ~60 px, line-height 1.05); date range (muted); a line of Fritz's own: the German cut from the letter scan as paper strips, a phrase each, pasted slightly crooked, with the English below (body face, italic, 24 px, cited) and a 3 px `accent` bar down the left of both; dek paragraph (16 px, `ink-2`); "SCROLL ↓" hint. The globe shows the chapter overview behind it (see §4).
6. **Step sections:** one per step, each `min-height: 110vh`, card vertically centered, left padding ~4 rem. The globe's focus point is shifted right of center (`offsetX = 0.18 × width`) so the active place is never under the card.
7. **Chapter end:** a centered accent button, "Continue: [Next chapter title] →" (heading face, ~20 px, `paper` text on `accent`).
8. **Letter and journal dialog** (top layer, modal): see §6.
9. **Frost overlay** (`z-40`, Chapter 3 only): see §7.

Mobile (< 1024 px):

* The globe is fixed to the top **45vh** of the screen. Step sections get `padding-top: 45vh` and align their card to the bottom, so cards scroll up over the lower part of the screen and the map stays visible above.
* The date ticker shows only its counters, two short lines in an 82% `paper` chip in the lower right corner of the pinned map (the card has the date). The top bar and progress bar stay.
* Below 640 px the letter and journal dialog is a full-screen sheet.
* See `08-mobile-stop.png` and `09-mobile-letter.png`.

## 3. Step cards

| Element | Style |
|---|---|
| Card | max-width 480 px, padding ~28 px, radius 6 px, 1 px `line` border, `paper` at 92% opacity + `backdrop-filter: blur(4px)`, large soft shadow |
| Inactive card | opacity 0.6 (700 ms transition). Active card is 1.0 |
| Kicker | `STOP · Dec 27–31, 1939` or `ON THE ROAD · Jan 1, 1940 · turned back`: 11 px typewriter, uppercase, tracked 0.2em, `accent` |
| Title | heading face, ~30 px, bold. Stops: the place. Legs: `A → B` (or `A → B → C`) |
| Transport (legs) | `by three horse sleds, on foot`: 14 px, `muted`, right under the title |
| Body | body face, 16 px, line-height 1.75, 16 px between paragraphs |
| Citation | superscript `p. 8`: 11 px typewriter thickened with a thin stroke, `accent`, underline on hover, in a tap area 30 px tall. Opens the letter panel at that sentence ID |
| Media | full card width, `max-height: 360px`, `object-fit: cover`, 2 px radius. Modern photos get a `TODAY` tag (top-left, 10 px uppercase white on 60% black). Caption 13 px `ink-2`; credit line 10 px uppercase `muted` (creator · source · license) |
| Border slip | optional (`borderEvent`), under the title. A "visa slip": cream paper (`#f6efe2`), 1 px faded-red border and a double red margin rule on the left. Left: the formality label (11 px typewriter, uppercase, `accent`), title (19 px typewriter, bold), detail (16 px body) and a dotted-rule line `Passport stamp · <title> →` (12 px typewriter, `accent`; no unread dot, as on the rest of the card). Right: the Passport stamp drawn by `Stamp.tsx` (~132 px; ~92 px and set low on phones), tilted a further −6° and hanging past the slip's right edge, `mix-blend-mode: multiply`. Not yet collected: the stamp's faint dashed silhouette. Collected while on screen: a 420 ms press (scale 1.6 → 1 with a small overshoot), none with `prefers-reduced-motion`. The whole slip is one button that opens the journal at the stamp |
| Context note | optional. Top border `line`, 11 px uppercase `muted` title, 14 px `ink-2` body |

The prototype shows only the first media item per step in its card. Keep cards to one figure; where to show extra media for a step is still open.

## 4. Globe

* `d3-geo` orthographic projection, `world-atlas` 50m land + country borders, rendered as SVG, sized to its container with `ResizeObserver`.
* **Views:**
  * *Active step:* centered on the stop's coordinate, or on the midpoint of a leg's endpoints. The view spans ~2.4° of longitude across the viewport width (`scale = width / (span × π / 180)`).
  * *Chapter overview* (above the first step, behind the intro card): centered on the chapter, ~14° span. Only the chapter's first and last stops are labelled (otherwise labels collide).
  * *Whole journey:* ~150° span, the globe fits the viewport (`scale = min(w, h) / 2.1`), all journey points as small ink dots. This view is not in the trimmed prototype. Use it for the site landing / chapter index.
* **Transitions:** 1100 ms, ease-in-out cubic. The center moves along the great circle (`geoInterpolate`). The span interpolates in log space, so zooming feels even.
* **Layers (bottom → top):**
  1. Sphere fill `sea`.
  2. Graticule (10°), `grat`, 0.6 px.
  3. Land `land`.
  4. Borders `border`, 0.8 px, dashed `3 2`.
  5. Whole-journey route: `muted`, 1.2 px, dotted `2 4`, 70% opacity, always visible as a faint path ahead and behind.
  6. Completed legs in this chapter: `accent`, 2.5 px, 85% opacity (50% in overview).
  7. Active leg: `accent`, 3.5 px, round caps, **draws in** over 1.6 s ease-out (stroke-dashoffset with `pathLength = 1`).
  8. Stops: visited = filled `accent`, r 4; active = r 6 plus a pulsing accent ring (r 5 → 18, fading, 1.8 s loop); not yet reached = `paper` fill. All have a 1.2 px `ink` stroke. Approximate locations (Kızıldize, Türkali, Delal) use a dashed stroke `2 1.5`, and the active label gets " (approx.)".
  9. Labels: typewriter face, 12 px (14 px when active), `ink`, 3 px `paper` halo (`paint-order: stroke`). Only visited and active stops are labelled.
* **Transport icon on the route** (design_doc): not prototyped. Keep it small and in `ink`, so the red route stays the only strong color on the map.

## 5. Scroll mechanics

* The active step comes from an `IntersectionObserver` on each `[data-step]` section, with `rootMargin: '-40% 0px -40% 0px'` (the middle 20% band of the viewport). The chapter intro section is also observed as step -1, so the chapter overview returns when the reader scrolls back up.
* Everything visual is derived from the active index: globe view, drawn legs, card opacity, progress bar, date ticker, frost.
* Deep links (`#/chapter/3/turkali`) should scroll that step's section into the middle band on load.

## 6. Letter dialog (citation viewer)

The letter opens as a **centered dialog over the dimmed page**, in the same frame (`OverlayFrame`) as the journal: a modal `<dialog>`, width `min(920px, 100vw − 48px)`, height `min(900px, 100dvh − 48px)`, `paper` background, `line` border, 4 px radius, large shadow, and a backdrop of `ink` at 55% over the map and story. It fades and rises in (280 ms; no motion with `prefers-reduced-motion`). The letter is one wide page that scrolls on its own: the scan on top, German and English side by side beneath it. Below 640 px the frame becomes a full-screen sheet. The map and story are no longer visible beside it; they sit dimmed behind it. (`05-letter-panel.png` shows the earlier right-side panel and is kept only for the page contents.)

The frame is shared, so the letter and the journal behave the same way: the close button, Esc, a backdrop click, focus returning to the button that opened it, and the phone sheet. Only one of them is open at a time. A citation clicked inside the journal hands the frame to the letter, which then shows "← Back to the journal" beside the close button; it returns to the same section, entry and scroll position. The cover page's "Read Fritz's letter" link and the finale's "Read the Full Letter" open the full-letter reader in the same dialog.

Contents, top to bottom:

1. "✕ Back to the map" ("✕ Close" on the cover; 14 px typewriter, `accent`), plus "← Back to the journal" when the letter was opened from the journal. Esc and a backdrop click close the dialog too.
2. Header row: `LETTER · PAGE 8 · SENTENCE 28/54` (12 px uppercase `muted`) plus small bordered buttons `‹ Prev`, `Next ›`, `Full page`.
3. **Scan:** in a 260 px tall frame (dark backing, slight shadow), zoomed 2.2× and panned so the cited sentence is centered (700 ms ease-out pan when the sentence changes). Highlight rectangles: `highlight` fill, `mix-blend-mode: multiply`, 85% opacity, 2 px radius. "Full page" shows the whole page at 1×, with the highlight still visible.
4. Two columns (one column on narrow screens): **GERMAN (TYPESCRIPT)** in the typewriter face, 15 px, and **ENGLISH** in the body face, 15 px. Each shows the cited sentence highlighted (`highlight` at 55% behind the text, `ink`), with the sentences before and after it dimmed (`muted`, 60% opacity). Clicking a neighboring sentence makes it the current one.

### The journal in the same frame

The journal fills the same dialog, wider (`min(1212px, 100vw − 16px)`, up to 978 px tall): a leather-bound book, open flat, with silk ribbons hanging below it (feedback round 2; see [`journal-redesign/`](journal-redesign/README.md)). The dialog's own box is transparent. `.overlay-inner::before` paints the cover (grained oxblood leather, rubbed corners, a blind-stamped rule and a deep shadow, CSS only) and stops `--journal-hang` (76 px) short of the dialog's foot. One ribbon per section comes out from under the paper, crosses the cover's bottom edge and hangs in that space. They are oxblood linen with a gilt stitch down each side; the open section's ribbon is cream and hangs longest. A click in the open space between the ribbons closes the journal like a backdrop click (`data-overlay-backdrop`). The two pages are exactly the same width, with a page-block edge and a gutter shadow. Left page: the section intro, or the open entry (and Money's converter under either). Right page: a contents list (Field Notes), a 4-column grid of badges drawn in thin rings on the paper (no cards), or a 2-column stamp grid on sage "passport" paper, 20 slots a page. Entry items have run-in heads after a `* * *` break, not boxes. Each page scrolls on its own; one that still has more below fades its bottom edge.

* **Phones (≤ 640 px):** one page at a time in a full-height sheet that keeps 14 px of leather each side (12 px below 375 px) and ends 60 px above the screen's foot. All seven ribbons hang there side by side, each with an icon and a short word (Notes, Travel, Food, Speech, Money, Games, Passport); the full names are in their accessible names. The contents page shows first, with an "Introduction" line (plus "and converter" in Money); a reading page has a back link named for its section ("← Money", "← Field Notes").
* **Page turns:** a new section slides the spread in (14 px, toward its ribbon's side); a new grid page swings in from the spine (a small `rotateY`); a phone page switch slides 28 px (forward into reading, back to the contents); a new entry beside the grid fades the left page. 280 ms, `cubic-bezier(.2, .7, .3, 1)`; the fade is 180 ms. With `prefers-reduced-motion`, every turn is a 160 ms opacity fade with no movement.
* **Unread:** a 7px accent dot (gilt on the red ribbons, red on the open cream one, on the icon's shoulder on phones) on a newly found badge, stamp or contents line, on its section ribbon and beside the header's Journal count, until the entry is opened. Screen readers hear ", unread" / ", n unread". (The "Reset journal…" control was removed in feedback round 1.)

The full-letter reader, missing-pages placeholder (pp. 18–19) and calibration rules are defined in `design_doc.md`. Highlight geometry must come from the real per-page calibration, not the prototype's guessed values.

## 7. Atmosphere effects

* **Frost (Chapter 3):** a fixed full-screen inset vignette, `box-shadow: inset 0 0 160px 50px rgba(222,238,250,.85), inset 0 0 30px 10px rgba(255,255,255,.9)`, fading in over 1.4 s when the active step has `frost: true` (the overnight Ford ride and the failed blizzard crossing) and out when it doesn't. On screens ≤ 640 px use `inset 0 0 50px 14px` / `0 0 12px 4px`, otherwise it washes out the whole screen. See `04-blizzard-frost.png`.
* **Manhattan haze (Chapter 6):** not prototyped. Same idea as frost: a single CSS overlay tied to step flags.
* Respect `prefers-reduced-motion`: jump the globe instead of flying, skip the route draw-in, the pulse and the frost fade. The dialog appears without motion, and journal page turns become a short opacity fade.

## 8. Design tokens

Replace the current `@theme` block in `src/index.css` with these values. The names are suggestions. The prototype uses short names (`paper`, `ink`, `accent`…).

| Token | Value | Use |
|---|---|---|
| `paper` | `#fdfbf7` | page and card background, label halo |
| `card` | `#f4efe6` | secondary surfaces, image placeholder |
| `line` | `#e7dfd3` | borders, progress track |
| `ink` | `#1c1917` | primary text, stop outlines |
| `ink-2` | `#44403c` | secondary text (darker than the old `#57534e` because Old Standard is thin) |
| `muted` | `#78716c` | meta text, dimmed sentences, journey route |
| `accent` | `#991b1b` | route red: route lines, stops, kickers, citations, CTA |
| `accent-2` | `#b45309` | reserved secondary accent (sparingly) |
| `highlight` | `#fde68a` | source highlight on scans (multiply) and sentences (55%) |
| `map-sea` | `#efe8dc` | globe sphere |
| `map-land` | `#e2d6bf` | land |
| `map-border` | `#c9b994` | country borders |
| `map-graticule` | `#e0d6c4` | graticule |

Note `highlight` changes from the old `source-highlight` `#fef3c7` to the prototype's `#fde68a`.

**Typography** (Google Fonts):

| Role | Face | Notes |
|---|---|---|
| Headings, kickers, labels, UI, map labels, German transcription | **Special Elite** | typewriter. One weight; "bold" is synthesized, which is fine for headings. Never use it for long English paragraphs |
| Body (narrative, captions, English translation) | **Old Standard TT** 400/700/italic | period serif. 16 px minimum for body |

Drop Merriweather, Inter and JetBrains Mono.

## 9. What not to copy from the prototype

* `CAL` in `prototype/src/letter.tsx`: highlight calibration guessed by eye, often a line off. Use the measured per-page calibration in the page JSON (`design_doc.md` → Highlight geometry).
* Hard-coded Chapter 3 content in `prototype/src/data.ts`. Real data comes from `src/data/chapters.json`, `route.json`, `media.json`.
* Hot-linked Wikimedia `Special:FilePath` URLs. Use the media pipeline in `design_doc.md` (stored URLs + attribution).
* Absolute fetch/image paths (`/letter/…`, `/pages/…`). The site is served under the GitHub Pages `base` `/before-he-was-fred/`.
* Missing basics: keyboard focus states, Esc to close, an `aria-live` step announcement, alt text, reduced motion. Add them.

## 10. Open items (not covered by the prototype)

* **Chapter navigation:** the prototype only shows "Chapter 3 of 6". Add the chapter index (dropdown with steps) and Prev/Next from `design_doc.md` into the top bar's right side, in the same 12 px uppercase typewriter style.
* **Site landing / journey overview:** use the whole-journey globe view with the six chapters listed as cards.
* **Transport icons** on legs (§4).
* **Full-letter reader and image credits page:** use the same dialog and card styles.
* **"66" explainer card:** a step-card variant with the context-note style.
