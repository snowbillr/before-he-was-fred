import { orthographicInvert } from './mapGeometry.ts'
import type { MapView } from './mapGeometry'

/**
 * The part of the world atlas around a close-up view. Projecting every coastline, river and
 * border on Earth is most of the work of drawing a frame, so while the map is zoomed in it draws
 * from a cut-out instead. The cut edges always lie outside the view.
 */
export interface Bounds { west: number; south: number; east: number; north: number }

type Geometry = GeoJSON.Geometry | GeoJSON.Feature | GeoJSON.FeatureCollection
type Point = GeoJSON.Position

/** Views wider than this many degrees use the whole atlas. */
const MAX_SPAN = 25
const EDGE_STEP = 0.5

/** The longitudes and latitudes a view shows, or undefined when it shows the globe's edge. */
export function viewExtent(view: MapView, width: number, height: number): Bounds | undefined {
  const invert = orthographicInvert(view)
  const bounds = { west: Infinity, south: Infinity, east: -Infinity, north: -Infinity }
  for (let row = 0; row <= 4; row++) {
    for (let column = 0; column <= 4; column++) {
      const point = invert(width * column / 4, height * row / 4)
      if (!point) return undefined
      bounds.west = Math.min(bounds.west, point[0]); bounds.east = Math.max(bounds.east, point[0])
      bounds.south = Math.min(bounds.south, point[1]); bounds.north = Math.max(bounds.north, point[1])
    }
  }
  return bounds
}

/** A close view's extent, or undefined when the view is too wide for a cut-out. */
export function viewBounds(view: MapView, width: number, height: number): Bounds | undefined {
  const bounds = viewExtent(view, width, height)
  if (!bounds || bounds.east - bounds.west > MAX_SPAN || bounds.north - bounds.south > MAX_SPAN) return undefined
  return bounds
}

/** Grown on every side by its own size, and 2 degrees more for the coast's water lines. */
export function around({ west, south, east, north }: Bounds): Bounds {
  const x = east - west + 2
  const y = north - south + 2
  return { west: west - x, south: Math.max(-85, south - y), east: east + x, north: Math.min(85, north + y) }
}

export const contains = (outer: Bounds, inner: Bounds) => outer.west <= inner.west && outer.east >= inner.east &&
  outer.south <= inner.south && outer.north >= inner.north

/** Sutherland-Hodgman against one side: `axis` 0 is longitude, and `sign` 1 keeps what is above `limit`. */
function clipSide(ring: Point[], axis: 0 | 1, limit: number, sign: 1 | -1) {
  const out: Point[] = []
  for (let i = 0; i < ring.length; i++) {
    const a = ring[(i || ring.length) - 1]
    const b = ring[i]
    const aIn = (a[axis] - limit) * sign >= 0
    const bIn = (b[axis] - limit) * sign >= 0
    if (aIn !== bIn) {
      const t = (limit - a[axis]) / (b[axis] - a[axis])
      out.push(axis === 0 ? [limit, a[1] + (b[1] - a[1]) * t] : [a[0] + (b[0] - a[0]) * t, limit])
    }
    if (bIn) out.push(b)
  }
  return out
}

/**
 * The ring with no jump where it crosses the 180th meridian, on the bounds' side of the world.
 * The atlas writes eastern Siberia as 179, 180, -180, -179; clipped as plain numbers, that
 * jump would become a band of land right round the globe.
 */
function unwrap(ring: Point[], bounds: Bounds): Point[] {
  if (!ring.some(([x], i) => i > 0 && Math.abs(x - ring[i - 1][0]) > 180)) return ring
  let turn = 0
  let west = Infinity, east = -Infinity
  const out = ring.map(([x, y], i): Point => {
    if (i > 0) turn -= Math.round((x - ring[i - 1][0]) / 360) * 360
    west = Math.min(west, x + turn)
    east = Math.max(east, x + turn)
    return [x + turn, y]
  })
  const shift = Math.round(((bounds.west + bounds.east) - (west + east)) / 720) * 360
  return shift ? out.map(([x, y]) => [x + shift, y]) : out
}

function clipRing(whole: Point[], bounds: Bounds): Point[] {
  const ring = unwrap(whole, bounds)
  let west = Infinity, south = Infinity, east = -Infinity, north = -Infinity
  for (const [x, y] of ring) {
    if (x < west) west = x
    if (x > east) east = x
    if (y < south) south = y
    if (y > north) north = y
  }
  if (west > bounds.east || east < bounds.west || south > bounds.north || north < bounds.south) return []
  if (contains(bounds, { west, south, east, north })) return ring
  let points = ring.slice(0, -1)
  points = clipSide(points, 0, bounds.west, 1)
  points = clipSide(points, 0, bounds.east, -1)
  points = clipSide(points, 1, bounds.south, 1)
  points = clipSide(points, 1, bounds.north, -1)
  if (points.length < 3) return []
  // d3 joins points along great circles, which bow away from a cut along a parallel: keep steps short.
  const out: Point[] = []
  points.forEach((a, i) => {
    out.push(a)
    const b = points[(i + 1) % points.length]
    if (a[1] !== b[1] || (a[1] !== bounds.south && a[1] !== bounds.north)) return
    const steps = Math.ceil(Math.abs(b[0] - a[0]) / EDGE_STEP)
    for (let step = 1; step < steps; step++) out.push([a[0] + (b[0] - a[0]) * step / steps, a[1]])
  })
  out.push(out[0])
  return out
}

/** The runs of a line's segments that may cross the bounds, whole segments at a time. */
function clipLine(line: Point[], { west, south, east, north }: Bounds): Point[][] {
  const runs: Point[][] = []
  let run: Point[] | undefined
  for (let i = 1; i < line.length; i++) {
    const a = line[i - 1]
    const b = line[i]
    const near = Math.max(a[0], b[0]) >= west && Math.min(a[0], b[0]) <= east &&
      Math.max(a[1], b[1]) >= south && Math.min(a[1], b[1]) <= north
    if (!near) run = undefined
    else if (run) run.push(b)
    else runs.push(run = [a, b])
  }
  return runs
}

/** Everything of a map layer within the bounds, as one plain list of geometries. */
export function cutOut(layer: Geometry, bounds: Bounds): GeoJSON.GeometryCollection {
  const lines: Point[][] = []
  const polygons: Point[][][] = []
  const polygon = (rings: Point[][]) => {
    const [outer, ...holes] = rings.map((ring) => clipRing(ring, bounds))
    if (outer?.length) polygons.push([outer, ...holes.filter((hole) => hole.length)])
  }
  const visit = (item: Geometry | null) => {
    switch (item?.type) {
      case 'FeatureCollection': item.features.forEach(visit); break
      case 'Feature': visit(item.geometry); break
      case 'GeometryCollection': item.geometries.forEach(visit); break
      case 'Polygon': polygon(item.coordinates); break
      case 'MultiPolygon': item.coordinates.forEach(polygon); break
      case 'LineString': lines.push(...clipLine(item.coordinates, bounds)); break
      case 'MultiLineString': for (const line of item.coordinates) lines.push(...clipLine(line, bounds)); break
    }
  }
  visit(layer)
  return {
    type: 'GeometryCollection',
    geometries: [
      ...(polygons.length ? [{ type: 'MultiPolygon' as const, coordinates: polygons }] : []),
      ...(lines.length ? [{ type: 'MultiLineString' as const, coordinates: lines }] : []),
    ],
  }
}
