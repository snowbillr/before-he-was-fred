import { stepReferences } from '../src/journal/order.ts'
import { BORDER_EVENT_KINDS, LICENSES, tokenize } from '../src/story/model.ts'
import { STAMP_SHAPES } from '../src/journal/model.ts'
import { isCurrencyCode } from '../src/journal/money/currency.ts'
import { legsKm } from '../src/story/routeDistances.ts'

const slug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
const https = /^https:\/\//

export const isSlug = (value) => typeof value === 'string' && slug.test(value)
export const filled = (value) => typeof value === 'string' && value.trim().length > 0

/** `sized`: the figure sits in a chapter card, where an image arriving late would move the card the reader is on. */
export function validateFigure(figure, path, check, { sized = false } = {}) {
  const { src, alt, caption, creator, source, license: rights, licenseUrl } = figure ?? {}
  check([src, alt, caption, creator].every(filled) && https.test(source) &&
    https.test(licenseUrl) && LICENSES.includes(rights), path, 'figure needs an image, alt text, caption, creator, source and open license')
  check(figure?.diagram === undefined || typeof figure.diagram === 'boolean', path, 'figure.diagram must be a boolean')
  const size = [figure?.width, figure?.height]
  check(size.every((value) => value === undefined) || size.every((value) => Number.isInteger(value) && value > 0), path,
    'figure.width and figure.height must both be positive whole numbers of pixels')
  check(!sized || !figure?.diagram || size.every((value) => value !== undefined), path,
    'a diagram figure needs width and height, so its space is held before the image loads')
}

export function validateCitations(paragraph, path, { citationPattern, getCitation }, check) {
  let count = 0
  const parsed = paragraph.replace(citationPattern, (_, id) => {
    const reference = getCitation(id)
    count++
    check(reference?.scan && filled(reference.sentence.de) && filled(reference.sentence.en), path, `unresolved letter citation ${id}`)
    return ''
  })
  check(!parsed.includes('[[') && !parsed.includes(']]'), path, 'malformed citation; use [[p08-s28]]')
  return count
}

/**
 * `{{entry-id|text}}` mentions, read with the same tokenizer the site renders with. Each one must
 * name a known entry and show some text; nothing brace-shaped may be left over as plain text.
 */
export function validateMentions(paragraph, path, known, check) {
  for (const token of tokenize(paragraph)) {
    if (token.kind === 'mention') {
      check(known.has(token.entryId), path, `unknown journal mention {{${token.entryId}|…}}`)
      check(filled(token.text), path, `journal mention {{${token.entryId}|…}} needs visible text`)
    } else if (token.kind === 'text') {
      check(!token.text.includes('{{') && !token.text.includes('}}'), path, 'malformed journal mention; use {{entry-id|visible text}}')
    }
  }
}

/**
 * Journal entries (every `src/journal/entries/<id>/entry.ts`), the steps' border stamps and the inline
 * mentions in card and entry text, the only two ways a card links an entry. `sections` is the section table; an entry's `section` must be
 * one of its ids, and its layout decides whether the entry needs an `icon` (badges) or `stamp`.
 */
