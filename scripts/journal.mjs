const slug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
const license = /^(Public domain|PD-Turkey|PD-TR-currency|PD-Italy, PD-1996|PD-Italia|PD-Iran|CC0 1\.0|CC BY(?:-SA)? (?:2\.0|3\.0|4\.0)|CC BY-SA 2\.5)$/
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
 * Journal entries (journey-wide and chapter-local) and the steps' `journalRefs`.
 * `sections` is the section table; an entry's `section` must be one of its ids.
 */
export function validateJournal(chapters, journeyEntries, sections, citations) {
  const issues = []
  let totalReferences = 0
  const check = (condition, path, message) => { if (!condition) issues.push(`${path}: ${message}`) }
  const sectionIds = new Set((sections ?? []).map(({ id }) => id))
  const known = new Map()
  const checkParagraphs = (paragraphs, path) => {
    if (!Array.isArray(paragraphs) || !paragraphs.length || !paragraphs.every(filled)) {
      check(false, path, 'paragraphs must not be empty')
      return
    }
    for (const paragraph of paragraphs) totalReferences += validateCitations(paragraph, path, citations, check)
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
      check(filled(entry?.title), path, 'journal entry title is required')
      check(entry?.subtitle === undefined || filled(entry.subtitle), path, 'subtitle must not be empty')
      checkParagraphs(entry?.paragraphs, path)
      check(entry?.widget === undefined || typeof entry.widget === 'function', path, 'widget must be a component')
      if (entry?.figure !== undefined) validateFigure(entry.figure, path, check)
      if (entry?.additionalFigures !== undefined) {
        const figures = entry.additionalFigures
        check(Array.isArray(figures), path, 'additionalFigures must be an array')
        if (Array.isArray(figures)) {
          for (const [figureIndex, figure] of figures.entries()) validateFigure(figure, `${path}/additional figure ${figureIndex + 1}`, check)
        }
      }
      if (entry?.items === undefined) continue
      if (!Array.isArray(entry.items)) {
        check(false, path, 'journal entry items must be an array')
        continue
      }
      for (const [itemIndex, item] of entry.items.entries()) {
        const itemPath = `${path}/item ${itemIndex + 1}`
        check(filled(item?.label), itemPath, 'ordered item label is required')
        checkParagraphs(item?.paragraphs, itemPath)
      }
    }
  }
  checkEntries(journeyEntries, 'journal')
  for (const chapter of chapters) checkEntries(chapter.journalEntries, `chapter ${chapter.id}/journal`)
  const referenced = new Set()
  for (const chapter of chapters) {
    for (const step of chapter.steps) {
      const path = `chapter ${chapter.id}/${step.id}`
      if (step.journalRefs === undefined) continue
      if (!Array.isArray(step.journalRefs)) {
        check(false, path, 'journalRefs must be an array of entry ids')
        continue
      }
      const seen = new Set()
      for (const id of step.journalRefs) {
        if (!isSlug(id)) {
          check(false, path, `invalid journal ref ${JSON.stringify(id)}; use the entry id, e.g. 'erzincan-relief'`)
          continue
        }
        check(!seen.has(id), path, `duplicate journal ref ${id}`)
        seen.add(id)
        check(known.has(id), path, `unknown journal entry ${id} (add it under src/journal/entries/ or to a chapter's journalEntries)`)
        referenced.add(id)
      }
    }
  }
  for (const [id, label] of known) check(referenced.has(id), `${label}/${id}`, 'never referenced; add it to a step\'s journalRefs')
  return { issues, totalReferences, entryCount: known.size }
}
