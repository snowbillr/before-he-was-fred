import { geoCentroid, geoDistance, geoInterpolate, geoOrthographic } from 'd3-geo'
import type { Chapter, Coordinate, Step, Waypoint } from './model'

export function stepPoints(chapter: Chapter, step: Step) {
  return (step.kind === 'stop' ? [step.at] : step.path).map((id) => chapter.waypoints[id].coordinates)
}

export function chapterOverviewEndpoints(chapter: Chapter): string[] {
  const first = chapter.steps[0]
  const last = chapter.steps.at(-1)
  const start = first ? (first.kind === 'stop' ? first.at : first.path[0]) : undefined
  const end = last ? (last.kind === 'stop' ? last.at : last.path.at(-1)) : undefined
  return [...new Set([start, end].filter((id): id is string => Boolean(id)))]
}

export interface MapView {
  center: Coordinate
  scale: number
  offset: Coordinate
}

/** How long the map takes to fly from one view to the next, in milliseconds. */
export const FLIGHT_MS = 1100

/** Slow to leave, quick in the middle, slow to arrive: `t` and the result both run from 0 to 1. */
export function easeInOut(t: number) {
  return t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2
}

/**
 * The views between two views, by the share of the flight's time that has passed (0 to 1). The
 * centre follows the great circle and the scale changes by an equal ratio at each step. The last
 * view is the target itself, so callers can tell the flight has landed.
 */
export function flight(from: MapView, target: MapView) {
  const interpolate = geoInterpolate(from.center, target.center)
  return (t: number): MapView => {
    if (t >= 1) return target
    const tEased = easeInOut(t)
    return {
      center: interpolate(tEased),
      scale: from.scale * (target.scale / from.scale) ** tEased,
      offset: [
        from.offset[0] + (target.offset[0] - from.offset[0]) * tEased,
        from.offset[1] + (target.offset[1] - from.offset[1]) * tEased,
      ],
    }
  }
}

/**
 * The cover map's projection, fitted to the map's actual size in CSS pixels so it is never stretched.
 * The route fills the top half of the box (the rest fades out under the title), clear of the
 * Journal button above it and with room for the endpoint labels beside it.
 */
export function coverMapProjection([width, height]: Coordinate, route: GeoJSON.LineString) {
  const inset = Math.max(24, width * .1)
  const top = 64
  const bottom = Math.max(top + 40, height * .48)
  return geoOrthographic().rotate([12, -38])
    .fitExtent([[inset, top], [width - inset, bottom]], route)
    .clipExtent([[0, 0], [width, height]])
}

/**
 * The inverse of the chapter map's projection,
 * `geoOrthographic().rotate([-center[0], -center[1]]).scale(scale).translate(offset)`,
 * without d3's per-call overhead: the relief layer calls it for a grid of points every frame.
 * Returns undefined for points off the globe.
 */
export function orthographicInvert(view: MapView) {
  const [lon0, lat0] = view.center
  const [tx, ty] = view.offset
  const radians = Math.PI / 180
  // The rotation's phi is -lat0, so undoing it rotates by +lat0 about the y axis.
  const cosPhi = Math.cos(lat0 * radians)
  const sinPhi = -Math.sin(lat0 * radians)
  return (x: number, y: number): Coordinate | undefined => {
    const px = (x - tx) / view.scale
    const py = (ty - y) / view.scale
    const rho2 = px * px + py * py
    if (rho2 >= 1) return undefined
    // A point on the visible hemisphere in the rotated frame, then the inverse rotation.
    const depth = Math.sqrt(1 - rho2)
    let lon = Math.atan2(px, depth * cosPhi + py * sinPhi) / radians + lon0
    if (lon > 180) lon -= 360
    else if (lon < -180) lon += 360
    return [lon, Math.asin(Math.max(-1, Math.min(1, py * cosPhi - depth * sinPhi))) / radians]
  }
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
  const spanX = maxX - minX
  const spanY = maxY - minY
  const span = Math.hypot(spanX, spanY)
  const usableWidth = Math.max(1, right - left - 45)
  const usableHeight = Math.max(1, bottom - top - 28)
  let maxScale = scaleLimit
  if (!overview && span > 1e-5) {
    const minLegPx = Math.min(stacked ? 150 : 240, usableWidth * 0.55, usableHeight * 0.55)
    if (span * scaleLimit < minLegPx) {
      const shortLegCap = width / (0.04 * Math.PI / 180)
      maxScale = Math.min(shortLegCap, Math.max(scaleLimit, minLegPx / span))
    }
  }
  const scale = Math.max(1, Math.min(
    maxScale,
    spanX > 0 ? usableWidth / spanX : Infinity,
    spanY > 0 ? usableHeight / spanY : Infinity,
  ))
  return { center, scale, offset: [x - scale * (minX + maxX) / 2, y - scale * (minY + maxY) / 2] }
}

