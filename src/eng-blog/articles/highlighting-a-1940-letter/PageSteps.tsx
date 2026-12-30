import { useState } from 'react'
import { sentenceHighlights } from '../../../story/letterGeometry'
import { useReducedMotion } from '../../../story/preferences'
import { Choices, Demo, Readout, Slider } from '../../parts'
import { reliableText, STRIP_WIDTH } from './calibrate'
import type { Peak, Strip } from './calibrate'
import { pages, storedRow, useAnalysis, useNear } from './pages'
import type { ScannedPage } from './pages'
import { DEMO_ID, goTo, sectionId, stepNumber, steps } from './steps'
import type { Step } from './steps'

const views = {
  whole: { x: 0, y: 0, width: 750, height: 1000 },
  12: { x: 370, y: 640, width: 340, height: 300 },
  20: { x: 400, y: 680, width: 340, height: 300 },
}

/** Rows of page 20 whose center lines were read off the photo by hand (HINTS in calibrate-letter.py). */
const handPlaced = (page: ScannedPage, line: number) => page === pages[20] && line >= 46

/** A track shorter than this is noise to the calibration script. */
const SHORTEST_TRACK = 5

export function PageSteps({ step, onStep }: { step: Step; onStep: (step: Step) => void }) {
  const [ref, near] = useNear<HTMLDivElement>()
  const reducedMotion = useReducedMotion()
  const [number, setNumber] = useState<'12' | '20'>('12')
  const [zoom, setZoom] = useState<'whole' | 'close'>('close')
  const [stripAt, setStripAt] = useState(0.35)
  const [chosen, setChosen] = useState({ 12: 34, 20: 37 })

  const page = pages[number]
  const { sentences } = page.page
  const { analysis, failed } = useAnalysis(page, near)
  const view = zoom === 'whole' ? views.whole : views[number]
  const strips = analysis?.strips.filter(({ x }) => x >= view.x && x + STRIP_WIDTH <= view.x + view.width) ?? []
  const stripIndex = Math.round(stripAt * (strips.length - 1))
  const strip = strips.at(stripIndex)
  const tracks = analysis?.tracks.filter((track) => track.length >= SHORTEST_TRACK) ?? []
  const sentence = sentences[chosen[number]]
  const at = stepNumber(step)
  const next = steps.at(at)
  const choose = (index: number) => setChosen({ ...chosen, [number]: (index + sentences.length) % sentences.length })

  const notes: Record<Step, React.ReactNode> = {
    photo: <p>The photo, untouched. A typed character is 8 to 10 pixels wide, and the paper’s own stains and shadows are as dark as some of the letters.</p>,
    ink: <p>How much darker each pixel is than the average of the paper around it. Stains and shadows are wider than a letter, so they cancel out. The table is masked in beige, and so are the page’s darkest shadows, which look the same to the script.</p>,
    peaks: <>
      <p>The ink in one narrow strip, added up along each row of pixels. The curve to its side bulges at every typed row, and each dot marks a peak. All the other strips’ peaks are drawn faintly.</p>
      {strip && <Readout items={[['Peaks in this strip', String(strip.peaks.length)], ['Peaks on the page', analysis!.strips.reduce((sum, { peaks }) => sum + peaks.length, 0).toLocaleString('en')]]} />}
    </>,
    links: <>
      <p>Peaks joined to their neighbors in the next strips. The links tilt and bend with the typing. Where a link breaks, another usually picks the row up further along.</p>
      {analysis && <Readout items={[[`Links of ${SHORTEST_TRACK} peaks or more`, String(tracks.length)], ['Typed lines', String(page.page.lines.length)]]} />}
    </>,
    lines: <>
      <p>Each row paired with a line of the transcription, whose number is at its left. The rows are straightened, one slanted line each. This step and the next show what the script stored for the page.</p>
      {number === '20' && <p className="letter-hand">The 11 blue rows were placed by hand, where the corner curls.</p>}
    </>,
    letters: <p>A box for every typed letter, placed by its line’s left edge and character width. A character’s column in the transcription is now a place on the photo.</p>,
    sentences: <>
      <div className="letter-nav">
        <button type="button" className="eng-button" aria-label="Previous sentence" onClick={() => choose(chosen[number] - 1)}>←</button>
        <span>Sentence {chosen[number] + 1} of {sentences.length}</span>
        <button type="button" className="eng-button" aria-label="Next sentence" onClick={() => choose(chosen[number] + 1)}>→</button>
      </div>
      <div aria-live="polite">
        <p className="letter-german" lang="de">{sentence.de}</p>
        <p>{sentence.en}</p>
      </div>
    </>,
  }

  return (
    <Demo
      title="From photo to highlighted sentence"
      caption={<>Go through the seven steps, then try the other page. Seen whole, page 12’s top rows climb to the right and its bottom rows fall. In step 3, move the strip and watch its peaks stay on the typing. In step 7, choose any sentence on the page. Steps 2 to 4 run in your browser; steps 5 and 6 are stored, and step 7 is computed from them.</>}
      controls={<>
        <Choices label="Page" value={number} onChange={setNumber} options={[{ value: '12', label: 'Page 12' }, { value: '20', label: 'Page 20' }]} />
        <Choices label="View" value={zoom} onChange={setZoom} options={[{ value: 'close', label: 'Close up' }, { value: 'whole', label: 'Whole page' }]} />
        {step === 'peaks' && strips.length > 1 && <Slider label="Strip position" value={stripIndex} min={0} max={strips.length - 1}
          format={() => `${Math.round(strip!.x)} px from the left`} onChange={(index) => setStripAt(index / (strips.length - 1))} />}
      </>}
    >
      <div ref={ref} className="letter-steps">
        <h4 id={DEMO_ID} tabIndex={-1} className="sr-only">The steps</h4>
        <Choices label="Step" value={step} options={steps.map(({ value, label }, i) => ({ value, label: `${i + 1}. ${label}` }))} onChange={onStep} />
        <div className="letter-steps-body">
          <svg className="letter-page" viewBox={`${view.x} ${view.y} ${view.width} ${view.height}`} role="img" aria-label={`Page ${number} of the letter: ${steps[at - 1].label.toLowerCase()}`}>
            <image href={analysis && ['ink', 'peaks', 'links'].includes(step) ? analysis.inkImage : page.scan} width={750} height={1000} />
            {step === 'peaks' && analysis && <PeaksLayer strips={analysis.strips} strip={strip} view={view} />}
            {step === 'links' && tracks.toSorted((a, b) => a[0].y - b[0].y).map((track, i) => (
              <path key={i} className={i % 2 ? 'letter-line letter-line-other' : 'letter-line'} d={linePath(track)} />
            ))}
            {step === 'letters' && page.page.lines.map((text, line) => <path key={line} className="letter-box" d={boxesPath(page, line, reliableText(text))} />)}
            {step === 'lines' && page.page.lines.map((text, line) => {
              const typed = reliableText(text)
              if (!typed) return null
              const { left, y, pitch, slope } = storedRow(page, line)
              const from = pitch * (typed.length - typed.trimStart().length)
              const to = pitch * typed.length
              // Close up, the line's own start may be out of view; its number waits at the edge.
              const numberAt = Math.max(left + from - 2, view.x + 14)
              return (
                <g key={line}>
                  <path className={handPlaced(page, line) ? 'letter-line letter-line-other' : 'letter-line'} d={`M${left + from},${y + slope * from}L${left + to},${y + slope * to}`} />
                  {left + to > numberAt && <text className="letter-line-number" x={numberAt} y={y + slope * (numberAt - left) + 3.5}>{line + 1}</text>}
                </g>
              )
            })}
            {step === 'sentences' && sentences.map((entry, index) => sentenceHighlights(page.page, entry).map(({ points }) => (
              <polygon key={points} className={index === chosen[number] ? 'scan-highlight' : 'letter-choice'} points={points} data-demo-surface onClick={() => choose(index)} />
            )))}
          </svg>
          <div className="letter-note">
            {failed ? <p>This photo couldn’t be read, so steps 2 to 4 can’t be shown.</p> : notes[step]}
            <div className="letter-note-actions">
              {next && <button type="button" className="eng-button" onClick={() => onStep(next.value)}>Next: {next.label.toLowerCase()} →</button>}
              {step !== 'photo' && <button type="button" className="letter-jump" data-demo-ignore onClick={() => goTo(sectionId(step), reducedMotion)}>How step {at} works ↓</button>}
            </div>
            {!failed && !analysis && <p className="letter-working">Working out the ink…</p>}
          </div>
        </div>
      </div>
    </Demo>
  )
}

