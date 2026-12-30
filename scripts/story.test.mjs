import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { test } from 'node:test'
import { geoOrthographic, geoPath } from 'd3-geo'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { feature, mesh } from 'topojson-client'
import { createServer } from 'vite'
import { chapterFigures } from '../src/story/coverFigures.ts'
import { chapterHref, chapterLetterView, citationDescription, citedLetterView, citationLabel, citationPages, citationPattern, groupCitations, coverHref, isCoverHash, isWaterPalette, mentionedIds, parseChapterHash, resolveChapterEnd, stepActivationLine, stepScrollBlock, tokenize } from '../src/story/model.ts'
import { overlayReducer } from '../src/story/overlay.ts'
import { journalPane, journalTurn } from '../src/journal/turn.ts'
import { buildJournalIndex, stepReferences } from '../src/journal/order.ts'
import { journalRecap } from '../src/journal/recap.ts'
import { CPI_U, DEFAULT_PRESET, LETTER_PRESETS, TOMAN_PER_LIRA_BAZARGAN, convertCurrency, converterStart, formatCompactNumber, formatModernUsd, formatUsd, isCurrencyCode } from '../src/journal/money/currency.ts'
import { createLetterBook, formatMissingPages } from '../src/story/letterBook.ts'
import { scanCrop, sentenceHighlights } from '../src/story/letterGeometry.ts'
import { chapterOverviewEndpoints, coverMapProjection, frameMap, layoutMapPlaces, orthographicInvert, stepPoints } from '../src/story/mapGeometry.ts'
import { validateJournal } from './journal.mjs'
import { legsKm, summarizeRouteDistances } from '../src/story/routeDistances.ts'
import { distanceLabel, formatDistance, formatElapsed, journeyKey, journeyProgress, parseStepTime } from '../src/story/journeyProgress.ts'
import { fineReliefWeight, tileCorner, tileKey, tilesInView } from '../src/story/terrain.ts'
import { around, cutOut, viewBounds } from '../src/story/atlasRegion.ts'
import { terrainTiles } from './map-data/terrain-tiles.mjs'
import { createPreference } from '../src/story/preferences.ts'

async function loadStory() {
  const server = await createServer({ appType: 'custom', logLevel: 'error', server: { middlewareMode: true } })
  try {
    const { chapters } = await server.ssrLoadModule('/src/chapters/index.ts')
    const { journalEntries } = await server.ssrLoadModule('/src/journal/index.ts')
    const { sections } = await server.ssrLoadModule('/src/journal/sections.ts')
    const { getCitation } = await server.ssrLoadModule('/src/story/letter.ts')
    return { chapters, journalEntries, sections, getCitation }
  } finally {
    await server.close()
  }
}

async function loadAllChapters() {
  return (await loadStory()).chapters
}

const page = (number) => JSON.parse(readFileSync(new URL(`../src/letter/pages/page-${number}.json`, import.meta.url), 'utf8'))
const allCanonicalPages = () => readdirSync(new URL('../src/letter/pages/', import.meta.url))
  .filter((name) => /^page-\d+\.json$/.test(name))
  .sort()
  .map((name) => JSON.parse(readFileSync(new URL(`../src/letter/pages/${name}`, import.meta.url), 'utf8')))

test('the site root and cover link are distinct from chapter and invalid hashes', () => {
  assert.equal(isCoverHash(new URL('https://example.com/before-he-was-fred/').hash), true)
  assert.equal(isCoverHash(coverHref), true)
  assert.equal(isCoverHash(chapterHref(1)), false)
  assert.equal(isCoverHash(chapterHref(3, 'failed-crossing')), false)
  assert.equal(isCoverHash('#/unknown'), false)
})

test('the cover carousel includes every chapter figure in story order with its attribution', async () => {
  const chapters = await loadAllChapters()
  const figures = chapterFigures(chapters)
  let index = 0
  for (const chapter of chapters) {
    for (const step of chapter.steps) {
      if (!step.figure || step.figure.diagram) continue
      assert.deepEqual(figures[index++], step.figure)
    }
  }
  assert.ok(index > 1)
  assert.equal(figures.length, index)
})

const fieldNoteFigure = {
  src: './document.jpg', alt: 'An archived document', caption: 'Period document',
  creator: 'Archive', source: 'https://example.com/source',
  license: 'CC BY 4.0', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
}
const sharedFieldNote = {
  id: 'shared-entry',
  section: 'notes',
  title: 'Shared field note',
  paragraphs: ['From the letter.[[p08-s28]]'],
  items: [{ label: 'First', paragraphs: ['Details from the letter.[[p08-s28]]'] }],
  figure: fieldNoteFigure,
}
const otherFieldNote = { id: 'other-entry', section: 'notes', title: 'Another entry', paragraphs: ['More context.'] }
const testSections = [{ id: 'notes', label: 'Field Notes', title: 'Field Notes', intro: ['Intro'], layout: 'contents' }]
/** Card text that mentions each id once, in order: `{{a|a}} {{b|b}}`. */
const mentioning = (ids) => [ids.map((id) => `{{${id}|${id}}}`).join(' ')]
/** Card text as the reader sees it: `{{id|text}}` mentions reduced to their visible text. */
const visibleText = (text) => text.replace(/\{\{[^|}]+\|([^}]*)\}\}/g, '$1')
/** The Field Notes a real card mentions, in reading order. */
const notesMentionedBy = (step, entries) => stepReferences(step).filter((id) => entries.find((entry) => entry.id === id)?.section === 'notes')
const checkJournal = (chapters, entries = []) => validateJournal(chapters, entries, testSections, {
  citationPattern,
  getCitation: (id) => id === 'p08-s28' ? { scan: './scan.jpg', sentence: { de: 'Original', en: 'Translation' } } : undefined,
})
/** Entries all referenced from one step, so only the entries' own checks report. */
const checkEntries = (entries) => checkJournal([{ id: 2, steps: [{ id: 'a-stop', paragraphs: mentioning([...new Set(entries.map(({ id }) => id))]) }] }], entries)

test('tokenize splits card text into text and citation tokens', () => {
  assert.deepEqual(tokenize('Plain text.'), [{ kind: 'text', text: 'Plain text.' }])
  assert.deepEqual(tokenize(''), [])
  assert.deepEqual(tokenize('They drank milk.[[p02-s08]] Then tea.[[p02-s09]][[p03-s01]]'), [
    { kind: 'text', text: 'They drank milk.' },
    { kind: 'cite', id: 'p02-s08' },
    { kind: 'text', text: ' Then tea.' },
    { kind: 'cite', id: 'p02-s09' },
    { kind: 'cite', id: 'p03-s01' },
  ])
  assert.deepEqual(tokenize('[[p01-s01]] opens'), [{ kind: 'cite', id: 'p01-s01' }, { kind: 'text', text: ' opens' }])
  assert.deepEqual(tokenize('Malformed [[p8-s28]] stays text'), [{ kind: 'text', text: 'Malformed [[p8-s28]] stays text' }])
  // The shared pattern is global; tokenizing must not leave it mid-match for the next caller.
  tokenize('a[[p01-s01]]b')
  assert.deepEqual(tokenize('[[p01-s02]]'), [{ kind: 'cite', id: 'p01-s02' }])
})

test('groupCitations merges a run of adjacent citations into one link, and only adjacent ones', () => {
  assert.deepEqual(groupCitations(tokenize('The trip.[[p02-s11]][[p02-s18]] Then.[[p03-s01]]')), [
    { kind: 'text', text: 'The trip.' },
    { kind: 'cites', ids: ['p02-s11', 'p02-s18'] },
    { kind: 'text', text: ' Then.' },
    { kind: 'cites', ids: ['p03-s01'] },
  ])
  // Any text between them, even a space, keeps them apart.
  assert.deepEqual(groupCitations(tokenize('[[p01-s01]] [[p01-s02]]')).map(({ kind }) => kind), ['cites', 'text', 'cites'])
  // A mention breaks a run too.
  assert.deepEqual(groupCitations(tokenize('[[p01-s01]]{{doogh|doogh}}[[p01-s02]]')).map(({ kind }) => kind), ['cites', 'mention', 'cites'])
  assert.deepEqual(groupCitations(tokenize('Plain.')), [{ kind: 'text', text: 'Plain.' }])
  assert.deepEqual(groupCitations([]), [])
})

test('a citation group is labelled by its pages, and named by its sentences', () => {
  assert.equal(citationLabel(['p02-s11']), 'p. 2')
  assert.equal(citationLabel(['p02-s11', 'p02-s18']), 'p. 2')
  assert.equal(citationLabel(['p14-s48', 'p14-s49', 'p15-s01', 'p15-s02']), 'pp. 14–15')
  assert.equal(citationLabel(['p01-s22', 'p04-s11', 'p04-s12']), 'pp. 1, 4')
  assert.equal(citationLabel(['p10-s35', 'p09-s53']), 'pp. 9–10', 'pages sort ascending')
  assert.equal(citationLabel(['p16-s20', 'p17-s05', 'p20-s03']), 'pp. 16, 17, 20')
  assert.deepEqual(citationPages(['p10-s35', 'p09-s53', 'p10-s36']), [9, 10])
  assert.equal(citationDescription(['p08-s28']), 'Letter page 8, sentence 28')
  assert.equal(citationDescription(['p02-s11', 'p02-s18']), 'Letter page 2, sentences 11 and 18')
  assert.equal(citationDescription(['p01-s11', 'p01-s12', 'p01-s13']), 'Letter page 1, sentences 11–13')
  assert.equal(citationDescription(['p14-s48', 'p14-s49', 'p15-s01']),
    'Letter pages 14–15: page 14, sentences 48–49; page 15, sentence 1')
})

test('tokenize reads {{entry-id|text}} mentions beside citations and leaves malformed ones as text', () => {
  assert.deepEqual(tokenize('They drank {{doogh|doogh}}, a yogurt drink.[[p03-s10]]'), [
    { kind: 'text', text: 'They drank ' },
    { kind: 'mention', entryId: 'doogh', text: 'doogh' },
    { kind: 'text', text: ', a yogurt drink.' },
    { kind: 'cite', id: 'p03-s10' },
  ])
  assert.deepEqual(tokenize('flatbread he called {{lavash|“hand towels.”}}[[p02-s37]]'), [
    { kind: 'text', text: 'flatbread he called ' },
    { kind: 'mention', entryId: 'lavash', text: '“hand towels.”' },
    { kind: 'cite', id: 'p02-s37' },
  ])
  assert.deepEqual(tokenize('{{tea|tea}}{{hot-milk|milk}}'), [
    { kind: 'mention', entryId: 'tea', text: 'tea' },
    { kind: 'mention', entryId: 'hot-milk', text: 'milk' },
  ])
  assert.deepEqual(tokenize('{{tea|}}'), [{ kind: 'mention', entryId: 'tea', text: '' }], 'empty text is a mention the validator rejects')
  for (const malformed of ['{{Tea|tea}}', '{{tea tea}}', '{{tea|a|b}}', '{{tea|tea}', '{tea|tea}}', '{{tea|{x}}}']) {
    assert.ok(tokenize(malformed).some((token) => token.kind === 'text' && /\{|\}/.test(token.text)), malformed)
  }
  assert.deepEqual(mentionedIds('{{tea|tea}} then {{borscht|soup}} and {{tea|more tea}}[[p01-s23]]'), ['tea', 'borscht', 'tea'])
})

test('a citation opens the scrolling letter at the page of its earliest cited sentence', () => {
  assert.deepEqual(citedLetterView(['p15-s01', 'p14-s49']), { key: 'page-14', cited: ['p15-s01', 'p14-s49'] })
  assert.deepEqual(citedLetterView(['p20-s01']), { key: 'page-20', cited: ['p20-s01'] })
})

test('each chapter intro opens the letter at the first sentence its first card cites', async () => {
  const server = await createServer({ appType: 'custom', logLevel: 'error', server: { middlewareMode: true } })
  try {
    const { chapters } = await server.ssrLoadModule('/src/chapters/index.ts')
    assert.deepEqual(chapters.map((chapter) => chapterLetterView(chapter).cited[0]),
      ['p01-s05', 'p02-s18', 'p05-s04', 'p10-s35', 'p15-s20', 'p20-s13'])
    assert.deepEqual(chapterLetterView(chapters[2]), { key: 'page-5', cited: ['p05-s04'], via: 'chapter start' })
  } finally {
    await server.close()
  }
})

test('each chapter intro quotes the letter word for word, marking any cut with …', async () => {
  for (const chapter of await loadAllChapters()) {
    const [, quoted, cites] = /^“(.+)”((?:\[\[p\d{2}-s\d{2}\]\])+)$/.exec(chapter.quote) ?? []
    assert.ok(cites, `chapter ${chapter.id}: a quotation, then its citations`)
    const letter = [...cites.matchAll(/p(\d{2})-s\d{2}/g)]
      .map(([id, number]) => page(number).sentences.find((sentence) => sentence.id === id).en).join(' ')
    const text = quoted.replace(/^…|…$/g, '')
    assert.ok(letter.includes(text), `chapter ${chapter.id}: not in the cited sentences`)
    assert.equal(quoted.startsWith('…'), !letter.startsWith(text), `chapter ${chapter.id}: … marks a cut start`)
    assert.equal(quoted.endsWith('…'), !letter.endsWith(text), `chapter ${chapter.id}: … marks a cut end`)
    // The strips above it show the same sentence in German; the letter data marks unreadable letters with [?].
    const typed = [...cites.matchAll(/p(\d{2})-s\d{2}/g)]
      .map(([id, number]) => page(number).sentences.find((sentence) => sentence.id === id).de).join(' ')
      .replace('heil[?] gen', 'heiligen')
    const { german } = chapter.quoteScan
    const germanText = german.replace(/^…|…$/g, '')
    assert.ok(typed.includes(germanText), `chapter ${chapter.id}: the German is not in the cited sentences`)
    assert.equal(german.startsWith('…'), !typed.startsWith(germanText), `chapter ${chapter.id}: … marks a cut German start`)
    assert.equal(german.endsWith('…'), !typed.endsWith(germanText), `chapter ${chapter.id}: … marks a cut German end`)
  }
})

test('one overlay at a time: a citation from the journal returns to the same journal view', () => {
  const journal = { section: 'notes', entryId: 'erzincan-relief', resume: { scroll: { left: 420, right: 0, spread: 0 }, citationIndex: 3 } }
  let state = overlayReducer(null, { type: 'open-journal', view: { section: 'notes', entryId: 'erzincan-relief' } })
  assert.deepEqual(state, { kind: 'journal', view: { section: 'notes', entryId: 'erzincan-relief' } })
  state = overlayReducer(state, { type: 'open-letter', view: citedLetterView(['p11-s02']), returnTo: journal })
  assert.deepEqual(state, { kind: 'letter', view: { key: 'page-11', cited: ['p11-s02'] }, returnTo: journal })
  state = overlayReducer(state, { type: 'back' })
  assert.deepEqual(state, { kind: 'journal', view: journal }, 'back restores section, entry and position')
  assert.equal(overlayReducer(state, { type: 'close' }), null)
})

test('opening one overlay replaces the other, and back without a journal closes', () => {
  const letter = overlayReducer(null, { type: 'open-letter', view: { key: 'page-1' } })
  assert.deepEqual(letter, { kind: 'letter', view: { key: 'page-1' } })
  assert.equal('returnTo' in letter, false)
  const journal = overlayReducer(letter, { type: 'open-journal', view: { section: 'notes' } })
  assert.deepEqual(journal, { kind: 'journal', view: { section: 'notes' } })
  assert.deepEqual(overlayReducer(journal, { type: 'open-letter', view: citedLetterView(['p01-s01']) }),
    { kind: 'letter', view: { key: 'page-1', cited: ['p01-s01'] } })
  assert.equal(overlayReducer(letter, { type: 'back' }), null)
  assert.deepEqual(overlayReducer(journal, { type: 'navigate', view: { section: 'notes', entryId: 'tahir-mountains' } }),
    { kind: 'journal', view: { section: 'notes', entryId: 'tahir-mountains' } })
  assert.equal(overlayReducer(letter, { type: 'navigate', view: { section: 'notes' } }), letter, 'only the journal navigates')
  assert.equal(overlayReducer(null, { type: 'navigate', view: { section: 'notes' } }), null)
})

test('back from the letter restores a phone reader’s page, intro pane and spread scroll, and closing forgets them', () => {
  // A phone scrolls the spread, not the pages; the intro is its own pane; the letter link has no citation.
  const fromIntro = { section: 'money', page: 0, pane: 'intro', resume: { scroll: { left: 0, right: 0, spread: 640 } } }
  let state = overlayReducer({ kind: 'journal', view: { section: 'money', pane: 'intro' } },
    { type: 'open-letter', view: { key: 'page-1' }, returnTo: fromIntro })
  state = overlayReducer(state, { type: 'navigate', view: { key: 'page-4' } })
  state = overlayReducer(state, { type: 'back' })
  assert.deepEqual(state, { kind: 'journal', view: fromIntro })
  assert.equal(state.view.resume.citationIndex, undefined, 'no citation: focus returns to the letter link')
  // Moving on inside the journal drops the resume point, so a later remount starts fresh.
  state = overlayReducer(state, { type: 'navigate', view: { section: 'money', entryId: 'kran', page: 0 } })
  assert.deepEqual(state, { kind: 'journal', view: { section: 'money', entryId: 'kran', page: 0 } })
  const grid = { section: 'food', entryId: 'doogh', page: 1, resume: { scroll: { left: 120, right: 0, spread: 0 }, citationIndex: 0 } }
  state = overlayReducer(state, { type: 'open-letter', view: { mode: 'citation', sentenceIds: ['p03-s16'] }, returnTo: grid })
  assert.equal(overlayReducer(state, { type: 'close' }), null, 'closing the letter closes the journal too')
  assert.deepEqual(overlayReducer(state, { type: 'back' }).view, grid, 'the grid page comes back with the entry')
})

test('the journal’s phone pane and page turns: spread for sections, grid for pages, a slide between phone pages', () => {
  assert.equal(journalPane({}), 'contents')
  assert.equal(journalPane({ pane: 'intro' }), 'intro')
  assert.equal(journalPane({ entryId: 'kran', pane: 'intro' }), 'entry', 'an open entry wins over the intro')
  assert.equal(journalPane({ entryId: 'gone' }, false), 'contents', 'an entry that is not in the section shows the contents')
  const ORDER = ['notes', 'transport', 'food', 'languages', 'money', 'games', 'stamps']
  const at = (section, page, pane, entryId) => ({ section, page, pane, entryId })
  assert.equal(journalTurn(undefined, at('food', 0, 'contents'), false, ORDER), null, 'opening the journal does not turn a page')
  assert.deepEqual(journalTurn(at('food', 0, 'contents'), at('money', 0, 'contents'), false, ORDER), { target: 'spread', direction: 1 })
  assert.deepEqual(journalTurn(at('stamps', 0, 'contents'), at('notes', 0, 'contents'), true, ORDER), { target: 'spread', direction: -1 })
  assert.deepEqual(journalTurn(at('food', 0, 'contents'), at('food', 1, 'contents'), false, ORDER), { target: 'grid', direction: 1 })
  assert.deepEqual(journalTurn(at('food', 1, 'contents'), at('food', 0, 'contents'), true, ORDER), { target: 'grid', direction: -1 })
  assert.deepEqual(journalTurn(at('food', 1, 'entry', 'tea'), at('food', 1, 'entry', 'doogh'), false, ORDER), { target: 'left', direction: 1 })
  assert.equal(journalTurn(at('food', 0, 'entry', 'tea'), at('food', 0, 'entry', 'doogh'), true, ORDER), null, 'a phone has no left page beside the grid')
  assert.deepEqual(journalTurn(at('food', 0, 'contents'), at('food', 0, 'entry', 'tea'), true, ORDER), { target: 'pane', direction: 1 })
  assert.deepEqual(journalTurn(at('money', 0, 'contents'), at('money', 0, 'intro'), true, ORDER), { target: 'pane', direction: 1 })
  assert.deepEqual(journalTurn(at('food', 1, 'entry', 'tea'), at('food', 1, 'contents'), true, ORDER), { target: 'pane', direction: -1 })
  assert.equal(journalTurn(at('money', 0, 'contents'), at('money', 0, 'intro'), false, ORDER), null, 'wide screens show the intro already')
  assert.equal(journalTurn(at('food', 0, 'entry', 'tea'), at('food', 1, 'entry', 'tea'), true, ORDER), null, 'a phone reading page hides the grid')
})

