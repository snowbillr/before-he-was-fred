import { useEffect, useRef, useState } from 'react'
import type { Figure } from './model'

export function CoverCarousel({ figures, reduced }: { figures: Figure[]; reduced: boolean }) {
  const [index, setIndex] = useState(0)
  const [hovering, setHovering] = useState(false)
  const [captionFocused, setCaptionFocused] = useState(false)
  const [visible, setVisible] = useState(false)
  const carousel = useRef<HTMLElement>(null)
  const count = figures.length
  const displayedIndex = reduced ? 0 : index
  const figure = figures[displayedIndex]
  const advancing = count > 1 && !reduced && visible && !hovering && !captionFocused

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

  return (
    <section ref={carousel} className="cover-carousel" aria-label="Images from the journey" aria-roledescription="carousel">
      <p className="cover-carousel-label">From the archive</p>
      <div
        onPointerEnter={(event) => { if (event.pointerType === 'mouse') setHovering(true) }}
        onPointerLeave={() => setHovering(false)}
        onFocus={() => setCaptionFocused(true)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setCaptionFocused(false)
        }}>
        <figure key={displayedIndex} className="cover-figure">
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
