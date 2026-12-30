import { geoDistance, geoInterpolate } from 'd3-geo'
import { chapters } from '../../../chapters'
import { easeInOut, flight, frameMap, stepPoints } from '../../../story/mapGeometry'
import type { MapView } from '../../../story/mapGeometry'
import type { Coordinate } from '../../../story/model'

/** The camera's sums that the article's demos share, all on the story's own chapters and map code. */

const EARTH_RADIUS_KM = 6371
export const km = (a: Coordinate, b: Coordinate) => EARTH_RADIUS_KM * geoDistance(a, b)

/** How many degrees of the Earth's surface fit across a map, at the scale of its middle. */
export const degreesAcross = (view: Pick<MapView, 'scale'>, width: number) => width / (view.scale * Math.PI / 180)

export function chapterById(id: number) {
  const chapter = chapters.find((entry) => entry.id === id)
  if (!chapter) throw new Error(`No chapter ${id}`)
  return chapter
}

/** The story's view of one of its cards, by step id, or of a whole chapter. */
export function storyView(chapterId: number, stepId: string | undefined, width: number, height: number, stacked: boolean): MapView {
  const chapter = chapterById(chapterId)
  if (!stepId) return frameMap(Object.values(chapter.waypoints).map(({ coordinates }) => coordinates), width, height, true, stacked)
  const step = chapter.steps.find(({ id }) => id === stepId)
  if (!step) throw new Error(`No step ${chapterId}/${stepId}`)
  return frameMap(stepPoints(chapter, step), width, height, false, stacked)
}

const { naples, 'new-york': newYork } = chapterById(6).waypoints
export const NAPLES = naples.coordinates
export const NEW_YORK = newYork.coordinates

export const alongGreatCircle = geoInterpolate(NAPLES, NEW_YORK)
/** The point a share of the way along the line a ruler draws on the flat map, where longitude and latitude are x and y. */
export const alongFlatLine = (t: number): Coordinate =>
  [NAPLES[0] + (NEW_YORK[0] - NAPLES[0]) * t, NAPLES[1] + (NEW_YORK[1] - NAPLES[1]) * t]

/** The flat map's line in short pieces, so that it keeps its shape on the globe. */
export const flatLine = Array.from({ length: 201 }, (_, i) => alongFlatLine(i / 200))
export const greatCircleKm = km(NAPLES, NEW_YORK)
export const flatLineKm = flatLine.reduce((sum, point, i) => i ? sum + km(flatLine[i - 1], point) : 0, 0)

/** The story's flight, but with its scale changed by equal amounts instead of equal ratios. */
export function flightByAdding(from: MapView, target: MapView) {
  const viewAt = flight(from, target)
  return (t: number): MapView => t >= 1 ? target : { ...viewAt(t), scale: from.scale + (target.scale - from.scale) * easeInOut(t) }
}

/** Every point in a map layer. */
export function layerPoints(layer: GeoJSON.GeoJSON): GeoJSON.Position[] {
  const points: GeoJSON.Position[] = []
  const collect = (value: unknown[]) => {
    if (typeof value[0] === 'number') points.push(value as GeoJSON.Position)
    else for (const item of value) collect(item as unknown[])
  }
  const visit = (item: GeoJSON.GeoJSON | null) => {
    if (!item) return
    if (item.type === 'FeatureCollection') item.features.forEach(visit)
    else if (item.type === 'Feature') visit(item.geometry)
    else if (item.type === 'GeometryCollection') item.geometries.forEach(visit)
    else collect(item.coordinates)
  }
  visit(layer)
  return points
}

/** Views from the story, in its order: a chapter's overview, or one of its cards. */
export const cameraStops: readonly { chapter: number; step?: string }[] = [
  { chapter: 3 },
  { chapter: 3, step: 'eleskirt' },
  { chapter: 3, step: 'tahir-crossing' },
  { chapter: 6 },
  { chapter: 6, step: 'naples-to-gibraltar' },
  { chapter: 6, step: 'gibraltar' },
  { chapter: 6, step: 'the-atlantic' },
  { chapter: 6, step: 'new-york' },
]

/** Stops whose cut-outs can be seen from outside. */
export const cutOutStops = [
  { value: 'tehran', label: 'Tehran', chapter: 1 },
  { value: 'erzurum', label: 'Erzurum', chapter: 4 },
  { value: 'istanbul', label: 'Istanbul', chapter: 5 },
  { value: 'gibraltar', label: 'Gibraltar', chapter: 6 },
  { value: 'new-york', label: 'New York', chapter: 6 },
] as const