const indexIds = ({ order, firstSeen, collectsAt }) => ({
  order: Object.fromEntries([...order].map(([section, list]) => [section, list.map(({ id }) => id)])),
  firstSeen: Object.fromEntries(firstSeen),
  collectsAt: Object.fromEntries(collectsAt),
})

test('the journal index finds where each entry is first seen, which step collects it, and its slot', () => {
  const a = { ...otherFieldNote, id: 'a' }
  const b = { ...otherFieldNote, id: 'b' }
  const c = { ...otherFieldNote, id: 'c' }
  const soup = { ...otherFieldNote, id: 'soup', section: 'food' }
  const unused = { ...otherFieldNote, id: 'unused' }
  const chapters = [
    { id: 2, steps: [{ id: 'x', paragraphs: mentioning(['a', 'c', 'soup']) }] },
    { id: 1, steps: [{ id: 'first' }, { id: 'second', paragraphs: mentioning(['b', 'missing']) }, { id: 'third', paragraphs: mentioning(['b']) }] },
  ]
  const entries = [unused, a, b, soup, c]
  const index = buildJournalIndex(chapters, entries)
  assert.deepEqual(indexIds(index), {
    order: { notes: ['b', 'a', 'c', 'unused'], food: ['soup'] },
    firstSeen: { b: { chapter: 1, step: 'second' }, a: { chapter: 2, step: 'x' }, c: { chapter: 2, step: 'x' }, soup: { chapter: 2, step: 'x' } },
    // Unknown ids and repeat references collect nothing; a step only collects what it is first to mention.
    collectsAt: { '1/second': ['b'], '2/x': ['a', 'c', 'soup'] },
  })
  assert.equal(index.order.get('notes')[0], b, 'slots hold the entries themselves')

  // Moving a reference to an earlier card moves where the entry is collected and its slot.
  chapters[1].steps[0].paragraphs = mentioning(['c'])
  assert.deepEqual(indexIds(buildJournalIndex(chapters, entries)), {
    order: { notes: ['c', 'b', 'a', 'unused'], food: ['soup'] },
    firstSeen: { c: { chapter: 1, step: 'first' }, b: { chapter: 1, step: 'second' }, a: { chapter: 2, step: 'x' }, soup: { chapter: 2, step: 'x' } },
    collectsAt: { '1/first': ['c'], '1/second': ['b'], '2/x': ['a', 'soup'] },
  })
  assert.deepEqual(stepReferences({ paragraphs: mentioning(['b', 'a']) }), ['b', 'a'])
  assert.deepEqual(stepReferences({}), [])
  assert.deepEqual(stepReferences({ paragraphs: ['x'], journalRefs: ['b'] }), [], 'journalRefs no longer links anything')
})

test('inline mentions count as references: they set first appearance, collecting and slot order', () => {
  const soup = { ...otherFieldNote, id: 'soup', section: 'food' }
  const tea = { ...otherFieldNote, id: 'tea', section: 'food' }
  const bread = { ...otherFieldNote, id: 'bread', section: 'food' }
  const note = { ...otherFieldNote, id: 'note' }
  const chapters = [
    { id: 1, steps: [
      { id: 'inn', paragraphs: ['Supper was {{soup|soup}} and {{tea|tea}}.[[p01-s23]]', 'A {{note|story}} came up.'] },
      { id: 'road', paragraphs: ['More {{tea|tea}} and {{bread|bread}}.'], context: { title: 'Aside', paragraphs: ['{{soup|Soup}} again.'] } },
    ] },
    { id: 2, steps: [{ id: 'later', paragraphs: ['A last {{bread|loaf}}.'] }] },
  ]
  const entries = [bread, note, tea, soup]
  assert.deepEqual(stepReferences(chapters[0].steps[0]), ['soup', 'tea', 'note'], 'mentions in reading order, Field Notes included')
  assert.deepEqual(stepReferences(chapters[0].steps[1]), ['tea', 'bread', 'soup'], 'context mentions follow the narrative; repeats drop')
  assert.deepEqual(indexIds(buildJournalIndex(chapters, entries)), {
    order: { food: ['soup', 'tea', 'bread'], notes: ['note'] },
    firstSeen: { soup: { chapter: 1, step: 'inn' }, tea: { chapter: 1, step: 'inn' }, note: { chapter: 1, step: 'inn' }, bread: { chapter: 1, step: 'road' } },
    collectsAt: { '1/inn': ['soup', 'tea', 'note'], '1/road': ['bread'] },
  })

  // Moving a mention to an earlier card moves where the badge is collected and its slot.
  chapters[0].steps[0].paragraphs = ['Supper was {{bread|bread}}, {{soup|soup}} and {{tea|tea}}.', 'A {{note|story}} came up.']
  assert.deepEqual(indexIds(buildJournalIndex(chapters, entries)), {
    order: { food: ['bread', 'soup', 'tea'], notes: ['note'] },
    firstSeen: { bread: { chapter: 1, step: 'inn' }, soup: { chapter: 1, step: 'inn' }, tea: { chapter: 1, step: 'inn' }, note: { chapter: 1, step: 'inn' } },
    collectsAt: { '1/inn': ['bread', 'soup', 'tea', 'note'] },
  })
  // A mention of an id the journal doesn't have collects nothing.
  chapters[1].steps[0].paragraphs = ['{{ghost|ghost}}']
  assert.equal(buildJournalIndex(chapters, entries).firstSeen.has('ghost'), false)
})

test('a border banner’s stamp is a reference: it is collected first at its step and orders the stamp slots', () => {
  const exit = { id: 'exit', section: 'stamps', title: 'Exit', paragraphs: ['Out.'], stamp: { country: 'A', place: 'B', date: 'C', ink: '#000000', shape: 'round' } }
  const entry = { ...exit, id: 'entry', title: 'Entry' }
  const soup = { ...otherFieldNote, id: 'soup', section: 'food' }
  const chapters = [{ id: 1, steps: [
    { id: 'out', borderEvent: { kind: 'exit', title: 'Leaving', detail: 'Customs', stamp: 'exit' }, paragraphs: ['{{soup|Soup}} first.'] },
    { id: 'in', borderEvent: { kind: 'crossing', title: 'A → B', detail: 'Over', stamp: 'entry' }, paragraphs: ['Past the {{exit|exit}} again.'] },
    { id: 'plain', borderEvent: { kind: 'arrival', title: 'Here', detail: 'No stamp' } },
  ] }]
  assert.deepEqual(stepReferences(chapters[0].steps[0]), ['exit', 'soup'], 'the banner sits above the text, so its stamp comes first')
  assert.deepEqual(stepReferences(chapters[0].steps[2]), [])
  assert.deepEqual(indexIds(buildJournalIndex(chapters, [entry, exit, soup])), {
    order: { stamps: ['exit', 'entry'], food: ['soup'] },
    firstSeen: { exit: { chapter: 1, step: 'out' }, soup: { chapter: 1, step: 'out' }, entry: { chapter: 1, step: 'in' } },
    collectsAt: { '1/out': ['exit', 'soup'], '1/in': ['entry'] },
  })
})

test('the journal validator checks stamp art, banner stamps and that every stamp is collected', () => {
  const sections = [...testSections, { id: 'stamps', label: 'Stamps', title: 'Stamps', intro: ['Intro'], layout: 'stamps' }]
  const check = (chapters, journey) => validateJournal(chapters, journey, sections, { citationPattern, getCitation: () => undefined })
  const art = { country: 'IRAN', place: 'BAZARGAN', date: '23 DEC 1939', ink: '#4c2a73', shape: 'round' }
  const exit = { id: 'iran-exit', section: 'stamps', title: 'Iran: exit', paragraphs: ['Out.'], stamp: art }
  const banner = (stamp, kind = 'exit') => ({ kind, title: 'Leaving Iran', detail: 'Customs', stamp })
  assert.deepEqual(check([{ id: 2, steps: [{ id: 'bazargan', paragraphs: ['x'], borderEvent: banner('iran-exit') }] }], [exit]).issues, [])
  assert.deepEqual(check([{ id: 2, steps: [{ id: 'bazargan', paragraphs: ['Out through {{iran-exit|customs}}.'] }] }], [exit]).issues,
    ["journal/iran-exit: stamp never named by a banner; name it in a step's borderEvent.stamp"], 'a mention alone does not stand in for a banner')
  const { issues } = check([{ id: 2, steps: [
    { id: 'bazargan', paragraphs: ['x'], borderEvent: banner('iran-exit', 'departure') },
    { id: 'gurbulak', paragraphs: ['x'], borderEvent: { ...banner('note'), detail: ' ' } },
    { id: 'kizildize', paragraphs: ['x'], borderEvent: banner('nowhere') },
    { id: 'erzurum', paragraphs: ['A {{note|note}}.'], journalRefs: ['note'] },
  ] }], [
    exit,
    { ...exit, id: 'iconic', icon: { paths: 'M0 0' }, stamp: { ...art, ink: 'purple', shape: 'star', mark: '' } },
    { ...exit, id: 'blank', stamp: undefined },
    { ...otherFieldNote, id: 'note' },
    { ...otherFieldNote, id: 'stamped-note', section: 'notes', stamp: art },
  ])
  assert.deepEqual(issues, [
    'journal/iconic: stamps have stamp art, not an icon',
    'journal/iconic: stamp ink must be a #rrggbb colour',
    'journal/iconic: stamp shape must be one of round, oval, rect',
    'journal/iconic: stamp mark must not be empty',
    'journal/blank: stamps need stamp art with a country, place and date',
    'journal/blank: stamp ink must be a #rrggbb colour',
    'journal/blank: stamp shape must be one of round, oval, rect',
    'journal/stamped-note: field notes have no icon or stamp',
    'chapter 2/bazargan: borderEvent.kind must be one of exit, crossing, control-stop, arrival',
    'chapter 2/gurbulak: borderEvent needs a title and detail',
    'chapter 2/gurbulak: borderEvent.stamp "note" is not a Stamps entry',
    'chapter 2/kizildize: borderEvent.stamp "nowhere" is not a Stamps entry',
    'chapter 2/erzurum: journalRefs no longer exists; link the entry inline in the card text with {{entry-id|visible text}}',
    "journal/iconic: stamp never named by a banner; name it in a step's borderEvent.stamp",
    "journal/blank: stamp never named by a banner; name it in a step's borderEvent.stamp",
    "journal/stamped-note: never referenced; mention it inline in card text with {{entry-id|visible text}}",
  ])
})

test('the journal validator checks mentions, badge icons and counts a mention as a reference', () => {
  const sections = [...testSections, { id: 'food', label: 'Food & Drink', title: 'Food & Drink', intro: ['Intro'], layout: 'icons' }]
  const check = (chapters, journey) => validateJournal(chapters, journey, sections, {
    citationPattern,
    getCitation: (id) => id === 'p08-s28' ? { scan: './scan.jpg', sentence: { de: 'Original', en: 'Translation' } } : undefined,
  })
  const tea = { id: 'tea', section: 'food', title: 'Tea', paragraphs: ['Glasses of it.[[p08-s28]]'], icon: { paths: 'M8 4h8' } }
  const soup = { id: 'soup', section: 'food', title: 'Soup', paragraphs: ['With {{tea|tea}}.'], icon: { paths: 'M3 11h18' } }
  assert.deepEqual(check([{ id: 1, steps: [{ id: 'inn', paragraphs: ['{{tea|Tea}} and {{soup|soup}}.[[p08-s28]]'] }] }], [tea, soup]).issues, [],
    'mentions alone reference an entry')
  const { issues } = check([{ id: 1, steps: [
    { id: 'inn', paragraphs: ['{{tea|tea}}, {{missing|cake}}, {{soup| }} and {{tea tea}}.'], context: { title: 'Aside', paragraphs: ['Stray }} here.'] } },
  ] }], [
    tea,
    { ...soup, icon: undefined },
    { ...soup, id: 'pie', icon: { paths: 'M1 1', label: '' }, paragraphs: ['Like {{nothing|nothing}}.'] },
    { id: 'lonely-food', section: 'food', title: 'Lonely', paragraphs: ['Never mentioned.'], icon: { paths: 'M1 1' } },
  ])
  assert.deepEqual(issues, [
    'journal/soup: food entries need an icon (24×24 stroke path data)',
    'journal/pie: icon label must not be empty',
    'journal/pie: unknown journal mention {{nothing|…}}',
    'chapter 1/inn: unknown journal mention {{missing|…}}',
    'chapter 1/inn: journal mention {{soup|…}} needs visible text',
    'chapter 1/inn: malformed journal mention; use {{entry-id|visible text}}',
    'chapter 1/inn: malformed journal mention; use {{entry-id|visible text}}',
    "journal/pie: never referenced; mention it inline in card text with {{entry-id|visible text}}",
    "journal/lonely-food: never referenced; mention it inline in card text with {{entry-id|visible text}}",
  ])
})

test('stored journal progress parses tolerantly and drops ids the journal no longer has', async () => {
  const server = await createServer({ appType: 'custom', logLevel: 'error', server: { middlewareMode: true } })
  try {
    const { PROGRESS_KEY, parseProgress, serializeProgress } = await server.ssrLoadModule('/src/journal/progress.ts')
    const known = new Set(['a', 'b', 'c'])
    assert.equal(PROGRESS_KEY, 'bhwf.journal.v1')
    assert.deepEqual(parseProgress(null, known), [])
    assert.deepEqual(parseProgress('', known), [])
    assert.deepEqual(parseProgress('{not json', known), [])
    assert.deepEqual(parseProgress('{"a":true}', known), [])
    assert.deepEqual(parseProgress('"a"', known), [])
    assert.deepEqual(parseProgress('["b", "gone", 3, null, "a", "b"]', known), ['b', 'a'])
    assert.equal(serializeProgress(new Set(['b', 'a'])), '["b","a"]')
    assert.deepEqual(parseProgress(serializeProgress(['c', 'a']), known), ['c', 'a'])
  } finally {
    await server.close()
  }
})

test('the progress store collects once, tracks unread, and falls back to memory when storage throws', async () => {
  const server = await createServer({ appType: 'custom', logLevel: 'error', server: { middlewareMode: true } })
  try {
    const { PROGRESS_KEY, READ_KEY, createProgressStore } = await server.ssrLoadModule('/src/journal/progress.ts')
    const known = new Set(['a', 'b', 'c'])
    const saved = new Map([[PROGRESS_KEY, '["c","stale"]']])
    const storage = { getItem: (key) => saved.get(key) ?? null, setItem: (key, value) => saved.set(key, value), removeItem: (key) => saved.delete(key) }
    const store = createProgressStore(known, () => storage)
    let changes = 0
    store.subscribe(() => changes++)
    assert.deepEqual([...store.getCollected()], ['c'])
    assert.equal(store.getUnread().size, 0, 'entries collected before unread markers existed count as read')
    assert.equal(saved.get(READ_KEY), '["c"]', 'and that is stored, so it is decided once')
    const before = store.getCollected()
    const unreadBefore = store.getUnread()
    store.collect(['c', 'unknown'])
    store.collect(undefined)
    store.markRead('c')
    store.markRead('unknown')
    assert.equal(changes, 0, 'nothing new, no change')
    assert.equal(store.getCollected(), before, 'the snapshot keeps its identity')
    assert.equal(store.getUnread(), unreadBefore, 'so does the unread snapshot')
    store.collect(['a'])
    store.collect(['b', 'a'])
    assert.deepEqual([...store.getCollected()], ['c', 'a', 'b'])
    assert.equal(saved.get(PROGRESS_KEY), '["c","a","b"]', 'the collected format is unchanged')
    assert.deepEqual([...store.getUnread()], ['a', 'b'], 'newly collected entries are unread')
    store.markRead('a')
    assert.deepEqual([...store.getUnread()], ['b'])
    assert.equal(saved.get(READ_KEY), '["c","a"]')
    saved.set(PROGRESS_KEY, '["a","b"]')
    store.reload()
    assert.deepEqual([...store.getCollected()], ['a', 'b'], 'another tab’s change is picked up')
    assert.deepEqual([...store.getUnread()], ['b'])

    const fresh = new Map()
    const freshStorage = { getItem: (key) => fresh.get(key) ?? null, setItem: (key, value) => fresh.set(key, value), removeItem: (key) => fresh.delete(key) }
    const newReader = createProgressStore(known, () => freshStorage)
    newReader.collect(['a'])
    assert.deepEqual([...newReader.getUnread()], ['a'], 'a new reader’s first entry is unread')
    assert.deepEqual([...createProgressStore(known, () => freshStorage).getUnread()], ['a'], 'and stays unread after a reload')

    newReader.markRead('b')
    assert.deepEqual([...newReader.getCollected()], ['a'], 'opening an entry early doesn’t collect it')
    newReader.collect(['b'])
    assert.deepEqual([...newReader.getUnread()], ['a'], 'and it isn’t unread once collected')

    const blocked = createProgressStore(known, () => { throw new Error('SecurityError') })
    assert.equal(blocked.getCollected().size, 0)
    blocked.collect(['a', 'b'])
    assert.deepEqual([...blocked.getCollected()], ['a', 'b'])
    assert.deepEqual([...blocked.getUnread()], ['a', 'b'])
    blocked.markRead('b')
    blocked.reload()
    assert.deepEqual([...blocked.getCollected()], ['a', 'b'], 'progress survives in memory')
    assert.deepEqual([...blocked.getUnread()], ['a'])
  } finally {
    await server.close()
  }
})

