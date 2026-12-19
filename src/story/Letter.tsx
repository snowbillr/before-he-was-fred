import { useRef, useState } from 'react'
import { letterBook } from './letter'
import { formatMissingPages } from './letterBook'
import type { CitedPage } from './letterBook'
import type { Sentence } from './letterGeometry'
import { Scan } from './Scan'
import { ScrollingLetter } from './ScrollingLetter'
import type { SentenceId } from './model'
import type { LetterView } from './overlay'

/** Fritz's letter inside the shared overlay frame: one citation, or the whole letter as one scroll. */
export default function Letter({ view, navigate }: {
  view: LetterView
  navigate: (view: LetterView) => void
}) {
  const scroller = useRef<HTMLDivElement>(null)
  const [full, setFull] = useState(false)
  const citation = view.mode === 'citation' ? letterBook.getCitationGroup(view.sentenceIds) : undefined
  const bookIndex = view.mode === 'full' ? letterBook.getBookIndex(view.key) : -1
  const navigateCitation = (sentenceId: string, showScan = false) => {
    navigate({ mode: 'citation', sentenceIds: [sentenceId as SentenceId] })
    if (showScan) scroller.current?.scrollTo({ top: 0 })
  }
  const readOn = (key: string, sentenceId: SentenceId) => navigate({ mode: 'full', key, sentenceId })
  return (
    <div className={`letter ${bookIndex >= 0 ? 'letter-scroll' : ''}`} ref={scroller}>
      {citation && view.mode === 'citation' && <LetterSelection key={view.sentenceIds.join()} pages={citation} full={full}
        toggleFull={() => setFull(!full)} navigate={navigateCitation} readOn={readOn} />}
      {bookIndex >= 0 && view.mode === 'full' && <ScrollingLetter key={`${view.key}:${view.sentenceId ?? ''}`} scroller={scroller} startKey={view.key} startSentenceId={view.sentenceId} />}
      {!citation && bookIndex < 0 && <h2 id="overlay-title" tabIndex={-1}>This part of the letter isn’t available.</h2>}
    </div>
  )
}

/** "48–49" for a run of sentence numbers, else "11, 18". */
function formatSentenceNumbers(numbers: number[]) {
  const run = numbers.length > 1 && numbers.every((number, i) => i === 0 || number === numbers[i - 1] + 1)
  return run ? `${numbers[0]}–${numbers.at(-1)}` : numbers.join(', ')
}

/**
 * One citation: every cited sentence highlighted on the scan and in both languages. A citation
 * that spans pages shows one page at a time, with buttons to the others.
 */
function LetterSelection({ pages, full, toggleFull, navigate, readOn }: {
  pages: CitedPage[]
  full: boolean
  toggleFull: () => void
  navigate: (id: string, showScan?: boolean) => void
  /** Continue into the scrolling letter at this page and sentence. */
  readOn: (key: string, sentenceId: SentenceId) => void
}) {
  const [shown, setShown] = useState(0)
  const { page, scan, sentences, indexes, previous, next, missingGap } = pages[shown]
  // Every sentence in the citation, so a cited one just across a page break reads as cited too.
  const cited = new Set(pages.flatMap((entry) => entry.sentences.map(({ id }) => id)))
  const numbers = indexes.map((index) => index + 1)
  const position = numbers.length === 1
    ? `Sentence ${numbers[0]}/${page.sentences.length}`
    : `Sentences ${formatSentenceNumbers(numbers)}`
  // Around the cited sentences: the one before, the one after, and a gap mark where cited ones skip ahead.
  const context: (Sentence | number | undefined)[] = full ? page.sentences : [
    previous?.sentence,
    ...sentences.flatMap((sentence, i) => i > 0 && indexes[i] > indexes[i - 1] + 1 ? [indexes[i], sentence] : [sentence]),
    next?.sentence,
  ]
  return (
    <>
      <div className="letter-header">
        <h2 id="overlay-title" tabIndex={-1} aria-live="polite">
          Letter · Page {page.page} · {position}
          {pages.length > 1 && <span className="sr-only"> (page {shown + 1} of {pages.length} in this citation)</span>}
        </h2>
        <div className="letter-controls">
          <button type="button" disabled={!previous} onClick={() => previous && navigate(previous.sentence.id)}>‹ Prev</button>
          <button type="button" disabled={!next} onClick={() => next && navigate(next.sentence.id)}>Next ›</button>
          <button type="button" aria-pressed={full} onClick={toggleFull}>Full page</button>
          <button type="button" className="letter-read-on" onClick={() => readOn(`page-${page.page}`, sentences[0].id as SentenceId)}>
            Keep reading ↓
          </button>
        </div>
      </div>
      {pages.length > 1 && (
        <nav className="citation-pages" aria-label="Pages in this citation">
          <span>Cited on</span>
          {pages.map((entry, i) => (
            <button key={entry.page.page} type="button" aria-current={i === shown ? 'page' : undefined}
              aria-label={`Page ${entry.page.page}`} onClick={() => setShown(i)}>p. {entry.page.page}</button>
          ))}
          {shown < pages.length - 1 && (
            <button type="button" className="citation-pages-next" onClick={() => setShown(shown + 1)}>
              Also on p. {pages[shown + 1].page.page} ›
            </button>
          )}
        </nav>
      )}
      <Scan page={page} scan={scan} sentences={sentences} full={full} />
      {missingGap && <p className="missing-pages-note">{formatMissingPages(missingGap.from, missingGap.to)} of the letter are missing.</p>}
      <div className="translations">
        {(['de', 'en'] as const).map((language) => (
          <section key={language} className={language === 'de' ? 'german' : undefined}>
            <h3>{language === 'de' ? 'German (Typescript)' : 'English'}</h3>
            {context.map((item) => {
              if (item === undefined) return null
              if (typeof item === 'number') return <p key={`gap-${item}`} className="sentence-gap" aria-hidden="true">…</p>
              return cited.has(item.id) ? <p lang={language} key={item.id}><mark>{item[language]}</mark></p> :
                <button lang={language} key={item.id} type="button" className="other-sentence" onClick={() => navigate(item.id, full)}>{item[language]}</button>
            })}
          </section>
        ))}
      </div>
    </>
  )
}
