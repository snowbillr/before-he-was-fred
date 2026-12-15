// Prints every sentence's scan highlight polygons as JSON, using the site's own geometry.
// Used by scripts/letter-overlay.py to check calibrations visually.
import { readFileSync, readdirSync } from 'node:fs'
import { sentenceHighlights } from '../src/story/letterGeometry.ts'

const dir = new URL('../PLAN/letter/pages/', import.meta.url)
const wanted = process.argv.slice(2).map(Number)
const out = {}
for (const name of readdirSync(dir).filter((f) => /^page-\d+\.json$/.test(f)).sort()) {
  const page = JSON.parse(readFileSync(new URL(name, dir), 'utf8'))
  if (wanted.length && !wanted.includes(page.page)) continue
  out[page.page] = {
    image: page.image,
    sentences: page.sentences.map((sentence) => ({
      id: sentence.id,
      polygons: sentenceHighlights(page, sentence).map(({ points }) => points),
    })),
  }
}
console.log(JSON.stringify(out))