test('the reader’s place is stored tolerantly and offered back only when they open the site elsewhere', async () => {
  const { PLACE_KEY, createPlaceStore, parsePlace, serializePlace, shouldOfferResume } = await import('../src/story/place.ts')
  const chapters = [{ id: 1, steps: [{ id: 'tehran' }, { id: 'qazvin' }] }, { id: 2, steps: [{ id: 'tabriz' }] }]
  assert.equal(PLACE_KEY, 'bhwf.place.v1')
  assert.equal(parsePlace(null, chapters), null)
  assert.equal(parsePlace('{not json', chapters), null)
  assert.equal(parsePlace('[1]', chapters), null)
  assert.equal(parsePlace('{"chapter":9}', chapters), null, 'a chapter the story no longer has')
  assert.equal(parsePlace('{"chapter":2,"step":"tehran"}', chapters), null, 'a step from another chapter')
  assert.equal(parsePlace('{"chapter":2,"step":3}', chapters), null)
  assert.deepEqual(parsePlace('{"chapter":2}', chapters), { chapter: 2 })
  assert.deepEqual(parsePlace(serializePlace({ chapter: 1, step: 'qazvin' }), chapters), { chapter: 1, step: 'qazvin' })
  assert.equal(serializePlace({ chapter: 2, step: undefined }), '{"chapter":2}')

  const cover = null
  assert.equal(shouldOfferResume({ chapter: 1, step: 'qazvin' }, cover, chapters), true, 'opened at the cover')
  assert.equal(shouldOfferResume({ chapter: 2, step: 'tabriz' }, { chapter: 2 }, chapters), true, 'reopened at the chapter start')
  assert.equal(shouldOfferResume({ chapter: 2, step: 'tabriz' }, { chapter: 2, step: 'tabriz' }, chapters), false, 'already there')
  assert.equal(shouldOfferResume({ chapter: 1 }, cover, chapters), false, 'nothing to return to at the very start')
  assert.equal(shouldOfferResume({ chapter: 2 }, cover, chapters), true, 'a later chapter’s start is worth returning to')
  assert.equal(shouldOfferResume(null, cover, chapters), false)

  const saved = new Map()
  const store = createPlaceStore(chapters, () => ({ getItem: (key) => saved.get(key) ?? null, setItem: (key, value) => saved.set(key, value) }))
  assert.equal(store.load(), null)
  store.save({ chapter: 2, step: 'tabriz' })
  assert.deepEqual(store.load(), { chapter: 2, step: 'tabriz' })
  const blocked = createPlaceStore(chapters, () => { throw new Error('SecurityError') })
  blocked.save({ chapter: 2 })
  assert.equal(blocked.load(), null, 'blocked site data means no resume, not an error')
})

test('the site’s Field Notes follow the journey, with Roadside Villages only on its first card', async () => {
  const { chapters, journalEntries } = await loadStory()
  const { order, firstSeen, collectsAt } = buildJournalIndex(chapters, journalEntries)
  const notes = order.get('notes')
  assert.equal(notes.length, journalEntries.filter(({ section }) => section === 'notes').length)
  assert.equal([...order.values()].flat().length, journalEntries.length, 'every entry has a slot in its section')
  assert.ok(journalEntries.every(({ id }) => firstSeen.has(id)), 'every entry is referenced')
  assert.deepEqual(notes.slice(0, 3).map(({ id }) => id), ['german-jewish-refuge', 'roadside-villages', 'april-1939-plane-crashes'])
  assert.ok(!journalEntries.some(({ id }) => id === 'distance'), 'the map’s distance counter replaced the Distance note')
  assert.equal([...collectsAt.values()].flat().length, journalEntries.length, 'each entry is collected at exactly one step')
  assert.ok(collectsAt.get('1/taserkand').includes('roadside-villages'))
  const roadside = chapters.flatMap((chapter) => chapter.steps
    .filter((step) => stepReferences(step).includes('roadside-villages')).map((step) => `${chapter.id}/${step.id}`))
  assert.deepEqual(roadside, ['1/taserkand'])
  assert.ok(chapters.every((chapter) => chapter.fieldNoteEntries === undefined && chapter.steps.every((step) => step.fieldNoteRefs === undefined && step.journalRefs === undefined)))
})

// Agnostic about how a card links an entry (an inline mention or a border banner's stamp).
test('every journal entry is linked from a card and collected at exactly one step', async () => {
  const { chapters, journalEntries } = await loadStory()
  const known = new Set(journalEntries.map(({ id }) => id))
  const pointedAt = new Map()
  const bannered = new Set()
  const broken = []
  for (const chapter of chapters) {
    for (const step of chapter.steps) {
      const where = `${chapter.id}/${step.id}`
      for (const id of stepReferences(step)) {
        if (!known.has(id)) broken.push(`${where} → ${id}`)
        if (!pointedAt.has(id)) pointedAt.set(id, where)
      }
      if (step.borderEvent?.stamp) bannered.add(step.borderEvent.stamp)
    }
  }
  assert.deepEqual(broken, [], 'every reference names an existing entry')
  assert.deepEqual(journalEntries.filter(({ id }) => !pointedAt.has(id)).map(({ id }) => id), [], 'every entry is pointed at by a card')
  assert.deepEqual(journalEntries.filter(({ section, id }) => section === 'stamps' && !bannered.has(id)).map(({ id }) => id), [],
    'every Passport stamp is named by a banner')
  for (const stamp of bannered) assert.equal(journalEntries.find(({ id }) => id === stamp)?.section, 'stamps', `${stamp} is a Passport entry`)

  const { firstSeen, collectsAt } = buildJournalIndex(chapters, journalEntries)
  const steps = new Set(chapters.flatMap((chapter) => chapter.steps.map((step) => `${chapter.id}/${step.id}`)))
  const collectors = new Map()
  for (const [key, ids] of collectsAt) {
    assert.ok(steps.has(key), `${key} is a real step`)
    for (const id of ids) {
      assert.ok(!collectors.has(id), `${id} is collected at one step only`)
      collectors.set(id, key)
    }
  }
  for (const { id } of journalEntries) {
    assert.ok(collectors.has(id), `${id} has a collecting step`)
    const { chapter, step } = firstSeen.get(id)
    assert.equal(collectors.get(id), `${chapter}/${step}`, `${id} is collected where it is first seen`)
    assert.equal(collectors.get(id), pointedAt.get(id), `${id} is collected by the first card that points at it`)
  }
})

test('Food & Drink: 36 badges collected from inline mentions in journey order, and the old Food note is gone', async () => {
  const { chapters, journalEntries } = await loadStory()
  const { order, firstSeen, collectsAt } = buildJournalIndex(chapters, journalEntries)
  const food = order.get('food')
  assert.equal(food.length, 36)
  assert.ok(food.every(({ icon }) => typeof icon?.paths === 'string' && /^M[\d.]/.test(icon.paths)), 'every Food badge draws an icon')
  assert.equal(journalEntries.some(({ id }) => id === 'food-and-drink'), false)
  assert.ok(chapters.every((chapter) => chapter.steps.every((step) => !stepReferences(step).includes('food-and-drink'))))
  assert.deepEqual(food.slice(0, 5).map(({ id }) => id), ['borscht', 'tea', 'hot-milk', 'roast-chicken', 'fried-potatoes'])
  assert.equal(food.at(-1).id, 'liners-menus')
  assert.deepEqual(collectsAt.get('1/qazvin'), ['borscht', 'tea', 'kran'], 'mentions are collected in reading order, across sections')
  assert.deepEqual(collectsAt.get('2/khoy-to-maku'), ['pistachios', 'yogurt', 'mutton-fat-porridge', 'giant-cigarette'])
  assert.deepEqual(collectsAt.get('4/cetinkaya'), ['smoked-meat', 'biscuits', 'peanuts', 'figs'])
  // Later mentions link to the badge but don't move where it is collected.
  assert.deepEqual(firstSeen.get('lavash'), { chapter: 2, step: 'tabriz-to-khoy' })
  assert.deepEqual(firstSeen.get('coffee'), { chapter: 3, step: 'turkali-retreat' })
  const lavash = journalEntries.find(({ id }) => id === 'lavash')
  assert.equal(lavash.subtitle, '“hand towels”')
  assert.match(lavash.figure.source, /The_making_of_lavash_1906\.jpg$/)
  for (const id of ['samovar', 'doogh']) assert.ok(journalEntries.find((entry) => entry.id === id).figure, `${id} keeps its photo`)
})

test('the journal validator accepts the site’s entries and checks ids, sections and refs', async () => {
  const { chapters, journalEntries, sections, getCitation } = await loadStory()
  assert.deepEqual(validateJournal(chapters, journalEntries, sections, { citationPattern, getCitation }).issues, [])

  assert.deepEqual(checkJournal([
    { id: 1, steps: [{ id: 'first-stop', paragraphs: mentioning(['other-entry', 'shared-entry']) }, { id: 'another-stop', paragraphs: mentioning(['shared-entry']) }] },
  ], [otherFieldNote, sharedFieldNote]), { issues: [], totalReferences: 2, entryCount: 2 })
  const { issues } = checkJournal([
    { id: 1, steps: [{ id: 'first-stop', paragraphs: mentioning(['shared-entry', 'missing', 'other-entry', 'icon-note']) }] },
    { id: 2, steps: [{ id: 'second-stop', paragraphs: ['x'], journalRefs: ['lonely'] }] },
  ], [sharedFieldNote, { ...sharedFieldNote, id: 'Not/Slug' }, { ...sharedFieldNote, id: 'lonely' }, otherFieldNote,
    { ...otherFieldNote, id: 'icon-note', icon: { paths: 'M0 0' } }, { ...sharedFieldNote, section: 'recipes' }])
  assert.deepEqual(issues, [
    'journal/2: invalid journal entry id',
    'journal/icon-note: field notes have no icon or stamp',
    'journal/shared-entry: duplicate journal entry id; ids are unique across the journal',
    'journal/shared-entry: unknown section "recipes"',
    'chapter 2/second-stop: journalRefs no longer exists; link the entry inline in the card text with {{entry-id|visible text}}',
    'chapter 1/first-stop: unknown journal mention {{missing|…}}',
    'journal/lonely: never referenced; mention it inline in card text with {{entry-id|visible text}}',
  ])
  assert.deepEqual(checkJournal([{ id: 1, steps: [{ id: 'first-stop', paragraphs: ['x'] }] }]), { issues: [], totalReferences: 0, entryCount: 0 })
})

