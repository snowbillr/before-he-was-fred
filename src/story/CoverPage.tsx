import { useLayoutEffect, useMemo, useState } from 'react'
import { JournalButton } from '../journal/JournalButton'
import { useCollected } from '../journal/progress'
import { CoverCarousel } from './CoverCarousel'
import { CoverMap } from './CoverMap'
import { chapterFigures } from './coverFigures'
import { chapterHref } from './model'
import { OverlayHost } from './OverlayHost'
import { useOverlay } from './useOverlay'
import type { Chapter } from './model'

export function CoverPage({ chapters }: { chapters: Chapter[] }) {
  const figures = useMemo(() => chapterFigures(chapters), [chapters])
  const overlay = useOverlay()
  const collectedAny = useCollected().size > 0
  // Once shown, the Journal button stays for this visit, so a reset inside the journal doesn't
  // remove the button that focus returns to.
  const [showJournal, setShowJournal] = useState(collectedAny)
  if (collectedAny && !showJournal) setShowJournal(true)

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  return (
    <main className="cover">
      <CoverMap />
      <header className="cover-header">
        <p className="cover-dateline">Tehran to New York · 1939–1940</p>
        <h1>Before He Was Fred</h1>
        <p className="cover-subtitle">From Tehran to Times Square</p>
        <p className="cover-dek">On Christmas Day, Fritz Riesenfeld began a letter to the parents he’d left in Tehran. Follow his journey from Iran to America in his own words.</p>
        <a className="cover-begin" href={chapterHref(chapters[0].id)}>Begin the journey <span aria-hidden="true">→</span></a>
        <button type="button" className="cover-letter" aria-haspopup="dialog"
          onClick={(event) => overlay.openLetter({ mode: 'full', key: 'page-1' }, event.currentTarget)}>Read Fritz’s letter</button>
        {showJournal && <JournalButton className="cover-journal" onOpen={(trigger) => overlay.openJournal({ section: 'notes' }, trigger)} />}
      </header>
      {figures.length > 0 && <CoverCarousel figures={figures} />}
      <OverlayHost state={overlay} closeLabel="Close" />
    </main>
  )
}
