import { geoDistance } from 'd3-geo'
import type { Chapter, Step } from './model'

const earthRadiusKm = 6371

/** A leg's length in km along its waypoints; stops have none. */
export function stepKm(step: Step, waypoints: Chapter['waypoints']) {
  if (step.kind !== 'leg') return 0
  let km = 0
  for (let i = 1; i < step.path.length; i++) {
    km += earthRadiusKm * geoDistance(waypoints[step.path[i - 1]].coordinates, waypoints[step.path[i]].coordinates)
  }
  return km
}

export function summarizeRouteDistances(chapters: Chapter[]) {
  let total = 0
  const breakdown = chapters.map(({ id, title, steps, waypoints }) => {
    let chapterTotal = 0
    const modes = new Map<string, number>()
    for (const step of steps) {
      if (step.kind !== 'leg') continue
      const km = stepKm(step, waypoints)
      const mode = [...new Set(step.transport.modes)].join('/')
      modes.set(mode, (modes.get(mode) ?? 0) + km)
      chapterTotal += km
    }
    total += chapterTotal
    return { id, title, km: Math.round(chapterTotal), modes: [...modes].map(([mode, km]) => ({ mode, km: Math.round(km) })) }
  })
  return { km: Math.round(total), chapters: breakdown }
}
