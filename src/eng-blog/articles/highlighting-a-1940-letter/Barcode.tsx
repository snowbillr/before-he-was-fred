import { useEffect, useMemo, useRef, useState } from 'react'
import { useReducedMotion } from '../../../story/preferences'
import { Choices, Demo, Readout, Slider } from '../../parts'
import { useWidth } from '../../useWidth'
import { cellInk, linePattern, matchScore, reliableText, rowProfile, runningTotal } from './calibrate'
import { pages, storedRow, useAnalysis, useNear } from './pages'
import type { Analysis, ScannedPage } from './pages'
import { StraightRow } from './StraightRow'

const choices = {
  full: { label: 'A full line', page: pages[12], line: 16 },
  short: { label: 'A short line', page: pages[12], line: 26 },
  curled: { label: 'The curled corner', page: pages[20], line: 53 },
}
type LineChoice = keyof typeof choices

const LEFT_STEP = 0.5
const PITCH_STEP = 0.02

interface Fit { left: number; pitch: number }

/** The slider positions for a line: 60 px either side of its stored left edge, 10% either side of its width. */
function searchRange(page: ScannedPage, line: number) {
  const { left, pitch } = storedRow(page, line)
  const minLeft = Math.max(0, Math.round(left) - 60)
  const minPitch = Number((pitch * 0.9).toFixed(1))
  return {
    lefts: Array.from({ length: (Math.round(left) + 60 - minLeft) / LEFT_STEP + 1 }, (_, i) => minLeft + i * LEFT_STEP),
    pitches: Array.from({ length: Math.round(pitch * 0.2 / PITCH_STEP) + 1 }, (_, i) => Number((minPitch + i * PITCH_STEP).toFixed(2))),
  }
}

/** A start that is wrong in a way worth seeing: the right width, slid sideways. */
function startFit(choice: LineChoice): Fit {
  const { page, line } = choices[choice]
  const { lefts, pitches } = searchRange(page, line)
  const { left, pitch } = storedRow(page, line)
  return { left: Math.min(lefts[lefts.length - 1], Math.round(left) + 22), pitch: pitches[Math.round((pitch - pitches[0]) / PITCH_STEP)] }
}

function prepare({ map }: Analysis, page: ScannedPage, line: number) {
  const { left, y, slope } = storedRow(page, line)
  const sums = runningTotal(rowProfile(map, (x) => y + slope * (x - left)))
  const pattern = linePattern(reliableText(page.page.lines[line]))
  const { lefts, pitches } = searchRange(page, line)
  let best = { left: 0, pitch: 0, score: -Infinity }
  for (const a of lefts) for (const b of pitches) {
    const score = matchScore(sums, pattern, a, b)
    if (score > best.score) best = { left: a, pitch: b, score }
  }
  return { sums, pattern, best }
}