export function validateJournal(chapters, entries, sections, citations) {
  const issues = []
  let totalReferences = 0
  const check = (condition, path, message) => { if (!condition) issues.push(`${path}: ${message}`) }
  const sectionIds = new Set((sections ?? []).map(({ id }) => id))
  const layouts = new Map((sections ?? []).map(({ id, layout }) => [id, layout]))
  for (const section of sections ?? []) check(section.widget === undefined || typeof section.widget === 'function', `section ${section.id}`, 'widget must be a component')
  const known = new Set()
  const texts = []
  const checkParagraphs = (paragraphs, path) => {
    if (!Array.isArray(paragraphs) || !paragraphs.length || !paragraphs.every(filled)) {
      check(false, path, 'paragraphs must not be empty')
      return
    }
    for (const paragraph of paragraphs) {
      totalReferences += validateCitations(paragraph, path, citations, check)
      texts.push([paragraph, path])
    }
  }
  const checkEntries = (list) => {
    for (const [index, entry] of list.entries()) {
      const id = entry?.id
      const path = `journal/${isSlug(id) ? id : index + 1}`
      check(isSlug(id), path, 'invalid journal entry id')
      if (isSlug(id)) {
        check(!known.has(id), path, 'duplicate journal entry id; ids are unique across the journal')
        known.add(id)
      }
      check(sectionIds.has(entry?.section), path, `unknown section ${JSON.stringify(entry?.section)}`)
      if (entry?.section === 'notes') check(entry.icon === undefined && entry.stamp === undefined, path, 'field notes have no icon or stamp')
      if (layouts.get(entry?.section) === 'icons') {
        check(filled(entry.icon?.paths), path, `${entry.section} entries need an icon (24×24 stroke path data)`)
        check(entry.icon?.label === undefined || filled(entry.icon.label), path, 'icon label must not be empty')
      }
      if (layouts.get(entry?.section) === 'stamps') {
        const { country, place, date, ink, shape, mark } = entry.stamp ?? {}
        check(entry.icon === undefined, path, 'stamps have stamp art, not an icon')
        check([country, place, date].every(filled), path, 'stamps need stamp art with a country, place and date')
        check(typeof ink === 'string' && /^#[0-9a-f]{6}$/i.test(ink), path, 'stamp ink must be a #rrggbb colour')
        check(STAMP_SHAPES.includes(shape), path, `stamp shape must be one of ${STAMP_SHAPES.join(', ')}`)
        check(mark === undefined || filled(mark), path, 'stamp mark must not be empty')
      } else if (entry?.stamp !== undefined && entry.section !== 'notes') {
        check(false, path, 'only Stamps entries have stamp art')
      }
      check(filled(entry?.title), path, 'journal entry title is required')
      check(entry?.subtitle === undefined || filled(entry.subtitle), path, 'subtitle must not be empty')
      checkParagraphs(entry?.paragraphs, path)
      check(entry?.widget === undefined || typeof entry.widget === 'function', path, 'widget must be a component')
      if (entry?.converter !== undefined) {
        const { currency, amount } = entry.converter ?? {}
        check(entry.section === 'money', path, 'only Money badges preset the currency converter')
        check(isCurrencyCode(currency), path, `unknown converter currency ${JSON.stringify(currency)}`)
        check(amount === undefined || (typeof amount === 'number' && Number.isFinite(amount) && amount >= 0), path, 'converter amount must be zero or more')
      }
      if (entry?.travelled !== undefined) {
        const legs = entry.travelled
        check(entry.section === 'transport', path, 'only Getting There entries list the legs they travelled')
        const valid = Array.isArray(legs) && legs.length > 0 && legs.every((key) => typeof key === 'string')
        check(valid, path, 'travelled must be a non-empty list of chapter/step leg keys')
        if (valid) {
          check(new Set(legs).size === legs.length, path, 'travelled names a leg twice')
          for (const key of legsKm(chapters, legs).missing) check(false, path, `travelled: ${key} is not a leg`)
        }
      }
      if (entry?.figure !== undefined) validateFigure(entry.figure, path, check)
      if (entry?.additionalFigures !== undefined) {
        const figures = entry.additionalFigures
        check(Array.isArray(figures), path, 'additionalFigures must be an array')
        if (Array.isArray(figures)) {
          for (const [figureIndex, figure] of figures.entries()) validateFigure(figure, `${path}/additional figure ${figureIndex + 1}`, check)
        }
      }
      if (entry?.sources !== undefined) {
        const valid = Array.isArray(entry.sources) && entry.sources.length > 0 &&
          entry.sources.every((source) => filled(source?.label) && https.test(source?.url ?? ''))
        check(valid, path, 'sources must be a non-empty list of { label, url } with https links')
      }
      check(entry?.timeline === undefined || typeof entry.timeline === 'boolean', path, 'timeline must be a boolean')
      if (entry?.timeline) check(Array.isArray(entry.items) && entry.items.length > 0 && entry.items.every((item) => filled(item?.date)), path, 'a timeline needs items, each with a date')
      if (entry?.items === undefined) continue
      if (!Array.isArray(entry.items)) {
        check(false, path, 'journal entry items must be an array')
        continue
      }
      for (const [itemIndex, item] of entry.items.entries()) {
        const itemPath = `${path}/item ${itemIndex + 1}`
        check(filled(item?.label), itemPath, 'ordered item label is required')
        check(item?.date === undefined || filled(item.date), itemPath, 'item date must not be empty')
        checkParagraphs(item?.paragraphs, itemPath)
      }
    }
  }
  checkEntries(entries)
  const referenced = new Set()
  const bannered = new Set()
  const stamps = new Map()
  const featured = new Set()
  const firstChapter = new Map()
  const byId = new Map(entries.map((entry) => [entry?.id, entry]))
  for (const entry of entries) {
    if (layouts.get(entry?.section) === 'stamps') stamps.set(entry.id, entry)
  }
  for (const chapter of chapters) {
    for (const step of chapter.steps) {
      const path = `chapter ${chapter.id}/${step.id}`
      for (const paragraph of [...(step.paragraphs ?? []), ...(step.context?.paragraphs ?? [])]) texts.push([paragraph, path])
      check(step.journalRefs === undefined, path, 'journalRefs no longer exists; link the entry inline in the card text with {{entry-id|visible text}}')
      if (step.borderEvent !== undefined) {
        const { kind, title, detail, stamp } = step.borderEvent ?? {}
        check(BORDER_EVENT_KINDS.includes(kind), path, `borderEvent.kind must be one of ${BORDER_EVENT_KINDS.join(', ')}`)
        check(filled(title) && filled(detail), path, 'borderEvent needs a title and detail')
        if (stamp !== undefined) {
          const entry = stamps.get(stamp)
          check(entry !== undefined, path, `borderEvent.stamp ${JSON.stringify(stamp)} is not a Stamps entry`)
        }
      }
      // Mentions and border stamps make a card collect an entry (the same rule the site uses).
      const refs = { paragraphs: step.paragraphs, context: step.context, borderEvent: typeof step.borderEvent?.stamp === 'string' ? step.borderEvent : undefined }
      for (const id of stepReferences(refs)) {
        if (!referenced.has(id)) firstChapter.set(id, chapter.id)
        referenced.add(id)
      }
      if (refs.borderEvent) bannered.add(refs.borderEvent.stamp)
    }
  }
  for (const chapter of chapters) {
    check(!chapter.finale || !chapter.features, `chapter ${chapter.id}/features`, 'the finale has no recap to feature entries in')
    for (const id of chapter.features ?? []) {
      const path = `chapter ${chapter.id}/features`
      check(byId.has(id) && firstChapter.get(id) === chapter.id, path, `${JSON.stringify(id)} must be an entry first linked in this chapter`)
      check(byId.get(id)?.figure !== undefined, path, `${id} needs a figure for its picture`)
      check(!featured.has(id), path, `${id} is already featured`)
      featured.add(id)
    }
  }
  for (const [paragraph, path] of texts) validateMentions(paragraph, path, known, check)
  for (const id of known) {
    if (stamps.has(id)) check(bannered.has(id), `journal/${id}`, 'stamp never named by a banner; name it in a step\'s borderEvent.stamp')
    else check(referenced.has(id), `journal/${id}`, 'never referenced; mention it inline in card text with {{entry-id|visible text}}')
  }
  return { issues, totalReferences, entryCount: known.size }
}
