import { readdirSync } from 'node:fs'
import { createServer } from 'vite'
import { filled, isSlug, validateCitations, validateFigure, validateJournal } from './journal.mjs'

const server = await createServer({ server: { middlewareMode: true, watch: null, ws: false } })
const issues = []
let totalSteps = 0
let totalReferences = 0
try {
  const { chapters } = await server.ssrLoadModule('/src/chapters/index.ts')
  const { citationPattern, isWaterPalette } = await server.ssrLoadModule('/src/story/model.ts')
  const { getCitation } = await server.ssrLoadModule('/src/story/letter.ts')
  const { parseStepTime } = await server.ssrLoadModule('/src/story/journeyProgress.ts')
  const citations = { citationPattern, getCitation }
  const { journalEntries } = await server.ssrLoadModule('/src/journal/index.ts')
  const { sections } = await server.ssrLoadModule('/src/journal/sections.ts')
  const journal = validateJournal(chapters, journalEntries, sections, citations)
  issues.push(...journal.issues)
  totalReferences += journal.totalReferences
  const dirs = readdirSync(new URL('../src/chapters/', import.meta.url), { withFileTypes: true })
    .filter((entry) => entry.isDirectory()).map((entry) => entry.name).sort()
  const entryDirs = readdirSync(new URL('../src/journal/entries/', import.meta.url), { withFileTypes: true })
    .filter((entry) => entry.isDirectory()).map((entry) => entry.name)
  const byId = new Set()
  // Step times run forward through the whole journey, chapter after chapter.
  let lastTime = -Infinity
  let lastTimeText = 'start'
  const allowedModes = new Set(['car', 'bus', 'truck', 'sled', 'foot', 'train', 'ferry', 'steamer', 'liner'])
  const check = (condition, path, message) => { if (!condition) issues.push(`${path}: ${message}`) }

  for (const dir of dirs) {
    check(/^0[1-6]$/.test(dir), dir, 'expected a two-digit chapter directory from 01 to 06')
    const { default: chapter } = await server.ssrLoadModule(`/src/chapters/${dir}/chapter.ts`)
    check(chapter.id === Number(dir), dir, `default export must use id ${Number(dir)}`)
  }
  for (const dir of entryDirs) {
    const { default: entry } = await server.ssrLoadModule(`/src/journal/entries/${dir}/entry.ts`)
    check(entry?.id === dir, `src/journal/entries/${dir}`, `default export must use id '${dir}'`)
  }
  check(chapters.length > 0, 'chapters', 'no chapters discovered')
  for (const chapter of chapters) {
    const label = `chapter ${chapter.id}`
    check(Number.isInteger(chapter.id) && chapter.id >= 1 && chapter.id <= 6 && !byId.has(chapter.id), label, 'invalid or duplicate id')
    byId.add(chapter.id)
    check([chapter.title, chapter.date, chapter.quote, chapter.dek].every(filled), label, 'title, date, quote and dek are required')
    totalReferences += validateCitations(chapter.quote ?? '', `${label}/quote`, citations, check)
    check(filled(chapter.quoteScan?.german) && chapter.quoteScan.strips?.length > 0 &&
      chapter.quoteScan.strips.every(({ src, width, height }) => filled(src) && width > 0 && height > 0),
    label, 'quoteScan needs its German text and strips with a src, width and height')
    check(chapter.finale === undefined || typeof chapter.finale === 'boolean', label, 'finale must be a boolean')
    check(Object.keys(chapter.waypoints).length > 0, label, 'no waypoints')
    for (const [id, waypoint] of Object.entries(chapter.waypoints)) {
      const [lon, lat] = waypoint.coordinates
      check(isSlug(id) && filled(waypoint.label) && waypoint.coordinates.length === 2 &&
        Number.isFinite(lon) && Math.abs(lon) <= 180 && Number.isFinite(lat) && Math.abs(lat) <= 90,
      `${label}/${id}`, 'invalid waypoint ID, label, or [longitude, latitude]')
    }
    check(chapter.steps.length > 0 && chapter.steps.some((step) => step.kind === 'stop'), label, 'must contain at least one stop')
    const stepIds = new Set()
    for (const step of chapter.steps) {
      const path = `${label}/${step.id}`
      totalSteps++
      check(isSlug(step.id) && !stepIds.has(step.id), path, 'invalid or duplicate step id')
      stepIds.add(step.id)
      check(filled(step.title) && filled(step.date), path, 'title and date are required')
      check(typeof step.time === 'string' && Number.isFinite(parseStepTime(step.time)), path, 'time must be a local date and time, YYYY-MM-DDTHH:MM')
      check(step.timeApprox === undefined || typeof step.timeApprox === 'boolean', path, 'timeApprox must be a boolean')
      check(Number.isFinite(parseStepTime(step.time)) && !(parseStepTime(step.time) < lastTime), path, `time must not be earlier than the step before it (${lastTimeText})`)
      if (Number.isFinite(parseStepTime(step.time))) { lastTime = parseStepTime(step.time); lastTimeText = step.time }
      check(step.water === undefined || isWaterPalette(step.water), path, 'invalid water palette; use "marmara"')
      check(step.steady === undefined || typeof step.steady === 'boolean', path, 'steady must be a boolean')
      check(step.kind === 'stop' || step.kind === 'leg', path, 'kind must be stop or leg')
      const keys = step.kind === 'stop' ? [step.at] : step.path
      for (const point of keys) {
        check(Object.hasOwn(chapter.waypoints, point), path, `unknown waypoint "${point}"`)
      }
      if (step.kind === 'leg') {
        check(new Set(keys).size >= 2, path, 'a leg must visit at least two different waypoints')
        check(filled(step.transport.label) && step.transport.modes.length > 0 &&
          step.transport.modes.every((mode) => allowedModes.has(mode)), path, 'invalid transport')
      }
      if (step.figure) validateFigure(step.figure, path, check, { sized: true })
      if (step.additionalFigures !== undefined) {
        check(Array.isArray(step.additionalFigures), path, 'additionalFigures must be an array')
        if (Array.isArray(step.additionalFigures)) step.additionalFigures.forEach((figure, index) => {
          const figurePath = `${path}/additional figure ${index + 1}`
          validateFigure(figure, figurePath, check, { sized: true })
          const after = figure?.afterParagraph
          check(after === undefined || (Number.isInteger(after) && after >= 1 && after <= step.paragraphs?.length), figurePath,
            'afterParagraph must be the number of one of the card’s paragraphs')
        })
      }
      check(step.paragraphs.length > 0 && step.paragraphs.every(filled), path, 'narrative paragraphs must not be empty')
      for (const paragraph of [...step.paragraphs, ...(step.context?.paragraphs ?? [])]) {
        totalReferences += validateCitations(paragraph, path, citations, check)
      }
      for (const source of step.context?.sources ?? []) {
        check(filled(source.label), path, 'context sources need a label')
        check(/^https:\/\//.test(source.url ?? ''), path, `context source ${source.label} needs an https URL`)
      }
    }
  }
  if (issues.length) {
    console.error(issues.join('\n'))
    process.exitCode = 1
  } else {
    console.log(`Validated ${chapters.length} chapter(s), ${journal.entryCount} journal entries, ${totalSteps} steps and ${totalReferences} citation references.`)
  }
} finally {
  await server.close()
}
