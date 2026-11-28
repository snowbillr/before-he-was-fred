import { useEffect, useMemo, useRef, useState } from 'react'
import { geoDistance, geoGraticule10, geoInterpolate, geoOrthographic, geoPath } from 'd3-geo'
import { feature, mesh } from 'topojson-client'
import type { GeometryObject, Topology } from 'topojson-specification'
import worldUrl from 'world-atlas/countries-50m.json?url'
import { journey } from './journey'
import { frameMap, stepPoints } from './mapGeometry'
import type { MapView } from './mapGeometry'
import type { Chapter, Coordinate, Transport } from './model'
import { useStackedLayout } from './preferences'

const graticule = geoGraticule10()
const symbols: Record<Transport, string> = {
  car: '🚗', bus: '🚌', truck: '🚚', sled: '🛷', foot: '🚶', train: '🚂', ferry: '⛴', steamer: '🚢', liner: '🚢',
}

async function loadAtlas() {
  const response = await fetch(worldUrl)
  if (!response.ok) throw new Error(`Could not load the map: ${response.status}`)
  const topology: Topology<{ land: GeometryObject; countries: GeometryObject }> = await response.json()
  return {
    land: feature(topology, topology.objects.land),
    borders: mesh(topology, topology.objects.countries, (a, b) => a !== b),
  }
}

let cachedAtlas: ReturnType<typeof loadAtlas> | undefined

function useAnimatedView(target: MapView, reduced: boolean) {
  const [view, setView] = useState(target)
  const current = useRef(target)
  useEffect(() => {
    const from = current.current
    if (reduced || from.scale === 1) {
      current.current = target
      setView(target)
      return
    }
    const interpolate = geoInterpolate(from.center, target.center)
    const start = performance.now()
    let frame = 0
    const update = (now: number) => {
      const t = Math.min(1, (now - start) / 1100)
      const tEased = t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2
      const next: MapView = {
        center: interpolate(tEased),
        scale: from.scale * (target.scale / from.scale) ** tEased,
        offset: [
          from.offset[0] + (target.offset[0] - from.offset[0]) * tEased,
          from.offset[1] + (target.offset[1] - from.offset[1]) * tEased,
        ],
      }
      current.current = next
      setView(next)
      if (t < 1) frame = requestAnimationFrame(update)
    }
    frame = requestAnimationFrame(update)
    return () => cancelAnimationFrame(frame)
  }, [target, reduced])
  return reduced ? target : view
}

function TransportMarker({ path, modes, reduced }: { path: string; modes: Transport[]; reduced: boolean }) {
  const track = useRef<SVGPathElement>(null)
  const marker = useRef<SVGGElement>(null)
  const label = useRef<SVGTextElement>(null)
  const progress = useRef(0)
  useEffect(() => {
    const start = performance.now()
    let frame = 0
    const update = (now: number) => {
      const fraction = reduced ? 1 : 1 - (1 - Math.min(1, (now - start) / 1600)) ** 3
      progress.current = fraction
      if (track.current && marker.current && label.current) {
        positionMarker(track.current, marker.current, fraction)
        label.current.textContent = symbols[modes[Math.min(modes.length - 1, Math.floor(fraction * modes.length))]]
      }
      if (fraction < 1) frame = requestAnimationFrame(update)
    }
    frame = requestAnimationFrame(update)
    return () => cancelAnimationFrame(frame)
  }, [modes, reduced])
  useEffect(() => {
    if (track.current && marker.current) positionMarker(track.current, marker.current, reduced ? 1 : progress.current)
  }, [path, reduced])
  return (
    <>
      <path ref={track} className="route-active" d={path} pathLength={1} />
      <g ref={marker} className="transport-marker" visibility="hidden">
        <circle r="10" />
        <text ref={label} textAnchor="middle" dominantBaseline="central" />
      </g>
    </>
  )
}

function positionMarker(path: SVGPathElement, marker: SVGGElement, fraction: number) {
  const length = path.getAttribute('d') ? path.getTotalLength() : 0
  if (!length) {
    marker.setAttribute('visibility', 'hidden')
    return
  }
  const point = path.getPointAtLength(length * fraction)
  marker.setAttribute('transform', `translate(${point.x},${point.y})`)
  marker.removeAttribute('visibility')
}

