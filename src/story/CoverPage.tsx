import { useLayoutEffect } from 'react'
import { engBlogHref } from '../eng-blog/routes'
import { JournalButton } from '../journal/JournalButton'
import { CoverMap } from './CoverMap'
import { FritzPortrait } from './FritzPortrait'
import { chapterHref } from './model'
import { letterStart } from './overlay'
import { OverlayHost } from './OverlayHost'
import { useOverlay } from './useOverlay'
import type { Chapter } from './model'

export function CoverPage({ chapters }: { chapters: Chapter[] }) {
  const overlay = useOverlay()

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  return (
    <main className="cover">
      <CoverMap />
      {/* Same place and type as the chapter top bar's Journal button. */}
      <div className="topbar cover-topbar">
        <JournalButton onOpen={(trigger) => overlay.openJournal({ section: 'notes' }, 'button', trigger)} />
      </div>
      <header className="cover-header">
        <p className="cover-dateline">1939–1940</p>
        <h1>Before He Was Fred</h1>
        <p className="cover-subtitle">From Tehran to Times Square</p>
        <p className="cover-dek">On Christmas Day, Fritz Riesenfeld began a letter to the parents he’d left in Tehran. Follow his journey from Iran to America in his own words.</p>
        <div className="cover-actions">
          <a className="cover-begin" href={chapterHref(chapters[0].id)}>Begin the journey <span aria-hidden="true">→</span></a>
          <button type="button" className="cover-letter" aria-haspopup="dialog"
            onClick={(event) => overlay.openLetter(letterStart, event.currentTarget)}>Read Fritz’s letter</button>
        </div>
      </header>
      <FritzPortrait className="cover-portrait" />
      <a className="making-link cover-making" href={engBlogHref}>How this site was made <span aria-hidden="true">→</span></a>
      <OverlayHost state={overlay} closeLabel="Close" />
    </main>
  )
}
