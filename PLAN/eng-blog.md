# Engineering blog: brief

A small technical blog on the site itself, about the interesting techniques in it. Four articles and an index:

| Address | Folder in `src/eng-blog/articles/` |
|---|---|
| `#/engineering-blog` | (`src/eng-blog/EngBlogIndex.tsx`) |
| `#/engineering-blog/highlighting-a-1940-letter` | `highlighting-a-1940-letter/` |
| `#/engineering-blog/a-map-you-move-by-reading` | `a-map-you-move-by-reading/` |
| `#/engineering-blog/shading-mountains-in-the-browser` | `shading-mountains-in-the-browser/` |
| `#/engineering-blog/design-choices-along-the-way` | `design-choices-along-the-way/` |

## Reader
A curious programmer who has never worked with maps or image processing. The site's owner is one: he asked what a great circle is. Introduce each concept in plain words and a picture before using its name, and build up from the problem. Never assume cartography, and never talk down.

## Writing
- 1,200 to 1,800 words an article. Open on the concrete problem, not on background or a summary.
- Plain, exact, conversational English, "we" for the project. Headings say what the section is about. No slogans, no teasing, no "it's not X, it's Y", few dashes, no bold sprinkled through paragraphs.
- Explain why a simpler approach wasn't enough when the history shows it (PR descriptions and `git log` are the sources). Say what still doesn't work well.
- Every number and claim must come from the code, the data, a PR description or a measurement you made. Never invent motives, anecdotes or events for the owner or the family, and never invent letter content.
- Links that leave the site use `ExternalLink`; links inside it use `articleHref`, `engBlogHref`, `chapterHref` (a test checks).
- Short code excerpts (at most about 15 lines, at most four an article), real code, trimmed honestly. The prose must make sense to someone who skips them.
- Don't mention AI tools or models.

## Demos
- Each runs the site's real code and data wherever it can, imported from `src/story/`, so the article can't drift from the site. Small extractions from story code are fine if behaviour is unchanged. Where a demo simplifies or uses precomputed results, the text says so.
- Each teaches one thing, starts in a state that already shows it, and has a caption that says what to try and what to notice.
- They work with a mouse, touch and the keyboard, at 360 px wide and up, with no sideways page scroll. Dragging on a stage must not trap page scrolling on phones. Motion respects `useReducedMotion`, and nothing loops forever on its own.
- Do heavy work only when a demo is near the screen, and keep sliders responsive.
- Use the shared parts in `src/eng-blog/parts.tsx` (`Demo`, `Slider`, `Choices`, `Readout`, `Code`, `Picture`) and `useWidth.ts`. Colours and fonts are the site's tokens in `src/index.css`. An article's own CSS goes in its folder, with class names prefixed by the article.

## Working in parallel
Each article is written on its own branch. Stay inside your own files, listed in your task, and put tests in `scripts/eng-blog/<slug>.test.mjs`. If a shared file needs a change, keep it tiny and say so when you report.

## The journal's history on the index
`src/eng-blog/JournalHistory.tsx` shows five stages of the journal. Its pictures were taken by building the commit that merged each pull request (#18, #34, #47, #90, #107) and opening the same kind of view.

## The earlier versions in the design article
The before-and-after pictures in `design-choices-along-the-way/` were taken the same way, from the commits that merged #4, #31, #32, #55, #59, #71, #93, #103, #106 and #112, and from the commit just before #31. The letter pictures all open page 8, sentence 28, from Chapter 3. Pictures labelled as prototypes come from mock-ups that were never in this repo.
