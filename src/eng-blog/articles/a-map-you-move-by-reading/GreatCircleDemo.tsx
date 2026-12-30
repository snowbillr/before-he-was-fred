import { useRef, useState } from 'react'
import type { PointerEvent } from 'react'
import { geoDistance, geoEquirectangular, geoGraticule10, geoOrthographic, geoPath } from 'd3-geo'
import type { GeoProjection } from 'd3-geo'
import type { Coordinate } from '../../../story/model'
import { Demo, Readout, Slider } from '../../parts'
import { useWidth } from '../../useWidth'
import { alongFlatLine, alongGreatCircle, flatLine, flatLineKm, greatCircleKm, km, NAPLES, NEW_YORK } from './camera'
import { useCoarseLand, useNear } from './useMap'

const graticule = geoGraticule10()
const middle = alongGreatCircle(0.5)
const greatCircle: GeoJSON.LineString = { type: 'LineString', coordinates: Array.from({ length: 101 }, (_, i) => alongGreatCircle(i / 100)) }
const straight: GeoJSON.LineString = { type: 'LineString', coordinates: flatLine }
const distance = (value: number) => `${Math.round(value).toLocaleString('en-US')} km (${Math.round(value * 0.621371).toLocaleString('en-US')} mi)`

/** The land, both lines, both cities and the two travelers, in whichever projection. */
function Lines({ projection, land, t, facing }: { projection: GeoProjection; land?: GeoJSON.GeoJSON; t: number; facing?: Coordinate }) {
  const draw = geoPath(projection)
  const dot = (point: Coordinate) => facing && geoDistance(facing, point) > Math.PI / 2 ? null : projection(point)
  const travelers = [['mapcam-flat', dot(alongFlatLine(t))], ['mapcam-great', dot(alongGreatCircle(t))]] as const
  return (
    <>
      <path className="mapcam-grid" d={draw(graticule) ?? ''} />
      {land && <path className="mapcam-land" d={draw(land) ?? ''} />}
      <path className="mapcam-line mapcam-flat" d={draw(straight) ?? ''} />
      <path className="mapcam-line mapcam-great" d={draw(greatCircle) ?? ''} />
      {([['Naples', NAPLES], ['New York', NEW_YORK]] as const).map(([name, place]) => {
        const point = dot(place)
        return point && (
          <g key={name} transform={`translate(${point[0]},${point[1]})`}>
            <circle className="mapcam-city" r="4" />
            <text className="mapcam-name" y="20" textAnchor="middle">{name}</text>
          </g>
        )
      })}
      {travelers.map(([name, point]) => point && <circle key={name} className={`mapcam-traveler ${name}`} cx={point[0]} cy={point[1]} r="7" />)}
    </>
  )
}

export function GreatCircleDemo() {
  const [near, isNear] = useNear<HTMLDivElement>()
  return (
    <div ref={near} className="mapcam-near">{isNear ? <GreatCircle /> : null}</div>
  )
}

function GreatCircle() {
  const [box, width] = useWidth<HTMLDivElement>()
  const land = useCoarseLand()
  const [facing, setFacing] = useState<Coordinate>(middle)
  const [t, setT] = useState(0.5)
  const grab = useRef<{ x: number; y: number; from: Coordinate }>(undefined)
  const beside = width >= 640
  const globeWidth = beside ? Math.round(width * 0.42) : width
  const flatWidth = beside ? width - globeWidth : width
  const height = beside ? Math.min(400, globeWidth) : Math.min(300, width)
  const radius = Math.min(globeWidth, height) / 2 - 14
  const globe = geoOrthographic().rotate([-facing[0], -facing[1]]).scale(radius).translate([globeWidth / 2, height / 2]).clipAngle(90)
  const flatHeight = beside ? height : Math.round(width * 0.62)
  // The same number of pixels for a degree of longitude as for one of latitude, everywhere.
  const flat = geoEquirectangular().rotate([30, 0]).scale(flatWidth / (122 * Math.PI / 180))
    .translate([flatWidth / 2, flatHeight / 2]).center([0, 42]).clipExtent([[0, 0], [flatWidth, flatHeight]])

  const down = (event: PointerEvent<SVGSVGElement>) => {
    grab.current = { x: event.clientX, y: event.clientY, from: facing }
    event.currentTarget.setPointerCapture(event.pointerId)
  }
  const move = (event: PointerEvent<SVGSVGElement>) => {
    if (!grab.current) return
    const { x, y, from } = grab.current
    const perPixel = 180 / Math.PI / radius
    const lon = from[0] - (event.clientX - x) * perPixel
    const lat = from[1] + (event.clientY - y) * perPixel
    setFacing([((lon + 540) % 360 + 360) % 360 - 180, Math.max(-85, Math.min(85, lat))])
  }
  const release = () => { grab.current = undefined }

  return (
    <Demo title="Naples to New York, two ways"
      caption={<>Move both dots from Naples to New York, then drag the globe to turn it. On the globe, the solid red line is the direct one and the dashed line swings south. The flat map shows the reverse. (Both maps here use a coarser coastline than the story, so that they turn quickly.)</>}
      controls={<>
        <Slider label="Travel along both lines" value={t} min={0} max={1} step={0.01} format={(value) => `${Math.round(value * 100)}%`} onChange={setT} />
        <Slider label="Turn the globe" value={Math.round(facing[0])} min={-180} max={180} format={(value) => `${Math.abs(value)}° ${value < 0 ? 'W' : 'E'}`}
          onChange={(value) => setFacing([value, facing[1]])} />
        <button type="button" className="eng-button" onClick={() => setFacing(middle)}>Face the route</button>
        <Readout items={[
          ['Great circle', distance(greatCircleKm)],
          ['Flat map’s straight line', distance(flatLineKm)],
          ['The two dots are apart by', distance(km(alongGreatCircle(t), alongFlatLine(t)))],
        ]} />
      </>}>
      <div ref={box} className="mapcam-pair">
        {width > 0 && <>
          <svg className="mapcam-turnable" data-demo-surface width={globeWidth} height={height} role="img" aria-label="A globe with both lines from Naples to New York"
            onPointerDown={down} onPointerMove={move} onPointerUp={release} onPointerCancel={release}>
            <path className="mapcam-sea" d={geoPath(globe)({ type: 'Sphere' }) ?? ''} />
            <Lines projection={globe} land={land} t={t} facing={facing} />
          </svg>
          <svg width={flatWidth} height={flatHeight} role="img" aria-label="A flat map with both lines from Naples to New York">
            <rect className="mapcam-sea" width={flatWidth} height={flatHeight} />
            <Lines projection={flat} land={land} t={t} />
          </svg>
        </>}
      </div>
      <p className="mapcam-key">
        <span><svg width="34" height="10" aria-hidden="true"><path className="mapcam-line mapcam-great" d="M1 5H33" /></svg>Great circle</span>
        <span><svg width="34" height="10" aria-hidden="true"><path className="mapcam-line mapcam-flat" d="M1 5H33" /></svg>Straight on the flat map</span>
      </p>
    </Demo>
  )
}