export interface MapPlaceLayout {
  id: string
  waypoint: Waypoint
  x: number
  y: number
  visited: boolean
  focused: boolean
  current: boolean
  overviewEndpoint: boolean
  label?: { text: string; x: number; y: number; width: number }
}

export function layoutMapPlaces({
  chapter,
  active,
  view,
  width,
  height,
}: {
  chapter: Chapter
  active: number
  view: MapView
  width: number
  height: number
}): MapPlaceLayout[] {
  const step = chapter.steps[active]
  const projection = geoOrthographic().rotate([-view.center[0], -view.center[1]])
    .scale(view.scale).translate(view.offset).clipAngle(90).clipExtent([[-12, -12], [width + 12, height + 12]])
  const stops = chapter.steps.flatMap((item, index) => item.kind === 'stop' ? [{ id: item.at, index }] : [])
  const overviewEndpoints = new Set(chapterOverviewEndpoints(chapter))
  const activeWaypoints = step?.kind === 'leg' ? new Set(step.path) : new Set(step ? [step.at] : [])
  const legEndpoints = step?.kind === 'leg' ? new Set([step.path[0], step.path.at(-1)!]) : new Set<string>()
  // Story cards scroll beneath the map on every layout, so labels may use its full height.
  const maxLabelY = height - 12

  const projected = Object.entries(chapter.waypoints).flatMap(([id, waypoint]) => {
    const order = stops.find(({ id: stop }) => stop === id)?.index
    const focused = activeWaypoints.has(id)
    const overviewEndpoint = overviewEndpoints.has(id)
    if (order === undefined && !focused && !(active === -1 && overviewEndpoint)) return []
    // Inside the chapter, stops ahead of the reader stay hidden until the story reaches them;
    // only the chapter overview (active -1) previews the whole route.
    if (active !== -1 && !focused && order !== undefined && order > active) return []
    const point = projection(waypoint.coordinates)
    if (!point || geoDistance(view.center, waypoint.coordinates) >= Math.PI / 2) return []
    const [x, y] = point
    if (x < -8 || x > width + 8 || y < -8 || y > height + 8) return []
    const priority = active === -1
      ? (overviewEndpoint ? 2 : 0)
      : (focused ? (legEndpoints.has(id) || step?.kind === 'stop' ? 3 : 2) : 0)
    return [{ id, waypoint, x, y, order, focused, overviewEndpoint, priority }]
  }).sort((a, b) => b.priority - a.priority)

  const byId = new Map(projected.map((item) => [item.id, item]))
  const usedLabels: { x: number; y: number; width: number }[] = []

  const laidOut = projected.map(({ id, waypoint, x, y, order, focused, overviewEndpoint }) => {
    const visited = active === -1 || (order !== undefined && order <= active)
    const current = step?.kind === 'stop' && focused
    const wantsLabel = active === -1 ? overviewEndpoint : visited || focused
    let label: MapPlaceLayout['label']

    if (wantsLabel) {
      const text = waypoint.label + (waypoint.approximate && focused ? ' (approx.)' : '')
      const labelWidth = text.length * (current ? 7.5 : 6.4)
      let preferAbove = false
      if (step?.kind === 'leg' && legEndpoints.has(id)) {
        const otherId = id === step.path[0] ? step.path.at(-1)! : step.path[0]
        const other = byId.get(otherId)
        preferAbove = other ? y < other.y : step.path.indexOf(id) === 0
      }
      const dyOptions = preferAbove ? [-10, 17] : [17, -10]
      const rightX = x + 11
      const leftX = x - labelWidth - 11
      const clampedX = Math.max(4, Math.min(width - labelWidth - 4, x - labelWidth / 2))
      const dxOptions = rightX + labelWidth + 3 < width ? [rightX, leftX, clampedX] : [leftX, rightX, clampedX]

      outer: for (const dy of dyOptions) {
        const labelY = y + dy
        if (labelY <= 45 || labelY >= maxLabelY) continue
        for (const labelX of dxOptions) {
          if (labelX < 3 || labelX + labelWidth > width - 3) continue
          const collides = usedLabels.some(
            (other) => Math.abs(other.y - labelY) < 16 && labelX < other.x + other.width + 4 && labelX + labelWidth + 4 > other.x,
          )
          if (!collides) {
            label = { text, x: labelX, y: labelY, width: labelWidth }
            usedLabels.push({ x: labelX, y: labelY, width: labelWidth })
            break outer
          }
        }
      }
    }

    return { id, waypoint, x, y, visited, focused, current, overviewEndpoint, label }
  })

  // Reverse after label reservation so higher-priority endpoints paint on top in SVG order.
  return laidOut.reverse()
}
