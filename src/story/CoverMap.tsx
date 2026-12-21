import { useLayoutEffect, useMemo, useRef, useState } from 'react'
import { geoGraticule10, geoPath } from 'd3-geo'
import { journey } from './journey'
import { coverMapProjection } from './mapGeometry'
import { useAtlas } from './useAtlas'
import type { Coordinate } from './model'

const routeLine: GeoJSON.LineString = { type: 'LineString', coordinates: journey }
const graticule = geoGraticule10()
const endpointLabels = [
  { point: journey[0], label: 'Tehran', dy: '-.75em', anchor: 'end' },
  { point: journey.at(-1), label: 'New York City', dy: '1.45em', anchor: 'start' },
] as const

/** Drawn before the SVG is measured, and when it is rendered without a browser. */
const defaultSize: Coordinate = [1000, 625]

/** The SVG's size in CSS pixels, kept up to date as the window or layout changes. */
function useBoxSize(ref: React.RefObject<SVGSVGElement | null>) {
  const [size, setSize] = useState(defaultSize)
  useLayoutEffect(() => {
    const element = ref.current
    if (!element) return
    const measure = () => {
      const { width, height } = element.getBoundingClientRect()
      const next: Coordinate = [Math.round(width), Math.round(height)]
      if (next[0] === 0 || next[1] === 0) return
      setSize((previous) => previous[0] === next[0] && previous[1] === next[1] ? previous : next)
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(element)
    return () => observer.disconnect()
  }, [ref])
  return size
}

export function CoverMap() {
  const atlas = useAtlas()
  const svg = useRef<SVGSVGElement>(null)
  const size = useBoxSize(svg)

  const map = useMemo(() => {
    const projection = coverMapProjection(size, routeLine)
    const draw = geoPath(projection)
    return {
      sea: draw({ type: 'Sphere' }) ?? '',
      grid: draw(graticule) ?? '',
      route: draw(routeLine) ?? '',
      land: atlas ? draw(atlas.land) ?? '' : undefined,
      borders: atlas ? draw(atlas.borders) ?? '' : undefined,
      pinRadius: Math.max(3.5, size[0] / 320),
      endpoints: endpointLabels.flatMap(({ point, ...label }) => point ? [{ position: projection(point)!, ...label }] : []),
    }
  }, [size, atlas])

  return (
    <div className="cover-map" aria-hidden="true">
      <svg ref={svg} viewBox={`0 0 ${size.join(' ')}`}>
        <path className="map-sea" d={map.sea} />
        <path className="map-graticule" d={map.grid} />
        {map.land && <path className="map-land" d={map.land} />}
        {map.borders && <path className="map-border" d={map.borders} />}
        <path className="cover-route" d={map.route} pathLength={1} />
        {map.endpoints.map(({ position: [x, y], label, dy, anchor }) => (
          <g key={label}>
            <circle className="cover-map-pin" cx={x} cy={y} r={map.pinRadius} />
            <text className="cover-map-label" x={x} y={y} dy={dy} textAnchor={anchor}>{label}</text>
          </g>
        ))}
      </svg>
    </div>
  )
}
