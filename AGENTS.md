# Agent notes

Start with `CONTRIBUTING-chapters.md` (chapters, the journal, stamps, Field Notes) and the `PLAN/` docs.

## Architecture
A static React + TypeScript + Vite site. Most of the story is plain data; components render it.
- **Chapters:** `src/chapters/NN/chapter.ts`, one per chapter (waypoints, steps, card text, figures). They are found automatically by `src/chapters/index.ts`; don't register them by hand. Types are in `src/story/model.ts`.
- **Journal:** `src/journal/entries/<id>/entry.ts`, one folder per entry (the folder name is the id), also found automatically. `src/journal/order.ts` works out which card collects each entry from the chapters, so nothing is declared per entry. `PLAN/journal-architecture.md` has the design.
- **Letter:** the page data in `src/letter/pages/*.json` and the scans in `src/letter/scans/` are imported directly by `src/story/letter.ts`. Citations like `[[p08-s28]]` resolve against them, so don't make per-chapter copies.
- **Story UI:** `src/story/` (`ChapterShell`, `StoryCard`, the map, the letter and journal dialogs). Routing is hash-based (`#/chapter/4/erzurum`), so step ids are URLs; keep them stable.
- **Map terrain:** `src/story/terrain.ts` decides what shows at which zoom: a coarse relief image on wide views, fine relief tiles close in (`src/assets/map/terrain/`, loaded as cards need them). After moving a waypoint, a test may ask for new tiles; the header of `scripts/map-data/build-terrain.py` has the command. Close-up views draw coastlines, rivers and borders from a cut-out of the atlas (`src/story/atlasRegion.ts`); projecting the whole world every frame makes the map's flights stutter.
- **Analytics:** `src/analytics.ts` sends PostHog events (`track(...)`), only in production builds with `VITE_POSTHOG_KEY` set (dev builds log them to the console). Pageviews follow hash changes, and every event's `$pathname` is rewritten from the hash (`#/chapter/4` reads as `/before-he-was-fred/chapter/4`) so Web analytics can tell routes apart; scrolling between cards sends `step_viewed`. `journal_opened` carries `via` (`button`, `mention`, `preview`, `stamp` or `recap`); a mention's preview sends `journal_entry_previewed` with `by` (`press` or `hover`). In the engineering blog, the first use of each demo per article visit sends `blog_demo_used` with `article` (the slug) and `demo` (the demo's title, so retitling a demo starts a new series). If you rename an event or its properties, the PostHog dashboards built on it break.
- **Reader state:** journal progress, the reader's place and preferences such as distance units live only in `localStorage` (`bhwf.*` keys), never in the URL.
- **Engineering blog:** `src/eng-blog/`, at `#/engineering-blog` and `#/engineering-blog/<slug>`, in its own chunks. One folder per article under `src/eng-blog/articles/` (the folder name is the slug), found automatically; shared demo parts are in `src/eng-blog/parts.tsx`. `PLAN/eng-blog.md` has the brief. Demos import the story's own map and letter code, so changing that code can change an article.
- **Checks:** `scripts/validate-chapters.mjs` and `scripts/journal.mjs` validate the data; `scripts/story.test.mjs` holds the tests. CI runs the same commands as "Before you finish" below on every PR.

## Writing story text
- Re-read the cited letter pages (`src/letter/pages`, German original in `src/letter/de`) before changing any text. Never invent letter content.
- Prefer Fritz's own words to paraphrase. Quote the English translation as it appears in the letter data, and cite the exact sentences (`[[pXX-sYY]]`).
- Don't add uncited conclusions of the narrator's own. Let the story carry them.
- Give the strangers who helped Fritz and Strauss their due, where the letter shows it.
- Keep important points in the card's main text, not the footer. Don't give one card styling the others don't have.

## Images
- Never delete an image file from the repo. Only stop referencing it.
- Images can be used unless their source explicitly forbids it. Still fill in the creator, source, license and rights fields.
- Store images locally as webp next to the chapter. Never link to images on other sites.
- Captions don't name the photographer; the credit fields do.
- Prefer period images to modern photos. If nothing fits, leave the card without an image.
- Wikimedia Commons, archive.org and loc.gov are reachable only from the `before-he-was-fred` cloud environment, not the Default one.

## Journal
- Stamps are linked from the border slip (`borderEvent.stamp`). Field Notes and badges are linked by inline `{{id|text}}` mentions, which preview the entry on the card (hover with a mouse, tap on a phone). A chapter's `features` are what its closing recap offers first.
- `bhwfResetJournal()` in the browser console clears journal progress; `bhwfResetJournal({ place: true })` also clears the reader's place in the story.
- `bhwfAnalytics(false)` in the browser console stops that browser sending analytics (so your own reading doesn't count); `bhwfAnalytics(true)` turns it back on.

## Before you finish
- `npm run validate:chapters`, `npm test`, `npm run lint`, `npx tsc -b` and `npm run build` must all pass.
- Some tests in `scripts/story.test.mjs` check exact card wording. Update them when you change that wording.
- Screenshot the cards you changed (Playwright is available) and check them visually.
