import { useLayoutEffect } from 'react'
import { chapterHref } from './model'
import type { Chapter } from './model'

export function CoverPage({ openingChapter }: { openingChapter: Chapter }) {
  const figure = openingChapter.steps[0]?.figure

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  return (
    <main className="cover">
      <div className="cover-spread">
        <div className="cover-copy">
          <p className="cover-dateline">Tehran to New York · 1939–1940</p>
          <h1>Before He <span>Was Fred</span></h1>
          <p className="cover-subtitle">From Tehran to Times Square</p>
          <p className="cover-dek">Fritz Riesenfeld’s journey from Iran to America, retraced through his own letter.</p>
          <a className="cover-begin" href={chapterHref(openingChapter.id)}>Begin the journey <span aria-hidden="true">→</span></a>
        </div>
        {figure && (
          <figure className="cover-figure">
            <img src={figure.src} alt={figure.alt} />
            <figcaption>
              {figure.caption}
              <small>{figure.creator} · <a href={figure.source}>Source</a> · <a href={figure.licenseUrl}>{figure.license}</a></small>
            </figcaption>
          </figure>
        )}
      </div>
    </main>
  )
}