export function Globe({ chapter, active, reduced }: { chapter: Chapter; active: number; reduced: boolean }) {
  const map = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState({ width: 0, height: 0 })
  const [atlas, setAtlas] = useState<Awaited<ReturnType<typeof loadAtlas>>>()
  useEffect(() => {
    let mounted = true
    cachedAtlas ??= loadAtlas()
    cachedAtlas.then((value) => { if (mounted) setAtlas(value) }).catch((error: Error) => {
      cachedAtlas = undefined
      console.warn(error.message)
    })
    return () => { mounted = false }
  }, [])
  useEffect(() => {
    if (!map.current) return
    const observer = new ResizeObserver(([entry]) => {
      setSize({ width: entry.contentRect.width, height: entry.contentRect.height })
    })
    observer.observe(map.current)
    return () => observer.disconnect()
  }, [])

  const { width, height } = size
  const step = chapter.steps[active]
  const stacked = useStackedLayout()
  const target = useMemo(() => frameMap(
    step ? stepPoints(chapter, step) : Object.values(chapter.waypoints).map(({ coordinates }) => coordinates),
    width, height, !step, stacked,
  ), [chapter, height, stacked, step, width])
  const view = useAnimatedView(target, reduced)
  const projection = geoOrthographic().rotate([-view.center[0], -view.center[1]])
    .scale(view.scale).translate(view.offset).clipAngle(90).clipExtent([[-12, -12], [width + 12, height + 12]])
  const draw = geoPath(projection)
  const line = (coordinates: Coordinate[]) => draw({ type: 'LineString', coordinates }) ?? ''
  const stops = chapter.steps.flatMap((item, index) => item.kind === 'stop' ? [{ id: item.at, index }] : [])
  const activeWaypoints = step?.kind === 'leg' ? new Set(step.path) : new Set(step ? [step.at] : [])
  const usedLabels: { x: number; y: number; width: number }[] = []
  const places = Object.entries(chapter.waypoints).flatMap(([id, waypoint]) => {
    const order = stops.find(({ id: stop }) => stop === id)?.index
    const focused = activeWaypoints.has(id)
    if (order === undefined && !focused) return []
    const point = projection(waypoint.coordinates)
    if (!point || geoDistance(view.center, waypoint.coordinates) >= Math.PI / 2) return []
    const [x, y] = point
    if (x < -8 || x > width + 8 || y < -8 || y > height + 8) return []
    return [{ id, waypoint, x, y, order, focused }]
  }).sort((a, b) => Number(b.focused) - Number(a.focused))

  return (
    <div ref={map} className="map" aria-hidden="true">
      {width > 0 && <svg width={width} height={height}>
        <path className="map-sea" d={draw({ type: 'Sphere' }) ?? ''} />
        <path className="map-graticule" d={draw(graticule) ?? ''} />
        {atlas && <path className="map-land" d={draw(atlas.land) ?? ''} />}
        {atlas && <path className="map-border" d={draw(atlas.borders) ?? ''} />}
        <path className="journey-route" d={line(journey)} />
        {chapter.steps.map((item, i) => item.kind === 'leg' && (active === -1 || i < active) &&
          <path key={item.id} className={active === -1 ? 'route-done route-overview' : 'route-done'} d={line(stepPoints(chapter, item))} />)}
        {step?.kind === 'leg' && <TransportMarker key={step.id} path={line(stepPoints(chapter, step))} modes={step.transport.modes} reduced={reduced} />}
        {places.map(({ id, waypoint, x, y, order, focused }) => {
          const visited = active === -1 || (order !== undefined && order <= active)
          const current = step?.kind === 'stop' && focused
          const label = waypoint.label + (waypoint.approximate && focused ? ' (approx.)' : '')
          const labelWidth = label.length * (current ? 7.5 : 6.4)
          const dx = x + labelWidth + 14 < width ? 11 : -labelWidth - 11
          const dy = step?.kind === 'leg' && step.path.indexOf(id) === 0 ? -10 : 17
          const labelX = x + dx
          const labelY = y + dy
          const overviewEndpoint = order === stops[0]?.index || order === stops.at(-1)?.index
          const wantsLabel = active === -1 ? overviewEndpoint : visited || focused
          const free = labelX >= 3 && labelY > 45 && labelY < height - 12 &&
            !usedLabels.some((other) => Math.abs(other.y - labelY) < 16 && labelX < other.x + other.width + 4 && labelX + labelWidth + 4 > other.x)
          if (wantsLabel && free) usedLabels.push({ x: labelX, y: labelY, width: labelWidth })
          return (
            <g key={id} className={current ? 'map-current' : undefined}>
              {current && <circle className="map-pulse" cx={x} cy={y} r="6" />}
              <circle className={visited || focused ? 'map-pin visited' : 'map-pin'} cx={x} cy={y} r={current ? 6 : 4}
                strokeDasharray={waypoint.approximate ? '2 1.5' : undefined} />
              {wantsLabel && free && <text className="map-label" x={labelX} y={labelY}>{label}</text>}
            </g>
          )
        })}
      </svg>}
    </div>
  )
}
