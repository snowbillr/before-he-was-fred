import { useCallback, useId, useLayoutEffect, useMemo, useRef } from 'react'
import type { ReactNode } from 'react'
import { geoGraticule10, geoPath } from 'd3-geo'
import { around, cutOut, viewBounds } from '../../../story/atlasRegion'
import type { MapView } from '../../../story/mapGeometry'
import { drawRelief, useRelief } from '../../../story/relief'
import type { useFineRelief } from '../../../story/relief'
import { pixelsPerDegree } from '../../../story/terrain'
import { useAtlas } from '../../../story/useAtlas'
import { projectionOf } from './stage'

const graticule = geoGraticule10()

/**
 * The story map's layers without its route: sea, land and water, then a canvas blended over them,
 * then whatever the demo adds. `draw` gets the canvas and the outline of the land.
 */
export function MapStage({ view, width, height, blended = true, label, draw, children }: {
  view: MapView
  width: number
  height: number
  /** Whether the canvas is the relief, to be blended with the colours below it. */
  blended?: boolean
  label: string
  /** Must be memoised: the canvas is redrawn whenever it changes. */
  draw: (canvas: HTMLCanvasElement, land: string) => void
  children?: ReactNode
}) {
  const atlas = useAtlas()
  const canvas = useRef<HTMLCanvasElement>(null)
  const landId = `shading-land-${useId().replace(/[^\w-]/g, '')}`
  // Like the story's map, close views draw from a cut-out of the atlas. The demos keep their centre,
  // so one cut-out serves every zoom between two powers of two.
  const span = 2 ** Math.ceil(Math.log2(width / pixelsPerDegree(view)))
  const [lon, lat] = view.center
  const layers = useMemo(() => {
    if (!atlas) return
    const bounds = viewBounds({ center: [lon, lat], scale: width / (span * Math.PI / 180), offset: [width / 2, height / 2] }, width, height)
    const cut = <T extends Parameters<typeof cutOut>[0]>(layer: T) => bounds ? cutOut(layer, around(bounds)) : layer
    return { land: cut(atlas.land), lakes: cut(atlas.lakes), rivers: cut(atlas.rivers), borders: cut(atlas.borders) }
  }, [atlas, lon, lat, span, width, height])
  const paths = useMemo(() => {
    const path = geoPath(projectionOf(view, width, height))
    const d = (layer: Parameters<typeof path>[0]) => path(layer) ?? ''
    return {
      sea: d({ type: 'Sphere' }), graticule: d(graticule),
      ...(layers && { land: d(layers.land), lakes: d(layers.lakes), rivers: d(layers.rivers), borders: d(layers.borders) }),
    }
  }, [layers, view, width, height])

  const { land } = paths
  useLayoutEffect(() => {
    if (canvas.current && land !== undefined) draw(canvas.current, land)
  }, [draw, land])

  return (
    <div className="shading-map" style={{ height }} role="img" aria-label={label}>
      <svg width={width} height={height}>
        <path className="map-sea" d={paths.sea} />
        <path className="map-graticule" d={paths.graticule} />
        {[3, 2, 1].map((ring) => (
          <g key={ring} className={`map-ripple map-ripple-${ring}`}>
            <use href={`#${landId}`} className="map-ripple-line" />
            <use href={`#${landId}`} className="map-ripple-gap" />
          </g>
        ))}
        <path id={landId} className="map-land" d={land} />
        <path className="map-lake" d={paths.lakes} />
        <path className="map-river" d={paths.rivers} />
      </svg>
      <canvas ref={canvas} className={blended ? 'map-relief' : 'shading-raster'} />
      <svg width={width} height={height}>
        {blended ? <path className="map-border" d={paths.borders} /> : <path className="shading-coast" d={land} />}
        {children}
      </svg>
      {!layers && <p className="shading-wait">Loading the map…</p>}
    </div>
  )
}

/** The map with its relief drawn by the story's own code. */
export function ReliefStage({ fine, cell, ...stage }: {
  view: MapView
  width: number
  height: number
  fine: ReturnType<typeof useFineRelief>
  /** Pixels between exact positions; the story's own value unless given. */
  cell?: number
  label: string
  children?: ReactNode
}) {
  const relief = useRelief()
  const { view, width, height } = stage
  const draw = useCallback((canvas: HTMLCanvasElement, land: string) => {
    if (relief) drawRelief(canvas, relief, fine, view, width, height, 1, land, cell)
  }, [relief, fine, view, width, height, cell])
  return <MapStage {...stage} draw={draw} />
}
