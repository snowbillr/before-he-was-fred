# Design Document: Before He Was Fred
## From Tehran to Times Square: The 1939–1940 Journey of Fritz Riesenfeld

**Project Goal:** An editorial documentary web experience on GitHub Pages that lets family members follow Fritz Riesenfeld's overland and sea journey from Tehran to New York City (Dec 19, 1939 – ~Jan 31, 1940), told through his own letter.

**Design Philosophy:** Map-led scrollytelling. A full-screen vector globe sits behind the story, and each chapter is a scrolling sequence of cards for the **stops and the travel legs between them**. The globe flies to each step as it scrolls into view. Typewriter headings on warm paper, curated free-to-use archival media, and a usable layout on phones.

**Look and feel:** [`visual-design.md`](visual-design.md) is the source of truth for layout, globe behavior, the letter panel, colors, fonts and motion, with screenshots in [`visual-reference/`](visual-reference/) and a runnable reference prototype in [`prototype/`](prototype/).

---

## Content Model: Chapters → Steps (Stops & Legs)

The journey has six chapters. Each chapter is an ordered list of **steps**, and each step is either:

* **Stop**: a place where they stayed or paused (Tabriz, Türkali, Istanbul…).
* **Leg**: the travel between two stops (the bus that stopped every 2 km to refill the radiator, the night stuck in the snow, the Orient Express under police escort, the late train to Foggia…).

Legs are first-class content, not filler. Much of the letter's drama happens between towns, and legs get the same narrative + media treatment as stops. Every leg records the **mode of transport** (hired car, bus, Chevrolet/Ford truck, horse sled, on foot, train, ferry, steamer, liner), which drives a small transport icon on the route line.

| # | Chapter | Route | Dates | File |
|---|---------|-------|-------|------|
| 1 | Departure from Tehran | Tehran → Qazvin → Zanjan → Taserkand → Mianeh → Tabriz | Dec 19–20, 1939 | [`chapters/01-departure-from-tehran.md`](chapters/01-departure-from-tehran.md) |
| 2 | The Persian Frontier | Tabriz → Khoy → Maku → Bazargan → Gürbulak → Doğubayazıt → Kızıldize | Dec 21–23, 1939 | [`chapters/02-the-persian-frontier.md`](chapters/02-the-persian-frontier.md) |
| 3 | The Tahir Pass Blizzard | Kızıldize → Taşlıçay → Karaköse → Eleşkirt → Türkali → Tahir Pass → Delal | Dec 23, 1939 – Jan 6, 1940 | [`chapters/03-the-tahir-pass-blizzard.md`](chapters/03-the-tahir-pass-blizzard.md) |
| 4 | Through Earthquake Ruins | Delal → Hasankale → Erzurum → Erzincan → Çetinkaya → Sivas → Ankara → Istanbul | Jan 7–16, 1940 | [`chapters/04-through-earthquake-ruins.md`](chapters/04-through-earthquake-ruins.md) |
| 5 | The Race to Naples | Istanbul → Pythion → Salonika → Piraeus → Corinth Canal → Brindisi → Foggia → Naples | Jan 16–24, 1940 | [`chapters/05-across-the-aegean.md`](chapters/05-across-the-aegean.md) |
| 6 | The Atlantic Crossing | Naples → Gibraltar → Atlantic → New York City | Jan 24 – ~Jan 31, 1940 | [`chapters/06-the-atlantic-crossing.md`](chapters/06-the-atlantic-crossing.md) |

The chapter files hold the narrative, citations and feature ideas for every step. `route.md` holds the coordinates and timeline. `additional_info.md` holds background research. `media/chapter-NN.md` lists candidate free-to-use images per step.

---

## Technical Stack & Architecture

