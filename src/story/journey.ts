import { chapters } from '../chapters'
import type { Chapter, Coordinate } from './model'

/**
 * The whole route as one line, in reading order: every leg's path waypoints and every stop,
 * without consecutive repeats. Drawn on the cover map and as the faint route on the globe.
 */
export function journeyFromChapters(list: Chapter[]): Coordinate[] {
  const line: Coordinate[] = []
  const add = (point: Coordinate) => {
    const last = line.at(-1)
    if (!last || last[0] !== point[0] || last[1] !== point[1]) line.push(point)
  }
  for (const { steps, waypoints } of list) {
    for (const step of steps) {
      for (const id of step.kind === 'leg' ? step.path : [step.at]) add(waypoints[id].coordinates)
    }
  }
  return line
}

export const journey = journeyFromChapters(chapters)
