import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { test } from 'node:test'
import { geoOrthographic } from 'd3-geo'
import { chapterHref, isAtmosphere, parseChapterHash, resolveChapterEnd, stepScrollBlock } from '../src/story/model.ts'
import { createLetterBook, formatMissingPages } from '../src/story/letterBook.ts'
import { scanCrop, sentenceHighlights } from '../src/story/letterGeometry.ts'
import { frameMap } from '../src/story/mapGeometry.ts'

const page = (number) => JSON.parse(readFileSync(new URL(`../PLAN/letter/pages/page-${number}.json`, import.meta.url), 'utf8'))
const allCanonicalPages = () => readdirSync(new URL('../PLAN/letter/pages/', import.meta.url))
  .filter((name) => /^page-\d+\.json$/.test(name))
  .sort()
  .map((name) => JSON.parse(readFileSync(new URL(`../PLAN/letter/pages/${name}`, import.meta.url), 'utf8')))

test('chapter and step hashes round trip without a server rewrite', () => {
  assert.deepEqual(parseChapterHash(chapterHref(3)), { chapter: 3, step: undefined })
  assert.deepEqual(parseChapterHash(chapterHref(3, 'failed-crossing')), { chapter: 3, step: 'failed-crossing' })
  assert.equal(parseChapterHash('#/chapter/3/invalid-step!'), null)
})

test('step jumps align tall cards to the top while centering shorter cards on desktop', () => {
  assert.equal(stepScrollBlock({ index: -1, stacked: false, viewportHeight: 900, cardHeight: 500 }), 'start')
  assert.equal(stepScrollBlock({ index: 0, stacked: true, viewportHeight: 844, cardHeight: 500 }), 'start')
  assert.equal(stepScrollBlock({ index: 0, stacked: false, viewportHeight: 900, cardHeight: 560 }), 'center')
  assert.equal(stepScrollBlock({ index: 0, stacked: false, viewportHeight: 900, cardHeight: 772 }), 'center')
  assert.equal(stepScrollBlock({ index: 0, stacked: false, viewportHeight: 900, cardHeight: 774 }), 'start')
  assert.equal(stepScrollBlock({ index: 0, stacked: false, viewportHeight: 900, cardHeight: 1180 }), 'start')
})

test('the telephone sentence lands on its three measured lines on page 8', () => {
  const calibrated = page('08')
  const sentence = calibrated.sentences.find(({ id }) => id === 'p08-s28')
  const highlights = sentenceHighlights(calibrated, sentence)
  assert.equal(highlights.length, 3)
  const measured = [[482, 568], [399, 582], [123, 596]]
  highlights.forEach(({ focus }, index) => {
    assert.ok(focus.every((coordinate, axis) => Math.abs(coordinate - measured[index][axis]) <= 2))
  })
  assert.ok(calibrated.sentences.every((entry) => sentenceHighlights(calibrated, entry).length > 0))
})

test('an uncalibrated page never draws a guessed highlight', () => {
  const uncalibrated = page('09')
  assert.deepEqual(sentenceHighlights(uncalibrated, uncalibrated.sentences[0]), [])
})

test('the scan crop contains both lines of a sentence that wraps across the page', () => {
  const calibrated = page('08')
  const sentence = calibrated.sentences.find(({ id }) => id === 'p08-s38')
  const highlights = sentenceHighlights(calibrated, sentence)
  const { width, height } = calibrated.calibration
  const crop = scanCrop(width, height, highlights)
  assert.equal(highlights.length, 2)
  assert.ok(crop.width > width / 2.2 && crop.width < width)
  for (const { bounds: [left, top, right, bottom] } of highlights) {
    assert.ok(left >= crop.left && right <= crop.left + crop.width)
    assert.ok(top >= crop.top && bottom <= crop.top + crop.height)
  }
})

test('long legs fit their endpoints and mid-route waypoint on desktop and mobile', () => {
  const points = [[-5.3536, 36.1408], [-35, 32], [-73.9442, 40.6782]]
  for (const [width, height, stacked] of [[1440, 900, false], [390, 380, true]]) {
    const { center, offset, scale } = frameMap(points, width, height, false, stacked)
    const projection = geoOrthographic().rotate([-center[0], -center[1]]).translate(offset).scale(scale)
    for (const point of points) {
      const [x, y] = projection(point)
      assert.ok(x > (stacked ? 18 : 570) && x < width - (stacked ? 18 : 36))
      assert.ok(y > 58 && y < height - 26)
    }
  }
})

