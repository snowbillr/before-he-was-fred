import { geoCentroid, geoDistance, geoOrthographic } from 'd3-geo'
import type { Chapter, Coordinate, Step } from './model'

export function stepPoints(chapter: Chapter, step: Step) {
  return (step.kind === 'stop' ? [step.at] : step.path).map((id) => chapter.waypoints[id].coordinates)
}

export interface MapView {
  center: Coordinate
  scale: number
  offset: Coordinate
}

export function frameMap(points: Coordinate[], width: number, height: number, overview: boolean, stacked: boolean): MapView {
  const center = geoCentroid({ type: 'MultiPoint', coordinates: points })
  const projection = geoOrthographic().rotate([-center[0], -center[1]]).scale(1).translate([0, 0])
  const left = stacked ? 18 : Math.min(width * 0.55, overview ? 667 : 570)
  const right = width - (stacked ? 18 : 36)
  const top = stacked ? 58 : 76
  const bottom = height - (stacked ? 30 : 100)
  const x = (left + right) / 2
  const y = (top + bottom) / 2
  const scaleLimit = width / ((overview ? 14 : 2.4) * Math.PI / 180)
  const allVisible = points.every((point) => geoDistance(center, point) < Math.PI / 2)
  if (!allVisible) return { center, scale: Math.max(1, Math.min(right - left, bottom - top) / 2), offset: [x, y] }
  const projected = points.map((point) => projection(point)!)
  const xs = projected.map(([px]) => px)
  const ys = projected.map(([, py]) => py)
  const minX = Math.min(...xs); const maxX = Math.max(...xs)
  const minY = Math.min(...ys); const maxY = Math.max(...ys)
  const scale = Math.max(1, Math.min(
    scaleLimit,
    Math.max(1, right - left - 45) / (maxX - minX),
    Math.max(1, bottom - top - 28) / (maxY - minY),
  ))
  return { center, scale, offset: [x - scale * (minX + maxX) / 2, y - scale * (minY + maxY) / 2] }
}
