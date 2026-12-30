import { useState } from 'react'
import { Demo, Readout, Slider } from '../../parts'
import { pages, storedRow, useNear } from './pages'
import { StraightRow } from './StraightRow'

const page = pages[12]
const LINE = 33
const text = page.page.lines[LINE]
const CLOSE_UP = 15

/** One real line, with any character's place worked out from the left edge and the character width. */
export function EvenSpacing() {
  const [ref, near] = useNear<HTMLDivElement>()
  const [nth, setNth] = useState(40)
  const { left, pitch } = storedRow(page, LINE)
  const before = nth - 1
  const x = left + before * pitch
  const start = left - 12
  const width = pitch * text.length + 24
  const first = Math.max(0, Math.min(text.length - CLOSE_UP, before - Math.floor(CLOSE_UP / 2)))
  const closeStart = left + first * pitch
  const closeWidth = CLOSE_UP * pitch
  return (
    <Demo
      title="Finding a character by multiplying"
      caption={<>A line from page 12, whole above and close up below. Move the slider to pick a character: the red measure is all the arithmetic there is. The boxes in the close-up are all the same width, and the “m” and the “i” of “schlammigen” each get one. The line is leveled here, and its left edge and character width are the ones the site has stored.</>}
      controls={<>
        <Slider label="Character" value={nth} min={1} max={text.length} format={(value) => `number ${value}`} onChange={setNth} />
        <Readout items={[
          ['Left edge', `${left.toFixed(1)} px`],
          ['Characters before it', `${before} × ${pitch.toFixed(2)} px`],
          ['So it starts at', `${x.toFixed(1)} px`],
          ['And it is', text[before] === ' ' ? 'a space' : `“${text[before]}”`],
        ]} />
      </>}
    >
      <div ref={ref} className="letter-spacing">
        <svg viewBox={`${start} 0 ${width} 27`} role="img" aria-label={`The whole line, measured from its left edge to character ${nth}`}>
          {near && <StraightRow page={page} line={LINE} image={page.scan} from={start} width={width} top={0} height={16} />}
          <rect className="letter-spacing-pick" x={x} y={0} width={pitch} height={16} />
          <path className="letter-spacing-measure" d={`M${left},18v6M${left},21H${x}M${x},18v6`} />
        </svg>
        <svg viewBox={`${closeStart} 0 ${closeWidth} 26`} role="img" aria-label={`Close up: ${text.slice(first, first + CLOSE_UP)}`}>
          {near && <StraightRow page={page} line={LINE} image={page.scan} from={closeStart} width={closeWidth} top={0} height={16} />}
          <rect className="letter-spacing-pick" x={x} y={0} width={pitch} height={26} />
          {[...text.slice(first, first + CLOSE_UP)].map((character, i) => (
            <g key={first + i}>
              {i > 0 && <path className="letter-spacing-edge" d={`M${closeStart + i * pitch},0v26`} />}
              <text className="letter-cell-text" x={closeStart + (i + 0.5) * pitch} y={24} fontSize={8}>{character}</text>
            </g>
          ))}
        </svg>
      </div>
    </Demo>
  )
}
