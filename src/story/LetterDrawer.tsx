import { useLayoutEffect, useRef, useState } from 'react'
import { FieldNoteBody } from './FieldNoteBody'
import { getCitation, letterBook } from './letter'
import { formatMissingPages } from './letterBook'
import type { CitationSelection } from './letterBook'
import { scanCrop, sentenceHighlights } from './letterGeometry'
import type { LetterPage, Sentence } from './letterGeometry'
import type { FieldNoteEntry, FieldNoteRef } from './model'

type FieldNoteView = {
  mode: 'field-note'
  ref: FieldNoteRef
  entry: FieldNoteEntry
  resume?: { scrollTop: number; citationIndex: number }
}

export type DrawerView =
  | { mode: 'citation'; sentenceId: string; returnTo?: FieldNoteView }
  | { mode: 'full'; key: string }
  | FieldNoteView

function Scan({ page, scan, sentence, full }: {
  page: LetterPage
  scan: string | undefined
  sentence?: Sentence
  full: boolean
}) {
  const imageAlt = `Original typescript, page ${page.page}`
  if (!scan) return <p>Scan unavailable for this page.</p>
  if (!sentence) return (
    <figure className="scan full">
      <img src={scan} alt={imageAlt} />
    </figure>
  )
  const calibration = page.calibration
  const highlights = sentenceHighlights(page, sentence)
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

export default function LetterDrawer({ view, select, restoreStoryFocus }: {
  view: DrawerView | null
  select: (view: DrawerView | null) => void
  restoreStoryFocus: () => void
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  const scroller = useRef<HTMLDivElement>(null)
  const [full, setFull] = useState(false)
  const [selectedSentenceId, setSelectedSentenceId] = useState<string | null>(null)
  const mode = view?.mode
  const citation = view?.mode === 'citation' ? getCitation(view.sentenceId) : undefined
  const returnTo = view?.mode === 'citation' ? view.returnTo : undefined
  const bookIndex = view?.mode === 'full' ? letterBook.getBookIndex(view.key) : -1
  const fieldNote = view?.mode === 'field-note' ? view : undefined
  const resume = fieldNote?.resume
  const open = Boolean(citation || bookIndex >= 0 || fieldNote)
  useLayoutEffect(() => {
    const element = dialog.current
    if (!element) return
    if (!open) {
      if (element.open) {
        element.close()
        restoreStoryFocus()
      }
      return
    }
    const switchingView = element.open
    if (!switchingView) element.showModal()
    if (scroller.current) scroller.current.scrollTop = resume?.scrollTop ?? 0
    const trigger = resume && scroller.current?.querySelectorAll<HTMLButtonElement>('.citation')[resume.citationIndex]
    const focusTarget = trigger || (switchingView ? element.querySelector<HTMLElement>('#letter-title') : closeButton.current)
    focusTarget?.focus({ preventScroll: true })
  }, [mode, open, restoreStoryFocus, resume])
  const close = () => {
    setFull(false)
    setSelectedSentenceId(null)
    select(null)
  }
  const openFieldNoteCitation = (sentenceId: string, trigger: HTMLButtonElement) => {
    if (!fieldNote || !scroller.current || !getCitation(sentenceId)) return
    const { scrollTop } = scroller.current
    const citationIndex = Array.from(scroller.current.querySelectorAll('.citation')).indexOf(trigger)
    setFull(false)
    select({ mode: 'citation', sentenceId, returnTo: { ...fieldNote, resume: { scrollTop, citationIndex } } })
  }
  const navigateCitation = (sentenceId: string, showScan = false) => {
    select({ mode: 'citation', sentenceId, returnTo })
    if (showScan) scroller.current?.scrollTo({ top: 0 })
  }
  const navigateBook = (key: string) => {
    setSelectedSentenceId(null)
    select({ mode: 'full', key })
    scroller.current?.scrollTo({ top: 0 })
  }
  const selectReaderSentence = (id: string | null, showScan = false) => {
    setSelectedSentenceId(id)
    if (id && showScan) scroller.current?.scrollTo({ top: 0 })
  }
  return (
    <dialog ref={dialog} className="letter" aria-labelledby="letter-title" onCancel={(event) => { event.preventDefault(); close() }}
      onClick={(event) => { if (event.target === event.currentTarget) close() }}>
      <div className="letter-inner" ref={scroller}>
        <div className="drawer-actions">
          <button type="button" ref={closeButton} className="close-letter" onClick={close}>× Back to the map</button>
          {returnTo && <button type="button" className="close-letter" onClick={() => select(returnTo)}>← Back to {returnTo.entry.title}</button>}
        </div>
        {fieldNote && <FieldNoteBody entry={fieldNote.entry} openLetter={openFieldNoteCitation} />}
        {citation && <LetterSelection citation={citation} full={full} toggleFull={() => setFull(!full)} navigate={navigateCitation} />}
        {bookIndex >= 0 && (
          <FullLetterReader
            index={bookIndex}
            selectedSentenceId={selectedSentenceId}
            selectSentence={selectReaderSentence}
            navigate={navigateBook}
          />
        )}
      </div>
    </dialog>
  )
}

function LetterSelection({ citation, full, toggleFull, navigate }: {
  citation: CitationSelection
  full: boolean
  toggleFull: () => void
  navigate: (id: string, showScan?: boolean) => void
}) {
  const { page, sentence, scan, previous, next, index, missingGap } = citation
  return (
    <>
      <div className="letter-header">
        <h2 id="letter-title" tabIndex={-1} aria-live="polite">Letter · Page {page.page} · Sentence {index + 1}/{page.sentences.length}</h2>
        <div className="letter-controls">
          <button type="button" disabled={!previous} onClick={() => previous && navigate(previous.sentence.id)}>‹ Prev</button>
          <button type="button" disabled={!next} onClick={() => next && navigate(next.sentence.id)}>Next ›</button>
          <button type="button" aria-pressed={full} onClick={toggleFull}>Full page</button>
        </div>
      </div>
      <Scan page={page} scan={scan} sentence={sentence} full={full} />
      {missingGap && <p className="missing-pages-note">{formatMissingPages(missingGap.from, missingGap.to)} of the letter are missing.</p>}
      <div className="translations">
        {(['de', 'en'] as const).map((language) => (
          <section key={language} className={language === 'de' ? 'german' : undefined}>
            <h3>{language === 'de' ? 'German (Typescript)' : 'English'}</h3>
            {(full ? page.sentences : [previous?.sentence, sentence, next?.sentence]).map((item) => item &&
              (item.id === sentence.id ? <p lang={language} key={item.id}><mark>{item[language]}</mark></p> :
                <button lang={language} key={item.id} type="button" className="other-sentence" onClick={() => navigate(item.id, full)}>{item[language]}</button>))}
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
        <h2 id="letter-title" tabIndex={-1} aria-live="polite">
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
          <Scan page={item.page} scan={item.scan} sentence={selectedSentence} full={true} />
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
