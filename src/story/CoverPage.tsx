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
      <CoverMap />
      <header className="cover-header">
        <p className="cover-dateline">Tehran to New York · 1939–1940</p>
        <h1>Before He Was Fred</h1>
        <p className="cover-subtitle">From Tehran to Times Square</p>
        <p className="cover-dek">Fritz Riesenfeld left his parents in Tehran with things he still wanted to say. Follow his journey from Iran to America through the letter he began writing to them on Christmas Day.</p>
        <a className="cover-begin" href={chapterHref(chapters[0].id)}>Begin the journey <span aria-hidden="true">→</span></a>
      </header>
      {figures.length > 0 && <CoverCarousel figures={figures} />}
    </main>
  )
}
