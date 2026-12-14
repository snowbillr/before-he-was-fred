const slug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
const license = /^(Public domain|PD-Turkey|PD-TR-currency|PD-Italy, PD-1996|PD-Italia|PD-Iran|CC0 1\.0|CC BY(?:-SA)? (?:2\.0|3\.0|4\.0)|CC BY-SA 2\.5)$/
const https = /^https:\/\//
const fieldNoteWidgets = new Set(['currency-converter'])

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

export function validateFieldNotes(chapters, citations) {
  const issues = []
  let totalReferences = 0
  const check = (condition, path, message) => { if (!condition) issues.push(`${path}: ${message}`) }
  const checkParagraphs = (paragraphs, path) => {
    if (!Array.isArray(paragraphs) || !paragraphs.length || !paragraphs.every(filled)) {
      check(false, path, 'paragraphs must not be empty')
      return
    }
    for (const paragraph of paragraphs) totalReferences += validateCitations(paragraph, path, citations, check)
  }
  const fieldNoteByChapter = new Map()
  for (const chapter of chapters) {
    const label = `chapter ${chapter.id}`
    const entries = new Set()
    fieldNoteByChapter.set(chapter.id, entries)
    if (chapter.fieldNoteEntries === undefined) continue
    if (!Array.isArray(chapter.fieldNoteEntries)) {
      check(false, label, 'fieldNoteEntries must be an array')
      continue
    }
    for (const [index, entry] of chapter.fieldNoteEntries.entries()) {
      const id = entry?.id
      const path = `${label}/field-note/${isSlug(id) ? id : index + 1}`
      check(isSlug(id), path, 'invalid field note entry id')
      if (isSlug(id)) {
        check(!entries.has(id), path, 'duplicate field note entry id')
        entries.add(id)
      }
      check(filled(entry?.title), path, 'field note title is required')
      checkParagraphs(entry?.paragraphs, path)
      check(entry?.widget === undefined || fieldNoteWidgets.has(entry.widget), path, 'invalid field note widget')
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
        check(false, path, 'field note items must be an array')
        continue
      }
      for (const [itemIndex, item] of entry.items.entries()) {
        const itemPath = `${path}/item ${itemIndex + 1}`
        check(filled(item?.label), itemPath, 'ordered item label is required')
        checkParagraphs(item?.paragraphs, itemPath)
      }
    }
  }
  for (const { id, steps } of chapters) {
    for (const step of steps) {
      const path = `chapter ${id}/${step.id}`
      if (step.fieldNoteRefs === undefined) continue
      if (!Array.isArray(step.fieldNoteRefs)) {
        check(false, path, 'fieldNoteRefs must be an array')
        continue
      }
      const seen = new Set()
      for (const ref of step.fieldNoteRefs) {
        if (!Number.isInteger(ref?.chapterId) || !isSlug(ref?.entryId)) {
          check(false, path, 'invalid field note ref; use { chapterId, entryId }')
          continue
        }
        const key = `${ref.chapterId}/${ref.entryId}`
        check(!seen.has(key), path, `duplicate field note ref ${key}`)
        seen.add(key)
        const entries = fieldNoteByChapter.get(ref.chapterId)
        if (!entries) check(false, path, `unknown field note chapter ${ref.chapterId}`)
        else check(entries.has(ref.entryId), path, `unknown field note entry ${key}`)
      }
    }
  }
  return { issues, totalReferences }
}