test('a card mentions its Field Note inline, with the note glyph, and the entry renders under its own title', async () => {
  const server = await createServer({ appType: 'custom', logLevel: 'error', server: { middlewareMode: true } })
  try {
    const { chapters } = await server.ssrLoadModule('/src/chapters/index.ts')
    const { journalEntries } = await server.ssrLoadModule('/src/journal/index.ts')
    const { StoryCard } = await server.ssrLoadModule('/src/story/StoryCard.tsx')
    const { EntryBody } = await server.ssrLoadModule('/src/journal/EntryBody.tsx')
    const { default: Journal } = await server.ssrLoadModule('/src/journal/Journal.tsx')
    const { collect, resetJournal } = await server.ssrLoadModule('/src/journal/progress.ts')
    resetJournal()
    const noteCount = journalEntries.filter(({ section }) => section === 'notes').length
    const chapter = chapters.find(({ id }) => id === 3)
    const step = chapter.steps.find(({ id }) => id === 'taslicay')
    const entry = journalEntries.find(({ id }) => id === notesMentionedBy(step, journalEntries)[0])
    const card = renderToStaticMarkup(createElement(StoryCard, { chapter, step, previewEntry: () => {} }))
    const body = renderToStaticMarkup(createElement(EntryBody, { entry }))
    const tehran = chapters[0].steps.find(({ id }) => id === 'tehran-departure')
    const tehranCard = renderToStaticMarkup(createElement(StoryCard, { chapter: chapters[0], step: tehran }))
    assert.ok(tehranCard.includes('aria-label="Letter page 2, sentences 11 and 18">p. 2</button>'), 'one link for [[p02-s11]][[p02-s18]]')
    assert.ok(tehranCard.includes('aria-label="Letter pages 1, 4: page 1, sentence 22; page 4, sentences 11–12">pp. 1, 4</button>'))
    assert.doesNotMatch(tehranCard, /<\/sup><sup>/, 'no two citation links side by side')
    assert.equal(entry.id, 'erzincan-relief')
    assert.doesNotMatch(card, /story-field-note|Field Note ·/, 'no Field Note button: the note is linked in the text')
    // A Field Note has no badge, so its mention carries the shared note glyph.
    assert.match(card, new RegExp(`class="mention" aria-haspopup="dialog" title="Open ${entry.title} in your journal">an <span class="mention-tail">earthquake<svg class="badge badge-inline" data-state="collected"[^>]*><path d="M6 3h9l4 4v14H6z`))
    assert.ok(body.includes(`<h2 id="overlay-title" tabindex="-1">${entry.title}</h2>`))
    assert.match(body, /vakit-1939-12-28\.jpg[\s\S]+PD-Turkey/)
    assert.ok(!body.includes('earthquakes-in-turkey'), 'the modern seismic map is no longer shown')
    assert.match(body, /<ol class="entry-timeline">[\s\S]+<p class="entry-timeline-date">Dec 27, 1939<\/p>/)
    assert.match(body, /<section class="entry-sources"[\s\S]+href="https:\/\/doi\.org\/10\.1098\/rsnr\.2020\.0054" target="_blank" rel="noopener noreferrer"/)

    // Nothing found yet: every contents line is redacted but for its chapter, though it can still be chosen.
    const blank = renderToStaticMarkup(createElement(Journal, { view: { section: 'notes' } }))
    assert.equal((blank.match(/data-entry="/g) ?? []).length, noteCount)
    assert.equal((blank.match(/class="journal-contents-blank"/g) ?? []).length, noteCount)
    assert.ok(blank.includes('<span class="sr-only">Not yet found — chapter 3</span>'))
    assert.ok(!blank.includes(`>${entry.title}<`))
    assert.match(blank, /class="journal-redacted"/)
    assert.match(blank, new RegExp(`0 of ${noteCount} found`))

    // Opened early, past the spoiler warning: the entry and its own line show, and it still isn't found.
    const early = renderToStaticMarkup(createElement(Journal, { view: { section: 'notes', entryId: entry.id } }))
    assert.ok(early.includes(`<h2 id="overlay-title" tabindex="-1">${entry.title}</h2>`))
    assert.equal((early.match(/class="journal-contents-blank"/g) ?? []).length, noteCount - 1)
    assert.match(early, />0\/\d+<\/span>/)

    collect([entry.id])
    const open = renderToStaticMarkup(createElement(Journal, { view: { section: 'notes', entryId: entry.id } }))
    assert.match(open, /data-pane="entry"/)
    assert.ok(open.includes(`<h2 id="overlay-title" tabindex="-1">${entry.title}</h2>`))
    assert.match(open, new RegExp(`data-entry="${entry.id}" aria-current="true"`))
    assert.match(open, /aria-current="true">(?:(?!<\/button>).)*?<span class="journal-ribbon-label">Field Notes<\/span> <span class="journal-ribbon-count" aria-hidden="true">1\/\d+<\/span>/)
    assert.doesNotMatch(open, /Fritz’s letter|journal-letter-link/)
    // Phones show an icon and a short word on each ribbon; both are hidden from screen readers, which hear the full name.
    assert.match(open, /<svg class="journal-ribbon-icon"[^>]*aria-hidden="true"/)
    assert.match(open, /<span class="journal-ribbon-short" aria-hidden="true">Speech<\/span><span class="journal-ribbon-label">Languages<\/span>/)
    // The ribbons' row is the open space below the cover, where a click closes the journal.
    assert.match(open, /<nav class="journal-ribbons" aria-label="Journal sections" data-overlay-backdrop="">/)
    const contents = renderToStaticMarkup(createElement(Journal, { view: { section: 'notes' } }))
    assert.match(contents, /data-pane="contents"/)
    assert.match(contents, /<h2 id="overlay-title" tabindex="-1">Field Notes<\/h2>/)
    assert.equal((contents.match(/class="journal-contents-blank"/g) ?? []).length, noteCount - 1)
    assert.match(contents, new RegExp(`1 of ${noteCount} found`))
    collect(journalEntries.map(({ id }) => id))
    const full = renderToStaticMarkup(createElement(Journal, { view: { section: 'notes' } }))
    assert.equal((full.match(/data-entry="/g) ?? []).length, noteCount)
    resetJournal()
  } finally {
    await server.close()
  }
})

test('a mention renders as accent words with the badge, and the Food grid shows silhouettes, finds and the selection', async () => {
  const server = await createServer({ appType: 'custom', logLevel: 'error', server: { middlewareMode: true } })
  try {
    const { chapters } = await server.ssrLoadModule('/src/chapters/index.ts')
    const { journalEntries, journalIndex } = await server.ssrLoadModule('/src/journal/index.ts')
    const { StoryCard } = await server.ssrLoadModule('/src/story/StoryCard.tsx')
    const { default: Journal } = await server.ssrLoadModule('/src/journal/Journal.tsx')
    const { collect, resetJournal } = await server.ssrLoadModule('/src/journal/progress.ts')
    resetJournal()
    const chapter = chapters.find(({ id }) => id === 2)
    const step = chapter.steps.find(({ id }) => id === 'khoy')
    const props = { chapter, step, previewEntry: () => {} }
    const before = renderToStaticMarkup(createElement(StoryCard, props))
    assert.match(before, /<span role="button" tabindex="0" class="mention" aria-haspopup="dialog" title="Open Kebab in your journal"><span class="mention-tail">kebab<svg class="badge badge-inline" data-state="collected"/)
    assert.equal(before.includes('{{'), false)
    collect(['kebab', 'doogh'])
    const after = renderToStaticMarkup(createElement(StoryCard, props))
    assert.match(after, /class="mention"[^>]*><span class="mention-tail">doogh<svg class="badge badge-inline" data-state="collected"/)
    const { Paragraph } = await server.ssrLoadModule('/src/story/Paragraph.tsx')
    assert.doesNotMatch(renderToStaticMarkup(createElement(Paragraph, { text: step.paragraphs.find((text) => text.includes('{{')), openLetter: () => {} })), /role="button"[^>]*class="mention"/, 'no handler, no link')

    const food = journalIndex.order.get('food')
    const kebabPage = Math.floor(food.findIndex(({ id }) => id === 'kebab') / 20)
    const grid = renderToStaticMarkup(createElement(Journal, { view: { section: 'food' } }))
    assert.match(grid, /<h2 id="journal-contents-title" class="journal-contents-title"><span class="journal-contents-section">Food &amp; Drink · <\/span>Badges<\/h2>/)
    assert.equal((grid.match(/class="journal-slot( journal-slot-blank)?"/g) ?? []).length, 20, 'twenty slots on the first page')
    assert.equal((grid.match(/data-state="silhouette"/g) ?? []).length, 18)
    assert.ok(grid.includes('Page 1 of 2'))
    assert.match(grid, /aria-disabled="true"><span aria-hidden="true">‹/)
    assert.match(grid, /2 of 36 found/)
    const second = renderToStaticMarkup(createElement(Journal, { view: { section: 'food', page: 1 } }))
    assert.equal((second.match(/class="journal-slot( journal-slot-blank)?"/g) ?? []).length, 16)
    assert.ok(second.includes('Page 2 of 2'))

    const open = renderToStaticMarkup(createElement(Journal, { view: { section: 'food', entryId: 'doogh' } }))
    assert.equal(kebabPage, 0)
    assert.match(open, /data-entry="doogh" aria-current="true"[^>]*><svg class="badge" data-state="selected"/)
    assert.match(open, /data-entry="kebab" data-unread="true"><svg class="badge" data-state="collected"/)
    // Newly found and not yet opened: a dot on the badge (with words) and on the section ribbon.
    assert.match(open, /Kebab<\/span>[\s\S]*?<span class="unread-dot"><span class="sr-only">, unread<\/span><\/span><\/button>/)
    assert.match(open, /<span class="journal-ribbon-label">Food &amp; Drink<\/span> <span class="journal-ribbon-count" aria-hidden="true">2\/36<\/span><span class="unread-dot" aria-hidden="true"><\/span><span class="sr-only">, 2 of 36 found, 2 unread<\/span>/)
    assert.match(open, /<svg class="badge entry-badge" data-state="collected"[\s\S]+<h2 id="overlay-title" tabindex="-1">Doogh<\/h2>/)
    assert.match(open, /“Dukh”/)
    assert.match(open, /aria-current="true">(?:(?!<\/button>).)*?<span class="journal-ribbon-label">Food &amp; Drink<\/span> <span class="journal-ribbon-count" aria-hidden="true">2\/36<\/span>/)
    // Inside the journal, a mention of an entry not yet found is a link that doesn't name it.
    const kebab = renderToStaticMarkup(createElement(Journal, { view: { section: 'food', entryId: 'kebab' } }))
    assert.match(kebab, /<span role="button" tabindex="0" class="mention"[^>]*><span class="mention-tail">doogh/)
    const porridge = renderToStaticMarkup(createElement(Journal, { view: { section: 'food', entryId: 'mutton-fat-porridge' } }))
    assert.match(porridge, /title="Not yet found">/)
    // Multi-word mentions keep only their last word with the badge.
    const ch2 = renderToStaticMarkup(createElement(StoryCard, { ...props, step: chapter.steps.find(({ id }) => id === 'tabriz-to-khoy') }))
    assert.match(ch2, /title="Open Lavash in your journal">“hand <span class="mention-tail">towels\.”<svg/)
    collect(journalEntries.map(({ id }) => id))
    const full = renderToStaticMarkup(createElement(Journal, { view: { section: 'food', entryId: 'liners-menus' } }))
    assert.ok(full.includes('Page 2 of 2'), 'the page holding the selected badge opens')
    assert.equal((full.match(/data-state="silhouette"/g) ?? []).length, 0)
    resetJournal()
  } finally {
    await server.close()
  }
})

test('eight border banners link and collect their stamps, three of them new exit banners', async () => {
  const server = await createServer({ appType: 'custom', logLevel: 'error', server: { middlewareMode: true } })
  try {
    const { chapters } = await server.ssrLoadModule('/src/chapters/index.ts')
    const { journalEntries, journalIndex } = await server.ssrLoadModule('/src/journal/index.ts')
    const { StoryCard } = await server.ssrLoadModule('/src/story/StoryCard.tsx')
    assert.equal(journalEntries.some(({ id }) => id === 'borders-and-route'), false, 'the Borders & Route note is retired')
    const banners = []
    for (const chapter of chapters) {
      for (const step of chapter.steps) {
        assert.ok(!stepReferences(step).includes('borders-and-route'))
        const stamp = journalEntries.find(({ id }) => id === step.borderEvent?.stamp)
        const card = renderToStaticMarkup(createElement(StoryCard, { chapter, step, stamp }))
        const banner = card.match(/<aside class="border-event" data-kind="([^"]+)" data-collected="false"><button type="button" class="border-event-link" aria-haspopup="dialog"><span class="border-event-body"><span class="border-event-label">([^<]+)<\/span>/)
        assert.equal(Boolean(banner), Boolean(step.borderEvent), `${chapter.id}/${step.id}`)
        assert.doesNotMatch(card, /card-stamp/, 'no stamp is pressed onto the card corner')
        if (!banner) continue
        assert.ok(card.includes(`<span class="border-event-stamp">Passport stamp · <span class="border-event-stamp-title">${stamp.title.replace('&', '&amp;')}</span><span aria-hidden="true">\u00a0→</span></span></span>`))
        // Before it is collected, the slip shows the stamp's dashed outline where it will land.
        assert.match(card, /<span class="border-event-ink"><svg class="stamp" data-state="silhouette"[^>]*aria-hidden="true"/)
        assert.deepEqual(journalIndex.collectsAt.get(`${chapter.id}/${step.id}`)[0], stamp.id, 'the banner’s stamp is the first thing the card collects')
        banners.push([chapter.id, step.id, banner[1], banner[2], stamp.id])
      }
    }
    assert.deepEqual(banners, [
      [2, 'bazargan', 'exit', 'Exit formalities', 'iran-exit'],
      [2, 'border-crossing', 'crossing', 'Border crossing', 'turkey-entry'],
      [5, 'istanbul-deadline', 'exit', 'Exit formalities', 'turkey-exit'],
      [5, 'pythion', 'crossing', 'Border crossing', 'greece-entry'],
      [5, 'piraeus', 'exit', 'Exit formalities', 'greece-exit'],
      [5, 'piraeus-to-brindisi', 'crossing', 'Border crossing', 'italy-entry'],
      [6, 'gibraltar', 'control-stop', 'Wartime control stop', 'gibraltar-control'],
      [6, 'new-york', 'arrival', 'International arrival', 'us-arrival'],
    ])
    const stamps = journalIndex.order.get('stamps')
    assert.deepEqual(stamps.map(({ id }) => id), banners.map((banner) => banner[4]), 'stamp slots follow the journey')
    assert.deepEqual([1, 2, 3, 4, 5, 6].map((chapter) => stamps.filter(({ id }) => journalIndex.firstSeen.get(id).chapter === chapter).length), [0, 2, 0, 0, 4, 2])
    assert.ok(stamps.every(({ stamp, icon }) => stamp && !icon))
    // Without a stamp the banner is plain text, as before.
    const gibraltar = chapters.find(({ id }) => id === 6).steps.find(({ id }) => id === 'gibraltar')
    const plain = renderToStaticMarkup(createElement(StoryCard, { chapter: chapters[5], step: gibraltar }))
    assert.match(plain, /<aside class="border-event" data-kind="control-stop"><div class="border-event-body"><span class="border-event-label">Wartime control stop<\/span><strong>British authorities boarded<\/strong>/)
    assert.doesNotMatch(plain, /border-event-link/)
  } finally {
    await server.close()
  }
})

test('a border banner opens the journal at its stamp, which the Passport grid shows among silhouettes', async () => {
  const server = await createServer({ appType: 'custom', logLevel: 'error', server: { middlewareMode: true } })
  try {
    const { chapters } = await server.ssrLoadModule('/src/chapters/index.ts')
    const { journalEntries } = await server.ssrLoadModule('/src/journal/index.ts')
    const { StoryCard } = await server.ssrLoadModule('/src/story/StoryCard.tsx')
    const { default: Journal } = await server.ssrLoadModule('/src/journal/Journal.tsx')
    const { Stamp } = await server.ssrLoadModule('/src/journal/Stamp.tsx')
    const { collect, resetJournal } = await server.ssrLoadModule('/src/journal/progress.ts')
    resetJournal()
    const chapter = chapters.find(({ id }) => id === 5)
    const step = chapter.steps.find(({ id }) => id === 'piraeus')
    const stamp = journalEntries.find(({ id }) => id === 'greece-exit')
    // StoryCard has no hooks, so its element tree can be walked to the visa slip, which gets the stamp and opener.
    const openEntry = () => {}
    const find = (node) => {
      if (!node || typeof node !== 'object') return undefined
      if (Array.isArray(node)) return node.map(find).find(Boolean)
      if (node.type?.name === 'VisaSlip') return node
      return find(node.props?.children)
    }
    const slip = find(StoryCard({ chapter, step, stamp, openEntry }))
    assert.equal(slip.props.stamp, stamp)
    assert.equal(slip.props.openEntry, openEntry)
    // The slip's stamp is a faint outline until collected, then inked; the slip never carries an unread dot.
    const slipMarkup = () => renderToStaticMarkup(createElement(StoryCard, { chapter, step, stamp, openEntry }))
    assert.match(slipMarkup(), /data-collected="false"[\s\S]*<svg class="stamp" data-state="silhouette"/)
    collect(['greece-exit'])
    assert.match(slipMarkup(), /data-collected="true"[\s\S]*<span class="border-event-stamp-title">Greece: exit, Piraeus<\/span><span aria-hidden="true">\u00a0→<\/span><\/span>[\s\S]*<svg class="stamp" data-state="collected" data-shape="oval"[^>]*aria-hidden="true"/)
    assert.doesNotMatch(slipMarkup(), /unread-dot/)
    resetJournal()
    // The shell turns that into the journal overlay at the stamp's own section and entry.
    assert.deepEqual(overlayReducer(null, { type: 'open-journal', view: { section: stamp.section, entryId: stamp.id } }),
      { kind: 'journal', view: { section: 'stamps', entryId: 'greece-exit' } })

    const blank = renderToStaticMarkup(createElement(Journal, { view: { section: 'stamps' } }))
    assert.match(blank, /data-layout="stamps"/)
    assert.match(blank, /<h2 id="journal-contents-title" class="journal-contents-title">Passport<\/h2>/)
    assert.doesNotMatch(blank, /illustrations|reproductions/, 'the intro doesn’t say the stamps are drawn')
    assert.match(blank, /Gürbulak/)
    assert.equal((blank.match(/<svg class="stamp" data-state="silhouette"/g) ?? []).length, 8)
    assert.doesNotMatch(blank, /<text/, 'silhouettes carry no words')

    collect(['iran-exit', 'greece-exit'])
    const open = renderToStaticMarkup(createElement(Journal, { view: { section: 'stamps', entryId: 'greece-exit' } }))
    assert.match(open, /data-entry="greece-exit" aria-current="true"[^>]*><svg class="stamp" data-state="selected" data-shape="oval"[^>]*aria-hidden="true"/)
    assert.match(open, /data-entry="iran-exit"[^>]*><svg class="stamp" data-state="collected" data-shape="round"/)
    assert.equal((open.match(/data-state="silhouette"/g) ?? []).length, 6)
    assert.match(open, /<svg class="stamp entry-stamp" data-state="collected" data-shape="oval"[^>]*role="img" aria-label="GREECE EXIT stamp: PIRAEUS, 22 JAN 1940"/)
    assert.match(open, /<h2 id="overlay-title" tabindex="-1">Greece: exit, Piraeus<\/h2>/)
    assert.match(open, /aria-current="true">(?:(?!<\/button>).)*?<span class="journal-ribbon-label">Passport<\/span> <span class="journal-ribbon-count" aria-hidden="true">2\/8<\/span>/)
    resetJournal()

    // The stamp's words are real SVG text, and every shape renders them.
    for (const shape of ['round', 'oval', 'rect']) {
      const svg = renderToStaticMarkup(createElement(Stamp, { art: { ...stamp.stamp, shape } }))
      for (const word of ['GREECE', 'EXIT', 'PIRAEUS', '22 JAN 1940']) assert.match(svg, new RegExp(`>${word}</`), `${shape}: ${word}`)
      assert.match(svg, /filter="url\(#stamp[\w-]+-ink\)"/)
    }
  } finally {
    await server.close()
  }
})

test('route measurement keeps backtracking and mixed modes but does not bridge gaps', () => {
  const chapters = [{
    id: 1,
    title: 'Example',
    waypoints: {
      a: { coordinates: [0, 0] },
      b: { coordinates: [1, 0] },
      c: { coordinates: [5, 0] },
      d: { coordinates: [6, 0] },
    },
    steps: [
      { kind: 'leg', path: ['a', 'b', 'a'], transport: { modes: ['train', 'train'] } },
      { kind: 'stop', at: 'b' },
      { kind: 'leg', path: ['c', 'd'], transport: { modes: ['foot', 'sled'] } },
    ],
  }]
  assert.deepEqual(summarizeRouteDistances(chapters), {
    km: 334,
    chapters: [{ id: 1, title: 'Example', km: 334, modes: [{ mode: 'train', km: 222 }, { mode: 'foot/sled', km: 111 }] }],
  })
})

test('each Getting There entry states the distance its legs cover on the map', async () => {
  const { chapters, journalEntries } = await loadStory()
  const transport = journalEntries.filter(({ section }) => section === 'transport')
  const legs = chapters.flatMap((chapter) => chapter.steps.filter((step) => step.kind === 'leg').map((step) => `${chapter.id}/${step.id}`))
  // Every leg of the route is somebody's: each carries the travelers by something in Getting There.
  const covered = new Set(transport.flatMap(({ travelled }) => travelled ?? []))
  assert.deepEqual(legs.filter((key) => !covered.has(key)), [])
  for (const entry of transport) {
    if (entry.travelled) assert.deepEqual(legsKm(chapters, entry.travelled).missing, [], entry.id)
    else assert.match(entry.paragraphs.at(-1), /^Distance traveled this way: /, `${entry.id} says why it has no measured distance`)
  }
  const km = (id) => legsKm(chapters, journalEntries.find((entry) => entry.id === id).travelled)
  // Only single-mode legs count toward the low figure; a sled leg that ends on foot widens the range.
  assert.equal(Math.round(km('hired-car').min), Math.round(km('hired-car').max))
  assert.ok(km('winter-horse-sleds').min < km('winter-horse-sleds').max)
  const total = transport.flatMap(({ travelled }) => travelled ?? []).filter((key, index, all) => all.indexOf(key) === index)
  assert.equal(Math.round(legsKm(chapters, total).max), summarizeRouteDistances(chapters).km, 'the legs add up to the whole route')

  const server = await createServer({ appType: 'custom', logLevel: 'error', server: { middlewareMode: true } })
  try {
    const { EntryBody } = await server.ssrLoadModule('/src/journal/EntryBody.tsx')
    const { journalEntries: live } = await server.ssrLoadModule('/src/journal/index.ts')
    const render = (id) => renderToStaticMarkup(createElement(EntryBody, { entry: live.find((entry) => entry.id === id), openLetter: () => {} }))
    const hired = Math.round(km('hired-car').max / 1.609344).toLocaleString('en-US')
    assert.match(render('hired-car'), new RegExp(`<p>Distance traveled this way: about ${hired} miles, measured along the map’s route.</p>`))
    assert.match(render('horses'), /Distance traveled this way: \d+ to \d+ miles, measured along the map’s route\. The higher figure/)
  } finally {
    await server.close()
  }
})

test('the journal validator checks item copy, citations and figure attribution', () => {
  const result = checkEntries([{
    ...sharedFieldNote, title: ' ', paragraphs: [],
    items: [
      { label: '', paragraphs: [' '] },
      { label: 'Second', paragraphs: ['Missing.[[p99-s99]] Malformed.[[p8-s28]]'] },
    ],
    figure: { ...fieldNoteFigure, licenseUrl: 'http://example.com' },
  }])
  assert.deepEqual(result, {
    issues: [
      'journal/shared-entry: journal entry title is required',
      'journal/shared-entry: paragraphs must not be empty',
      'journal/shared-entry: figure needs an image, alt text, caption, creator, source and open license',
      'journal/shared-entry/item 1: ordered item label is required',
      'journal/shared-entry/item 1: paragraphs must not be empty',
      'journal/shared-entry/item 2: unresolved letter citation p99-s99',
      'journal/shared-entry/item 2: malformed citation; use [[p08-s28]]',
    ],
    totalReferences: 1,
    entryCount: 1,
  })
})

test('the journal validator accepts the CC BY-SA 2.5 figure license', () => {
  const noteWithLicense = (license) => ({
    ...otherFieldNote, figure: { ...fieldNoteFigure, license, licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.5/' },
  })
  assert.deepEqual(checkEntries([noteWithLicense('CC BY-SA 2.5')]), { issues: [], totalReferences: 0, entryCount: 1 })
  assert.deepEqual(checkEntries([noteWithLicense('CC BY 2.5')]).issues, [
    'journal/other-entry: figure needs an image, alt text, caption, creator, source and open license',
  ])
})

test('the journal validator checks supplemental figure attribution', () => {
  const note = { ...sharedFieldNote, additionalFigures: [{ ...fieldNoteFigure, license: 'PD-Italy, PD-1996' }] }
  assert.deepEqual(checkEntries([note]).issues, [])
  assert.deepEqual(checkEntries([{ ...note, additionalFigures: [{ ...note.additionalFigures[0], creator: '' }] }]).issues, [
    'journal/shared-entry/additional figure 1: figure needs an image, alt text, caption, creator, source and open license',
  ])
  assert.deepEqual(checkEntries([{ ...note, additionalFigures: {} }]).issues, [
    'journal/shared-entry: additionalFigures must be an array',
  ])
})

test('field note figures and diagram figures never enter the cover carousel', async () => {
  const chapters = await loadAllChapters()
  const figures = chapterFigures(chapters)
  assert.equal(figures.some((figure) => figure.diagram), false)
  const withExtraFigures = chapters.map((chapter) => chapter.id === 3 ? {
    ...chapter,
    steps: [...chapter.steps, { ...chapter.steps[0], id: 'extra-diagram', figure: { ...fieldNoteFigure, diagram: true } }],
  } : chapter)
  assert.deepEqual(chapterFigures(withExtraFigures), figures)
})

test('the cover carousel leaves reduced motion to CSS without gating photo rotation', () => {
  const carousel = readFileSync(new URL('../src/story/CoverCarousel.tsx', import.meta.url), 'utf8')
  const css = readFileSync(new URL('../src/index.css', import.meta.url), 'utf8')

  assert.match(carousel, /const advancing = count > 1 && visible && !hovering && !captionFocused\s*$/m)
  assert.match(carousel, /const figure = figures\[index\]/)
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)\s*\{\s*\*, \*::before, \*::after\s*\{\s*animation:\s*none\s*!important;\s*transition:\s*none\s*!important;/)
})

test('inactive cover captions size the shared slot without exposing their credits', () => {
  const carousel = readFileSync(new URL('../src/story/CoverCarousel.tsx', import.meta.url), 'utf8')
  const css = readFileSync(new URL('../src/index.css', import.meta.url), 'utf8')

  assert.match(carousel, /figures\.map\(\(image, slide\) => \(\s*<div className="cover-caption" inert=\{slide !== index\}/)
  assert.match(css, /\.cover-figure figcaption\s*\{\s*display:\s*grid;/)
  assert.match(css, /\.cover-caption\s*\{\s*grid-area:\s*1\s*\/\s*1;\s*\}/)
  assert.match(css, /\.cover-caption\[inert\]\s*\{\s*visibility:\s*hidden;\s*\}/)
  assert.match(css, /grid-template-rows: minmax\(5rem, 1fr\) auto;/)
})

test('the wide cover layout reserves vertical room for large text without excluding ultrawide screens', () => {
  const css = readFileSync(new URL('../src/index.css', import.meta.url), 'utf8')

  // An em height floor grows with the reader's default font size; 5/4 takes in 1024×768 and ~1100px windows.
  assert.match(css, /@media \(min-width: 1000px\) and \(min-height: 36em\) and \(min-aspect-ratio: 5\/4\)\s*\{\s*\.cover\s*\{/)
})

test('the cover keeps the title and print together on ultrawide screens and centers the print on phones', () => {
  const css = readFileSync(new URL('../src/index.css', import.meta.url), 'utf8')
  const wide = css.split('@media (min-width: 1000px) and (min-height: 36em) and (min-aspect-ratio: 5/4) {')[1]

  assert.match(wide, /^\s*\.cover \{[^}]*padding: 0 max\(6vw, 50% - 40rem\) max\(5svh, 44px\) max\(5vw, 50% - 40rem\);/)
  assert.match(css, /\n\.cover-portrait \{[^}]*margin: 0 auto /)
})

test('phones held sideways show the print beside the title', () => {
  const css = readFileSync(new URL('../src/index.css', import.meta.url), 'utf8')
  const sideways = css.split('@media (min-width: 35em) and (height < 36em) and (orientation: landscape) {')[1]?.split('@media')[0]

  assert.ok(sideways)
  assert.match(sideways, /\.cover-header \{ grid-area: 2 \/ 1;/)
  assert.match(sideways, /\.cover-portrait \{ grid-area: 2 \/ 2;/)
})

test('the stacked tablet cover gives remaining height to the globe and centers the print', () => {
  const css = readFileSync(new URL('../src/index.css', import.meta.url), 'utf8')
  const tablet = css.split('@media (min-width: 43em) and (min-height: 40em) and (not ((min-width: 1000px) and (min-height: 36em) and (min-aspect-ratio: 5/4))) {')[1]?.split('@media')[0]

  assert.ok(tablet)
  assert.match(tablet, /grid-template-rows: minmax\(clamp\([^)]+\), 1fr\) auto auto;/)
  assert.match(tablet, /justify-items: center;/)
  assert.match(tablet, /\.cover-map \{ justify-self: stretch; height: auto; \}/)
})

test('the landscape tablet print uses an intrinsic photo column beside a stable caption column', () => {
  const css = readFileSync(new URL('../src/index.css', import.meta.url), 'utf8')
  const landscape = css.split('@media (orientation: landscape) {')[1]?.split('@media')[0]

  assert.ok(landscape)
  assert.match(landscape, /grid-template-columns: fit-content\(50%\) min\(47%, 16rem\);/)
  assert.match(landscape, /\.cover-carousel-image \{[^}]+background: none;/)
  assert.match(landscape, /\.cover-carousel-image img \{ width: auto; \}/)
})

test('sideways phones keep the side-by-side story layout, and the CSS and JS agree on the switch', () => {
  const css = readFileSync(new URL('../src/index.css', import.meta.url), 'utf8')
  const prefs = readFileSync(new URL('../src/story/preferences.ts', import.meta.url), 'utf8')
  const stacked = '(width < 1024px) and ((height > 30em) or (orientation: portrait))'
  const sideways = '(width < 1024px) and (height <= 30em) and (orientation: landscape)'

  assert.ok(prefs.includes(`stackedLayout = media('${stacked}')`))
  assert.ok(css.includes(`@media ${stacked} {\n  /* Keep the map pinned above the story`))
  assert.ok(css.includes(`@media (prefers-reduced-motion: no-preference) and ${stacked} {`))
  assert.ok(css.includes('@media (prefers-reduced-motion: no-preference) and ((width >= 1024px) or ((height <= 30em) and (orientation: landscape))) {'))
  // No story rule still switches on width alone, which would stack sideways phones again.
  assert.doesNotMatch(css, /@media \(width < 1024px\) and \(height > 30em\)/)
  const block = css.split(`@media ${sideways} {`)[1]?.split('@media')[0]
  assert.ok(block)
  assert.match(block, /\.story-card \{ max-width: calc\(55vw - 40px\);/)
  assert.match(block, /\.intro-card \{ max-width: calc\(55vw - 40px\);/)
})

test('chapter and step hashes round trip without a server rewrite', () => {
  assert.deepEqual(parseChapterHash(chapterHref(3)), { chapter: 3, step: undefined })
  assert.deepEqual(parseChapterHash(chapterHref(3, 'failed-crossing')), { chapter: 3, step: 'failed-crossing' })
  assert.equal(parseChapterHash('#/chapter/3/invalid-step!'), null)
})

test('Istanbul opens on treatment and Goldenberg before the deadline at the same waypoint', async () => {
  const chapters = await loadAllChapters()
  const { journalEntries } = await loadStory()
  const route = parseChapterHash(new URL('https://example.com/before-he-was-fred/#/chapter/5/istanbul').hash)
  const chapter = chapters.find(({ id }) => id === route.chapter)
  const index = chapter.steps.findIndex(({ id }) => id === route.step)
  assert.ok(index > 0)
  const [arrival, deadline, departure] = chapter.steps.slice(index, index + 3)
  assert.equal(chapter.steps[index - 1].id, 'haydarpasa-to-galata')
  assert.equal(arrival.kind, 'stop')
  assert.equal(arrival.at, 'istanbul')
  assert.match(arrival.paragraphs.join(' '), /university clinic.*Goldenberg/)
  assert.equal(deadline.id, 'istanbul-deadline')
  assert.equal(deadline.kind, 'stop')
  assert.equal(deadline.at, arrival.at)
  assert.deepEqual(stepPoints(chapter, deadline), stepPoints(chapter, arrival))
  assert.equal(departure.id, 'istanbul-to-pythion')

  assert.equal(chapter.journalEntries?.some(({ id }) => id === 'istanbul-deadline') ?? false, false, 'istanbul-deadline is folded into the card')
  assert.deepEqual(notesMentionedBy(deadline, journalEntries), [], 'the ships are Getting There badges, mentioned in the text')
  assert.match(arrival.context.paragraphs.join(' '), /notes from memory/)
  const deadlineText = deadline.paragraphs.join(' ')
  assert.match(deadlineText, /24-hour registration deadline.*more than 14 days/)
  assert.match(deadlineText, /one shoe and one galosh/)
  for (const time of ['9 a.m.', '11 a.m.', '11:30 a.m.', '2 p.m.', '3 p.m.', '5:30 p.m.']) {
    assert.ok(deadlineText.includes(time), `main card should show ${time}`)
  }
  assert.match(departure.paragraphs.join(' '), /four hours.*10:30 p\.m\..*Orient Express/)
})

test('Chapter 4–5 cards carry the passport escort, foot-injury thread, and Egitto sequence without retired recaps', async () => {
  const chapters = await loadAllChapters()
  const prose = (chapterId, stepId) => chapters.find(({ id }) => id === chapterId).steps.find(({ id }) => id === stepId).paragraphs.join(' ')
  assert.match(prose(4, 'horasan-to-hasankale'), /feet threatened to freeze stiff.*mountain boots.*\[\[p11-s02\]\]/)
  assert.match(prose(4, 'hasankale-to-erzurum'), /without their passports.*wait in Hasankale until a train.*by sled after all.*small, fat official/)
  assert.match(prose(4, 'erzurum'), /right heel developed into an abscess.*pocketknife/)
  assert.match(prose(4, 'erzurum-to-landslide'), /galoshes.*Dar-tschy/)
  assert.match(prose(4, 'eskisehir-to-haydarpasa'), /severe pain in his foot.*keep him from sleeping/)
  assert.match(prose(5, 'istanbul'), /rubber galosh.*university clinic.*deep abscess/)
  assert.match(prose(5, 'piraeus'), /same shipping line as the Città di Bari.*“Half dead, we reached the ship at the last second,”.*Egitto(\}\})?, a sister ship/)
})

test('Piraeus keeps its noon-ship entry point and the story marks the missing pages immediately before it', async () => {
  const chapters = await loadAllChapters()
  const route = parseChapterHash(new URL('https://example.com/before-he-was-fred/#/chapter/5/piraeus').hash)
  const chapter = chapters.find(({ id }) => id === route.chapter)
  const index = chapter.steps.findIndex(({ id }) => id === route.step)
  assert.ok(index > 0)
  const [arrival, piraeus] = chapter.steps.slice(index - 1, index + 1)
  assert.equal(arrival.id, 'salonika-to-piraeus')
  assert.equal(piraeus.kind, 'stop')
  assert.equal(piraeus.at, 'piraeus')
  const [breakOff, gap] = arrival.paragraphs.slice(-2)
  assert.match(breakOff, /breaks off mid-sentence.*\[\[p17-s37\]\]$/)
  assert.match(gap, /^The next two pages, 18 and 19, did not survive with the rest of the letter\.$/)
  assert.match(piraeus.paragraphs[0], /noon\.\[\[p20-s01\]\].*exchanged their tickets.*Egitto/)
})

test('the early story cards set up the people, luggage, and events they reference', async () => {
  const [departure, frontier] = await loadAllChapters()
  const prose = (chapter, id) => visibleText(chapter.steps.find((step) => step.id === id).paragraphs.join(' '))
  assert.match(prose(departure, 'tehran'), /^Fritz Riesenfeld was 27, a dentist from Berlin/)
  assert.match(prose(departure, 'tehran-farewell'), /friends he had made there\. He was also grateful .* parents out of .*Nazi Germany/)
  assert.match(prose(departure, 'tehran-departure'), /Strauss, a fellow dentist.*luggage .* earlier bus/)
  assert.match(prose(departure, 'qazvin'), /^Fritz and Strauss/)
  const tabriz = prose(frontier, 'tabriz')
  assert.match(tabriz, /shoes that had been hurting his feet/)
  assert.match(tabriz, /Isaac Rabinowitsch.*Abdil, the manager of a transport firm\./)
  const bazargan = prose(frontier, 'bazargan')
  assert.match(bazargan, /Ismael, their driver, had warned .* two teeth .*director spoke .* the two dentists for help/)
  assert.match(bazargan, /he said two Turkish planes had crashed .* walked among the wreckage/)
})

test('the cover route fits every screen size, clear of the Journal button, the title and the print', async () => {
  const server = await createServer({ appType: 'custom', logLevel: 'error', server: { middlewareMode: true } })
  try {
    const { journey } = await server.ssrLoadModule('/src/story/journey.ts')
    assert.ok(journey.length > 2)
    const { CoverMap } = await server.ssrLoadModule('/src/story/CoverMap.tsx')
    const coverMarkup = renderToStaticMarkup(createElement(CoverMap))
    assert.deepEqual(
      Array.from(coverMarkup.matchAll(/<text class="cover-map-label"[^>]*>([^<]+)<\/text>/g), ([, label]) => label),
      ['Tehran', 'New York City'],
    )
    const { chapters } = await server.ssrLoadModule('/src/chapters/index.ts')
    const finale = chapters.find(({ id }) => id === 6)
    const harbor = finale.waypoints[finale.steps.at(-1).at]
    assert.equal(harbor.label, 'New York Harbor')
    assert.equal(harbor.approximate, true)
    assert.deepEqual(journey.at(-1), harbor.coordinates)
    assert.notDeepEqual(journey.at(-1), [-73.9442, 40.6782], 'the Brooklyn writing location is not the route endpoint')
    for (let index = 1; index < chapters.length; index++) {
      const previous = chapters[index - 1]
      const current = chapters[index]
      const end = previous.waypoints[chapterOverviewEndpoints(previous).at(-1)].coordinates
      const start = current.waypoints[chapterOverviewEndpoints(current)[0]].coordinates
      assert.deepEqual(end, start, `chapters ${previous.id} and ${current.id} share a boundary coordinate`)
      assert.ok(journey.some(([lon, lat]) => lon === start[0] && lat === start[1]), `the route includes the start of chapter ${current.id}`)
    }
    const route = { type: 'LineString', coordinates: journey }
    // Phone, tablet, short laptop, the ~1100px window that used to squash the map, and a large desktop.
    for (const [width, height] of [[375, 302], [390, 316], [768, 612], [1024, 768], [1100, 800], [1366, 650], [2560, 1440]]) {
      const projection = coverMapProjection([width, height], route)
      for (const point of journey) {
        const [x, y] = projection(point)
        assert.ok(x >= 0 && x <= width && y > 60 && y < height, `${point} is on the ${width}×${height} map`)
      }
      const [[left, top], [right, bottom]] = geoPath(projection).bounds(route)
      assert.ok(left >= 24 && right <= width - 24, `the route leaves room for its labels at ${width}×${height}`)
      assert.ok(right - left > width * .7, `the route spans the ${width}×${height} map`)
      assert.ok(top >= 64, `the route clears the Journal button at ${width}×${height}`)
      assert.ok(bottom <= height * .49, `the route stays above the title and the print at ${width}×${height}`)
      const projected = []
      projection.stream({ point: (x, y) => projected.push([x, y]) }).point(...journey[0])
      projection.stream({ point: (x, y) => projected.push([x, y]) }).point(...journey.at(-1))
      assert.equal(projected.length, 2)
      assert.ok(projected[0][0] > projected[1][0], 'the route runs from Tehran in the east to New York Harbor in the west')
    }
  } finally {
    await server.close()
  }
})

/** A WebP's pixel size from its header: lossy (VP8), lossless (VP8L) or extended (VP8X). */
function webpSize(bytes) {
  assert.equal(bytes.toString('ascii', 0, 4), 'RIFF')
  assert.equal(bytes.toString('ascii', 8, 12), 'WEBP')
  const chunk = bytes.toString('ascii', 12, 16)
  if (chunk === 'VP8X') return [1 + bytes.readUIntLE(24, 3), 1 + bytes.readUIntLE(27, 3)]
  if (chunk === 'VP8L') {
    const bits = bytes.readUInt32LE(21)
    return [1 + (bits & 0x3fff), 1 + ((bits >> 14) & 0x3fff)]
  }
  assert.equal(chunk, 'VP8 ')
  return [bytes.readUInt16LE(26) & 0x3fff, bytes.readUInt16LE(28) & 0x3fff]
}

test('figures shown whole declare their real size, so the page does not jump when they load', async () => {
  const server = await createServer({ appType: 'custom', logLevel: 'error', server: { middlewareMode: true } })
  try {
    const { chapters } = await server.ssrLoadModule('/src/chapters/index.ts')
    const figures = chapters.flatMap((chapter) => chapter.steps.flatMap((step) => [step.figure, ...(step.additionalFigures ?? [])]))
      .filter((figure) => figure?.width !== undefined || figure?.diagram)
    assert.ok(figures.some((figure) => figure.diagram), 'the chapters have diagram figures to check')
    for (const figure of figures) {
      const file = new URL(`..${figure.src.split('?')[0].replace(/^\/before-he-was-fred/, '')}`, import.meta.url)
      assert.deepEqual([figure.width, figure.height], webpSize(readFileSync(file)), figure.src)
    }
  } finally {
    await server.close()
  }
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
  const { calibration: _, ...uncalibrated } = page('09')
  assert.deepEqual(sentenceHighlights(uncalibrated, uncalibrated.sentences[0]), [])
})

test('every scanned page is calibrated and every sentence highlights inside its scan', () => {
  for (const letterPage of allCanonicalPages()) {
    const { calibration } = letterPage
    assert.ok(calibration, `page ${letterPage.page} has no calibration`)
    for (const sentence of letterPage.sentences) {
      const highlights = sentenceHighlights(letterPage, sentence)
      assert.ok(highlights.length > 0, `${sentence.id} draws no highlight`)
      for (const { bounds: [left, top, right, bottom] } of highlights) {
        assert.ok(left >= 0 && right <= calibration.width && top >= 0 && bottom <= calibration.height, `${sentence.id} leaves the scan`)
      }
    }
  }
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

  // One crop fits every cited sentence.
  const page2 = book.pages.find(({ page }) => page === 2)
  const highlights = page2.sentences.filter(({ id }) => id === 'p02-s11' || id === 'p02-s18').flatMap((sentence) => sentenceHighlights(page2, sentence))
  const crop = scanCrop(page2.calibration.width, page2.calibration.height, highlights)
  for (const { bounds: [left, top, right, bottom] } of highlights) {
    assert.ok(left >= crop.left - 1 && right <= crop.left + crop.width + 1 && top >= crop.top - 1 && bottom <= crop.top + crop.height + 1)
  }

  const startOf20 = book.getCitation('p20-s01')
  const mid8 = book.getCitation('p08-s28')
  assert.equal(book.getCitation('p18-s01'), undefined)
  assert.ok(sentenceHighlights(mid8.page, mid8.sentence).length > 0)
  assert.ok(sentenceHighlights(startOf20.page, startOf20.sentence).length > 0)
})

test('overview pins and endpoint labels follow actual first and last story-step waypoints across all six chapters', async () => {
  const chapters = await loadAllChapters()
  assert.equal(chapters.length, 6)

  const byId = new Map(chapters.map((chapter) => [chapter.id, chapter]))
  assert.deepEqual(chapterOverviewEndpoints(byId.get(2)), ['tabriz', 'kizildize'])
  assert.deepEqual(chapterOverviewEndpoints(byId.get(4)), ['delal', 'haydarpasa'])
  assert.equal(byId.get(4).waypoints.delal.approximate, true)
  assert.deepEqual(chapterOverviewEndpoints(byId.get(5)), ['haydarpasa', 'naples'])
  assert.deepEqual(chapterOverviewEndpoints(byId.get(6)), ['naples', 'new-york'])

  for (const chapter of chapters) {
    const endpoints = chapterOverviewEndpoints(chapter)
    const stopIds = new Set(chapter.steps.filter((s) => s.kind === 'stop').map((s) => s.at))
    const points = Object.values(chapter.waypoints).map(({ coordinates }) => coordinates)

    for (const [width, height, stacked] of [[1440, 900, false], [390, 380, true]]) {
      const view = frameMap(points, width, height, true, stacked)
      const places = layoutMapPlaces({ chapter, active: -1, view, width, height })
      const ids = places.map((place) => place.id)

      assert.equal(new Set(ids).size, ids.length, `chapter ${chapter.id} has duplicate overview pins`)
      for (const stopId of stopIds) {
        assert.ok(ids.includes(stopId), `chapter ${chapter.id} missing stop pin "${stopId}" at ${width}x${height}`)
      }
      for (const endpointId of endpoints) {
        const place = places.find((item) => item.id === endpointId)
        assert.ok(place, `chapter ${chapter.id} missing overview endpoint pin "${endpointId}" at ${width}x${height}`)
        assert.ok(place.label, `chapter ${chapter.id} missing overview endpoint label "${endpointId}" at ${width}x${height}`)
        assert.ok(place.label.x >= 3 && place.label.x + place.label.width <= width - 3)
        assert.ok(place.label.y > 45 && place.label.y < height - 12)
      }
      const labelled = places.filter((place) => place.label)
      assert.equal(labelled.length, endpoints.length, `chapter ${chapter.id} should only label overview endpoints`)
      if (labelled.length === 2) {
        const [a, b] = labelled.map((p) => p.label)
        const overlaps = Math.abs(a.y - b.y) < 16 && a.x < b.x + b.width + 4 && a.x + a.width + 4 > b.x
        assert.equal(overlaps, false, `chapter ${chapter.id} overview endpoint labels overlap at ${width}x${height}`)
      }
    }
  }
})

test('optional step water palette activates Marmara blue on Chapter 4 approach and arrival while clearing frost', async () => {
  assert.equal(isWaterPalette('marmara'), true)
  assert.equal(isWaterPalette('ocean'), false)
  assert.equal(isWaterPalette(undefined), false)

  const css = readFileSync(new URL('../src/index.css', import.meta.url), 'utf8')
  assert.match(css, /--color-map-sea-marmara:\s*#[0-9a-f]{6};/i)
  assert.match(css, /\.map\[data-water="marmara"\]\s*\{/)
  assert.match(css, /\.map-sea\s*\{[^}]*transition:\s*fill\s+\d+ms/)
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)[\s\S]*transition:\s*none\s*!important/)

  const globeSource = readFileSync(new URL('../src/story/Globe.tsx', import.meta.url), 'utf8')
  assert.match(globeSource, /data-water=\{step\?\.water\}/)
  assert.doesNotMatch(globeSource, /chapter\.id/)

  const chapters = await loadAllChapters()
  const ch4 = chapters.find((chapter) => chapter.id === 4)
  const eskisehir = ch4.steps.find((step) => step.id === 'eskisehir')
  const marmaraLeg = ch4.steps.find((step) => step.id === 'eskisehir-to-haydarpasa')
  const haydarpasa = ch4.steps.find((step) => step.id === 'haydarpasa')

  assert.equal(eskisehir.water, undefined)
  assert.equal(marmaraLeg.water, 'marmara')
  assert.equal(haydarpasa.water, 'marmara')
  for (const step of ch4.steps) {
    if (step.id !== 'eskisehir-to-haydarpasa' && step.id !== 'haydarpasa') {
      assert.equal(step.water, undefined, `unexpected water palette on chapter 4 step "${step.id}"`)
    }
  }
})

test('short Bazargan -> Gürbulak leg separates endpoints and labels on 390px mobile and desktop while guarding coincident points', async () => {
  const chapters = await loadAllChapters()
  const ch2 = chapters.find((chapter) => chapter.id === 2)
  const stepIndex = ch2.steps.findIndex((step) => step.id === 'border-crossing')
  const step = ch2.steps[stepIndex]

  assert.deepEqual(ch2.waypoints.bazargan.coordinates, [44.3855, 39.3891])
  assert.deepEqual(ch2.waypoints.gurbulak.coordinates, [44.3525, 39.4164])

  for (const [width, height, stacked, minSep] of [[390, 380, true, 60], [1440, 900, false, 100]]) {
    const view = frameMap(stepPoints(ch2, step), width, height, false, stacked)
    const places = layoutMapPlaces({ chapter: ch2, active: stepIndex, view, width, height })
    const bazargan = places.find((place) => place.id === 'bazargan')
    const gurbulak = places.find((place) => place.id === 'gurbulak')

    assert.ok(bazargan && gurbulak, `missing leg endpoints at ${width}x${height}`)
    const distance = Math.hypot(bazargan.x - gurbulak.x, bazargan.y - gurbulak.y)
    assert.ok(distance >= minSep, `expected >= ${minSep}px separation at ${width}x${height}, got ${distance.toFixed(1)}px`)
    assert.ok(bazargan.label && gurbulak.label, `expected both endpoint labels at ${width}x${height}`)

    const a = bazargan.label
    const b = gurbulak.label
    const overlaps = Math.abs(a.y - b.y) < 16 && a.x < b.x + b.width + 4 && a.x + a.width + 4 > b.x
    assert.equal(overlaps, false, `short-leg endpoint labels overlap at ${width}x${height}`)
  }

  // Coincident and near-coincident points stay finite at the normal stop scale limit
  const singleStop = frameMap([[44.3855, 39.3891]], 390, 380, false, true)
  const coincident = frameMap([[44.3855, 39.3891], [44.3855, 39.3891]], 390, 380, false, true)
  const nearCoincident = frameMap([[44.3855, 39.3891], [44.38555, 39.38915]], 390, 380, false, true)
  assert.equal(coincident.scale, singleStop.scale)
  assert.equal(nearCoincident.scale, singleStop.scale)
  assert.ok(Number.isFinite(coincident.scale) && Number.isFinite(coincident.offset[0]) && Number.isFinite(coincident.offset[1]))

  // Normal medium leg is not distorted by the short-leg boost
  const normalLeg = ch2.steps.find((s) => s.id === 'tabriz-to-khoy')
  const normalView = frameMap(stepPoints(ch2, normalLeg), 1440, 900, false, false)
  assert.ok(normalView.scale <= 1440 / (2.4 * Math.PI / 180) + 1e-6)
})

test('mobile leg labels stay inside the pinned map and endpoints paint after mid-route pins', async () => {
  const chapters = await loadAllChapters()
  const byId = new Map(chapters.map((chapter) => [chapter.id, chapter]))
  const mobileMapBottom = 380 - 12

  for (const [chapterId, stepId, departureId] of [
    [4, 'eskisehir-to-haydarpasa', 'eskisehir'],
    [5, 'piraeus-to-brindisi', 'piraeus'],
  ]) {
    const chapter = byId.get(chapterId)
    const index = chapter.steps.findIndex((step) => step.id === stepId)
    const view = frameMap(stepPoints(chapter, chapter.steps[index]), 390, 380, false, true)
    const places = layoutMapPlaces({ chapter, active: index, view, width: 390, height: 380 })
    const departure = places.find((place) => place.id === departureId)
    assert.ok(departure?.label, `expected departure label for ch${chapterId}/${stepId} on mobile`)
    assert.ok(departure.label.y <= mobileMapBottom, `expected ${departureId} label inside the mobile map (${mobileMapBottom}px), got ${departure.label.y}px`)
  }

  const ch6 = byId.get(6)
  const atlanticIndex = ch6.steps.findIndex((step) => step.id === 'the-atlantic')
  const view = frameMap(stepPoints(ch6, ch6.steps[atlanticIndex]), 390, 380, false, true)
  const places = layoutMapPlaces({ chapter: ch6, active: atlanticIndex, view, width: 390, height: 380 })
  const harborIndex = places.findIndex((place) => place.id === 'new-york')
  const bightIndex = places.findIndex((place) => place.id === 'new-york-bight')
  assert.ok(harborIndex >= 0 && bightIndex >= 0)
  assert.ok(harborIndex > bightIndex, 'expected New York Harbor endpoint pin to paint after mid-route New York Bight pin')
})

test('Tahir Pass recut keeps failed-crossing at the setup, separates the Jan 1 turnaround from the Jan 6 crest, and carries no inline schematic (feedback #14)', async () => {
  const chapters = await loadAllChapters()
  const ch3 = chapters.find((chapter) => chapter.id === 3)
  assert.deepEqual(parseChapterHash('#/chapter/3/failed-crossing'), { chapter: 3, step: 'failed-crossing' })

  const setupIndex = ch3.steps.findIndex((step) => step.id === 'failed-crossing')
  assert.ok(setupIndex >= 0)
  const [setup, whiteout, retreat, wait, crossing] = ch3.steps.slice(setupIndex, setupIndex + 5)

  assert.equal(setup.id, 'failed-crossing')
  assert.equal(setup.kind, 'leg')
  assert.deepEqual(setup.path, ['eleskirt', 'turkali'])
  assert.equal(setup.steady, undefined)

  assert.equal(whiteout.id, 'tahir-whiteout')
  assert.equal(whiteout.kind, 'leg')
  assert.deepEqual(whiteout.path, ['turkali', 'tahir-turnaround', 'turkali'])
  assert.equal(whiteout.path.includes('tahir-pass'), false, 'Jan 1 whiteout must not visit tahir-pass')
  assert.equal(ch3.waypoints['tahir-turnaround'].approximate, true)
  assert.equal(whiteout.steady, true)

  assert.equal(retreat.id, 'turkali-retreat')
  assert.equal(retreat.kind, 'stop')
  assert.equal(retreat.at, 'turkali')
  assert.equal(retreat.steady, true)

  assert.equal(wait.id, 'turkali')
  assert.equal(wait.kind, 'stop')
  assert.equal(wait.at, 'turkali')
  assert.equal(wait.steady, true)
  assert.deepEqual(
    frameMap(stepPoints(ch3, retreat), 1440, 900, false, false),
    frameMap(stepPoints(ch3, wait), 1440, 900, false, false),
    'same-location Türkali beats keep identical framing',
  )

  assert.equal(crossing.id, 'tahir-crossing')
  assert.equal(crossing.kind, 'leg')
  assert.deepEqual(crossing.path, ['turkali', 'tahir-pass', 'tahir', 'delal'])
  assert.equal(crossing.steady, undefined)

  for (const retired of ['two-trucks', 'tahir-attempts', 'turkali-refuge']) {
    assert.equal(ch3.journalEntries?.some(({ id }) => id === retired) ?? false, false, `${retired} is folded into the cards`)
    assert.equal(ch3.steps.some((step) => stepReferences(step).includes(retired)), false)
  }
  const diagrams = ch3.steps.flatMap(({ figure }) => figure?.diagram ? [figure] : [])
  assert.equal(diagrams.length, 0, 'Tahir schematics are no longer shown on the crossing cards')
})

test('Chapter 3 cards carry the truck, sled, storm and cold-feet story without field note drawers', async () => {
  const ch3 = (await loadAllChapters()).find((chapter) => chapter.id === 3)
  const text = (id) => ch3.steps.find((step) => step.id === id).paragraphs.join(' ')
  const ids = ch3.steps.map(({ id }) => id)
  const fordIntroduced = ids.indexOf('kizildize')
  assert.ok(ch3.steps.slice(0, fordIntroduced).every((step) => !/Ford/.test(step.paragraphs.join(' '))), 'Ford is introduced at Kızıldize')
  assert.match(text('kizildize'), /Ford/)
  assert.match(text('kizildize'), /like wolves/)
  assert.match(text('night-drive'), /feet went numb/)
  assert.match(text('taslicay'), /On a map/)
  assert.match(text('broken-axle'), /rear axle/)
  assert.match(text('broken-axle'), /horse sled/)
  assert.match(text('broken-axle'), /overturned/)
  assert.match(text('broken-axle'), /Strauss’s cases/)
  assert.match(text('karakose'), /feet, which were frozen stiff/)
  assert.match(text('failed-crossing'), /Tahir Mountains/)
  assert.match(text('tahir-whiteout'), /5m ahead/)
  assert.match(text('tahir-whiteout'), /Over an hour/)
  assert.match(text('tahir-whiteout'), /up to his neck/)
  assert.match(text('turkali-retreat'), /rolled 3 m down the slope/)
  assert.match(text('turkali-retreat'), /The two luggage sleds stayed on the mountain/)
  assert.match(text('turkali-retreat'), /froze stiff/)
  assert.match(text('tahir-crossing'), /audience was meanwhile crawling out of the snow/)
  assert.match(text('tahir-crossing'), /indicated to the people that they should undress/)
  assert.match(text('night-drive'), /a lonely house/)
})

test('Tahir Pass steps lay out non-overlapping labels on 390px mobile and desktop and isolate attempt pins', async () => {
  const chapters = await loadAllChapters()
  const ch3 = chapters.find((chapter) => chapter.id === 3)
  const cases = [
    ['failed-crossing', ['eleskirt', 'turkali'], ['tahir-turnaround', 'tahir-pass']],
    ['tahir-whiteout', ['turkali', 'tahir-turnaround'], ['tahir-pass', 'tahir']],
    ['turkali-retreat', ['turkali'], ['tahir-turnaround', 'tahir-pass']],
    ['turkali', ['turkali'], ['tahir-turnaround', 'tahir-pass']],
    ['tahir-crossing', ['turkali', 'delal'], ['tahir-turnaround']],
  ]

  for (const [stepId, requiredLabels, forbiddenPins] of cases) {
    const index = ch3.steps.findIndex((step) => step.id === stepId)
    const step = ch3.steps[index]
    for (const [width, height, stacked] of [[390, 380, true], [1440, 900, false]]) {
      const view = frameMap(stepPoints(ch3, step), width, height, false, stacked)
      const places = layoutMapPlaces({ chapter: ch3, active: index, view, width, height })

      for (const forbidden of forbiddenPins) {
        assert.equal(places.some((place) => place.id === forbidden), false, `unexpected pin "${forbidden}" on ${stepId}`)
      }
      for (const required of requiredLabels) {
        const place = places.find((item) => item.id === required)
        assert.ok(place?.label, `missing label for "${required}" on ${stepId} at ${width}x${height}`)
        assert.ok(place.label.x >= 3 && place.label.x + place.label.width <= width - 3)
        assert.ok(place.label.y > 45 && place.label.y <= height - 12)
      }
      const labelled = places.filter((place) => place.label)
      for (let i = 0; i < labelled.length; i++) {
        for (let j = i + 1; j < labelled.length; j++) {
          const a = labelled[i].label
          const b = labelled[j].label
          const overlaps = Math.abs(a.y - b.y) < 16 && a.x < b.x + b.width + 4 && a.x + a.width + 4 > b.x
          assert.equal(overlaps, false, `overlapping labels on ${stepId} at ${width}x${height}: "${a.text}" vs "${b.text}"`)
        }
      }
    }
  }
})

test('steady map presentation is opt-in and leaves traveling steps and other chapters unchanged', async () => {
  const globeSource = readFileSync(new URL('../src/story/Globe.tsx', import.meta.url), 'utf8')
  const css = readFileSync(new URL('../src/index.css', import.meta.url), 'utf8')

  assert.match(globeSource, /const steady = Boolean\(step\?\.steady\)/)
  assert.match(globeSource, /useAnimatedView\(target, reduced \|\| steady\)/)
  assert.match(globeSource, /className="route-active route-steady"/)
  assert.match(globeSource, /\{current && !steady && <circle className="map-pulse"/)
  assert.match(globeSource, /data-steady=\{steady \? 'true' : undefined\}/)
  assert.match(css, /\.route-active\.route-steady\s*\{\s*stroke-dasharray:\s*none;\s*animation:\s*none;\s*\}/)

  const chapters = await loadAllChapters()
  const steadySteps = chapters.flatMap((chapter) =>
    chapter.steps.filter((step) => step.steady).map((step) => `${chapter.id}/${step.id}`),
  )
  assert.deepEqual(steadySteps, ['3/tahir-whiteout', '3/turkali-retreat', '3/turkali', '4/erzincan-tents', '6/brooklyn', '6/together-again', '6/fred'])
  for (const chapter of chapters) {
    for (const step of chapter.steps) {
      if (!steadySteps.includes(`${chapter.id}/${step.id}`)) {
        assert.equal(step.steady, undefined, `unexpected steady flag on ${chapter.id}/${step.id}`)
      }
    }
  }
})

test('Erzincan opens on arrival, holds the same frame for the tents, and shares one relief dossier with Taşlıçay and Sivas', async () => {
  const { chapters, journalEntries } = await loadStory()
  const ch3 = chapters.find((chapter) => chapter.id === 3)
  const ch4 = chapters.find((chapter) => chapter.id === 4)
  for (const step of ['erzincan', 'sivas']) assert.deepEqual(parseChapterHash(`#/chapter/4/${step}`), { chapter: 4, step })

  const ids = ch4.steps.map((step) => step.id)
  const arrivalIndex = ids.indexOf('erzincan')
  assert.deepEqual(ids.slice(arrivalIndex - 1, arrivalIndex + 3), ['landslide-to-erzincan', 'erzincan', 'erzincan-tents', 'erzincan-to-cetinkaya'])
  const [transfer, arrival, tents] = ch4.steps.slice(arrivalIndex - 1, arrivalIndex + 2)
  assert.deepEqual(transfer.path, ['landslide', 'erzincan'])
  assert.equal(arrival.title, 'Four hours in Erzincan')
  assert.equal(arrival.kind, 'stop')
  assert.equal(arrival.steady, undefined)
  assert.equal(tents.kind, 'stop')
  assert.equal(tents.at, arrival.at)
  assert.equal(tents.steady, true)
  assert.equal(ch4.waypoints.erzincan.approximate, true, 'the modern city point is an approximate location for the visit')
  for (const [width, height, stacked] of [[390, 380, true], [1440, 900, false]]) {
    assert.deepEqual(
      frameMap(stepPoints(ch4, tents), width, height, false, stacked),
      frameMap(stepPoints(ch4, arrival), width, height, false, stacked),
      'the tents keep the arrival frame',
    )
  }
  const legsBefore = (index) => ch4.steps.slice(0, index).filter((step) => step.kind === 'leg').length
  assert.equal(legsBefore(arrivalIndex + 1), legsBefore(arrivalIndex), 'no new traveled segment between arrival and tents')

  const arrivalText = arrival.paragraphs.join(' ')
  assert.match(arrivalText, /more than 13,000/)
  assert.match(arrival.context.paragraphs.join(' '), /about 33,000/, 'the regional toll stays on the card as context')
  assert.match(tents.paragraphs.join(' '), /tents/)

  const sivas = ch4.steps.find((step) => step.id === 'sivas')
  assert.match(sivas.paragraphs[0], /−28 °C/)
  assert.match(sivas.paragraphs[1], /14-year-old boy/)
  assert.doesNotMatch(sivas.figure.caption, /not a photograph of the relief trains/)
  assert.match(sivas.figure.caption, /arrived here at 9 p\.m\. on January 13/)

  const dossier = journalEntries.find(({ id }) => id === 'erzincan-relief')
  assert.ok(chapters.every((chapter) => !chapter.journalEntries?.some(({ id }) => id === 'erzincan-relief')), 'defined once, as a journey-wide entry')
  const referrers = chapters.flatMap((chapter) => chapter.steps
    .filter((step) => stepReferences(step).includes('erzincan-relief'))
    .map((step) => `${chapter.id}/${step.id}`))
  assert.deepEqual(referrers, ['3/taslicay', '4/erzincan', '4/erzincan-tents', '4/sivas'])
  for (const step of [ch3.steps.find(({ id }) => id === 'taslicay'), arrival, tents, sivas]) {
    assert.ok(notesMentionedBy(step, journalEntries).includes(dossier.id))
  }

  const dossierText = [...dossier.paragraphs, ...dossier.items.flatMap((item) => item.paragraphs)].join(' ')
  assert.doesNotMatch(dossierText, /UTC|international catalogs|disagreement/, 'no aside about catalog time zones')
  for (const fact of ['1:57 a.m.', '32,700', '33,000', 'more than 13,000', 'tents', 'freight trains']) {
    assert.ok(dossierText.includes(fact), `dossier should mention ${fact}`)
  }
  assert.equal(dossier.timeline, true, 'the dossier is drawn as a dated timeline')
  assert.ok(dossier.items.every((item) => item.date), 'every timeline item has a date')
  assert.match(dossier.figure.src, /erzincan-ruins-1939/, 'a period photograph of the ruins leads the dossier')
  assert.deepEqual(dossier.additionalFigures.map(({ src }) => src.split('/').pop()), ['salt-anatolia-ruins-1939.webp', 'vakit-1939-12-28.jpg'], 'the modern seismic map is no longer shown')
  const taslicay = ch3.steps.find(({ id }) => id === 'taslicay')
  assert.equal(taslicay.context, undefined, 'the earthquake is told in the Taşlıçay narrative, not a footer')
  assert.match(visibleText(taslicay.paragraphs.join(' ')), /earthquake destroyed the city of Erzincan/)
})

test('the new cultural and ship cards resolve to their journal entries', async () => {
  const { chapters, journalEntries } = await loadStory()
  const expectations = [
    [1, 'taserkand', ['roadside-villages']],
    [2, 'tabriz', []],
    [3, 'taslicay', ['erzincan-relief']],
    [3, 'kizildize', []],
    [4, 'erzincan-to-cetinkaya', []],
    [4, 'erzurum', []],
    [4, 'eskisehir-to-haydarpasa', []],
    [5, 'istanbul-deadline', []],
    [5, 'piraeus', []],
    [5, 'piraeus-to-brindisi', []],
    [5, 'naples', []],
    [6, 'naples-to-gibraltar', []],
    [6, 'the-atlantic', []],
    [6, 'new-york', []],
  ]
  const byChapter = new Map(chapters.map((chapter) => [chapter.id, chapter]))
  for (const [chapterId, stepId, ids] of expectations) {
    const step = byChapter.get(chapterId).steps.find(({ id }) => id === stepId)
    assert.deepEqual(notesMentionedBy(step, journalEntries), ids, stepId)
  }

  // The ships moved from Field Notes to Getting There with their content, and are collected by mentions.
  const { firstSeen } = buildJournalIndex(chapters, journalEntries)
  for (const id of ['citta-di-bari', 'egitto', 'conte-di-savoia']) assert.equal(journalEntries.find((entry) => entry.id === id).section, 'transport', id)
  assert.deepEqual(firstSeen.get('citta-di-bari'), { chapter: 5, step: 'istanbul' })
  assert.deepEqual(firstSeen.get('egitto'), { chapter: 5, step: 'piraeus' })
  assert.deepEqual(firstSeen.get('conte-di-savoia'), { chapter: 5, step: 'naples' })
  const citta = journalEntries.find(({ id }) => id === 'citta-di-bari')
  assert.ok(citta.paragraphs[1].includes('[[p20-s03]]'), 'cites the ticket exchange, not the luggage transfer')
  assert.match(citta.figure.source, /MN_Citt%C3%A0_di_Bari1\.PNG$/)
  assert.match(citta.additionalFigures[0].source, /Esplosione_CdBari\.PNG$/)
  const egitto = journalEntries.find(({ id }) => id === 'egitto')
  assert.equal(egitto.figure.source, 'https://it.wikipedia.org/wiki/File:MN_Egitto1.jpg')

  const conte = journalEntries.find(({ id }) => id === 'conte-di-savoia')
  assert.match(conte.paragraphs[0], /Justin Strauss is on row 11 and Fritz Riesenfeld on row 12/)
  assert.match(conte.paragraphs[0], /third class from Naples on January 24 and arriving in New York on February 1, 1940/)
  assert.equal(conte.figure.diagram, true)
  assert.match(conte.figure.source, /passengercrewlis6439unit\/page\/n133/)
  assert.equal(chapters.find(({ id }) => id === 6).steps.find(({ id }) => id === 'new-york').date, 'Feb 1, 1940')
})
test('stacked layouts switch steps when the card touches the pinned map; desktop keeps the screen middle', () => {
  assert.equal(stepActivationLine({ stacked: false, viewportHeight: 900, mapBottom: 900, cardInset: 12 }), 450)
  assert.equal(stepActivationLine({ stacked: true, viewportHeight: 844, mapBottom: 270, cardInset: 12 }), 258)
})

test('field note widget validation accepts a component and rejects anything else', () => {
  assert.deepEqual(checkEntries([{ ...otherFieldNote, widget: () => null }]).issues, [])
  assert.deepEqual(checkEntries([{ ...otherFieldNote, widget: 'currency-converter' }]).issues, [
    'journal/other-entry: widget must be a component',
  ])
})

test('currency converter computes exact Iranian units, Bazargan swap, official 1939–40 USD, and BLS CPI-U modern USD', () => {
  const toman130 = convertCurrency(130, 'toman')
  assert.deepEqual(toman130.iranianUnits, { toman: 130, kran: 1300, shahi: 26000 })
  assert.equal(toman130.bazarganSwap?.value, '65.00 Turkish lira')
  assert.equal(formatUsd(toman130.historicalUsd), '$76.47')
  assert.equal(formatModernUsd(toman130.modernUsd), '~$1,836')
  assert.equal(toman130.cpiBaseValue, CPI_U.base['dec-1939'].value)

  const kran8 = convertCurrency(8, 'kran')
  assert.deepEqual(kran8.iranianUnits, { toman: 0.8, kran: 8, shahi: 160 })
  assert.equal(formatUsd(kran8.historicalUsd), '$0.47')
  assert.equal(formatModernUsd(kran8.modernUsd), '~$11')

  const bazarganLira = convertCurrency(7, 'lira')
  assert.equal(bazarganLira.iranianUnits, null)
  assert.equal(bazarganLira.bazarganSwap?.value, '14 toman (140 kran)')
  assert.equal(formatUsd(bazarganLira.historicalUsd), '$5.38')

  const rail1750 = convertCurrency(17.5, 'lira')
  assert.equal(formatUsd(rail1750.historicalUsd), '$13.46')
  assert.equal(formatModernUsd(rail1750.modernUsd), '~$325')
  assert.equal(rail1750.cpiBaseValue, CPI_U.base['jan-1940'].value)

  const shahi1 = convertCurrency(1, 'shahi')
  assert.deepEqual(shahi1.iranianUnits, { toman: 0.005, kran: 0.05, shahi: 1 })
  assert.equal(formatCompactNumber(shahi1.iranianUnits.toman), '0.005')
  assert.equal(formatCompactNumber(shahi1.iranianUnits.kran), '0.05')

  const drachma1000 = convertCurrency(1000, 'drachma')
  assert.equal(drachma1000.bazarganSwap, null)
  assert.equal(formatUsd(drachma1000.historicalUsd), '$7.16')

  assert.deepEqual(
    LETTER_PRESETS.map(({ id, amount, currency }) => [id, amount, currency]),
    [
      ['qazvin-borscht', 8, 'kran'],
      ['khoy-socks', 3, 'kran'],
      ['tabriz-deal', 130, 'toman'],
      ['impression-trays', 4.5, 'lira'],
      ['erzurum-rail', 17.5, 'lira'],
      ['istanbul-fine', 25, 'lira'],
    ],
  )
})

test('on phones the intro and converter stay reachable with nothing found; the journal has no reset control', async () => {
  const server = await createServer({ appType: 'custom', logLevel: 'error', server: { middlewareMode: true } })
  try {
    const { default: Journal } = await server.ssrLoadModule('/src/journal/Journal.tsx')
    const { collect, resetJournal } = await server.ssrLoadModule('/src/journal/progress.ts')
    resetJournal()
    const contents = renderToStaticMarkup(createElement(Journal, { view: { section: 'money' } }))
    assert.match(contents, /data-pane="contents"/)
    assert.match(contents, /<button type="button" class="journal-to-intro"><span>Introduction and converter<\/span><span class="journal-to-intro-progress">0 of 9 found<\/span>/)
    assert.doesNotMatch(contents, /Fritz’s letter|journal-letter-link/)
    const intro = renderToStaticMarkup(createElement(Journal, { view: { section: 'money', pane: 'intro' } }))
    assert.match(intro, /data-pane="intro"/)
    assert.match(intro, /<button type="button" class="journal-back">← Money<\/button>[\s\S]+<h2 id="overlay-title" tabindex="-1">Money<\/h2>[\s\S]+Currency Converter/)
    const notes = renderToStaticMarkup(createElement(Journal, { view: { section: 'notes' } }))
    assert.match(notes, /class="journal-to-intro"><span>Introduction<\/span>/)
    assert.match(notes, /class="journal-back">← Field Notes</)
    collect(['kran'])
    const found = renderToStaticMarkup(createElement(Journal, { view: { section: 'money', entryId: 'kran' } }))
    assert.match(found, /data-pane="entry"/)
    assert.doesNotMatch(found, /Reset journal|journal-reset/)
    assert.match(found, /aria-label="Badges"/, 'the grid is named for screen readers')
    assert.match(found, /Kran<\/span><span class="journal-slot-chapter" aria-hidden="true">Ch\. 1<\/span><span class="sr-only">, chapter 1<\/span>/)
    const food = renderToStaticMarkup(createElement(Journal, { view: { section: 'food', page: 1 } }))
    assert.match(food, /aria-label="Badges, page 2 of 2"/)
    assert.match(food, /<span aria-live="polite">Page 2 of 2<\/span>/)
    resetJournal()
  } finally {
    await server.close()
  }
})

test('the Money section keeps the converter on its left page, preset by the open badge', async () => {
  const server = await createServer({ appType: 'custom', logLevel: 'error', server: { middlewareMode: true } })
  try {
    const { journalEntries } = await server.ssrLoadModule('/src/journal/index.ts')
    const { sections } = await server.ssrLoadModule('/src/journal/sections.ts')
    const { MoneyConverter } = await server.ssrLoadModule('/src/journal/money/CurrencyConverter.tsx')
    const { default: Journal } = await server.ssrLoadModule('/src/journal/Journal.tsx')
    const { collect, resetJournal } = await server.ssrLoadModule('/src/journal/progress.ts')
    assert.equal(sections.find(({ id }) => id === 'money').widget, MoneyConverter)
    assert.ok(sections.filter(({ id }) => id !== 'money').every(({ widget }) => widget === undefined))
    resetJournal()
    // The intro: the converter opens on the first price in the letter, borscht and tea in Qazvin.
    const intro = renderToStaticMarkup(createElement(Journal, { view: { section: 'money' } }))
    assert.match(intro, /<h2 id="overlay-title" tabindex="-1">Money<\/h2>[\s\S]+Currency Converter/)
    assert.ok(intro.includes('aria-live="polite"'))
    assert.match(intro, /aria-pressed="true"><span>Borscht &amp; tea, Qazvin<\/span>/)
    for (const text of ['0.8 toman · 160 shahi', '0.40 Turkish lira', '$0.47', '~$11', 'CUUR0000SA0']) assert.ok(intro.includes(text), text)
    collect(journalEntries.filter(({ section }) => section === 'money').map(({ id }) => id))
    // The border swap: 14 toman, and the Bazargan line shows the 7 lira it bought.
    const swap = renderToStaticMarkup(createElement(Journal, { view: { section: 'money', entryId: 'border-swap' } }))
    assert.match(swap, /<h2 id="overlay-title" tabindex="-1">The border swap<\/h2>/)
    assert.match(swap, /value="14"/)
    assert.match(swap, /<option value="toman" selected="">/)
    assert.match(swap, /Fritz’s Bazargan swap[\s\S]*?<dd>7\.00 Turkish lira<\/dd>/)
    // A currency badge sets its currency, and the amount its card first gives.
    const lira = renderToStaticMarkup(createElement(Journal, { view: { section: 'money', entryId: 'turkish-lira' } }))
    assert.match(lira, /<option value="lira" selected="">/)
    assert.match(lira, /value="9"/)
    const fine = renderToStaticMarkup(createElement(Journal, { view: { section: 'money', entryId: 'lira-fine' } }))
    assert.match(fine, /aria-pressed="true"><span>Court fine \(waived\)<\/span>/, 'a preset matching a letter price selects it')
    const dollars = renderToStaticMarkup(createElement(Journal, { view: { section: 'money', entryId: 'dollars' } }))
    assert.match(dollars, /<option value="usd" selected="">/)
    assert.match(dollars, /value="1"/)
    assert.doesNotMatch(dollars, /aria-pressed="true"/)
    const turkish = renderToStaticMarkup(createElement(Journal, { view: { section: 'languages', entryId: 'turkish' } }))
    assert.match(turkish, /Turkish, 1–10[\s\S]+<span lang="tr">dokuz<\/span>/, 'the Turkish badge carries its counting card')
    assert.doesNotMatch(turkish, /Currency Converter/)
    // Other sections have no widget.
    assert.doesNotMatch(renderToStaticMarkup(createElement(Journal, { view: { section: 'games' } })), /Currency Converter/)
    resetJournal()
  } finally {
    await server.close()
  }
})

test('converter presets: a badge’s currency and amount, a letter price when they match, else the default', () => {
  assert.deepEqual(converterStart(), { amount: DEFAULT_PRESET.amount, currency: DEFAULT_PRESET.currency, presetId: 'qazvin-borscht' })
  assert.deepEqual(converterStart('rupees', 5), converterStart(), 'unknown currencies fall back to the default')
  assert.deepEqual(converterStart('drachma'), { amount: 1, currency: 'drachma', presetId: null })
  assert.deepEqual(converterStart('kran', 8), { amount: 8, currency: 'kran', presetId: 'qazvin-borscht' })
  assert.deepEqual(converterStart('toman', 14), { amount: 14, currency: 'toman', presetId: null })
  assert.deepEqual(converterStart('lira', -3), { amount: 1, currency: 'lira', presetId: null })
  assert.deepEqual(converterStart('usd', Number.NaN), { amount: 1, currency: 'usd', presetId: null })
  assert.ok(isCurrencyCode('shahi') && !isCurrencyCode('lire') && !isCurrencyCode(undefined))
  assert.equal(14 / TOMAN_PER_LIRA_BAZARGAN, 7, 'the border swap’s 14 toman bought 7 lira')
})

test('converter presets are validated: Money badges only, known currencies, amounts of zero or more', () => {
  const sections = [...testSections, { id: 'money', label: 'Money', title: 'Money', intro: ['Intro'], layout: 'icons' }]
  const coin = (converter, section = 'money') => ({ id: 'coin', section, title: 'Coin', paragraphs: ['Paid.'], icon: { paths: 'M1 1' }, converter })
  const run = (entry) => validateJournal([{ id: 2, steps: [{ id: 'pay', paragraphs: ['{{coin|coins}}'] }] }], [entry], sections,
    { citationPattern, getCitation: () => undefined }).issues
  assert.deepEqual(run(coin({ currency: 'toman', amount: 14 })), [])
  assert.deepEqual(run(coin({ currency: 'drachma' })), [])
  assert.deepEqual(run(coin({ currency: 'lire', amount: -1 })), [
    'journal/coin: unknown converter currency "lire"',
    'journal/coin: converter amount must be zero or more',
  ])
  const food = run({ ...coin({ currency: 'kran' }), section: 'notes', icon: undefined })
  assert.deepEqual(food, ['journal/coin: only Money badges preset the currency converter'])
})

test('Languages, Money, Getting There and Games: badges collected in journey order; Kit & Pastimes is gone', async () => {
  const { chapters, journalEntries } = await loadStory()
  const { order, firstSeen, collectsAt } = buildJournalIndex(chapters, journalEntries)
  const ids = (section) => order.get(section).map(({ id }) => id)
  assert.deepEqual(ids('languages'), ['german', 'french', 'english', 'persian', 'turkish'], 'one badge per language actually spoken')
  assert.deepEqual(ids('money'), ['kran', 'toman', 'shahi', 'iraqi-banknote', 'border-swap', 'turkish-lira', 'lira-fine', 'drachma', 'dollars'])
  assert.deepEqual(ids('transport'), ['hired-car', 'buses', 'chevrolet-truck', 'ford-truck', 'winter-horse-sleds', 'horses', 'trains',
    'bosphorus-ferry', 'citta-di-bari', 'orient-express', 'motorboat-and-tug', 'egitto', 'conte-di-savoia'])
  assert.deepEqual(ids('games'), ['sixty-six', 'playing-cards', 'backgammon', 'poker', 'skat'])
  for (const section of ['transport', 'languages', 'money', 'games']) {
    assert.ok(order.get(section).every(({ icon }) => typeof icon?.paths === 'string' && /^M[\d.]/.test(icon.paths)), `every ${section} badge draws an icon`)
  }
  // Slots per chapter.
  const perChapter = (section) => [1, 2, 3, 4, 5, 6].map((chapter) => order.get(section).filter(({ id }) => firstSeen.get(id).chapter === chapter).length)
  assert.deepEqual(perChapter('languages'), [1, 3, 1, 0, 0, 0])
  assert.deepEqual(perChapter('money'), [1, 4, 1, 0, 3, 0])
  assert.deepEqual(perChapter('transport'), [2, 1, 3, 1, 6, 0])
  assert.deepEqual(perChapter('games'), [0, 0, 3, 1, 0, 1])
  // One card collects across sections, in reading order.
  assert.deepEqual(collectsAt.get('2/bazargan'), ['iran-exit', 'persian', 'iraqi-banknote', 'border-swap', 'samovar', 'pilaf', 'grapes'])
  // Later mentions link without moving where a badge is collected.
  assert.deepEqual(firstSeen.get('french'), { chapter: 2, step: 'tabriz' })
  assert.deepEqual(firstSeen.get('sixty-six'), { chapter: 3, step: 'kizildize' })
  assert.deepEqual(firstSeen.get('chevrolet-truck'), { chapter: 2, step: 'tabriz' })
  assert.deepEqual(firstSeen.get('ford-truck'), { chapter: 3, step: 'kizildize' })
  // Kit & Pastimes and the cinema are gone, and so are their mentions; the story keeps the plain words.
  const retired = ['cinema', 'radio-set', 'postage-stamps', 'patterned-wool-socks', 'photo-albums', 'mountain-boots', 'ski-cap-and-gloves',
    'gramophone', 'pocketknife', 'multi-tool', 'dental-impression-trays', 'galoshes', 'knitted-gloves', 'wandlungen-der-liebe', 'turkish-bath']
  for (const id of retired) assert.equal(journalEntries.some((entry) => entry.id === id), false, id)
  const text = JSON.stringify(chapters)
  for (const id of retired) assert.doesNotMatch(text, new RegExp(`\\{\\{${id}\\|`), id)
  assert.match(text, /went to the cinema\./)
  assert.ok(chapters.every((chapter) => (chapter.journalEntries ?? []).every(({ section }) => section === 'notes')))
  // The impression trays' photograph moved onto the Erzurum card.
  const erzurum = chapters.find(({ id }) => id === 4).steps.find(({ id }) => id === 'erzurum')
  assert.match(erzurum.figure.src, /dental-impression-tray/)
  const entry = (id) => journalEntries.find((item) => item.id === id)
  for (const id of ['sixty-six', 'skat']) {
    assert.equal(entry(id).section, 'games', id)
    assert.doesNotMatch(entry(id).figure.src, /german-jack/, `${id} no longer uses the Unter drawing`)
  }
  assert.deepEqual(entry('sixty-six').items.map(({ label }) => label), ['The deck', 'The goal'])
  assert.ok(entry('skat').paragraphs[1].includes('[[p20-s29]]'), 'cites the long-awaited Skat game')
  // The old notes' pictures moved onto the matching badges.
  assert.match(entry('toman').figure.src, /iran-10-rial-note/)
  assert.match(entry('kran').figure.src, /iran-1938-coin/)
  assert.match(entry('turkish-lira').figure.src, /turkey-1-lira-note/)
  assert.match(entry('drachma').figure.src, /greece-1935-drachma/)
  // Turkish keeps its counting card but no picture.
  assert.equal(entry('turkish').figure, undefined)
  assert.doesNotMatch(entry('turkish').paragraphs.join(' '), /neither the list/)
  // German and Persian gather their later moments; Turkish carries the 1–10 counting card.
  assert.deepEqual(firstSeen.get('german'), { chapter: 1, step: 'tehran-farewell' })
  assert.deepEqual(firstSeen.get('persian'), { chapter: 2, step: 'bazargan' })
  assert.match(entry('german').paragraphs.join(' '), /Prosit Neujahr[\s\S]+railway official/)
  assert.match(entry('persian').paragraphs.join(' '), /Salam aleikum[\s\S]+Ismael[\s\S]+hotel keepers/)
  assert.equal(typeof entry('turkish').widget, 'function')
  // The border swap is now in the card text, cited.
  const bazargan = chapters.find(({ id }) => id === 2).steps.find(({ id }) => id === 'bazargan').paragraphs.join(' ')
  assert.match(bazargan, /\{\{border-swap\|gave him 14 toman for 7 lira\}\}\.\[\[p04-s16\]\]/)
  assert.deepEqual(entry('border-swap').converter, { currency: 'toman', amount: 14 })
  assert.ok(journalEntries.filter(({ section }) => section === 'money').every(({ converter }) => isCurrencyCode(converter?.currency)))
})

test('no photograph appears twice across story cards and journal entries (feedback #11)', async () => {
  const { chapters, journalEntries } = await loadStory()
  const seen = new Map()
  const add = (figure, where) => {
    if (!figure || figure.diagram) return
    for (const key of [figure.source, figure.src]) {
      assert.equal(seen.has(key), false, `${where} repeats a photograph already used at ${seen.get(key)}: ${key}`)
      seen.set(key, where)
    }
  }
  for (const chapter of chapters) for (const step of chapter.steps) {
    add(step.figure, `chapter ${chapter.id}/${step.id}`)
    for (const figure of step.additionalFigures ?? []) add(figure, `chapter ${chapter.id}/${step.id}`)
  }
  for (const entry of journalEntries) {
    add(entry.figure, `journal/${entry.id}`)
    for (const figure of entry.additionalFigures ?? []) add(figure, `journal/${entry.id}`)
  }
})

test('the relief layer inverts the chapter map projection exactly like d3', () => {
  const views = [
    { center: [51.4, 35.7], scale: 2400, offset: [900, 420] },
    { center: [-30, 41], scale: 700, offset: [760, 460] },
    { center: [29, 41], scale: 60000, offset: [-1200, 3000] },
  ]
  for (const view of views) {
    const projection = geoOrthographic().rotate([-view.center[0], -view.center[1]]).scale(view.scale).translate(view.offset)
    const invert = orthographicInvert(view)
    for (let x = 0; x <= 1440; x += 180) {
      for (let y = 0; y <= 900; y += 150) {
        const ours = invert(x, y)
        const [rx, ry] = view.offset
        const onGlobe = Math.hypot(x - rx, y - ry) < view.scale
        assert.equal(Boolean(ours), onGlobe)
        if (!ours) continue
        const expected = projection.invert([x, y])
        assert.ok(Math.abs(ours[0] - expected[0]) < 1e-6 && Math.abs(ours[1] - expected[1]) < 1e-6,
          `(${x}, ${y}) -> ${ours} vs ${expected}`)
      }
    }
  }
})

test('every card the map zooms in on has its fine relief built', async () => {
  const chapters = await loadAllChapters()
  const missing = [...terrainTiles(chapters)].filter(([key]) =>
    !existsSync(new URL(`../src/assets/map/terrain/${key}.webp`, import.meta.url)))
  assert.deepEqual(missing, [], 'run scripts/map-data/build-terrain.py (see its header)')
})

test('terrain tiles are named by their south-west corner and cover the whole view', () => {
  for (const [lon, lat, key] of [[42.43, 39.86, 'E42N38'], [-73.9, 40.7, 'W74N40'], [-0.1, 40, 'W2N40'], [42, 38, 'E42N38']]) {
    assert.equal(tileKey(lon, lat), key)
    const [west, south] = tileCorner(key)
    assert.ok(west <= lon && lon < west + 2 && south <= lat && lat < south + 2)
  }
  const degrees = (perDegree) => ({ center: [42.45, 39.83], scale: perDegree * 180 / Math.PI, offset: [1000, 440] })
  const stop = degrees(600)
  const tiles = new Set(tilesInView(stop, 1440, 900))
  const invert = orthographicInvert(stop)
  for (let x = 0; x <= 1440; x += 20) for (let y = 0; y <= 900; y += 20) assert.ok(tiles.has(tileKey(...invert(x, y))))
  assert.equal(fineReliefWeight(stop, 1440), 1)
  // Wide views keep the coarse relief alone and load no tiles.
  assert.deepEqual(tilesInView(degrees(100), 1440, 900), [])
})

test('close-up maps drawn from a cut-out of the atlas match the whole atlas', async () => {
  const world = JSON.parse(readFileSync(createRequire(import.meta.url).resolve('world-atlas/countries-50m.json'), 'utf8'))
  const hydro = JSON.parse(readFileSync(new URL('../src/assets/map/hydro.json', import.meta.url), 'utf8'))
  const areas = { land: feature(world, world.objects.land), lakes: feature(hydro, hydro.objects.lakes) }
  const lines = { rivers: feature(hydro, hydro.objects.rivers), borders: mesh(world, world.objects.countries, (a, b) => a !== b) }
  let compared = 0
  for (const chapter of await loadAllChapters()) for (const step of chapter.steps) {
    for (const [width, height, stacked] of [[390, 220, true], [1440, 900, false]]) {
      const view = frameMap(stepPoints(chapter, step), width, height, false, stacked)
      const bounds = viewBounds(view, width, height)
      if (!bounds) continue
      const cut = around(bounds)
      const path = geoPath(geoOrthographic().rotate([-view.center[0], -view.center[1]]).scale(view.scale)
        .translate(view.offset).clipAngle(90).clipExtent([[-12, -12], [width + 12, height + 12]]))
      const where = `chapter ${chapter.id}/${step.id} at ${width}px`
      for (const [name, layer] of Object.entries(areas)) {
        assert.ok(Math.abs(path.area(layer) - path.area(cutOut(layer, cut))) < 5, `${name}, ${where}`)
      }
      for (const [name, layer] of Object.entries(lines)) {
        assert.ok(Math.abs(path.measure(layer) - path.measure(cutOut(layer, cut))) < 1, `${name}, ${where}`)
      }
      compared++
    }
  }
  assert.ok(compared > 50, `only ${compared} close-up views`)
})

test('a cut-out that reaches the Arctic does not turn land across the 180th meridian into a band round the world', () => {
  const world = JSON.parse(readFileSync(createRequire(import.meta.url).resolve('world-atlas/countries-50m.json'), 'utf8'))
  const land = feature(world, world.objects.land)
  for (const [center, north] of [[[-5, 45], 72], [[-40, 45], 75], [[30, 50], 80]]) {
    const bounds = { west: center[0] - 40, east: center[0] + 40, south: 10, north }
    const [width, height] = [900, 1200]
    const draw = geoPath(geoOrthographic().rotate([-center[0], -center[1]]).scale(2600)
      .translate([width / 2, height / 2]).clipAngle(90).clipExtent([[0, 0], [width, height]]))
    const whole = draw.area(land)
    assert.ok(Math.abs(draw.area(cutOut(land, bounds)) - whole) < width * height * 0.001, `cut-out north to ${north} around ${center}`)
  }
})

test('every link that leaves the site opens in a new tab; site navigation stays in the same tab', () => {
  const files = readdirSync(new URL('../src', import.meta.url), { recursive: true }).filter((file) => file.endsWith('.tsx'))
  for (const file of files) {
    const source = readFileSync(new URL(`../src/${file}`, import.meta.url), 'utf8')
    for (const [anchor] of source.matchAll(/<a\b[^>]*>/g)) {
      if (/href=\{(chapterHref|coverHref|articleHref|engBlogHref)\b/.test(anchor)) {
        assert.doesNotMatch(anchor, /target=/, `${file}: internal link ${anchor}`)
      } else {
        assert.match(anchor, /target="_blank" rel="noopener noreferrer"/, `${file}: external link ${anchor}`)
      }
    }
  }
})

test('every step has a valid journey time, and times never go backwards through the journey', async () => {
  const chapters = await loadAllChapters()
  let previous = -Infinity
  let previousId = 'start'
  for (const chapter of chapters) {
    for (const step of chapter.steps) {
      const id = journeyKey(chapter.id, step.id)
      const time = parseStepTime(step.time ?? '')
      assert.ok(Number.isFinite(time), `${id}: time ${step.time} is not YYYY-MM-DDTHH:MM`)
      assert.ok(step.timeApprox === undefined || step.timeApprox === true, `${id}: timeApprox is true or left out`)
      assert.ok(time >= previous, `${id} (${step.time}) is earlier than ${previousId}`)
      previous = time
      previousId = id
    }
  }
  const first = chapters[0].steps.find(({ kind }) => kind === 'leg')
  assert.equal(first.time, '1939-12-19T17:00', 'the journey clock starts at the departure from Tehran, 5 p.m.')
  assert.equal(first.timeApprox, undefined)
})

test('the journey counters only grow, and hold their totals after New York', async () => {
  const chapters = await loadAllChapters()
  const progress = journeyProgress(chapters)
  const points = chapters.flatMap((chapter) => chapter.steps.map((step) => ({ step, point: progress.get(journeyKey(chapter.id, step.id)) })))
  assert.equal(points.length, progress.size)
  let km = 0
  let hours = 0
  for (const { step, point } of points) {
    assert.ok(point.km >= km, `${step.id}: distance went down`)
    assert.ok(point.hours >= hours, `${step.id}: elapsed time went down`)
    if (step.kind === 'leg') assert.ok(point.km > km, `${step.id}: a leg adds distance`)
    else assert.equal(point.km, km, `${step.id}: a stop adds no distance`)
    km = point.km
    hours = point.hours
  }
  const departure = points.findIndex(({ step }) => step.kind === 'leg')
  for (const { step, point } of points.slice(0, departure)) {
    assert.deepEqual(point, { km: 0, hours: 0, approximate: false, ended: false }, `${step.id}: the clock hasn’t started`)
  }
  for (const [index, { step, point }] of points.entries()) {
    if (step.kind !== 'leg') continue
    const next = points[index + 1]
    const nextHours = (parseStepTime(next.step.time) - parseStepTime(points[departure].step.time)) / 3_600_000
    assert.equal(point.hours, nextHours, `${step.id}: a leg's elapsed time is its end, when the next step begins`)
    if (next.step.kind === 'stop') assert.equal(point.km, next.point.km, `${step.id}: a leg's distance is its end`)
  }
  assert.equal(progress.get(journeyKey(1, 'tehran-to-qazvin')).hours, 2.5, 'the first leg ends at Qazvin, 7:30 p.m.')
  const total = summarizeRouteDistances(chapters).km
  assert.equal(Math.round(km), total, 'the running total ends at the route total')
  const arrival = progress.get(journeyKey(6, 'new-york'))
  assert.equal(arrival.ended, false)
  for (const id of ['brooklyn', 'together-again', 'fred']) {
    assert.deepEqual(progress.get(journeyKey(6, id)), { ...arrival, ended: true }, `${id} keeps the arrival's totals`)
  }
  assert.ok(arrival.hours > 40 * 24 && arrival.hours < 45 * 24, 'Tehran to New York took about six weeks')
})

test('journey clock and distance formatting', () => {
  assert.equal(formatElapsed(0), '0 hrs')
  assert.equal(formatElapsed(0.5), '½ hrs')
  assert.equal(formatElapsed(1), '1 hr')
  assert.equal(formatElapsed(2.5), '2½ hrs')
  assert.equal(formatElapsed(7, true), '~7 hrs')
  assert.equal(formatElapsed(24), '1 day')
  assert.equal(formatElapsed(25.5), '1 day, 1 hr')
  assert.equal(formatElapsed(4 * 24 + 6.9), '4 days, 6 hrs')
  assert.equal(formatElapsed(12 * 24 + 23), '12 days')
  assert.equal(formatDistance(1609.344 * 2, 'mi'), '2,000')
  assert.equal(formatDistance(1234.4, 'km'), '1,234')
  assert.equal(distanceLabel(1986, 'mi'), '1,234 miles traveled. Switch to kilometres')
  assert.equal(distanceLabel(1234, 'km'), '1,234 kilometres traveled. Switch to miles')
  assert.ok(Number.isNaN(parseStepTime('1939-12-32T10:00')))
  assert.ok(Number.isNaN(parseStepTime('1939-12-19 17:00')))
  assert.equal(parseStepTime('1939-12-20T17:00') - parseStepTime('1939-12-19T17:00'), 86_400_000)
})

test('the distance unit preference defaults to miles, remembers km, and survives broken storage', () => {
  const store = new Map()
  const storage = { getItem: (key) => store.get(key) ?? null, setItem: (key, value) => store.set(key, value) }
  const unit = createPreference('bhwf.units.v1', ['mi', 'km'], 'mi', () => storage)
  let changes = 0
  unit.subscribe(() => changes++)
  assert.equal(unit.get(), 'mi')
  unit.set('km')
  assert.equal(store.get('bhwf.units.v1'), 'km')
  assert.equal(changes, 1)
  assert.equal(createPreference('bhwf.units.v1', ['mi', 'km'], 'mi', () => storage).get(), 'km')
  store.set('bhwf.units.v1', 'furlongs')
  assert.equal(createPreference('bhwf.units.v1', ['mi', 'km'], 'mi', () => storage).get(), 'mi')
  const broken = { getItem() { throw new Error('blocked') }, setItem() { throw new Error('blocked') } }
  const fallback = createPreference('bhwf.units.v1', ['mi', 'km'], 'mi', () => broken)
  assert.equal(fallback.get(), 'mi')
  fallback.set('km')
  assert.equal(fallback.get(), 'km')
})

test('the cover route follows the chapter waypoints in reading order', async () => {
  const server = await createServer({ appType: 'custom', logLevel: 'error', server: { middlewareMode: true } })
  try {
    const { journey, journeyFromChapters } = await server.ssrLoadModule('/src/story/journey.ts')
    const waypoints = { a: { label: 'A', coordinates: [0, 0] }, b: { label: 'B', coordinates: [1, 0] }, c: { label: 'C', coordinates: [2, 0] }, d: { label: 'D', coordinates: [2, 1] } }
    const example = [
      { id: 1, waypoints, steps: [{ kind: 'stop', at: 'a' }, { kind: 'leg', path: ['a', 'b', 'c'] }, { kind: 'stop', at: 'c' }] },
      { id: 2, waypoints, steps: [{ kind: 'stop', at: 'c' }, { kind: 'stop', at: 'd' }, { kind: 'leg', path: ['d', 'a'] }] },
    ]
    assert.deepEqual(journeyFromChapters(example), [[0, 0], [1, 0], [2, 0], [2, 1], [0, 0]])

    const { chapters } = await server.ssrLoadModule('/src/chapters/index.ts')
    const first = chapters[0].steps[0]
    const last = chapters.at(-1).steps.at(-1)
    const at = (chapter, step) => chapter.waypoints[step.kind === 'leg' ? (step === first ? step.path[0] : step.path.at(-1)) : step.at].coordinates
    assert.deepEqual(journey[0], at(chapters[0], first))
    assert.deepEqual(journey.at(-1), at(chapters.at(-1), last))
    assert.ok(journey.every((point, i) => i === 0 || point.join() !== journey[i - 1].join()))
  } finally {
    await server.close()
  }
})

test('inside a chapter the map hides stops ahead of the reader; only the overview previews them', async () => {
  const chapters = await loadAllChapters()
  const ch4 = chapters.find((chapter) => chapter.id === 4)
  const width = 1440
  const height = 900
  const everywhere = { center: [37, 39], scale: 2000, offset: [width / 2, height / 2] }
  const stopIds = new Set(ch4.steps.flatMap((step) => step.kind === 'stop' ? [step.at] : []))

  const overview = layoutMapPlaces({ chapter: ch4, active: -1, view: everywhere, width, height })
  assert.ok(overview.some(({ id }) => id === 'haydarpasa'), 'the overview shows the chapter’s last stop')

  const ankaraIndex = ch4.steps.findIndex((step) => step.id === 'ankara')
  const places = layoutMapPlaces({ chapter: ch4, active: ankaraIndex, view: everywhere, width, height })
  const shown = new Set(places.map(({ id }) => id))
  const reached = new Set(ch4.steps.slice(0, ankaraIndex + 1).flatMap((step) => step.kind === 'stop' ? [step.at] : []))
  for (const id of stopIds) {
    if (!reached.has(id)) assert.equal(shown.has(id), false, `${id} is ahead of Ankara and should be hidden`)
  }
  assert.ok(shown.has('ankara'))
  assert.ok(shown.has('erzurum'), 'stops already reached stay on the map')
})

test('analytics reads hash routes as paths, so Web analytics can tell the chapters apart', async () => {
  const server = await createServer({ appType: 'custom', logLevel: 'error', server: { middlewareMode: true } })
  try {
    const { virtualPath } = await server.ssrLoadModule('/src/analytics.ts')
    const base = '/before-he-was-fred/'
    const site = 'https://snowbillr.github.io/before-he-was-fred/'
    assert.equal(virtualPath(site, base), base)
    assert.equal(virtualPath(`${site}#/`, base), base)
    assert.equal(virtualPath(`${site}#/chapter/4`, base), '/before-he-was-fred/chapter/4')
    assert.equal(virtualPath(`${site}#/chapter/4/erzurum`, base), '/before-he-was-fred/chapter/4/erzurum')
    assert.equal(virtualPath(`${site}?ref=x#/chapter/2/`, base), '/before-he-was-fred/chapter/2')
  } finally {
    await server.close()
  }
})

test('the journal validator checks a chapter’s featured entries: first linked there, pictured, featured once', () => {
  const citations = { citationPattern, getCitation: () => undefined }
  const figure = { src: 'x', alt: 'x', caption: 'x', creator: 'x', source: 'https://x', license: 'CC0 1.0', licenseUrl: 'https://x' }
  const sections = [{ id: 'notes', layout: 'contents' }]
  const entries = [
    { id: 'pictured', section: 'notes', title: 'A', paragraphs: ['A.'], figure },
    { id: 'plain', section: 'notes', title: 'B', paragraphs: ['B.'] },
  ]
  const chapter = (id, text, features) => ({ id, features, steps: [{ id: 's', paragraphs: [text] }] })
  const issues = (...features) => validateJournal([chapter(1, '{{pictured|a}} {{plain|b}}', features), chapter(2, '{{pictured|a}}')], entries, sections, citations).issues
  const good = 'pictured'
  assert.deepEqual(issues(good), [])
  assert.match(validateJournal([chapter(1, '{{pictured|a}} {{plain|b}}'), chapter(2, '{{pictured|a}}', [good])], entries, sections, citations).issues.join(), /first linked in this chapter/)
  assert.match(issues('nope').join(), /first linked in this chapter/)
  assert.match(issues('plain').join(), /needs a figure/)
  assert.match(issues(good, good).join(), /already featured/)
})

test('the chapter recap counts that chapter’s finds and offers unread ones: featured, then pictured, then longest', () => {
  const entry = (id, size, figure) => ({ id, section: 'food', title: id, paragraphs: ['x'.repeat(size)], figure })
  const entries = [entry('long', 90), entry('short-pic', 5, {}), entry('long-pic', 50, {}), entry('star', 1, {}), entry('later', 99, {}), entry('missed', 99, {})]
  const chapter = { id: 1, features: ['star'], steps: [] }
  const firstSeen = new Map(entries.map(({ id }) => [id, { chapter: id === 'later' ? 2 : 1, step: 'a' }]))
  const collected = new Set(['long', 'short-pic', 'long-pic', 'star', 'later'])
  const recap = (unread) => {
    const { found, picks } = journalRecap({ chapter, entries, index: { firstSeen }, collected, unread: new Set(unread) })
    return [found, picks.map(({ id }) => id)]
  }
  assert.deepEqual(recap(collected), [4, ['star', 'long-pic', 'short-pic']])
  assert.deepEqual(recap(['long', 'short-pic', 'later']), [4, ['short-pic', 'long']])
  assert.deepEqual(recap([]), [4, []])
})

test('the preview and the chapter recap render entries, and cards carry no featured strip', async () => {
  const server = await createServer({ appType: 'custom', logLevel: 'error', server: { middlewareMode: true } })
  try {
    const { chapters } = await server.ssrLoadModule('/src/chapters/index.ts')
    const { getEntry } = await server.ssrLoadModule('/src/journal/index.ts')
    const { StoryCard } = await server.ssrLoadModule('/src/story/StoryCard.tsx')
    const { EntryPreview } = await server.ssrLoadModule('/src/journal/EntryPreview.tsx')
    const { ChapterRecap } = await server.ssrLoadModule('/src/journal/ChapterRecap.tsx')
    const { collect, markRead, resetJournal } = await server.ssrLoadModule('/src/journal/progress.ts')
    const step = chapters[2].steps.find(({ id }) => id === 'turkali')
    const card = renderToStaticMarkup(createElement(StoryCard, { chapter: chapters[2], step }))
    assert.doesNotMatch(card, /feature-strip/)

    // The preview is plain words: no citation or mention links to land on by accident.
    const preview = renderToStaticMarkup(createElement(EntryPreview, { entry: getEntry('kebab') }))
    assert.match(preview, /role="dialog" aria-labelledby="entry-preview-title"/)
    assert.match(preview, /“good kebab” with doogh to drink\./)
    assert.doesNotMatch(preview, /\[\[|\{\{|class="citation"|class="mention"/)

    resetJournal()
    const recap = () => renderToStaticMarkup(createElement(ChapterRecap, { chapter: chapters[0] }))
    assert.equal(recap(), '', 'nothing found, no recap')
    collect(['borscht'])
    assert.match(recap(), /You found 1 thing in this chapter.*One you haven’t opened yet:.*Borscht/)
    markRead('borscht')
    assert.match(recap(), /You’ve opened every one\./)
    collect(['april-1939-plane-crashes'])
    assert.match(recap(), /The April 1939 Turkish Plane Crashes<\/span><\/button>/)
    resetJournal()
  } finally {
    await server.close()
  }
})
