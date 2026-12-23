import { useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { geoGraticule10, geoInterpolate, geoOrthographic, geoPath } from 'd3-geo'
import { journeyBefore } from './journey'
import { frameMap, layoutMapPlaces, stepPoints } from './mapGeometry'
import type { MapView } from './mapGeometry'
import type { Chapter, Coordinate, Transport } from './model'
import { useStackedLayout } from './preferences'
import { drawRelief, useContours, useFineRelief, useRelief } from './relief'
import { contourWeights, tilesInView } from './terrain'
import { useAtlas } from './useAtlas'

const graticule = geoGraticule10()
const symbols: Record<Transport, string> = {
  car: '🚗', bus: '🚌', truck: '🚚', sled: '🛷', foot: '🚶', train: '🚂', ferry: '⛴', steamer: '🚢', liner: '🚢',
}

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
      // The last frame is the target itself, so callers can tell the flight has landed.
      current.current = t < 1 ? next : target
      setView(current.current)
      if (t < 1) frame = requestAnimationFrame(update)
    }
    frame = requestAnimationFrame(update)
    return () => cancelAnimationFrame(frame)
  }, [target, reduced])
  return reduced ? target : view
}

/** Where each mode's badge sits along the leg: the middle of its equal share of the route. */
function modeFractions(count: number) {
  return Array.from({ length: count }, (_, i) => (i + 0.5) / count)
}

/** Time (as a share of the draw-in) when a cubic ease-out reveal reaches `fraction` of the route. */
function revealDelay(fraction: number) {
  return 1 - Math.cbrt(1 - fraction)
}

const drawSeconds = 1.6

/**
 * The leg being travelled: a dashed line that draws in from the origin and then keeps
 * flowing toward the destination, with a badge on the route for each mode of transport.
 */
function ActiveLeg({ path, modes, still }: { path: string; modes: Transport[]; still: boolean }) {
  const mask = `leg-reveal-${useId().replace(/[^\w-]/g, '')}`
  const track = useRef<SVGPathElement>(null)
  const badges = useRef<(SVGGElement | null)[]>([])
  const fractions = modeFractions(modes.length)
  useEffect(() => {
    if (!track.current) return
    const length = path ? track.current.getTotalLength() : 0
    fractions.forEach((fraction, i) => {
      const badge = badges.current[i]
      if (!badge) return
      if (!length) {
        badge.setAttribute('visibility', 'hidden')
        return
      }
      const point = track.current!.getPointAtLength(length * fraction)
      badge.setAttribute('transform', `translate(${point.x},${point.y})`)
      badge.removeAttribute('visibility')
    })
  })
  return (
    <>
      {!still && <mask id={mask} maskUnits="userSpaceOnUse">
        <path className="route-reveal" d={path} pathLength={1} />
      </mask>}
      <path ref={track} className={still ? 'route-active route-still' : 'route-active'} d={path}
        mask={still ? undefined : `url(#${mask})`} />
      {modes.map((mode, i) => (
        <g key={i} ref={(node) => { badges.current[i] = node }} className="transport-marker" visibility="hidden">
          <g className="transport-badge" style={still ? undefined : { animationDelay: `${revealDelay(fractions[i]) * drawSeconds}s` }}>
            <circle r="11" />
            <text textAnchor="middle" dominantBaseline="central">{symbols[mode]}</text>
          </g>
        </g>
      ))}
    </>
  )
}

/** Contour lines for a settled view; they are left out while the map flies. */
function Contours({ view, width, height, tiles }: { view: MapView; width: number; height: number; tiles: string[] }) {
  const loaded = useContours(tiles)
  const { major, minor } = contourWeights(view)
  const paths = useMemo(() => {
    const project = geoOrthographic().rotate([-view.center[0], -view.center[1]]).scale(view.scale).translate(view.offset)
    const d = { major: '', minor: '' }
    for (const key of tiles) {
      for (const [metres, points] of loaded.get(key) ?? []) {
        const kind = metres % 1000 === 0 ? 'major' : 'minor'
        if (kind === 'minor' && minor === 0) continue
        let line = ''
        let left = Infinity, right = -Infinity, top = Infinity, bottom = -Infinity
        for (let i = 0; i < points.length; i += 2) {
          const [x, y] = project([points[i], points[i + 1]])!
          left = Math.min(left, x); right = Math.max(right, x)
          top = Math.min(top, y); bottom = Math.max(bottom, y)
          line += `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`
        }
        if (right > 0 && left < width && bottom > 0 && top < height) d[kind] += line
      }
    }
    return d
  }, [height, loaded, minor, tiles, view, width])
  return (
    <svg className="map-overlay map-contours" width={width} height={height}>
      <path className="map-contour" d={paths.minor} style={{ opacity: minor }} />
      <path className="map-contour map-contour-major" d={paths.major} style={{ opacity: major }} />
    </svg>
  )
}

const noTiles: string[] = []

