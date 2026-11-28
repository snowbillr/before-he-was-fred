import { useEffect, useRef, useState } from 'react'
import { getCitation } from './letter'
import { sentenceHighlights } from './letterGeometry'

type Citation = NonNullable<ReturnType<typeof getCitation>>

function Scan({ citation, full }: { citation: Citation; full: boolean }) {
  const { page, sentence, scan } = citation
  const calibration = page.calibration
  const highlights = sentenceHighlights(page, sentence)
  const imageAlt = `Original typescript, page ${page.page}`
  if (!scan) return <p>Scan unavailable for this page.</p>
  if (!calibration || !highlights.length) return (
    <figure className={`scan uncalibrated ${full ? 'full' : ''}`}>
      <img src={scan} alt={imageAlt} />
      <figcaption>Scan highlights haven’t been calibrated for this selection.</figcaption>
    </figure>
  )
  const { width, height } = calibration
  const [x, y] = highlights[0].focus
  const zoomWidth = Math.round(width / 2.2)
  const zoomHeight = Math.round(zoomWidth * 0.55)
  const clamp = (value: number, max: number) => Math.max(0, Math.min(value, max))
  const left = full ? 0 : clamp(x - zoomWidth / 2, width - zoomWidth)
  const top = full ? 0 : clamp(y - zoomHeight / 2, height - zoomHeight)
  return (
    <div className={`scan ${full ? 'full' : 'zoomed'}`}>
      <svg viewBox={full ? `0 0 ${width} ${height}` : `0 0 ${zoomWidth} ${zoomHeight}`} role="img" aria-label={imageAlt}>
        <g key={page.page} className="scan-pan" style={{ transform: `translate(${-left}px, ${-top}px)` }}>
          <image href={scan} width={width} height={height} />
          {highlights.map(({ points }) => <polygon key={points} className="scan-highlight" points={points} />)}
        </g>
      </svg>
    </div>
  )
}

export default function LetterDrawer({ id, select, close }: {
  id: string | null
  select: (id: string) => void
  close: () => void
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  const scroller = useRef<HTMLDivElement>(null)
  const [full, setFull] = useState(false)
  const citation = id ? getCitation(id) : undefined
  const open = Boolean(citation)
  useEffect(() => {
    const element = dialog.current
    if (!element) return
    if (open && !element.open) {
      setFull(false)
      element.showModal()
      closeButton.current?.focus()
      if (scroller.current) scroller.current.scrollTop = 0
    } else if (!open && element.open) element.close()
  }, [open])
  const navigate = (sentenceId: string, showScan = false) => {
    select(sentenceId)
    if (showScan) scroller.current?.scrollTo({ top: 0 })
  }
  return (
    <dialog ref={dialog} className="letter" aria-labelledby="letter-title" onCancel={(event) => { event.preventDefault(); close() }}
      onClick={(event) => { if (event.target === event.currentTarget) close() }}>
      <div className="letter-inner" ref={scroller}>
        <button type="button" ref={closeButton} className="close-letter" onClick={close}>× Back to the map</button>
        {citation && <LetterSelection citation={citation} full={full} toggleFull={() => setFull(!full)} navigate={navigate} />}
      </div>
    </dialog>
  )
}

function LetterSelection({ citation, full, toggleFull, navigate }: {
  citation: Citation
  full: boolean
  toggleFull: () => void
  navigate: (id: string, showScan?: boolean) => void
}) {
  const { page, sentence, previous, next, index } = citation
  return (
    <>
      <div className="letter-header">
        <h2 id="letter-title" aria-live="polite">Letter · Page {page.page} · Sentence {index + 1}/{page.sentences.length}</h2>
        <div className="letter-controls">
          <button type="button" disabled={!previous} onClick={() => previous && navigate(previous.sentence.id)}>‹ Prev</button>
          <button type="button" disabled={!next} onClick={() => next && navigate(next.sentence.id)}>Next ›</button>
          <button type="button" aria-pressed={full} onClick={toggleFull}>Full page</button>
        </div>
      </div>
      <Scan citation={citation} full={full} />
      {(previous && previous.page.page < page.page - 1 || next && next.page.page > page.page + 1) && <p>Pages 18–19 of the letter are missing.</p>}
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
