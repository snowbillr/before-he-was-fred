# Agent notes

Start with `CONTRIBUTING-chapters.md` (chapters, the journal, stamps, Field Notes) and the `PLAN/` docs.

## Writing story text
- Re-read the cited letter pages (`PLAN/letter/pages`, German original in `PLAN/letter/de`) before changing any text. Never invent letter content.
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
- Unread dots appear only inside the journal and on the Journal button, never on story cards.
- Stamps are linked from the border slip (`borderEvent.stamp`). Field Notes and badges are linked by inline `{{id|text}}` mentions.
- `bhwfResetJournal()` in the browser console clears journal progress; `bhwfResetJournal({ place: true })` also clears the reader's place in the story.

## Before you finish
- `npm run validate:chapters`, `npm test`, `npm run lint`, `npx tsc -b` and `npm run build` must all pass.
- Some tests in `scripts/story.test.mjs` check exact card wording. Update them when you change that wording.
- Screenshot the cards you changed (Playwright is available) and check them visually.
