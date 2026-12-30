import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { RefObject } from 'react'
import { geoOrthographic, geoPath } from 'd3-geo'
import type { GeoPath } from 'd3-geo'
import { feature } from 'topojson-client'
import type { GeometryObject, Topology } from 'topojson-specification'
import coarseUrl from 'world-atlas/land-110m.json?url'
import type { MapView } from '../../../story/mapGeometry'

/** True once the element has come near the screen, so a demo loads and draws only when it is needed. */
export function useNear<T extends HTMLElement>(): [RefObject<T | null>, boolean] {
  const ref = useRef<T>(null)
  const [near, setNear] = useState(false)
  useEffect(() => {
    if (!ref.current || near) return
    const observer = new IntersectionObserver((entries) => {
      if (entries.some(({ isIntersecting }) => isIntersecting)) setNear(true)
    }, { rootMargin: '500px' })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [near])
  return [ref, near]
}

let coarse: Promise<GeoJSON.GeoJSON> | undefined

/** A coarse outline of the world's land, light enough to redraw whole as a demo turns it. */
export function useCoarseLand() {
  const [land, setLand] = useState<GeoJSON.GeoJSON>()
  useEffect(() => {
    let mounted = true
    const request = coarse ??= fetch(coarseUrl).then(async (response) => {
      if (!response.ok) throw new Error(`Could not load the outline map: ${response.status}`)
      const topology = await response.json() as Topology<{ land: GeometryObject }>
      return feature(topology, topology.objects.land) as GeoJSON.GeoJSON
    })
    request.then((value) => { if (mounted) setLand(value) }).catch((error: Error) => {
      if (coarse === request) coarse = undefined
      console.warn(error.message)
    })
    return () => { mounted = false }
  }, [])
  return land
}

/** One of the site's colours, by its name in index.css, for drawing on a canvas. */
export const color = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(`--color-${name}`).trim()

export interface Pen {
  context: CanvasRenderingContext2D
  /** Draws map data in the given view. */
  path: GeoPath
  fill: (shape: Parameters<GeoPath>[0], style: string) => void
  stroke: (shape: Parameters<GeoPath>[0], style: string, width: number, dash?: number[]) => void
  project: (point: GeoJSON.Position) => [number, number] | null
}

/** A canvas showing a map view, sharp at the screen's resolution and redrawn whenever `draw` changes. */
export function useMapCanvas(view: MapView | undefined, width: number, height: number, draw: (pen: Pen) => void) {
  const ref = useRef<HTMLCanvasElement>(null)
  useLayoutEffect(() => {
    const canvas = ref.current
    const context = canvas?.getContext('2d')
    if (!canvas || !context || !view || width <= 0) return
    const ratio = Math.min(2, window.devicePixelRatio || 1)
    const [w, h] = [Math.round(width * ratio), Math.round(height * ratio)]
    if (canvas.width !== w) canvas.width = w
    if (canvas.height !== h) canvas.height = h
    context.setTransform(ratio, 0, 0, ratio, 0, 0)
    context.clearRect(0, 0, width, height)
    const projection = geoOrthographic().rotate([-view.center[0], -view.center[1]])
      .scale(view.scale).translate(view.offset).clipAngle(90).clipExtent([[-12, -12], [width + 12, height + 12]])
    const path = geoPath(projection, context)
    const trace = (shape: Parameters<GeoPath>[0]) => { context.beginPath(); path(shape) }
    draw({
      context, path,
      fill: (shape, style) => { trace(shape); context.fillStyle = style; context.fill() },
      stroke: (shape, style, lineWidth, dash = []) => {
        trace(shape)
        context.strokeStyle = style
        context.lineWidth = lineWidth
        context.lineJoin = 'round'
        context.setLineDash(dash)
        context.stroke()
        context.setLineDash([])
      },
      project: ([lon, lat]) => projection([lon, lat]),
    })
  }, [draw, height, view, width])
  return ref
}
