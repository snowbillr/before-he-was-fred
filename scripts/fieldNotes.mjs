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

export function validateFieldNotes(chapters, sharedNotes, citations) {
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
  const checkEntries = (list, label) => {
    const entries = new Set()
    if (list === undefined) return entries
    if (!Array.isArray(list)) {
      check(false, label, 'field note entries must be an array')
      return entries
    }
    for (const [index, entry] of list.entries()) {
      const id = entry?.id
      const path = `${label}/field-note/${isSlug(id) ? id : index + 1}`
      check(isSlug(id), path, 'invalid field note entry id')
      if (isSlug(id)) {
        check(!entries.has(id), path, 'duplicate field note entry id')
        entries.add(id)
      }
      check(filled(entry?.title), path, 'field note title is required')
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
        check(false, path, 'field note items must be an array')
        continue
      }
      for (const [itemIndex, item] of entry.items.entries()) {
        const itemPath = `${path}/item ${itemIndex + 1}`
        check(filled(item?.label), itemPath, 'ordered item label is required')
        checkParagraphs(item?.paragraphs, itemPath)
      }
    }
    return entries
  }
  const shared = checkEntries(sharedNotes, 'shared')
  for (const chapter of chapters) {
    const local = checkEntries(chapter.fieldNoteEntries, `chapter ${chapter.id}`)
    for (const id of local) check(!shared.has(id), `chapter ${chapter.id}/field-note/${id}`, 'id is also a shared field note; pick one home')
    for (const step of chapter.steps) {
      const path = `chapter ${chapter.id}/${step.id}`
      if (step.fieldNoteRefs === undefined) continue
      if (!Array.isArray(step.fieldNoteRefs)) {
        check(false, path, 'fieldNoteRefs must be an array')
        continue
      }
      const seen = new Set()
      for (const ref of step.fieldNoteRefs) {
        const keys = ref && typeof ref === 'object' ? Object.keys(ref) : []
        const kind = keys.length === 1 ? keys[0] : undefined
        if ((kind !== 'local' && kind !== 'shared') || !isSlug(ref[kind])) {
          check(false, path, "invalid field note ref; use { local: 'id' } or { shared: 'id' }")
          continue
        }
        const key = `${kind}/${ref[kind]}`
        check(!seen.has(key), path, `duplicate field note ref ${key}`)
        seen.add(key)
        if (kind === 'local') check(local.has(ref.local), path, `unknown field note ${key} (local notes must be defined in this chapter)`)
        else check(shared.has(ref.shared), path, `unknown field note ${key} (add it under src/fieldNotes/)`)
      }
    }
  }
  return { issues, totalReferences }
}
