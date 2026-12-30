import { geoOrthographic } from 'd3-geo'
import type { MapView } from '../../../story/mapGeometry'

/** The map demos' height for a stage's width. */
export const stageHeight = (width: number) => Math.round(Math.max(Math.min(width * .8, 280), width * .56))

/** A demo's zoom slider: how many degrees across the map is at each position, in even steps of zoom. */
export const ZOOM = { widest: 30, closest: 0.14, steps: 200 }
export const spanAt = (position: number) => ZOOM.widest * (ZOOM.closest / ZOOM.widest) ** (position / ZOOM.steps)
export const positionOf = (span: number) => Math.round(ZOOM.steps * Math.log(span / ZOOM.widest) / Math.log(ZOOM.closest / ZOOM.widest))

/** A view `span` degrees across, with `center` in the middle. */
export const viewAcross = (center: [number, number], span: number, width: number, height: number): MapView =>
  ({ center, scale: width / (span * Math.PI / 180), offset: [width / 2, height / 2] })

/**
 * The Atlantic crossing's card (chapter 6) as a 1440 x 900 screen frames it, scaled to a stage.
 * Small stages are closer in, or the globe would be too small to see anything on.
 */
export const atlanticView = (width: number, height: number): MapView =>
  ({ center: [-31.8, 42.7], scale: Math.max(width * .63, 300), offset: [width * .733, height / 2] })

/** Where the story map's projection puts a point, without d3's per-call cost. */
export function forward(view: MapView) {
  const radians = Math.PI / 180
  const sin0 = Math.sin(view.center[1] * radians)
  const cos0 = Math.cos(view.center[1] * radians)
  return (lon: number, lat: number): [number, number] => {
    const l = (lon - view.center[0]) * radians
    const sin = Math.sin(lat * radians)
    const cos = Math.cos(lat * radians)
    return [
      view.offset[0] + view.scale * cos * Math.sin(l),
      view.offset[1] - view.scale * (cos0 * sin - sin0 * cos * Math.cos(l)),
    ]
  }
}

/** The story map's projection for a view, as in Globe.tsx. */
export const projectionOf = (view: MapView, width: number, height: number) =>
  geoOrthographic().rotate([-view.center[0], -view.center[1]]).scale(view.scale).translate(view.offset)
    .clipAngle(90).clipExtent([[-12, -12], [width + 12, height + 12]])
