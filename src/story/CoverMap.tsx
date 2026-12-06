import { useMemo } from 'react'
import { geoGraticule10, geoPath } from 'd3-geo'
import { journey } from './journey'
import { coverMapProjection, coverMapSize } from './mapGeometry'
import { useAtlas } from './useAtlas'

const projection = coverMapProjection()
const draw = geoPath(projection)
const sea = draw({ type: 'Sphere' }) ?? ''
const grid = draw(geoGraticule10()) ?? ''
const route = draw({ type: 'LineString', coordinates: journey }) ?? ''
const endpoints = ([
  { point: journey[0], label: 'Tehran', labelOffset: -12, anchor: 'end' },
  { point: journey.at(-1), label: 'New York Harbor', labelOffset: 25, anchor: 'start' },
] as const).flatMap(({ point, ...label }) => point ? [{ position: projection(point)!, ...label }] : [])

export function CoverMap() {
  const atlas = useAtlas()
  const geography = useMemo(() => atlas && {
    land: draw(atlas.land) ?? '',
    borders: draw(atlas.borders) ?? '',
  }, [atlas])

  return (
    <div className="cover-map" aria-hidden="true">
      <svg viewBox={`0 0 ${coverMapSize.join(' ')}`} preserveAspectRatio="none">
        <path className="map-sea" d={sea} />
        <path className="map-graticule" d={grid} />
        {geography && <path className="map-land" d={geography.land} />}
        {geography && <path className="map-border" d={geography.borders} />}
        <path className="cover-route-track" d={route} />
        <path className="cover-route" d={route} pathLength={1} />
        {endpoints.map(({ position: [x, y], label, labelOffset, anchor }) => (
          <g key={label}>
            <circle className="cover-map-pin" cx={x} cy={y} r="3.5" />
            <text className="cover-map-label" x={x} y={y + labelOffset} textAnchor={anchor}>{label}</text>
          </g>
        ))}
      </svg>
    </div>
  )
}
