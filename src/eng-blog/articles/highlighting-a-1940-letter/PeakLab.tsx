import { useEffect, useMemo, useRef, useState } from 'react'
import type { PointerEvent } from 'react'
import { Choices, Demo, Readout, Slider } from '../../parts'
import { profilePeaks, toGray } from './calibrate'
import { useNear } from './pages'

/** The sheet as it is drawn; the curve is to the right of it. */
const WIDTH = 400
const HEIGHT = 240
const CURVE = 140
const STRIP = 36
const PAPER = '#fdfbf7'
const INK = '#1c1917'
const LINE_HEIGHT = 32
/** The ink is measured on a smaller copy, with its rows 13 pixels apart as on the photos, which the peak finder is tuned for. */
const MEASURED = 0.4
const ROWS = HEIGHT * MEASURED
const COLUMNS = WIDTH * MEASURED

type Point = [x: number, y: number]
interface Sheet { text: string; strokes: Point[][]; tilt: number }

/** Draws the sheet about its middle, turned by its tilt. */
function drawSheet(context: CanvasRenderingContext2D, { text, strokes, tilt }: Sheet, scale: number) {
  context.setTransform(scale, 0, 0, scale, 0, 0)
  context.fillStyle = PAPER
  context.fillRect(0, 0, WIDTH, HEIGHT)
  context.translate(WIDTH / 2, HEIGHT / 2)
  context.rotate(tilt * Math.PI / 180)
  context.fillStyle = context.strokeStyle = INK
  context.font = '20px "Special Elite", "Courier New", monospace'
  context.textBaseline = 'middle'
  const lines = text.split('\n')
  lines.forEach((line, i) => context.fillText(line, 28 - WIDTH / 2, (i - (lines.length - 1) / 2) * LINE_HEIGHT))
  context.lineWidth = 5
  context.lineCap = context.lineJoin = 'round'
  for (const stroke of strokes) {
    context.beginPath()
    stroke.forEach(([x, y]) => context.lineTo(x, y))
    if (stroke.length === 1) context.lineTo(stroke[0][0] + 0.1, stroke[0][1])
    context.stroke()
  }
}

/** The sheet's ink, 0 to 50 a pixel as on the letter's pages. */
function sheetInk(sheet: Sheet) {
  const canvas = document.createElement('canvas')
  Object.assign(canvas, { width: COLUMNS, height: ROWS })
  const context = canvas.getContext('2d', { willReadFrequently: true })!
  drawSheet(context, sheet, MEASURED)
  return toGray(context.getImageData(0, 0, COLUMNS, ROWS).data).map((gray) => Math.max(0, Math.min(50, 251 - gray)))
}

/** The ink at each height, added up from `left` for `width` pixels of the measured copy. */
function addUp(ink: Uint8Array, left: number, width: number) {
  return Float64Array.from({ length: ROWS }, (_, y) => {
    let sum = 0
    for (let x = left; x < left + width; x++) sum += ink[y * COLUMNS + x]
    return sum
  })
}

