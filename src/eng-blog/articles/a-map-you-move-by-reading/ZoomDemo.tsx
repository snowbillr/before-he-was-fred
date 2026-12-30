import { useCallback, useEffect, useMemo, useState } from 'react'
import { geoGraticule10 } from 'd3-geo'
import { around, contains, cutOut, viewBounds } from '../../../story/atlasRegion'
import type { Bounds } from '../../../story/atlasRegion'
import { journeyFromChapters } from '../../../story/journey'
import { FLIGHT_MS, flight } from '../../../story/mapGeometry'
import type { MapView } from '../../../story/mapGeometry'
import { useReducedMotion } from '../../../story/preferences'
import { useAtlas } from '../../../story/useAtlas'
import { Demo, Slider } from '../../parts'
import { useWidth } from '../../useWidth'
import { chapterById, degreesAcross, flightByAdding, NAPLES, NEW_YORK, storyView } from './camera'
import { color, useCoarseLand, useMapCanvas, useNear } from './useMap'
import type { Pen } from './useMap'

const graticule = geoGraticule10()
const route: GeoJSON.LineString = { type: 'LineString', coordinates: journeyFromChapters([chapterById(6)]) }

function Pane({ title, view, width, height }: { title: string; view: MapView; width: number; height: number }) {
  const coarse = useCoarseLand()
  const atlas = useAtlas()
  const span = degreesAcross(view, width)
  // As in the story: draw close views from a cut-out, and keep it while the view stays inside.
  // Wider ones, which the story draws from the whole atlas, use the coarse outline here.
  const [cut, setCut] = useState<Bounds>()
  const bounds = viewBounds(view, width, height)
  let current = bounds && cut
  if (bounds && !(cut && contains(cut, bounds))) {
    const next = around(bounds)
    // Eastern Siberia's outline crosses the 180th meridian north of here, which cutOut can't cut.
    current = next.north < 64 ? next : undefined
    if (current !== cut) setCut(current)
  }
  const near = useMemo(() => atlas && current && {
    land: cutOut(atlas.land, current), borders: cutOut(atlas.borders, current), rivers: cutOut(atlas.rivers, current),
  }, [atlas, current])
  const draw = useCallback(({ context, fill, stroke, project }: Pen) => {
    fill({ type: 'Sphere' }, color('map-sea'))
    stroke(graticule, color('map-border'), 0.6)
    if (near) {
      stroke(near.land, color('map-ripple'), 1.6)
      fill(near.land, color('map-land'))
      stroke(near.rivers, color('map-river'), 0.8)
      stroke(near.borders, color('map-border'), 0.8, [3, 2])
    } else if (coarse) fill(coarse as GeoJSON.Feature, color('map-land'))
    stroke({ type: 'Sphere' }, color('map-border'), 0.8)
    stroke(route, color('accent'), 2.2)
    context.font = '12px "Special Elite", monospace'
    context.lineJoin = 'round'
    for (const [name, place] of [['Naples', NAPLES], ['New York', NEW_YORK]] as const) {
      const point = project(place)
      if (!point || point[0] < 0 || point[0] > width || point[1] < 0 || point[1] > height) continue
      context.beginPath()
      context.arc(point[0], point[1], 4, 0, 7)
      context.fillStyle = color('accent')
      context.fill()
      context.textAlign = point[0] > width / 2 ? 'right' : 'left'
      const x = Math.max(4, Math.min(width - 4, point[0] + (point[0] > width / 2 ? 8 : -8)))
      context.strokeStyle = color('paper')
      context.lineWidth = 3
      context.strokeText(name, x, point[1] + 20)
      context.fillStyle = color('ink')
      context.fillText(name, x, point[1] + 20)
    }
  }, [coarse, height, near, width])
  const canvas = useMapCanvas(view, width, height, draw)
  return (
    <div className="mapcam-pane">
      <p className="mapcam-pane-title">{title}</p>
      <canvas ref={canvas} style={{ width, height }} role="img" aria-label={`${title}: the map is ${span.toFixed(1)}° wide`} />
      <p className="mapcam-pane-span">{span.toFixed(1)}° wide</p>
    </div>
  )
}

export function ZoomDemo() {
  const [near, isNear] = useNear<HTMLDivElement>()
  return <div ref={near} className="mapcam-near">{isNear ? <Zoom /> : null}</div>
}

function Zoom() {
  const [box, boxWidth] = useWidth<HTMLDivElement>()
  const reduced = useReducedMotion()
  const [t, setT] = useState(0.31)
  const [run, setRun] = useState<{ duration: number }>()
  const width = Math.floor((boxWidth - 2) / 2)
  const height = Math.round(Math.max(200, Math.min(340, width * 0.75)))
  const flights = useMemo(() => {
    if (width <= 0) return
    const from = storyView(6, undefined, width, height, true)
    const target = storyView(6, 'new-york', width, height, true)
    return { adding: flightByAdding(from, target), ratio: flight(from, target) }
  }, [height, width])

  useEffect(() => {
    if (!run) return
    const start = performance.now()
    let frame = requestAnimationFrame(function update(now) {
      const next = Math.min(1, Math.max(0, (now - start) / run.duration))
      setT(next)
      if (next < 1) frame = requestAnimationFrame(update)
      else setRun(undefined)
    })
    return () => cancelAnimationFrame(frame)
  }, [run])

  return (
    <Demo title="Zooming by adding, and by ratio"
      caption={<>One flight, from the Chapter 6 overview to New York, with only the zoom calculated differently. Drag slowly from the start. The left map is soon down at empty sea, while the right one still shows both shores of the Atlantic. From the middle on, the left one hardly zooms at all.</>}
      controls={<>
        <Slider label="Time into the flight" value={t} min={0} max={1} step={0.005} format={(value) => `${(value * FLIGHT_MS / 1000).toFixed(2)} s`}
          onChange={(value) => { setRun(undefined); setT(value) }} />
        {reduced ? <p className="mapcam-note">Your device asks for less motion, so there is no play button here. The slider shows every moment of the flight.</p>
          : <div className="eng-choices">
            <button type="button" className="eng-button" onClick={() => setRun({ duration: FLIGHT_MS })}>Play</button>
            <button type="button" className="eng-button" onClick={() => setRun({ duration: FLIGHT_MS * 5 })}>Play five times slower</button>
          </div>}
      </>}>
      <div ref={box} className="mapcam-panes">
        {flights && <>
          <Pane title="Adding" view={flights.adding(t)} width={width} height={height} />
          <Pane title="By ratio" view={flights.ratio(t)} width={width} height={height} />
        </>}
      </div>
    </Demo>
  )
}