test('step atmosphere contract supports frost and haze with reduced-motion styling', () => {
  assert.equal(isAtmosphere('frost'), true)
  assert.equal(isAtmosphere('haze'), true)
  assert.equal(isAtmosphere('fog'), false)
  assert.equal(isAtmosphere(undefined), false)

  const css = readFileSync(new URL('../src/index.css', import.meta.url), 'utf8')
  assert.match(css, /\.haze\s*\{/)
  assert.match(css, /\.haze\.visible\s*\{\s*opacity:\s*1;?\s*\}/)
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)[\s\S]*\.story-card\.atmosphere-haze \.story-figure img\s*\{\s*filter:\s*none;\s*opacity:\s*1;?\s*\}/)
})

test('resolveChapterEnd handles next chapter, non-finale return, and journey finale restart', () => {
  const ch1 = { id: 1, title: 'Departure from Tehran', date: 'Dec 19–20, 1939', dek: 'd', waypoints: {}, steps: [] }
  const ch3 = { id: 3, title: 'The Tahir Pass Blizzard', date: 'Dec 23–Jan 6', dek: 'd', waypoints: {}, steps: [] }
  const ch4 = { id: 4, title: 'Through Earthquake Ruins', date: 'Jan 7–16', dek: 'd', waypoints: {}, steps: [] }
  const ch6 = { id: 6, title: 'The Atlantic Crossing', date: 'Jan 24–31', dek: 'd', finale: true, waypoints: {}, steps: [] }

  assert.deepEqual(resolveChapterEnd(ch3, [ch1, ch3, ch4, ch6]), { kind: 'next', chapter: ch4 })
  assert.deepEqual(resolveChapterEnd(ch3, [ch3]), { kind: 'return', chapter: ch3 })
  assert.deepEqual(resolveChapterEnd(ch6, [ch1, ch3, ch6]), { kind: 'finale', restartChapter: ch1 })
  assert.deepEqual(resolveChapterEnd(ch6, [ch3, ch6]), { kind: 'finale', restartChapter: ch3 })
  assert.deepEqual(resolveChapterEnd(ch6, [ch6]), { kind: 'finale', restartChapter: ch6 })
  assert.deepEqual(resolveChapterEnd({ ...ch3, finale: true }, [ch3, ch4]), { kind: 'next', chapter: ch4 })
})

test('full-letter book orders all canonical surviving pages with a missing pp. 18–19 marker', () => {
  const pages = allCanonicalPages()
  const book = createLetterBook(pages, (image) => {
    const fileUrl = new URL(`../${image}`, import.meta.url)
    return existsSync(fileUrl) ? image : undefined
  })

  assert.equal(book.pages.length, 18)
  assert.equal(book.totalPageNumber, 20)
  assert.equal(book.firstKey, 'page-1')
  assert.equal(book.items.length, 19)

  const missingItems = book.items.filter((item) => item.kind === 'missing')
  assert.deepEqual(missingItems, [{ kind: 'missing', key: 'missing-18-19', from: 18, to: 19 }])
  assert.equal(book.getBookIndex('page-17'), 16)
  assert.equal(book.getBookIndex('missing-18-19'), 17)
  assert.equal(book.getBookIndex('page-20'), 18)
  assert.equal(formatMissingPages(18, 19), 'Pages 18–19')
  assert.equal(formatMissingPages(18, 18), 'Page 18')

  for (const item of book.items) {
    if (item.kind !== 'page') continue
    assert.ok(item.scan, `missing scan for page ${item.page.page}`)
    assert.ok(item.page.sentences.length > 0, `empty sentences on page ${item.page.page}`)
    for (const sentence of item.page.sentences) {
      assert.ok(sentence.de.trim().length > 0, `empty de for ${sentence.id}`)
      assert.ok(sentence.en.trim().length > 0, `empty en for ${sentence.id}`)
    }
  }

  const endOf17 = book.getCitation('p17-s37')
  const startOf20 = book.getCitation('p20-s01')
  const mid8 = book.getCitation('p08-s28')
  assert.deepEqual(endOf17?.missingGap, { from: 18, to: 19 })
  assert.deepEqual(startOf20?.missingGap, { from: 18, to: 19 })
  assert.equal(mid8?.missingGap, undefined)
  assert.ok(sentenceHighlights(mid8.page, mid8.sentence).length > 0)
  assert.deepEqual(sentenceHighlights(startOf20.page, startOf20.sentence), [])
})