/** A box round each typed letter of a line. */
function boxesPath(page: ScannedPage, line: number, text: string) {
  const { left, y, pitch, slope } = storedRow(page, line)
  return [...text].map((character, column) => {
    if (character === ' ') return ''
    const [from, to] = [column * pitch + 0.5, (column + 1) * pitch - 0.5]
    return `M${left + from},${y + slope * from - 5.5}L${left + to},${y + slope * to - 5.5}v11L${left + from},${y + slope * from + 5.5}Z`
  }).join('')
}

function linePath(points: Peak[]) {
  return points.map(({ x, y }, i) => `${i ? 'L' : 'M'}${x},${y.toFixed(1)}`).join('')
}

function PeaksLayer({ strips, strip, view }: { strips: Strip[]; strip: Strip | undefined; view: typeof views.whole }) {
  const all = strips.flatMap(({ peaks }) => peaks).map(({ x, y }) => `M${x},${y.toFixed(1)}h0`).join('')
  if (!strip) return <path className="letter-dots" d={all} />
  // The curve sits beside the strip, on whichever side has more room.
  const reach = view.width * 0.24
  const right = strip.x + STRIP_WIDTH / 2 < view.x + view.width / 2
  const base = right ? strip.x + STRIP_WIDTH : strip.x
  const side = right ? 1 : -1
  const heights = Array.from({ length: view.height }, (_, i) => view.y + i)
  const curve = heights.map((y) => `L${(base + side * Math.min(1.15, strip.profile[y] ?? 0) / 1.2 * reach).toFixed(1)},${y}`).join('')
  return (
    <>
      <path className="letter-dots" d={all} />
      <rect className="letter-strip" x={strip.x} y={0} width={STRIP_WIDTH} height={1000} />
      <rect className="letter-curve-ground" x={right ? base : base - reach} y={0} width={reach} height={1000} />
      <path className="letter-curve" d={`M${base},${view.y}${curve}L${base},${view.y + view.height}Z`} />
      <path className="letter-dots letter-dots-strip" d={strip.peaks.map(({ x, y }) => `M${x},${y.toFixed(1)}h0`).join('')} />
    </>
  )
}
