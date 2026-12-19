import { useRef, useState } from 'react'
import { letterBook } from './letter'
import { formatMissingPages } from './letterBook'
import type { CitedPage } from './letterBook'
import { scanCrop, sentenceHighlights } from './letterGeometry'
import type { LetterPage, Sentence } from './letterGeometry'
import type { SentenceId } from './model'
import type { LetterView } from './overlay'

/** A page scan: whole, or cropped to fit every highlighted sentence. */
export function Scan({ page, scan, sentences, full }: {
  page: LetterPage
  scan: string | undefined
  sentences?: Sentence[]
  full: boolean
}) {
  const imageAlt = `Original typescript, page ${page.page}`
  if (!scan) return <p>Scan unavailable for this page.</p>
  if (!sentences?.length) return (
    <figure className="scan full">
      <img src={scan} alt={imageAlt} />
    </figure>
  )
  const calibration = page.calibration
  const highlights = sentences.flatMap((sentence) => sentenceHighlights(page, sentence))
  if (!calibration || !highlights.length) return (
    <figure className={`scan uncalibrated ${full ? 'full' : ''}`}>
      <img src={scan} alt={imageAlt} />
      <figcaption>Scan highlights haven’t been calibrated for this selection.</figcaption>
    </figure>
  )
  const { width, height } = calibration
  const crop = full ? { left: 0, top: 0, width, height } : scanCrop(width, height, highlights)
  return (
    <div className={`scan ${full ? 'full' : 'zoomed'}`}>
      <svg viewBox={`0 0 ${crop.width} ${crop.height}`} role="img" aria-label={imageAlt}>
        <g key={page.page} className="scan-pan" style={{ transform: `translate(${-crop.left}px, ${-crop.top}px)` }}>
          <image href={scan} width={width} height={height} />
          {highlights.map(({ points }) => <polygon key={points} className="scan-highlight" points={points} />)}
        </g>
      </svg>
    </div>
  )
}

/** Fritz's letter inside the shared overlay frame: one citation, or the page-by-page reader. */
export default function Letter({ view, navigate }: {
  view: LetterView
  navigate: (view: LetterView) => void
}) {
  const scroller = useRef<HTMLDivElement>(null)
  const [full, setFull] = useState(false)
  const [selectedSentenceId, setSelectedSentenceId] = useState<string | null>(null)
  const citation = view.mode === 'citation' ? letterBook.getCitationGroup(view.sentenceIds) : undefined
  const bookIndex = view.mode === 'full' ? letterBook.getBookIndex(view.key) : -1
  const navigateCitation = (sentenceId: string, showScan = false) => {
    navigate({ mode: 'citation', sentenceIds: [sentenceId as SentenceId] })
    if (showScan) scroller.current?.scrollTo({ top: 0 })
  }
  const navigateBook = (key: string) => {
    setSelectedSentenceId(null)
    navigate({ mode: 'full', key })
    scroller.current?.scrollTo({ top: 0 })
  }
  const selectReaderSentence = (id: string | null, showScan = false) => {
    setSelectedSentenceId(id)
    if (id && showScan) scroller.current?.scrollTo({ top: 0 })
  }
  return (
    <div className="letter" ref={scroller}>
      {citation && view.mode === 'citation' && <LetterSelection key={view.sentenceIds.join()} pages={citation} full={full}
        toggleFull={() => setFull(!full)} navigate={navigateCitation} />}
      {bookIndex >= 0 && (
        <FullLetterReader
          index={bookIndex}
          selectedSentenceId={selectedSentenceId}
          selectSentence={selectReaderSentence}
          navigate={navigateBook}
        />
      )}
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
function LetterSelection({ pages, full, toggleFull, navigate }: {
  pages: CitedPage[]
  full: boolean
  toggleFull: () => void
  navigate: (id: string, showScan?: boolean) => void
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

function FullLetterReader({ index, selectedSentenceId, selectSentence, navigate }: {
  index: number
  selectedSentenceId: string | null
  selectSentence: (id: string | null, showScan?: boolean) => void
  navigate: (key: string) => void
}) {
  const item = letterBook.items[index]
  const previous = letterBook.items[index - 1]
  const next = letterBook.items[index + 1]
  const selectedSentence = item.kind === 'page' && selectedSentenceId
    ? item.page.sentences.find((entry) => entry.id === selectedSentenceId)
    : undefined

  return (
    <>
      <div className="letter-header">
        <h2 id="overlay-title" tabIndex={-1} aria-live="polite">
          {item.kind === 'page'
            ? `Full Letter · Page ${item.page.page} of ${letterBook.totalPageNumber}`
            : `Full Letter · ${formatMissingPages(item.from, item.to)} (Missing)`}
        </h2>
        <div className="letter-controls">
          <button type="button" disabled={!previous} onClick={() => previous && navigate(previous.key)}>‹ Prev page</button>
          <button type="button" disabled={!next} onClick={() => next && navigate(next.key)}>Next page ›</button>
        </div>
      </div>
      <nav className="letter-pages" aria-label="Letter pages">
        {letterBook.items.map((entry) => {
          const current = entry.key === item.key
          if (entry.kind === 'missing') {
            const label = entry.from === entry.to ? `${entry.from}` : `${entry.from}–${entry.to}`
            return (
              <button
                key={entry.key}
                type="button"
                className="letter-page-missing"
                aria-label={`${formatMissingPages(entry.from, entry.to)}, missing`}
                aria-current={current ? 'page' : undefined}
                onClick={() => navigate(entry.key)}
              >
                {label}
              </button>
            )
          }
          return (
            <button
              key={entry.key}
              type="button"
              aria-label={`Page ${entry.page.page}`}
              aria-current={current ? 'page' : undefined}
              onClick={() => navigate(entry.key)}
            >
              {entry.page.page}
            </button>
          )
        })}
      </nav>
      {item.kind === 'page' ? (
        <>
          <Scan page={item.page} scan={item.scan} sentences={selectedSentence && [selectedSentence]} full={true} />
          <div className="translations full-letter-text">
            {(['de', 'en'] as const).map((language) => (
              <section key={language} className={language === 'de' ? 'german' : undefined}>
                <h3>{language === 'de' ? 'German (Typescript)' : 'English'}</h3>
                {item.page.sentences.map((entry) => {
                  const selected = entry.id === selectedSentence?.id
                  return (
                    <button
                      lang={language}
                      key={entry.id}
                      type="button"
                      className={`reader-sentence ${selected ? 'selected' : ''}`}
                      aria-pressed={selected}
                      onClick={() => selectSentence(selected ? null : entry.id, Boolean(item.page.calibration))}
                    >
                      {selected ? <mark>{entry[language]}</mark> : entry[language]}
                    </button>
                  )
                })}
              </section>
            ))}
          </div>
        </>
      ) : (
        <section className="missing-pages-card" aria-label={`${formatMissingPages(item.from, item.to)} missing`}>
          <p className="kicker">Missing from archive</p>
          <h3>{formatMissingPages(item.from, item.to)} are missing</h3>
          <p>
            {formatMissingPages(item.from, item.to)} of Fritz Riesenfeld’s original typescript are lost.
            {next?.kind === 'page' && ` The surviving letter resumes on page ${next.page.page}.`}
          </p>
          <div className="missing-pages-nav">
            {previous?.kind === 'page' && (
              <button type="button" onClick={() => navigate(previous.key)}>← Back to page {previous.page.page}</button>
            )}
            {next?.kind === 'page' && (
              <button type="button" onClick={() => navigate(next.key)}>Continue to page {next.page.page} →</button>
            )}
          </div>
        </section>
      )}
    </>
  )
}