export function Globe({ chapter, active, reduced }: { chapter: Chapter; active: number; reduced: boolean }) {
  const map = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState({ width: 0, height: 0 })
  const atlas = useAtlas()
  const relief = useRelief()
  const reliefCanvas = useRef<HTMLCanvasElement>(null)
  const landId = `map-land-${useId().replace(/[^\w-]/g, '')}`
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
  const steady = Boolean(step?.steady)
  const stacked = useStackedLayout()
  const frame = useCallback((index: number) => {
    const framed = chapter.steps[index]
    return frameMap(
      framed ? stepPoints(chapter, framed) : Object.values(chapter.waypoints).map(({ coordinates }) => coordinates),
      width, height, !framed, stacked,
    )
  }, [chapter, height, stacked, width])
  const target = useMemo(() => frame(active), [active, frame])
  const tiles = useMemo(() => tilesInView(target, width, height), [height, target, width])
  // Fetch the next card's terrain along with this one's, so it is there when the map arrives.
  const wantedTiles = useMemo(() => active + 1 < chapter.steps.length
    ? [...tiles, ...tilesInView(frame(active + 1), width, height)] : tiles, [active, chapter, frame, height, tiles, width])
  const fine = useFineRelief(wantedTiles)
  const view = useAnimatedView(target, reduced || steady)
  const projection = geoOrthographic().rotate([-view.center[0], -view.center[1]])
    .scale(view.scale).translate(view.offset).clipAngle(90).clipExtent([[-12, -12], [width + 12, height + 12]])
  const draw = geoPath(projection)
  const line = (coordinates: Coordinate[]) => draw({ type: 'LineString', coordinates }) ?? ''
  const places = layoutMapPlaces({ chapter, active, view, width, height })
  // The faint route covers only earlier chapters, so the map never shows where Fritz goes next;
  // this chapter's finished legs are drawn on top of it as they are travelled.
  const travelled = useMemo(() => journeyBefore(chapter), [chapter])
  const moving = view !== target

  // Half resolution while the globe flies between steps; the relief is soft, and it keeps
  // each frame cheap. Full resolution once it settles.
  const landPath = atlas ? draw(atlas.land) ?? '' : ''
  useLayoutEffect(() => {
    if (relief && landPath && reliefCanvas.current && width > 0) {
      drawRelief(reliefCanvas.current, relief, fine, view, width, height, moving ? 0.5 : 1, landPath)
    }
  }, [relief, fine, landPath, view, width, height, moving])

  return (
    <div ref={map} className="map" data-water={step?.water} data-steady={steady ? 'true' : undefined} aria-hidden="true">
      {width > 0 && <svg className="map-base" width={width} height={height}>
        <path className="map-sea" d={draw({ type: 'Sphere' }) ?? ''} />
        <path className="map-graticule" d={draw(graticule) ?? ''} />
        {atlas && <>
          <defs><path id={landId} d={landPath} /></defs>
          {/* Engraved water lines: concentric strokes of the coastline, each cut back by the sea. */}
          {[3, 2, 1].map((ring) => (
            <g key={ring} className={`map-ripple map-ripple-${ring}`}>
              <use href={`#${landId}`} className="map-ripple-line" />
              <use href={`#${landId}`} className="map-ripple-gap" />
            </g>
          ))}
          <use href={`#${landId}`} className="map-land" />
          <path className="map-lake" d={draw(atlas.lakes) ?? ''} />
          <path className="map-river" d={draw(atlas.rivers) ?? ''} />
        </>}
      </svg>}
      <canvas ref={reliefCanvas} className="map-relief" hidden={!relief || !landPath} />
      {width > 0 && !moving && <Contours view={view} width={width} height={height}
        tiles={contourWeights(view).major > 0 ? tiles : noTiles} />}
      {width > 0 && <svg className="map-overlay" width={width} height={height}>
        {atlas && <path className="map-border" d={draw(atlas.borders) ?? ''} />}
        {travelled.length > 1 && <path className="journey-route" d={line(travelled)} />}
        {chapter.steps.map((item, i) => item.kind === 'leg' && (active === -1 || i < active) &&
          <path key={item.id} className={active === -1 ? 'route-done route-overview' : 'route-done'} d={line(stepPoints(chapter, item))} />)}
        {step?.kind === 'leg' && (steady
          ? <path className="route-active route-steady" d={line(stepPoints(chapter, step))} />
          : <ActiveLeg key={step.id} path={line(stepPoints(chapter, step))} modes={step.transport.modes} still={reduced} />)}
        {places.map(({ id, waypoint, x, y, visited, focused, current, label }) => (
          <g key={id} className={current ? 'map-current' : undefined}>
            {current && !steady && <circle className="map-pulse" cx={x} cy={y} r="6" />}
            <circle className={visited || (focused && step?.kind === 'stop') ? 'map-pin visited' : 'map-pin'} cx={x} cy={y} r={current ? 6 : 4}
              strokeDasharray={waypoint.approximate ? '2 1.5' : undefined} />
            {label && <text className="map-label" x={label.x} y={label.y}>{label.text}</text>}
          </g>
        ))}
      </svg>}
    </div>
  )
}