export function Barcode() {
  const [ref, near] = useNear<HTMLDivElement>()
  const [stageRef, stageWidth] = useWidth<HTMLDivElement>()
  const reducedMotion = useReducedMotion()
  const [choice, setChoice] = useState<LineChoice>('full')
  const [fit, setFit] = useState(() => startFit('full'))
  const frame = useRef(0)
  useEffect(() => () => cancelAnimationFrame(frame.current), [])

  const { page, line } = choices[choice]
  const { analysis, failed } = useAnalysis(page, near)
  const ready = useMemo(() => analysis && prepare(analysis, page, line), [analysis, page, line])
  const { lefts, pitches } = useMemo(() => searchRange(page, line), [page, line])
  const text = reliableText(page.page.lines[line])
  const stored = storedRow(page, line)
  const score = ready ? matchScore(ready.sums, ready.pattern, fit.left, fit.pitch) : 0
  const curve = useMemo(() => ready && lefts.map((left) => matchScore(ready.sums, ready.pattern, left, fit.pitch)), [ready, lefts, fit.pitch])

  // Which columns hold ink, to point out ink where the pattern has a space.
  const cells = ready ? cellInk(ready.sums, fit.left, fit.pitch, 0, text.length) : []
  const typical = cells.reduce((sum, ink) => sum + ink, 0) / Math.max(1, cells.length)
  const lead = text.length - text.trimStart().length
  const spaces = [...text].flatMap((character, column) => character === ' ' && column >= lead ? [column] : [])
  const inked = new Set(spaces.filter((column) => cells[column] > typical * 0.6))

  function set(next: Fit) {
    cancelAnimationFrame(frame.current)
    setFit(next)
  }
  function choose(next: LineChoice) {
    setChoice(next)
    set(startFit(next))
  }
  const matched = Boolean(ready && fit.left === ready.best.left && fit.pitch === ready.best.pitch)
  /** Goes through every left edge, as the script does, then settles on the best fit it found. */
  function findBest() {
    if (!ready) return
    const { best } = ready
    cancelAnimationFrame(frame.current)
    if (reducedMotion) return setFit(best)
    const start = performance.now()
    const slide = (now: number) => {
      const swept = Math.max(0, (now - start) / 1500)
      const t = Math.min(1, Math.max(0, swept - 1) * 2)
      const eased = 1 - (1 - t) ** 3
      const last = lefts[lefts.length - 1]
      if (swept < 1) setFit({ left: lefts[0] + (last - lefts[0]) * swept, pitch: fit.pitch })
      else setFit(t < 1 ? { left: last + (best.left - last) * eased, pitch: fit.pitch + (best.pitch - fit.pitch) * eased } : best)
      if (t < 1) frame.current = requestAnimationFrame(slide)
    }
    frame.current = requestAnimationFrame(slide)
  }

  // The row is cut into pieces and stacked, so a character stays big enough to see.
  const right = Math.min(750, stored.left + stored.pitch * text.length + 45)
  const from = Math.max(0, stored.left - 25)
  const pieces = Math.max(1, Math.round((right - from) / (stageWidth >= 700 ? 340 : 230)))
  const pieceWidth = (right - from) / pieces

  return (
    <Demo
      title="Matching a line like a barcode"
      caption={<>Each yellow bar is a column where the transcription has a letter; the gaps between them are its spaces. The pattern starts in the wrong place. Press the button to sweep it across the line and settle where it fits best, or find the spot yourself with the sliders. A space with typing in it turns red. Notice how much taller the curve’s main peak is than the others, and that the short line’s is less distinct. In the curled corner, much of the ink is masked by shadow, and what’s left is still enough.</>}
      controls={<>
        <Choices label="Line" value={choice} onChange={choose} options={(Object.keys(choices) as LineChoice[]).map((value) => ({ value, label: choices[value].label }))} />
        <Slider label="Left edge" value={fit.left} min={lefts[0]} max={lefts[lefts.length - 1]} step={LEFT_STEP} format={(value) => `${value.toFixed(1)} px`} onChange={(left) => set({ ...fit, left })} />
        <Slider label="Character width" value={fit.pitch} min={pitches[0]} max={pitches[pitches.length - 1]} step={PITCH_STEP} format={(value) => `${value.toFixed(2)} px`} onChange={(pitch) => set({ ...fit, pitch })} />
        <Readout items={[
          ['Score', ready ? score.toFixed(1) : '…'],
          ['Best score', ready ? ready.best.score.toFixed(1) : '…'],
          ['Spaces with typing in them', ready ? `${inked.size} of ${spaces.length}` : '…'],
          ['Stored for the site', `${stored.left.toFixed(1)} px, ${stored.pitch.toFixed(2)} px`],
        ]} />
      </>}
    >
      <div ref={ref} className="letter-barcode">
        <div className="letter-fit">
          <button type="button" className={matched ? 'eng-button' : 'letter-fit-button'} onClick={() => matched ? set(startFit(choice)) : findBest()} disabled={!ready}>{matched ? 'Move it off again' : 'Find the best fit'}</button>
          <p aria-live="polite">{matched ? 'The highest score of any position on the sliders.' : 'The bars don’t line up with the words yet.'}</p>
        </div>
        <div ref={stageRef}>
          {failed ? <p>This photo couldn’t be read, so there is no ink to match.</p> : stageWidth > 0 && Array.from({ length: pieces }, (_, piece) => {
            const x = from + piece * pieceWidth
            return (
              <svg key={piece} className="letter-piece" viewBox={`${x} 0 ${pieceWidth} 43`} role="img" aria-label={`Part ${piece + 1} of ${pieces} of the typed line, with the pattern over its ink`}>
                <StraightRow page={page} line={line} image={page.scan} from={x} width={pieceWidth} top={0} height={14} />
                {analysis && <StraightRow page={page} line={line} image={analysis.inkImage} from={x} width={pieceWidth} top={15} height={14} />}
                {[...text].map((character, column) => {
                  const cell = fit.left + column * fit.pitch
                  if (cell + fit.pitch < x || cell > x + pieceWidth || column < lead) return null
                  if (character === ' ') return inked.has(column) && <rect key={column} className="letter-cell-wrong" x={cell} y={15} width={fit.pitch} height={14} />
                  return (
                    <g key={column}>
                      <rect className="letter-cell" x={cell + fit.pitch * 0.04} y={15} width={fit.pitch * 0.92} height={14} />
                      <text className="letter-cell-text" x={cell + fit.pitch / 2} y={39} fontSize={fit.pitch * 1.25}>{character}</text>
                    </g>
                  )
                })}
              </svg>
            )
          })}
          {ready && curve && stageWidth > 0 && <ScoreCurve width={stageWidth} lefts={lefts} curve={curve} best={ready.best.score} fit={fit} score={score} />}
        </div>
      </div>
    </Demo>
  )
}

function ScoreCurve({ width, lefts, curve, best, fit, score }: { width: number; lefts: number[]; curve: number[]; best: number; fit: Fit; score: number }) {
  const height = 150
  const bottom = height - 26
  const lowest = Math.min(0, ...curve)
  const x = (left: number) => 8 + (left - lefts[0]) / (lefts[lefts.length - 1] - lefts[0]) * (width - 16)
  const y = (value: number) => bottom - (value - lowest) / (best - lowest) * (bottom - 30)
  const ticks = lefts.filter((left) => left % 20 === 0)
  return (
    <svg className="letter-score" viewBox={`0 0 ${width} ${height}`} height={height} role="img" aria-label={`Score for every left edge at a character width of ${fit.pitch.toFixed(2)} pixels; now ${score.toFixed(1)} of a best ${best.toFixed(1)}`}>
      <text x={8} y={13}>Score at each left edge</text>
      <line className="letter-score-axis" x1={8} x2={width - 8} y1={y(0)} y2={y(0)} />
      {ticks.map((left) => <text key={left} x={Math.max(20, Math.min(width - 24, x(left)))} y={height - 5} textAnchor="middle">{left} px</text>)}
      <path className="letter-score-curve" d={curve.map((value, i) => `${i ? 'L' : 'M'}${x(lefts[i]).toFixed(1)},${y(value).toFixed(1)}`).join('')} />
      <line className="letter-score-now" x1={x(fit.left)} x2={x(fit.left)} y1={24} y2={bottom} />
      <circle className="letter-score-dot" cx={x(fit.left)} cy={y(score)} r={5} />
    </svg>
  )
}
