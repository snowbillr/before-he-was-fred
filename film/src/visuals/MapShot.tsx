import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { AbsoluteFill, Img, continueRender, delayRender } from 'remotion'
import { geoGraticule10, geoInterpolate, geoOrthographic, geoPath } from 'd3-geo'
import { feature, mesh } from 'topojson-client'
import world from '../../../node_modules/world-atlas/countries-50m.json'
import hydro from '../../../src/assets/map/hydro.json'
import regions from '../../../src/assets/map/relief.json'
import reliefUrl from '../../../src/assets/map/relief-detail.jpg'
import portrait from '../../../src/assets/fritz-riesenfeld-1940.webp'
import one from '../../../src/chapters/01/chapter.ts'
import two from '../../../src/chapters/02/chapter.ts'
import three from '../../../src/chapters/03/chapter.ts'
import type { MapView } from '../scenes/model.ts'
import { HEIGHT, WIDTH, color, ease, face, ramp } from '../design.ts'
import { Tag } from './Overlays.tsx'

type Point = [number, number]
const chapters = [one, two, three] as { id: number; waypoints: Record<string, { coordinates: Point }>; steps: ({ id: string } & ({ kind: 'stop'; at: string } | { kind: 'leg'; path: string[] }))[] }[]

/** The site's own route, up to and including a step. */
function routeUntil([chapter, step]: [number, string]) {
  const line: Point[] = []
  for (const { id, waypoints, steps } of chapters) for (const item of steps) {
    for (const at of item.kind === 'stop' ? [item.at] : item.path) {
      const point = waypoints[at].coordinates
      if (line.at(-1)?.join() !== point.join()) line.push(point)
    }
    if (id === chapter && item.id === step) return line
  }
  throw new Error(`No step ${chapter}/${step}`)
}

/* eslint-disable @typescript-eslint/no-explicit-any */
const atlas = world as any, water = hydro as any
const land = feature(atlas, atlas.objects.land)
const borders = mesh(atlas, atlas.objects.countries, (a: unknown, b: unknown) => a !== b)
const rivers = feature(water, water.objects.rivers)
const lakes = feature(water, water.objects.lakes)
const graticule = geoGraticule10()

const places: { name: string; at: Point; from: number; until?: number; dx?: number; dy?: number }[] = [
  { name: 'Berlin', at: [13.4, 52.52], from: 0, until: 9000 },
  { name: 'Tehran', at: [51.42, 35.69], from: 0, until: 9000 },
  { name: 'Karaköse', at: [43.0503, 39.7194], from: 7000 },
  { name: 'Eleşkirt', at: [42.6739, 39.7944], from: 14000, dy: -20 },
  { name: 'Türkali', at: [42.45, 39.83], from: 14000, dy: 44, dx: -60 },
]