/** A sheet to type or draw on, with its ink added up along each row of pixels as it changes. */
export function PeakLab() {
  const [ref, near] = useNear<HTMLDivElement>()
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [tool, setTool] = useState<'type' | 'draw'>('type')
  const [typed, setTyped] = useState('Type anything you like here.\nEach line of typing you add\nmakes a bump of its own.')
  const [strokes, setStrokes] = useState<Point[][]>([])
  const [tilt, setTilt] = useState(0)
  const [across, setAcross] = useState<'whole' | 'strip'>('whole')
  const [stripX, setStripX] = useState(120)
  const [height, setHeight] = useState(ROWS / 2)
  const [fontReady, setFontReady] = useState(false)
  useEffect(() => {
    if (!near) return
    let current = true
    const ready = () => { if (current) setFontReady(true) }
    document.fonts.load('20px "Special Elite"').then(ready, ready)
    return () => { current = false }
  }, [near])

  const text = tool === 'type' ? typed : ''
  const drawn = tool === 'draw' ? strokes : noStrokes
  const [left, width] = across === 'whole' ? [0, COLUMNS] : [stripX * MEASURED, STRIP * MEASURED].map(Math.round)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || !fontReady) return
    drawSheet(canvas.getContext('2d')!, { text, strokes: drawn, tilt }, canvas.width / WIDTH)
  }, [text, drawn, tilt, fontReady])

  const ink = useMemo(() => fontReady ? sheetInk({ text, strokes: drawn, tilt }) : undefined, [text, drawn, tilt, fontReady])
  // The curve keeps the level sheet's scale, so tilting shows the bumps getting lower.
  const level = useMemo(() => fontReady ? sheetInk({ text, strokes: drawn, tilt: 0 }) : undefined, [text, drawn, fontReady])
  const sums = useMemo(() => ink && addUp(ink, left, width), [ink, left, width])
  const found = useMemo(() => sums && profilePeaks(sums), [sums])
  const scale = useMemo(() => (level && profilePeaks(addUp(level, left, width))?.full) || found?.full || 1, [level, left, width, found])
  const reach = (value: number) => WIDTH + Math.min(1.3, value * (found?.full ?? 0) / scale) / 1.35 * CURVE
  const profile = found?.profile
  const total = sums ? sums[height] / 50 : 0

  function pointAt(event: PointerEvent<HTMLCanvasElement>): Point {
    const box = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - box.left) / box.width * WIDTH - WIDTH / 2
    const y = (event.clientY - box.top) / box.height * HEIGHT - HEIGHT / 2
    const turn = -tilt * Math.PI / 180
    return [x * Math.cos(turn) - y * Math.sin(turn), x * Math.sin(turn) + y * Math.cos(turn)]
  }
  function startStroke(event: PointerEvent<HTMLCanvasElement>) {
    if (tool !== 'draw' || !event.isPrimary || event.button !== 0) return
    event.currentTarget.setPointerCapture(event.pointerId)
    const point = pointAt(event)
    setStrokes((all) => [...all, [point]])
  }
  function moveStroke(event: PointerEvent<HTMLCanvasElement>) {
    if (tool !== 'draw' || !event.currentTarget.hasPointerCapture(event.pointerId)) return
    const point = pointAt(event)
    setStrokes((all) => [...all.slice(0, -1), [...(all.at(-1) ?? []), point]])
  }

  return (
    <Demo
      title="Make your own peaks"
      caption={<>Type a few lines, or switch to drawing and scribble some. The curve on the right is the ink at each height, added up from left to right, and a dot marks each peak. Then tilt the sheet a few degrees and watch the bumps run together. Switch to one narrow strip and they come apart again. The peak finder is the one used on the letter, and the sheet is measured with its lines as close together as the letter’s.</>}
      controls={<>
        <Choices label="How to put ink on the sheet" value={tool} onChange={setTool} options={[{ value: 'type', label: 'Type' }, { value: 'draw', label: 'Draw' }]} />
        <Choices label="How much of each row to add up" value={across} onChange={setAcross} options={[{ value: 'whole', label: 'Add up the whole width' }, { value: 'strip', label: 'Only a narrow strip' }]} />
        {tool === 'type'
          ? <label className="letter-lab-text">Text on the sheet<textarea rows={4} value={typed} spellCheck={false} onChange={(event) => setTyped(event.currentTarget.value.split('\n').slice(0, 6).join('\n'))} /></label>
          : <button type="button" className="eng-button" disabled={!strokes.length} onClick={() => setStrokes([])}>Clear the drawing</button>}
        <Slider label="Tilt" value={tilt} min={-8} max={8} step={0.5} format={(value) => `${value}°`} onChange={setTilt} />
        <Slider label="Follow one row of pixels" value={height} min={0} max={ROWS - 1} format={(value) => `${value} px down`} onChange={setHeight} />
        {across === 'strip' && <Slider label="Strip position" value={stripX} min={0} max={WIDTH - STRIP} step={5} format={(value) => `${Math.round(value / (WIDTH - STRIP) * 100)}% across`} onChange={setStripX} />}
        <Readout items={[
          ['Ink on that row', `${total.toFixed(0)} of ${width} pixels`],
          ['Peaks found', String(found?.peaks.length ?? 0)],
          ...(tool === 'type' ? [['Lines typed', String(typed.split('\n').filter((line) => line.trim()).length)] as const] : []),
        ]} />
      </>}
    >
      <div ref={ref} className="letter-lab" style={{ aspectRatio: `${WIDTH + CURVE} / ${HEIGHT}` }}>
        <canvas ref={canvasRef} width={WIDTH * 3} height={HEIGHT * 3} className={tool === 'draw' ? 'letter-lab-draw' : undefined}
          style={{ width: `${WIDTH / (WIDTH + CURVE) * 100}%` }} role="img" aria-label={tool === 'type' ? `A sheet of paper reading: ${typed}` : 'A sheet of paper to draw on'}
          data-demo-surface={tool === 'draw' || undefined} onPointerDown={startStroke} onPointerMove={moveStroke} />
        <svg viewBox={`0 0 ${WIDTH + CURVE} ${HEIGHT}`} role="img" aria-label={`The ink at each height, with ${found?.peaks.length ?? 0} peaks`}>
          {across === 'strip' && <rect className="letter-strip" x={left / MEASURED} y={0} width={width / MEASURED} height={HEIGHT} />}
          {tool === 'draw' && !strokes.length && <text className="letter-lab-hint" x={WIDTH / 2} y={HEIGHT / 2}>Draw here</text>}
          <rect className="letter-lab-side" x={WIDTH} y={0} width={CURVE} height={HEIGHT} />
          {profile && <path className="letter-curve" d={`M${WIDTH},0${[...profile].map((value, y) => `L${reach(value).toFixed(1)},${(y + 0.5) / MEASURED}`).join('')}L${WIDTH},${HEIGHT}Z`} />}
          <rect className="letter-lab-row" x={left / MEASURED} y={height / MEASURED} width={width / MEASURED} height={1 / MEASURED} />
          {profile && <path className="letter-lab-total" d={`M${WIDTH},${(height + 0.5) / MEASURED}H${reach(profile[height])}`} />}
          {profile && found.peaks.map(({ y }) => <circle key={y} className="letter-lab-peak" cx={reach(profile[Math.round(y)])} cy={(y + 0.5) / MEASURED} r={3.6} />)}
        </svg>
      </div>
    </Demo>
  )
}

const noStrokes: Point[][] = []
