import { useCallback, useMemo, useState } from 'react'
import { around, cutOut, viewBounds, viewExtent } from '../../../story/atlasRegion'
import type { Bounds } from '../../../story/atlasRegion'
import { orthographicInvert } from '../../../story/mapGeometry'
import type { MapView } from '../../../story/mapGeometry'
import type { Coordinate } from '../../../story/model'
import { useAtlas } from '../../../story/useAtlas'
import { Choices, Demo, Readout, Slider } from '../../parts'
import { useWidth } from '../../useWidth'
import { cutOutStops, layerPoints, storyView } from './camera'
import { color, useCoarseLand, useMapCanvas, useNear } from './useMap'
import type { Pen } from './useMap'

type Stop = typeof cutOutStops[number]['value']

/** The laptop-sized window whose view the demo looks at from outside. */
const SCREEN = [1440, 900] as const
const count = (value: number) => value.toLocaleString('en-US')

/** The outline of the reader's screen, on the globe. */
function screenOutline(view: MapView): GeoJSON.LineString {
  const invert = orthographicInvert(view)
  const [w, h] = SCREEN
  const corners = [[0, 0], [w, 0], [w, h], [0, h], [0, 0]]
  return { type: 'LineString', coordinates: corners.map(([x, y]) => invert(x, y)!) }
}

/** The outline of a cut-out: along parallels in short steps, as the cut itself is made. */
function boundsOutline({ west, south, east, north }: Bounds): GeoJSON.LineString {
  const along = (from: number, to: number, lat: number) => Array.from({ length: 41 }, (_, i) => [from + (to - from) * i / 40, lat])
  return { type: 'LineString', coordinates: [...along(west, east, south), ...along(east, west, north), [west, south]] }
}

export function CutOutDemo() {
  const [near, isNear] = useNear<HTMLDivElement>()
  return <div ref={near} className="mapcam-near">{isNear ? <CutOut /> : null}</div>
}

function CutOut() {
  const [box, width] = useWidth<HTMLDivElement>()
  const height = Math.round(Math.max(300, Math.min(500, width * 0.6)))
  const atlas = useAtlas()
  const coarse = useCoarseLand()
  const [stop, setStop] = useState<Stop>('istanbul')
  const [zoom, setZoom] = useState(() => Math.log2(window.innerWidth < 600 ? 18 : 24))
  const span = 2 ** zoom

  const camera = useMemo(() => {
    const view = storyView(cutOutStops.find(({ value }) => value === stop)!.chapter, stop, ...SCREEN, false)
    return { screen: screenOutline(view), bounds: around(viewBounds(view, ...SCREEN)!), center: orthographicInvert(view)(SCREEN[0] / 2, SCREEN[1] / 2) as Coordinate }
  }, [stop])
  const outside = useMemo((): MapView => ({
    center: camera.center, scale: Math.max(width / (span * Math.PI / 180), Math.min(width, height) / 2 - 16), offset: [width / 2, height / 2],
  }), [camera, height, span, width])

  const wholeCount = useMemo(() => atlas && [atlas.land, atlas.borders, atlas.rivers, atlas.lakes]
    .reduce((sum, layer) => sum + layerPoints(layer).length, 0), [atlas])
  const inside = useMemo(() => {
    if (!atlas) return
    const layers = {
      land: cutOut(atlas.land, camera.bounds), borders: cutOut(atlas.borders, camera.bounds),
      rivers: cutOut(atlas.rivers, camera.bounds), lakes: cutOut(atlas.lakes, camera.bounds),
    }
    return { ...layers, points: Object.values(layers).flatMap(layerPoints) }
  }, [atlas, camera])
  // This demo draws from a cut-out too, a larger one, until it stands far back.
  const surroundings = useMemo(() => {
    const extent = span < 60 && viewExtent(outside, width, height)
    if (!atlas || !extent) return coarse
    const cut = { west: extent.west - 2, south: Math.max(-85, extent.south - 2), east: extent.east + 2, north: Math.min(85, extent.north + 2) }
    return cutOut(atlas.land, cut)
  }, [atlas, coarse, height, outside, span, width])

  const draw = useCallback(({ context, fill, stroke, project }: Pen) => {
    fill({ type: 'Sphere' }, color('paper'))
    if (surroundings) {
      context.globalAlpha = 0.4
      fill(surroundings as GeoJSON.GeometryCollection, color('map-land'))
      context.globalAlpha = 1
    }
    stroke({ type: 'Sphere' }, color('map-border'), 0.8)
    const outline = boundsOutline(camera.bounds)
    if (inside) {
      // d3 takes the inside of a polygon to be on the right of its outline.
      fill({ type: 'Polygon', coordinates: [outline.coordinates.toReversed()] }, color('map-sea'))
      fill(inside.land, color('map-land'))
      fill(inside.lakes, color('map-water'))
      stroke(inside.rivers, color('map-river'), 0.8)
      stroke(inside.borders, color('muted'), 0.6)
      stroke(outline, color('ink-2'), 1)
      if (span < 45) {
        context.fillStyle = color('ink')
        const size = (span < 28 ? 2.6 : 1.6) * (width < 500 ? 0.7 : 1)
        for (const point of inside.points) {
          const at = project(point)
          if (at) context.fillRect(at[0] - size / 2, at[1] - size / 2, size, size)
        }
      }
    }
    stroke(camera.screen, color('accent'), 2.5)
  }, [camera, inside, span, surroundings, width])
  const canvas = useMapCanvas(outside, width, height, draw)

  return (
    <Demo title="The cut-out, from outside"
      caption={<>The red box is what a reader with a 1440 × 900 window sees at that stop, and the larger outline is the piece of the atlas the map draws from. Each speck is one of its points. Look for the evenly spaced ones where the top and bottom edges cross land. Then stand back to see how much of the world is left out.</>}
      controls={<>
        <Choices label="Stop" value={stop} options={cutOutStops} onChange={setStop} />
        <Slider label="Stand back" value={zoom} min={Math.log2(16)} max={Math.log2(180)} step={0.02} format={() => `${Math.round(span)}° wide`} onChange={setZoom} />
        <Readout items={[
          ['Points in the whole atlas', wholeCount ? count(wholeCount) : '…'],
          ['Points in the cut-out', inside ? count(inside.points.length) : '…'],
          ['Share', wholeCount && inside ? `1 in ${Math.round(wholeCount / inside.points.length)}` : '…'],
        ]} />
      </>}>
      <div ref={box} className="mapcam-outside" style={{ height }}>
        {width > 0 && <canvas ref={canvas} style={{ width, height }} role="img" aria-label="The camera’s view and the cut-out around it, on the globe" />}
      </div>
    </Demo>
  )
}
