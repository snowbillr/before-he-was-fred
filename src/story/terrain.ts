import { orthographicInvert } from './mapGeometry.ts'
import type { MapView } from './mapGeometry'

/**
 * Which terrain the chapter map shows at which zoom. The fine relief and the contour lines come
 * in square tiles named by their south-west corner (`E42N38`), built by
 * scripts/map-data/build-terrain.py for every place the story zooms in on.
 */
export const TILE_DEGREES = 2
/** Contour coordinates are whole numbers, this many to a tile side, from its north-west corner. */
export const CONTOUR_UNITS = 4096

const radians = Math.PI / 180

export const pixelsPerDegree = (view: MapView) => view.scale * radians

/** 0 at `from` and below, 1 at `to` and above, even steps of zoom in between. */
function fade(value: number, from: number, to: number) {
  return Math.min(1, Math.max(0, Math.log(value / from) / Math.log(to / from)))
}

/**
 * How much of the fine relief to mix in, from the span of longitude the map shows; the coarse
 * relief (30 pixels per degree) gets the rest. Wide views keep the coarse one, so that they don't
 * load a continent of tiles; closer in, it would stretch into blotches.
 */
export const fineReliefWeight = (view: MapView, width: number) => 1 - fade(width / pixelsPerDegree(view), 5, 9)

/** Contours fade in on close views only: first the 1000 m lines, then the 200 m lines between them. */
export const contourWeights = (view: MapView) => ({
  major: fade(pixelsPerDegree(view), 130, 260),
  minor: fade(pixelsPerDegree(view), 260, 480),
})

export function tileKey(lon: number, lat: number) {
  const west = Math.floor(lon / TILE_DEGREES) * TILE_DEGREES
  const south = Math.floor(lat / TILE_DEGREES) * TILE_DEGREES
  return `${west < 0 ? 'W' : 'E'}${Math.abs(west)}${south < 0 ? 'S' : 'N'}${Math.abs(south)}`
}

/** The south-west corner a tile key names. */
export function tileCorner(key: string): [west: number, south: number] {
  const [, ew, lon, ns, lat] = /^([EW])(\d+)([NS])(\d+)$/.exec(key)!
  return [ew === 'W' ? -lon : +lon, ns === 'S' ? -lat : +lat]
}

/** The tiles a view needs: none while it is too wide for the fine relief to show. */
export function tilesInView(view: MapView, width: number, height: number): string[] {
  if (width <= 0 || height <= 0 || fineReliefWeight(view, width) === 0) return []
  const invert = orthographicInvert(view)
  // Sample at least twice per tile, so none slips between two samples.
  const spacing = pixelsPerDegree(view) * TILE_DEGREES / 2
  const columns = Math.ceil(width / spacing)
  const rows = Math.ceil(height / spacing)
  const keys = new Set<string>()
  for (let row = 0; row <= rows; row++) {
    for (let column = 0; column <= columns; column++) {
      const point = invert(width * column / columns, height * row / rows)
      if (point) keys.add(tileKey(...point))
    }
  }
  return [...keys].sort()
}
