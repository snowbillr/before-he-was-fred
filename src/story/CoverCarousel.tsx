import { useEffect, useRef, useState } from 'react'
import type { Figure } from './model'

export function CoverCarousel({ figures, reduced }: { figures: Figure[]; reduced: boolean }) {
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [hovering, setHovering] = useState(false)
  const [captionFocused, setCaptionFocused] = useState(false)
  const [visible, setVisible] = useState(false)
  const carousel = useRef<HTMLElement>(null)
  const count = figures.length
  const figure = figures[index]
  const advancing = count > 1 && playing && !reduced && visible && !hovering && !captionFocused

  useEffect(() => {
    const element = carousel.current
    if (!element) return
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!advancing) return
    const timer = window.setInterval(() => {
      if (!document.hidden) setIndex((current) => (current + 1) % count)
    }, 6500)
    return () => window.clearInterval(timer)
  }, [advancing, count])

  function move(by: number) {
    setPlaying(false)
    setIndex((current) => (current + by + count) % count)
  }

  return (
    <section ref={carousel} className="cover-carousel" aria-label="Images from the journey" aria-roledescription="carousel">
      {count > 1 && (
        <div className="cover-carousel-toolbar">
          <span>From the archive</span>
          <div className="cover-carousel-controls">
            {!reduced && <button type="button" onClick={() => setPlaying(!playing)} aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}>{playing ? 'Pause' : 'Play'}</button>}
            <button type="button" onClick={() => move(-1)} aria-label="Previous image">←</button>
            <span aria-hidden="true">{index + 1} / {count}</span>
            <button type="button" onClick={() => move(1)} aria-label="Next image">→</button>
          </div>
        </div>
      )}
      <div aria-live={advancing ? 'off' : 'polite'} aria-atomic="true"
        onPointerEnter={(event) => { if (event.pointerType === 'mouse') setHovering(true) }}
        onPointerLeave={() => setHovering(false)}
        onFocus={() => setCaptionFocused(true)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setCaptionFocused(false)
        }}>
        <figure key={index} className="cover-figure" aria-label={`Image ${index + 1} of ${count}`}>
          <div className="cover-carousel-image">
            <img src={figure.src} alt={figure.alt} loading="lazy" decoding="async" />
            {figure.modern && <span>Today</span>}
          </div>
          <figcaption>
            {figure.caption}
            <small>{figure.creator} · <a href={figure.source}>Source</a> · <a href={figure.licenseUrl}>{figure.license}</a></small>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