export function MapShot({ from, to, until, portrait: showPortrait, t, seconds }: { from: MapView; to: MapView; until: [number, string]; portrait?: boolean; t: number; seconds: number }) {
  const k = ease(t)
  const center = geoInterpolate(from.center, to.center)(k)
  const scale = from.scale * (to.scale / from.scale) ** k
  const projection = geoOrthographic().rotate([-center[0], -center[1]]).scale(scale)
    .translate([WIDTH * (showPortrait ? 0.6 : 0.5), HEIGHT * 0.47]).precision(0.3).clipExtent([[-60, -60], [WIDTH + 60, HEIGHT + 60]])
  const path = geoPath(projection)
  const relief = useRelief()
  const canvas = useRef<HTMLCanvasElement>(null)
  useLayoutEffect(() => {
    if (!relief) return
    const w = WIDTH / 4, h = HEIGHT / 4
    const small = new OffscreenCanvas(w, h)
    const image = new ImageData(w, h)
    const { west, north, east } = regions.detail
    const ppd = relief.width / (east - west)
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const point = projection.invert!([x * 4 + 2, y * 4 + 2])
      let v = 128
      if (point) {
        const px = (point[0] - west) * ppd - 0.5, py = (north - point[1]) * ppd - 0.5, x0 = Math.floor(px), y0 = Math.floor(py)
        if (x0 >= 0 && y0 >= 0 && x0 < relief.width - 1 && y0 < relief.height - 1) {
          const at = (a: number, b: number) => relief.data[(b * relief.width + a) * 4], fx = px - x0, fy = py - y0
          // The relief covers only the region of the journey: fade it out towards its edges.
          const edge = Math.min(1, Math.min(px, relief.width - px, py, relief.height - py) / (ppd * 5))
          v = 128 + edge * (-128 + (at(x0, y0) * (1 - fx) + at(x0 + 1, y0) * fx) * (1 - fy) + (at(x0, y0 + 1) * (1 - fx) + at(x0 + 1, y0 + 1) * fx) * fy)
        }
      }
      const i = (y * w + x) * 4
      image.data[i] = image.data[i + 1] = image.data[i + 2] = v
      image.data[i + 3] = 255
    }
    small.getContext('2d')!.putImageData(image, 0, 0)

    // On a canvas: as SVG, stroking every coastline this often takes a second a frame.
    const context = canvas.current!.getContext('2d')!
    const trace = (shape: Parameters<typeof path>[0]) => new Path2D(path(shape) ?? '')
    const stroke = (line: Path2D, style: string, width: number, alpha = 1) => {
      Object.assign(context, { strokeStyle: style, lineWidth: width, globalAlpha: alpha })
      context.stroke(line)
      context.globalAlpha = 1
    }
    context.fillStyle = color.sea
    context.fillRect(0, 0, WIDTH, HEIGHT)
    context.lineJoin = 'bevel'
    stroke(trace(graticule), '#e0d6c4', 1)
    const shape = trace(land)
    for (const ring of [14, 9, 4]) { stroke(shape, color.ripple, ring * 2, 0.35); stroke(shape, color.sea, ring * 2 - 2) }
    stroke(shape, '#a8977a', 3)
    context.fillStyle = color.land
    context.fill(shape)
    context.fillStyle = '#c9d3d4'
    context.fill(trace(lakes))
    stroke(trace(rivers), color.river, 1.6, 0.7)
    context.save()
    context.clip(shape)
    context.globalCompositeOperation = 'soft-light'
    context.imageSmoothingQuality = 'high'
    context.drawImage(small, 0, 0, WIDTH, HEIGHT)
    context.restore()
    context.setLineDash([8, 5])
    stroke(trace(borders), '#a8977a', 1.8)
    context.setLineDash([])
  })
  const line = useMemo(() => routeUntil(until), [until])
  const route = path({ type: 'LineString', coordinates: line }) ?? ''
  const end = projection(line.at(-1)!)!
  const drawn = showPortrait ? ramp(seconds, 5, 9.6) : 1
  return (
    <AbsoluteFill style={{ background: color.sea }}>
      <canvas ref={canvas} width={WIDTH} height={HEIGHT} style={{ position: 'absolute' }} />
      <svg width={WIDTH} height={HEIGHT} style={{ position: 'absolute' }}>
        <path d={route} pathLength={1} fill="none" stroke={color.accent} strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" strokeDasharray={`${drawn} 2`} />
        {drawn === 1 && <circle cx={end[0]} cy={end[1]} r={13 + 10 * ((seconds * 0.7) % 1)} fill="none" stroke={color.accent} strokeWidth="3" opacity={1 - ((seconds * 0.7) % 1)} />}
        {places.map(({ name, at, from: low, until: high = 1e9, dx = 18, dy = 8 }) => {
          const shown = ramp(scale, low * 0.8, low || 0.1) * (1 - ramp(scale, high * 0.7, high))
          const [x, y] = projection(at)!
          return shown > 0 && <g key={name} opacity={shown}>
            <circle cx={x} cy={y} r="8" fill={color.paper} stroke={color.ink} strokeWidth="3" />
            <text x={x + dx} y={y + dy} fontFamily={face.typewriter} fontSize="32" fill={color.ink} stroke={color.land} strokeWidth="7" paintOrder="stroke" strokeOpacity=".75">{name}</text>
          </g>
        })}
      </svg>
      {showPortrait && <div style={{ position: 'absolute', left: 130, top: 170, opacity: ramp(seconds, 0.4, 1.4) }}>
        <div style={{ background: color.paper, padding: 18, boxShadow: '0 14px 44px rgba(60,40,20,.32)', transform: 'rotate(-1.8deg)' }}>
          <Img src={portrait} style={{ width: 500, height: 498, objectFit: 'cover', display: 'block' }} />
        </div>
      </div>}
      {showPortrait && <Tag seconds={seconds} left={132} top={740}>Fritz Riesenfeld · photograph from his immigration papers, April 1940</Tag>}
    </AbsoluteFill>
  )
}

let loading: Promise<ImageData> | undefined
function useRelief() {
  const [data, setData] = useState<ImageData>()
  const [handle] = useState(() => delayRender('relief'))
  useEffect(() => {
    loading ??= (async () => {
      const image = new Image()
      image.src = reliefUrl
      await image.decode()
      const context = new OffscreenCanvas(image.naturalWidth, image.naturalHeight).getContext('2d')!
      context.drawImage(image, 0, 0)
      return context.getImageData(0, 0, image.naturalWidth, image.naturalHeight)
    })()
    loading.then((value) => { setData(value); requestAnimationFrame(() => continueRender(handle)) })
  }, [handle])
  return data
}
