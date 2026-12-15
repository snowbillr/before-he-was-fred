import { useEffect, useRef, useState } from 'react'
import { ExternalLink } from './ExternalLink'
import type { Figure } from './model'

/**
 * Retired from the cover (feedback #62): Fritz's portrait took its place. Kept, with its styles and
 * `coverFigures.ts`, for the planned gallery of every image on the site (#56).
 */
export function CoverCarousel({ figures }: { figures: Figure[] }) {
  const [index, setIndex] = useState(0)
  const [hovering, setHovering] = useState(false)
  const [captionFocused, setCaptionFocused] = useState(false)
  const [visible, setVisible] = useState(false)
  const carousel = useRef<HTMLElement>(null)
  const count = figures.length
  const figure = figures[index]
  const advancing = count > 1 && visible && !hovering && !captionFocused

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
    }, 4000)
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
        <figure className="cover-figure">
          <div key={index} className="cover-carousel-image">
            <img src={figure.src} alt={figure.alt} loading="lazy" decoding="async" />
            {figure.modern && <span>Today</span>}
          </div>
          <figcaption>
            {figures.map((image, slide) => (
              <div className="cover-caption" inert={slide !== index} key={slide}>
                {image.caption}
                <small>{image.creator} · <ExternalLink href={image.source}>Source</ExternalLink> · <ExternalLink href={image.licenseUrl}>{image.license}</ExternalLink></small>
              </div>
            ))}
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
