import { useState } from 'react'
import { Choices, Demo, Readout } from '../../parts'
import { pairInOrder } from './calibrate'
import found from './page-6-rows.json'
import { pages, storedRow, useNear } from './pages'
import { StraightRow } from './StraightRow'

const page = pages[6]
const lines = page.page.lines.slice(found.first, found.first + found.rows.length)
const CHARACTERS = 38

/** The first nine rows found on page 6, some of them hidden, paired with their lines in two ways. */
export function InOrder() {
  const [ref, near] = useNear<HTMLDivElement>()
  const [method, setMethod] = useState<'count' | 'order'>('count')
  const [hidden, setHidden] = useState<readonly number[]>([2])

  const kept = found.rows.map((_, row) => row).filter((row) => !hidden.includes(row))
  const inOrder = pairInOrder(kept.map((row) => found.rows[row]), lines, found.pitch)
  const paired = new Map(kept.map((row, i) => [row, method === 'count' ? i : inOrder[i]]))
  const right = kept.filter((row) => paired.get(row) === row).length
  const toggle = (row: number) => setHidden(hidden.includes(row) ? hidden.filter((other) => other !== row) : [...hidden, row])

  return (
    <Demo
      title="When a row goes missing"
      caption={<>The strips are the start of the first nine rows on page 6, each with the line it was paired with. Untick a row to pretend the search missed it. Counting from the top goes wrong from there on. The in-order match notices the double-sized gap, the short line and the indent, and leaves one line out instead. Hide most of the rows and it no longer has enough to go on. The rows here were found beforehand by the calibration script; the matching runs in your browser.</>}
      controls={<>
        <Choices label="How rows are paired with lines" value={method} onChange={setMethod} options={[{ value: 'count', label: 'Count from the top' }, { value: 'order', label: 'Match in order' }]} />
        <Readout items={[['Rows found', `${kept.length} of ${found.rows.length}`], ['Paired with the right line', `${right} of ${kept.length}`]]} />
      </>}
    >
      <div ref={ref} className="letter-order">
        {found.rows.map((_, row) => {
          const { left, pitch } = storedRow(page, row)
          const line = paired.get(row)
          const start = left - 4
          const width = pitch * CHARACTERS + 8
          return (
            <div key={row} className="letter-order-row">
              <input type="checkbox" id={`letter-row-${row}`} aria-label={`Row ${row + 1} found`} checked={!hidden.includes(row)} onChange={() => toggle(row)} />
              <label htmlFor={`letter-row-${row}`}>
                <svg viewBox={`${start} 0 ${width} 14`} role="img" aria-label={`Row ${row + 1} on the photo`}>
                  {near && <StraightRow page={page} line={row} image={page.scan} from={start} width={width} top={0} height={14} />}
                </svg>
              </label>
              {line === undefined ? <p className="letter-order-none">Not found</p>
                : line === null ? <p className="letter-order-none">Left without a line</p>
                  : <p className={line === row ? undefined : 'letter-order-wrong'}>
                    <span lang="de">{lines[line].slice(0, CHARACTERS)}</span>
                    <span className="letter-order-mark">{line === row ? '✓' : '✗'}<span className="sr-only">{line === row ? 'right line' : 'wrong line'}</span></span>
                  </p>}
            </div>
          )
        })}
      </div>
    </Demo>
  )
}
