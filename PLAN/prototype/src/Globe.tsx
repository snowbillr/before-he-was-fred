import { useEffect, useMemo, useRef, useState } from 'react'
import { geoGraticule10, geoInterpolate, geoOrthographic, geoPath } from 'd3-geo'
import { feature, mesh } from 'topojson-client'
import type { Topology } from 'topojson-specification'
import world from 'world-atlas/countries-50m.json'
import { journey, steps, stepCenter, type LonLat } from './data'
import { useSize } from './hooks'

const topo = world as unknown as Topology
const land = feature(topo, topo.objects.land)
const borders = mesh(topo, topo.objects.countries as never, (a, b) => a !== b)
const sphere = { type: 'Sphere' } as const
const grat = geoGraticule10()

type View = { c: LonLat; span: number }

function useAnimatedView(target: View, ms = 1100) {
  const [view, setView] = useState(target)
  const cur = useRef(target)
  useEffect(() => {
    const from = cur.current
    const interp = geoInterpolate(from.c, target.c)
    const t0 = performance.now()
    let raf = 0
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / ms)
      const e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2
      const v = { c: interp(e) as LonLat, span: Math.exp(Math.log(from.span) + (Math.log(target.span) - Math.log(from.span)) * e) }
      cur.current = v
      setView(v)
      if (k < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target.c[0], target.c[1], target.span])
  return view
}

export type GlobeProps = {
  active: number // -1 = chapter overview
  span?: number
  offsetX?: number // shift focus point horizontally (fraction of width)
  labels?: boolean
  className?: string
}

const stopIds = steps.filter((s) => s.kind === 'stop').map((s) => s.id)
const firstStop = stopIds[0], lastStop = stopIds[stopIds.length - 1]

export default function Globe({ active, span = 3.2, offsetX = 0, labels = true, className = '' }: GlobeProps) {
  const [ref, { w, h }] = useSize<HTMLDivElement>()
  const target: View =
    active === -1 ? { c: [44.5, 38.6], span: 14 } : { c: stepCenter(steps[active]), span }
  const view = useAnimatedView(target)

  const { path, proj } = useMemo(() => {
    const scale = view.span > 60 ? Math.min(w, h) / 2.1 : w / ((view.span * Math.PI) / 180)
    const p = geoOrthographic()
      .rotate([-view.c[0], -view.c[1]])
      .scale(Math.max(scale, 10))
      .translate([w / 2 + offsetX * w, h / 2])
      .clipAngle(90)
    return { path: geoPath(p), proj: p }
  }, [w, h, view, offsetX])

  const stopSteps = steps.map((s, i) => ({ s, i })).filter((x) => x.s.kind === 'stop')
  const done = (i: number) => active >= 0 && i < active
  const pathFor = (pts: LonLat[]) => path({ type: 'LineString', coordinates: pts }) ?? undefined

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      {w > 0 && (
        <svg width={w} height={h} className="block">
          <path d={path(sphere) ?? undefined} style={{ fill: 'var(--t-sea)' }} />
          <path d={path(grat) ?? undefined} style={{ fill: 'none', stroke: 'var(--t-grat)', strokeWidth: 0.6 }} />
          <path d={path(land) ?? undefined} style={{ fill: 'var(--t-land)' }} />
          <path d={path(borders) ?? undefined} style={{ fill: 'none', stroke: 'var(--t-border)', strokeWidth: 0.8, strokeDasharray: '3 2' }} />
          <path d={pathFor(journey.map((j) => j.c))} style={{ fill: 'none', stroke: 'var(--t-muted)', strokeWidth: 1.2, strokeDasharray: '2 4', opacity: 0.7 }} />
          {steps.map((s, i) =>
            s.kind === 'leg' ? (
              <g key={s.id}>
                {(done(i) || (active === -1)) && (
                  <path d={pathFor(s.path)} style={{ fill: 'none', stroke: 'var(--t-accent)', strokeWidth: 2.5, opacity: active === -1 ? 0.5 : 0.85 }} />
                )}
                {i === active && (
                  <path key={`draw-${active}`} className="route-draw" pathLength={1} d={pathFor(s.path)}
                    style={{ fill: 'none', stroke: 'var(--t-accent)', strokeWidth: 3.5, strokeLinecap: 'round' }} />
                )}
              </g>
            ) : null,
          )}
          {active >= -1 &&
            stopSteps.map(({ s, i }) => {
              if (s.kind !== 'stop') return null
              const xy = proj(s.coord)
              if (!xy) return null
              const isActive = i === active
              const visited = active === -1 || i <= active
              return (
                <g key={s.id} transform={`translate(${xy[0]},${xy[1]})`}>
                  {isActive && <circle className="pulse" r={6} style={{ fill: 'none', stroke: 'var(--t-accent)', strokeWidth: 2 }} />}
                  <circle r={isActive ? 6 : 4} style={{ fill: visited ? 'var(--t-accent)' : 'var(--t-paper)', stroke: 'var(--t-ink)', strokeWidth: 1.2, strokeDasharray: s.approx ? '2 1.5' : undefined }} />
                  {labels && (active === -1 ? s.id === firstStop || s.id === lastStop : visited || isActive) && (
                    <text x={9} y={4} style={{ fill: 'var(--t-ink)', font: `${isActive ? 600 : 400} ${isActive ? 14 : 12}px var(--t-ui)`, paintOrder: 'stroke', stroke: 'var(--t-paper)', strokeWidth: 3 }}>
                      {s.title}{s.approx && isActive ? ' (approx.)' : ''}
                    </text>
                  )}
                </g>
              )
            })}
        </svg>
      )}
    </div>
  )
}
