import { geoGraticule10, geoPath } from 'd3-geo'
import { useCallback, useEffect, useMemo, useState } from 'react'
import type { MapView } from '../../../story/mapGeometry'
import { drawRelief, paintPositions, useRelief } from '../../../story/relief'
import { Choices, Demo, Readout, Slider } from '../../parts'
import { useWidth } from '../../useWidth'
import { MapStage, ReliefStage } from './MapStage'
import { atlanticView, forward, projectionOf, stageHeight } from './stage'
import { useNear } from './useNear'

const noTiles = new Map()
/** The pattern's squares, in degrees; the map's own thin lines are 10 degrees apart. */
const SQUARE = 10
const count = (value: number) => value.toLocaleString('en-US')

/** Paints a chequerboard of longitude and latitude from the positions the relief would use. */
function drawPattern(canvas: HTMLCanvasElement, view: MapView, width: number, height: number, cell: number) {
  canvas.width = width
  canvas.height = height
  const context = canvas.getContext('2d')
  if (!context) return
  const image = context.createImageData(width, height)
  paintPositions(new Uint32Array(image.data.buffer), view, width, height, 1, cell, (lon, lat) =>
    // Two of the site's tans, as alpha, blue, green, red.
    (Math.floor(lon / SQUARE) + Math.floor(lat / SQUARE)) & 1 ? 0xffa6c1d6 : 0xffe6eff4)
  context.putImageData(image, 0, 0)
}

/** How far each pixel's position is from the truth, at its worst, and where. */
function measure(view: MapView, width: number, height: number, cell: number) {
  const project = forward(view)
  let error = 0
  let worst = 0
  const exact = paintPositions(new Uint32Array(width * height), view, width, height, 1, cell, (lon, lat, pixel) => {
    const [x, y] = project(lon, lat)
    const distance = Math.hypot(x - pixel % width - 0.5, y - Math.floor(pixel / width) - 0.5)
    if (distance > error) { error = distance; worst = pixel }
    return 0
  })
  const grid = (Math.ceil(width / cell) + 1) * (Math.ceil(height / cell) + 1)
  return { grid, edge: exact - grid, error, x: worst % width, y: Math.floor(worst / width) }
}

/** The quickest of a few draws of the relief, in milliseconds: the others were interrupted. */
function time(relief: NonNullable<ReturnType<typeof useRelief>>, view: MapView, width: number, height: number, cell: number) {
  const canvas = document.createElement('canvas')
  let best = Infinity
  for (let i = 0; i < 4; i++) {
    const start = performance.now()
    drawRelief(canvas, relief, noTiles, view, width, height, 1, '', cell)
    best = Math.min(best, performance.now() - start)
  }
  return best
}

/** Loads the relief for timing it, once the demo is near the screen. */
function Timer({ view, width, height, cell, onTime }: {
  view: MapView; width: number; height: number; cell: number; onTime: (ms: number) => void
}) {
  const relief = useRelief()
  useEffect(() => {
    if (!relief) return
    // After the slider has rested, so timing doesn't make it stick.
    const wait = setTimeout(() => onTime(time(relief, view, width, height, cell)), 250)
    return () => clearTimeout(wait)
  }, [relief, view, width, height, cell, onTime])
  return null
}

/** Lines of longitude and latitude every 10 degrees, drawn by d3 without the shortcut. */
const exactLines = (view: MapView, width: number, height: number) => geoPath(projectionOf(view, width, height))(geoGraticule10()) ?? ''

/** The points worked out exactly, as a path of zero-length strokes. */
function dots(width: number, height: number, cell: number) {
  let d = ''
  for (let y = 0; y <= height; y += cell) for (let x = 0; x <= width; x += cell) d += `M${x + .5} ${y + .5}h0`
  return d
}

export function GridDemo() {
  const [near, isNear] = useNear<HTMLDivElement>()
  const [stage, width] = useWidth<HTMLDivElement>()
  const [power, setPower] = useState(6)
  const [look, setLook] = useState<'pattern' | 'relief'>('pattern')
  const [ms, setMs] = useState<{ cell: number; width: number; ms: number }>()
  const cell = 2 ** power
  const height = stageHeight(width)
  const view = useMemo(() => atlanticView(width, height), [width, height])
  const ready = isNear && width > 0
  const measured = useMemo(() => ready ? measure(view, width, height, cell) : undefined, [ready, view, width, height, cell])
  const pattern = useCallback((canvas: HTMLCanvasElement) => drawPattern(canvas, view, width, height, cell), [view, width, height, cell])
  const onTime = useCallback((value: number) => setMs({ cell, width, ms: value }), [cell, width])
  const extras = <>
    {cell >= 32 && <path className="shading-dots" d={dots(width, height, cell)} />}
    {measured && measured.error >= 1 && <circle className="shading-worst" cx={measured.x} cy={measured.y} r="11" />}
  </>
  const label = `The North Atlantic, with positions worked out every ${cell} pixels`
  return (
    <Demo title="The 8-pixel shortcut"
      caption={<>
        The Atlantic crossing, one of the widest maps in the story. The squares are painted with the shortcut, and the thin
        dark lines drawn exactly, so where a square leaves its line the shortcut is wrong. It starts at 64 pixels: the dots
        are the points worked out exactly, and the red ring marks the worst pixel. Drag down to 8, the site’s setting, and
        look for a difference between 8 and 1.
      </>}
      controls={<>
        <Slider label="Grid size" value={power} min={0} max={7} onChange={setPower}
          format={(value) => value === 0 ? 'every pixel' : `every ${2 ** value} pixels${value === 3 ? ', as on the site' : ''}`} />
        <Choices label="What to paint" value={look} onChange={setLook} options={[
          { value: 'pattern', label: 'Test squares' }, { value: 'relief', label: 'Relief' },
        ]} />
        <Readout items={[
          ['Worked out on the grid', measured ? count(measured.grid) : '…'],
          ['At and beyond the edge', measured ? count(measured.edge) : '…'],
          ['Pixels on the map', width ? count(width * height) : '…'],
          ['Worst error', measured ? `${measured.error < .01 ? '0' : measured.error.toFixed(measured.error < 10 ? 1 : 0)} pixels` : '…'],
          ['Time to draw the relief', ms && ms.cell === cell && ms.width === width ? `${ms.ms.toFixed(1)} ms` : '…'],
        ]} />
      </>}>
      <div ref={near}>
        <div ref={stage} className="shading-stage" style={width ? { height } : undefined}>
          {ready && (look === 'relief'
            ? <ReliefStage view={view} width={width} height={height} fine={noTiles} cell={cell} label={label}>{extras}</ReliefStage>
            : <MapStage view={view} width={width} height={height} blended={false} label={label} draw={pattern}>
              <path className="shading-exact" d={exactLines(view, width, height)} />{extras}
            </MapStage>)}
          {ready && <Timer view={view} width={width} height={height} cell={cell} onTime={onTime} />}
        </div>
      </div>
    </Demo>
  )
}
