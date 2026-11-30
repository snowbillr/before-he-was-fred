import { useLayoutEffect, useMemo } from 'react'
import { CoverCarousel } from './CoverCarousel'
import { CoverMap } from './CoverMap'
import { chapterFigures } from './coverFigures'
import { chapterHref } from './model'
import type { Chapter } from './model'

export function CoverPage({ chapters }: { chapters: Chapter[] }) {
  const figures = useMemo(() => chapterFigures(chapters), [chapters])

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  return (
    <main className="cover">
      <div className="cover-spread">
        <header className="cover-header">
          <div>
            <p className="cover-dateline">Tehran to New York · 1939–1940</p>
            <h1>Before He Was Fred</h1>
          </div>
          <div>
            <p className="cover-subtitle">From Tehran to Times Square</p>
            <p className="cover-dek">Fritz Riesenfeld’s journey from Iran to America, retraced through his own letter.</p>
            <a className="cover-begin" href={chapterHref(chapters[0].id)}>Begin the journey <span aria-hidden="true">→</span></a>
          </div>
        </header>
        <CoverMap />
        {figures.length > 0 && <CoverCarousel figures={figures} />}
      </div>
    </main>
  )
}
