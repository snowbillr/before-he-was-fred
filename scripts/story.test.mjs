import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { geoOrthographic } from 'd3-geo'
import { chapterHref, parseChapterHash } from '../src/story/model.ts'
import { sentenceHighlights } from '../src/story/letterGeometry.ts'
import { frameMap } from '../src/story/mapGeometry.ts'

const page = (number) => JSON.parse(readFileSync(new URL(`../PLAN/letter/pages/page-${number}.json`, import.meta.url), 'utf8'))

test('chapter and step hashes round trip without a server rewrite', () => {
  assert.deepEqual(parseChapterHash(chapterHref(3)), { chapter: 3, step: undefined })
  assert.deepEqual(parseChapterHash(chapterHref(3, 'failed-crossing')), { chapter: 3, step: 'failed-crossing' })
  assert.equal(parseChapterHash('#/chapter/3/invalid-step!'), null)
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
