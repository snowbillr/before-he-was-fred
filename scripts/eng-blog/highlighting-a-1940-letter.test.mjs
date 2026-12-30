import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { findStrips, inkMap, linePattern, linkPeaks, matchScore, pairInOrder, profilePeaks, reliableText, runningTotal } from '../../src/eng-blog/articles/highlighting-a-1940-letter/calibrate.ts'

// The expected values are the Python calibration's own; highlighting-a-1940-letter/make-reference.py wrote them.
const read = (path) => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'))
const reference = read('./highlighting-a-1940-letter/reference.json')
const letterPage = (n) => read(`../../src/letter/pages/page-${String(n).padStart(2, '0')}.json`)

test('the ink map, row peaks and links match the Python calibration', () => {
  const { width, height, gray, ink, paper, peaks, trackLengths } = reference.ink
  const bytes = (text) => new Uint8Array(Buffer.from(text, 'base64'))
  const map = inkMap(bytes(gray), width, height)
  assert.deepEqual(map.paper, bytes(paper).map((value) => Math.min(1, value)))
  assert.deepEqual(map.ink, bytes(ink))
  const strips = findStrips(map)
  const found = strips.flatMap((strip) => strip.peaks)
  assert.equal(found.length, peaks.length)
  found.forEach(({ x, y, strength }, i) => {
    assert.equal(x, peaks[i][0])
    assert.ok(Math.abs(y - peaks[i][1]) < 1e-3 && Math.abs(strength - peaks[i][2]) < 1e-3, `peak ${i}`)
  })
  assert.deepEqual(linkPeaks(strips).map((track) => track.length), trackLengths)
})

test('a sheet with three lines of ink has a peak at the middle of each, and a blank one has none', () => {
  const sums = Float64Array.from({ length: 120 }, (_, y) => [30, 60, 90].some((middle) => Math.abs(y - middle) <= 5) ? 900 : 0)
  assert.deepEqual(profilePeaks(sums).peaks.map(({ y }) => Math.round(y)), [30, 60, 90])
  assert.equal(profilePeaks(new Float64Array(120)), null)
})

test('the barcode score matches the Python calibration', () => {
  for (const { page, line, profile, lefts, pitches, scores } of reference.match) {
    const sums = runningTotal(profile)
    const pattern = linePattern(reliableText(letterPage(page).lines[line]))
    lefts.forEach((left, a) => pitches.forEach((pitch, b) => {
      assert.ok(Math.abs(matchScore(sums, pattern, left, pitch) - scores[a][b]) < 1e-5, `page ${page}, line ${line}, ${left}, ${pitch}`)
    }))
  }
})

test('rows pair with the same lines as in the Python calibration, whichever are hidden', () => {
  const { first, pitch, rows } = read('../../src/eng-blog/articles/highlighting-a-1940-letter/page-6-rows.json')
  const lines = letterPage(6).lines.slice(first, first + rows.length)
  for (const { hidden, lines: expected } of reference.rows) {
    assert.deepEqual(pairInOrder(rows.filter((_, k) => !hidden.includes(k)), lines, pitch), expected, `hidden: ${hidden}`)
  }
})
