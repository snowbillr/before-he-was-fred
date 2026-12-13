import { writeFileSync } from 'node:fs'
import { geoDistance } from 'd3-geo'

const earthRadiusKm = 6371

export function summarizeRouteDistances(chapters) {
  let total = 0
  const breakdown = chapters.map(({ id, title, steps, waypoints }) => {
    let chapterTotal = 0
    const modes = new Map()
    for (const step of steps) {
      if (step.kind !== 'leg') continue
      let km = 0
      for (let i = 1; i < step.path.length; i++) {
        const from = waypoints[step.path[i - 1]].coordinates
        const to = waypoints[step.path[i]].coordinates
        km += earthRadiusKm * geoDistance(from, to)
      }
      const mode = [...new Set(step.transport.modes)].join('/')
      modes.set(mode, (modes.get(mode) ?? 0) + km)
      chapterTotal += km
    }
    total += chapterTotal
    return { id, title, km: Math.round(chapterTotal), modes: [...modes].map(([mode, km]) => ({ mode, km: Math.round(km) })) }
  })
  return { km: Math.round(total), chapters: breakdown }
}

if (import.meta.main) {
  const { createServer } = await import('vite')
  const server = await createServer({ appType: 'custom', logLevel: 'error', server: { middlewareMode: true, watch: null, ws: false } })
  try {
    const { chapters } = await server.ssrLoadModule('/src/chapters/index.ts')
    const summary = summarizeRouteDistances(chapters)
    writeFileSync(new URL('../src/chapters/06/route-distances.json', import.meta.url), JSON.stringify(summary, null, 2) + '\n')
  } finally {
    await server.close()
  }
}