* **App:** React + TypeScript + Vite (already scaffolded), built to static files and deployed to GitHub Pages via a GitHub Actions workflow. `vite.config.ts` needs `base: '/before-he-was-fred/'`.
* **Styling:** Tailwind CSS v4. Replace the current `@theme` tokens with the palette and fonts in [`visual-design.md` §8](visual-design.md#8-design-tokens) (Special Elite + Old Standard TT on parchment, route red).
* **Mapping:** D3 (`d3-geo`) + `topojson-client` + `world-atlas` (110m or 50m), orthographic projection. Route geometry comes from the chapter waypoints in `src/chapters/*/chapter.ts` (originally planned from `route.md`).
* **Routing:** Hash routing so deep links work on Pages without a 404 fallback: `#/chapter/3` and `#/chapter/3/turkali` (step-level deep links).
* **Layout:** Map-led scrollytelling: fixed full-viewport globe, step cards scrolling over it, letter panel sliding in from the right. Below 1024 px the globe takes the top 45vh and the letter panel is a full-screen sheet. Details in [`visual-design.md`](visual-design.md).
* **Data (static, bundled at build time):**
  * `src/data/chapters.json`: chapters → steps (id, type `stop|leg`, title, coordinates or from/to, dates, transport mode, narrative blocks with citation IDs, media IDs).
  * `src/data/letter/page-NN.json`: generated from `PLAN/letter/pages/page-NN.json` (see below).
  * `src/data/media.json`: generated from `PLAN/media/*.md` (URL, source page, creator, date, license, caption, attribution string).
* **Scans:** `public/letter/page_N.jpeg` (copied from `PLAN/images/pages/`). If higher-resolution originals become available, swap them in and scale the highlight coordinates.

---

## Global UX & Site Framework

### 1. Globe & Navigation
* A full-viewport vector globe behind the story, with a thin top bar (site title, chapter position, chapter index dropdown, Previous/Next) and a progress line. See [`visual-design.md` §2–§5](visual-design.md#2-page-anatomy-one-chapter).
* **Step-driven map:** As the reader scrolls a chapter (IntersectionObserver), each step that reaches the middle of the screen pans the globe. For a **leg**, the red route line draws from the previous stop to the next, with the transport icon moving along it. Steps without precise coordinates (hamlets marked "approximate") get an "approximate location" note.
* Previous/Next move between chapters. The chapter index also lists steps for direct jumps.

### 2. Story Cards
* Each step is a card over the map: a small header (STOP / ON THE ROAD, date, place or "A → B", transport mode), serif narrative with inline citation badges, one media figure with credit line, and an optional context note. Styles in [`visual-design.md` §3](visual-design.md#3-step-cards).
* **Footer:** Each chapter ends with **"Continue: [Next Chapter] →"**.

### 3. Primary Source & Citation Viewer

**Citation badges.** Narrative text cites the letter at the sentence level. In the plan docs a citation is written `[Letter p. N — "anchor phrase"](../letter/pages/page-08.json#p08-s14)`: the anchor is a phrase from the English of that sentence, the link opens that page's letter data on GitHub, and the fragment is the sentence ID the site uses to open the citation viewer. Citations to pages whose JSON does not exist yet carry no fragment until the transcription lands. On screen it renders as a small badge, `[p. 8]`.

**Clicking a badge** slides in the **letter panel** from the right (a full-screen sheet on mobile; see [`visual-design.md` §6](visual-design.md#6-letter-panel-citation-viewer)) and shows:
1. The **scan of the letter page**, zoomed and scrolled to the cited sentence, with the sentence's lines highlighted (`highlight` #fde68a, multiply blend).
2. Beside it, the **German transcription** of that sentence and the **English translation**, both highlighted. Neighboring sentences are shown dimmed for context.
3. Prev/Next sentence controls and "View full page" (scan + full German + full English, with any sentence clickable to highlight it on the scan).

**Highlight geometry.** The letter is typewritten (monospaced), so each sentence is stored as a start/end position (line, column) in the page's transcribed lines. Highlight rectangles are computed per line from a per-page **calibration**: the text block's left/top margin, line pitch and character pitch, in image pixels. These are measured once per scan and stored in the page JSON. Where a typed line is skewed on the photo, an optional per-line `bbox` overrides the computed rectangle.

**Editorial markers.** Uncertain readings in `lines` are marked in brackets (`Reiseberic[ht?]`, `[D?]`, `[?]`, `[...]`). They are not typed characters, so the renderer must not count them as columns: `[xyz?]` takes the width of `xyz`. A standalone `[?]` or `[...]` stands for unreadable text of unknown length: at a line end it takes no width, but mid-line (e.g. page 20, lines 31–32) the columns after it are unreliable, so highlights on that line span the full line width unless a manual `bbox` is set.

**Calibration status.** The page JSONs do not have `calibration` or `lineBoxes` yet. Tesseract finds only about half of the typed lines on the 750×1000 scans, and the photos have some perspective skew, so automatic values were unreliable. Measure each page by hand in a small calibration tool (click the first and last character of two lines; store per-page left/top, line pitch, char pitch, and a skew angle), or redo it automatically if higher-resolution photos become available. Sentence text, IDs and line/column ranges do not depend on the image and stay valid if scans are replaced.

**Letter data schema** (`src/letter/pages/page-NN.json`):
```json
{
  "page": 8,
  "image": "src/letter/scans/page_8.jpeg",
  "calibration": { "left": 62, "top": 71, "linePitch": 21.4, "charPitch": 9.1 },
  "lines": ["8) Inzwischen hatten wir unseren Chauffeur ...", "..."],
  "lineBoxes": { "12": [60, 327, 688, 346] },
  "sentences": [
    { "id": "p08-s01", "de": "…", "en": "…",
      "start": { "line": 0, "col": 3 }, "end": { "line": 2, "col": 41 },
      "continued_from_previous_page": false, "continues_on_next_page": false }
  ],
  "notes": ["Translation fix: …", "Uncertain reading: …"]
}
```
`src/letter/de/page-NN.txt` holds the same German as plain text with the scan's line breaks, for reading and proofreading.

**Missing pages.** Letter pages 18–19 are lost. The reader shows a "pages 18–19 missing" placeholder between pages 17 and 20, and the narrative never cites them.

### 4. Media Credits
Every image shows a short credit line (creator, source, license) and links to its source page. The site footer has an "Image credits" page generated from `media.json`. Only public-domain or openly licensed (CC0, CC BY, CC BY-SA) media are used. CC BY-SA images keep their license and attribution.

---

## Scope

**v1**
* Six chapters with all steps, the globe with step-driven route drawing, citation viewer with scan highlights, full-letter reader, media credits, mobile single-column layout.
* Light CSS frost vignette for Chapter 3 and a CSS haze reveal for the Manhattan skyline.
* "66" (Sechsundsechzig) as a rules/explainer card.

**Deferred to v2**
* A playable 66 card game with an AI opponent.
* A WebGL frost shader.
* Optional ambient audio.
