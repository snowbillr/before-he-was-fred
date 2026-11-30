import { readdirSync } from 'node:fs'
import { createServer } from 'vite'

const server = await createServer({ server: { middlewareMode: true, watch: null, ws: false } })
const issues = []
let totalSteps = 0
let totalReferences = 0
try {
  const { chapters } = await server.ssrLoadModule('/src/chapters/index.ts')
  const { citationPattern, isAtmosphere, isWaterPalette } = await server.ssrLoadModule('/src/story/model.ts')
  const { getCitation } = await server.ssrLoadModule('/src/story/letter.ts')
  const dirs = readdirSync(new URL('../src/chapters/', import.meta.url), { withFileTypes: true })
    .filter((entry) => entry.isDirectory()).map((entry) => entry.name)
  const byId = new Set()
  const slug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
  const allowedModes = new Set(['car', 'bus', 'truck', 'sled', 'foot', 'train', 'ferry', 'steamer', 'liner'])
  const license = /^(Public domain|CC0 1\.0|CC BY(?:-SA)? (?:2\.0|3\.0|4\.0))$/
  const filled = (value) => typeof value === 'string' && value.trim().length > 0
  const check = (condition, path, message) => { if (!condition) issues.push(`${path}: ${message}`) }

  for (const dir of dirs) {
    check(/^0[1-6]$/.test(dir), dir, 'expected a two-digit chapter directory from 01 to 06')
    const { default: chapter } = await server.ssrLoadModule(`/src/chapters/${dir}/chapter.ts`)
    check(chapter.id === Number(dir), dir, `default export must use id ${Number(dir)}`)
  }
  check(chapters.length > 0, 'chapters', 'no chapters discovered')
  for (const chapter of chapters) {
    const label = `chapter ${chapter.id}`
    check(Number.isInteger(chapter.id) && chapter.id >= 1 && chapter.id <= 6 && !byId.has(chapter.id), label, 'invalid or duplicate id')
    byId.add(chapter.id)
    check([chapter.title, chapter.date, chapter.dek].every(filled), label, 'title, date and dek are required')
    check(chapter.finale === undefined || typeof chapter.finale === 'boolean', label, 'finale must be a boolean')
    check(Object.keys(chapter.waypoints).length > 0, label, 'no waypoints')
    for (const [id, waypoint] of Object.entries(chapter.waypoints)) {
      const [lon, lat] = waypoint.coordinates
      check(slug.test(id) && filled(waypoint.label) && waypoint.coordinates.length === 2 &&
        Number.isFinite(lon) && Math.abs(lon) <= 180 && Number.isFinite(lat) && Math.abs(lat) <= 90,
      `${label}/${id}`, 'invalid waypoint ID, label, or [longitude, latitude]')
    }
    check(chapter.steps.length > 0 && chapter.steps.some((step) => step.kind === 'stop'), label, 'must contain at least one stop')
    const stepIds = new Set()
    for (const step of chapter.steps) {
      const path = `${label}/${step.id}`
      totalSteps++
      check(slug.test(step.id) && !stepIds.has(step.id), path, 'invalid or duplicate step id')
      stepIds.add(step.id)
      check(filled(step.title) && filled(step.date), path, 'title and date are required')
      check(step.atmosphere === undefined || isAtmosphere(step.atmosphere), path, 'invalid atmosphere; use "frost" or "haze"')
      check(step.water === undefined || isWaterPalette(step.water), path, 'invalid water palette; use "marmara"')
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
      if (step.figure) {
        const { src, alt, caption, creator, source, license: rights, licenseUrl } = step.figure
        check([src, alt, caption, creator].every(filled) && /^https:\/\//.test(source) &&
          /^https:\/\//.test(licenseUrl) && license.test(rights), path, 'figure needs an image, alt text, caption, creator, source and open license')
      }
      check(step.paragraphs.length > 0 && step.paragraphs.every(filled), path, 'narrative paragraphs must not be empty')
      for (const paragraph of [...step.paragraphs, ...(step.context?.paragraphs ?? [])]) {
        const parsed = paragraph.replace(citationPattern, (_, id) => {
          const reference = getCitation(id)
          totalReferences++
          check(reference?.scan && filled(reference.sentence.de) && filled(reference.sentence.en), path, `unresolved letter citation ${id}`)
          return ''
        })
        check(!parsed.includes('[[') && !parsed.includes(']]'), path, 'malformed citation; use [[p08-s28]]')
      }
    }
  }
  if (issues.length) {
    console.error(issues.join('\n'))
    process.exitCode = 1
  } else {
    console.log(`Validated ${chapters.length} chapter(s), ${totalSteps} steps and ${totalReferences} citation references.`)
  }
} finally {
  await server.close()
}
