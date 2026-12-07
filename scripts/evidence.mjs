const slug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
const license = /^(Public domain|CC0 1\.0|CC BY(?:-SA)? (?:2\.0|3\.0|4\.0))$/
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

export function validateEvidence(chapters, citations) {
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
  const evidenceByChapter = new Map()
  for (const chapter of chapters) {
    const label = `chapter ${chapter.id}`
    const entries = new Set()
    evidenceByChapter.set(chapter.id, entries)
    if (chapter.evidenceEntries === undefined) continue
    if (!Array.isArray(chapter.evidenceEntries)) {
      check(false, label, 'evidenceEntries must be an array')
      continue
    }
    for (const [index, entry] of chapter.evidenceEntries.entries()) {
      const id = entry?.id
      const path = `${label}/evidence/${isSlug(id) ? id : index + 1}`
      check(isSlug(id), path, 'invalid evidence entry id')
      if (isSlug(id)) {
        check(!entries.has(id), path, 'duplicate evidence entry id')
        entries.add(id)
      }
      check(filled(entry?.title), path, 'evidence title is required')
      checkParagraphs(entry?.paragraphs, path)
      if (entry?.figure !== undefined) validateFigure(entry.figure, path, check)
      if (entry?.items === undefined) continue
      if (!Array.isArray(entry.items)) {
        check(false, path, 'evidence items must be an array')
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
      if (step.evidenceRefs === undefined) continue
      if (!Array.isArray(step.evidenceRefs)) {
        check(false, path, 'evidenceRefs must be an array')
        continue
      }
      const seen = new Set()
      for (const ref of step.evidenceRefs) {
        if (!Number.isInteger(ref?.chapterId) || !isSlug(ref?.entryId)) {
          check(false, path, 'invalid evidence ref; use { chapterId, entryId }')
          continue
        }
        const key = `${ref.chapterId}/${ref.entryId}`
        check(!seen.has(key), path, `duplicate evidence ref ${key}`)
        seen.add(key)
        const entries = evidenceByChapter.get(ref.chapterId)
        if (!entries) check(false, path, `unknown evidence chapter ${ref.chapterId}`)
        else check(entries.has(ref.entryId), path, `unknown evidence entry ${key}`)
      }
    }
  }
  return { issues, totalReferences }
}
