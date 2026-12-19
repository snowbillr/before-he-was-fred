import { useRef } from 'react'
import { letterBook } from './letter'
import { ScrollingLetter } from './ScrollingLetter'
import type { LetterView } from './overlay'

/** Fritz's letter inside the shared overlay frame: the whole letter as one scroll, however it was opened. */
export default function Letter({ view }: { view: LetterView }) {
  const scroller = useRef<HTMLDivElement>(null)
  const found = letterBook.getBookIndex(view.key) >= 0
  return (
    <div className={`letter ${found ? 'letter-scroll' : ''}`} ref={scroller}>
      {found
        ? <ScrollingLetter key={`${view.key}:${view.cited?.join() ?? ''}`} scroller={scroller} startKey={view.key} cited={view.cited} />
        : <h2 id="overlay-title" tabIndex={-1}>This part of the letter isn’t available.</h2>}
    </div>
  )
}
