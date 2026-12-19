import { stepReferences } from '../src/journal/order.ts'
import { BORDER_EVENT_KINDS, tokenize } from '../src/story/model.ts'
import { STAMP_SHAPES } from '../src/journal/model.ts'
import { isCurrencyCode } from '../src/journal/money/currency.ts'

const slug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
const license = /^(Public domain|PD-Turkey|PD-TR-currency|PD-Italy, PD-1996|PD-Italia|PD-Iran|CC0 1\.0|CC BY(?:-SA)? (?:2\.0|3\.0|4\.0)|CC BY-SA 2\.5|Rights status unknown|No known restrictions)$/
const https = /^https:\/\//

export const isSlug = (value) => typeof value === 'string' && slug.test(value)
export const filled = (value) => typeof value === 'string' && value.trim().length > 0

export function validateFigure(figure, path, check) {
  const { src, alt, caption, creator, source, license: rights, licenseUrl } = figure ?? {}
  check([src, alt, caption, creator].every(filled) && https.test(source) &&
    https.test(licenseUrl) && license.test(rights), path, 'figure needs an image, alt text, caption, creator, source and open license')
  check(figure?.diagram === undefined || typeof figure.diagram === 'boolean', path, 'figure.diagram must be a boolean')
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
 * Journal entries (journey-wide and chapter-local), the steps' `journalRefs` and the inline
 * mentions in card and entry text. `sections` is the section table; an entry's `section` must be
 * one of its ids, and its layout decides whether the entry needs an `icon` (badges) or `stamp`.
 */
export function validateJournal(chapters, journeyEntries, sections, citations) {
  const issues = []
  let totalReferences = 0
  const check = (condition, path, message) => { if (!condition) issues.push(`${path}: ${message}`) }
  const sectionIds = new Set((sections ?? []).map(({ id }) => id))
  const layouts = new Map((sections ?? []).map(({ id, layout }) => [id, layout]))
  for (const section of sections ?? []) check(section.widget === undefined || typeof section.widget === 'function', `section ${section.id}`, 'widget must be a component')
  const known = new Map()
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
  const checkEntries = (list, label) => {
    if (list === undefined) return
    if (!Array.isArray(list)) {
      check(false, label, 'journal entries must be an array')
      return
    }
    for (const [index, entry] of list.entries()) {
      const id = entry?.id
      const path = `${label}/${isSlug(id) ? id : index + 1}`
      check(isSlug(id), path, 'invalid journal entry id')
      if (isSlug(id)) {
        check(!known.has(id), path, `duplicate journal entry id (also in ${known.get(id)}); ids are unique across the journal`)
        if (!known.has(id)) known.set(id, label)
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
  checkEntries(journeyEntries, 'journal')
  for (const chapter of chapters) checkEntries(chapter.journalEntries, `chapter ${chapter.id}/journal`)
  const referenced = new Set()
  const stamps = new Map()
  for (const entry of [journeyEntries, ...chapters.map(({ journalEntries }) => journalEntries)].flatMap((list) => Array.isArray(list) ? list : [])) {
    if (layouts.get(entry?.section) === 'stamps') stamps.set(entry.id, entry)
  }
  for (const chapter of chapters) {
    for (const step of chapter.steps) {
      const path = `chapter ${chapter.id}/${step.id}`
      for (const paragraph of [...(step.paragraphs ?? []), ...(step.context?.paragraphs ?? [])]) texts.push([paragraph, path])
      if (step.journalRefs !== undefined && !Array.isArray(step.journalRefs)) {
        check(false, path, 'journalRefs must be an array of entry ids')
      } else {
        const seen = new Set()
        for (const id of step.journalRefs ?? []) {
          if (!isSlug(id)) {
            check(false, path, `invalid journal ref ${JSON.stringify(id)}; use the entry id, e.g. 'erzincan-relief'`)
            continue
          }
          check(!seen.has(id), path, `duplicate journal ref ${id}`)
          seen.add(id)
          check(known.has(id), path, `unknown journal entry ${id} (add it under src/journal/entries/ or to a chapter's journalEntries)`)
        }
      }
      if (step.borderEvent !== undefined) {
        const { kind, title, detail, stamp } = step.borderEvent ?? {}
        check(BORDER_EVENT_KINDS.includes(kind), path, `borderEvent.kind must be one of ${BORDER_EVENT_KINDS.join(', ')}`)
        check(filled(title) && filled(detail), path, 'borderEvent needs a title and detail')
        if (stamp !== undefined) {
          const entry = stamps.get(stamp)
          check(entry !== undefined, path, `borderEvent.stamp ${JSON.stringify(stamp)} is not a Stamps entry`)
        }
      }
      // Mentions, refs and border stamps all make a card collect an entry (the same rule the site uses).
      const refs = { ...step, journalRefs: Array.isArray(step.journalRefs) ? step.journalRefs : [], borderEvent: typeof step.borderEvent?.stamp === 'string' ? step.borderEvent : undefined }
      for (const id of stepReferences(refs)) referenced.add(id)
    }
  }
  for (const [paragraph, path] of texts) validateMentions(paragraph, path, known, check)
  for (const [id, label] of known) {
    if (stamps.has(id)) check(referenced.has(id), `${label}/${id}`, 'stamp never collected; name it in a step\'s borderEvent.stamp')
    else check(referenced.has(id), `${label}/${id}`, 'never referenced; mention it in card text or add it to a step\'s journalRefs')
  }
  return { issues, totalReferences, entryCount: known.size }
}
