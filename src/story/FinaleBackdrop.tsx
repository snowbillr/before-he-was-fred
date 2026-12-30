import type { CSSProperties } from 'react'
import { useStackedLayout } from './preferences'

// Small prints of every photograph and image on the site, past and present, built by
// scripts/collage-thumbs.sh. Only the URLs are bundled; the files load when the collage mounts.
// The build gives identical files one URL, so the set drops a picture that two entries share.
const prints = [...new Set(Object.values(import.meta.glob<string>('../assets/collage/*.webp', { eager: true, query: '?url', import: 'default' })))]

// A fixed shuffle and scatter, so the scrapbook looks the same on every visit.
function noise(seed: number) {
  const x = Math.sin(seed * 12.9898) * 43758.5453
  return x - Math.floor(x)
}
const shuffled = prints
  .map((src, index) => ({ src, order: noise(index + 1) }))
  .sort((a, b) => a.order - b.order)
  .map(({ src }, index) => ({
    src,
    rotate: (noise(index + 101) - 0.5) * 8,
    shiftY: (noise(index + 301) - 0.5) * 14,
    portrait: noise(index + 401) < 0.4,
    delay: Math.round(noise(index + 501) * 1600),
  }))

// Rows fill the screen's height and the prints scale with them, so a row stays wider than the
// screen (which its loop needs) on anything narrower than about 3:1.
const ROWS = 6
const STACKED_ROWS = 8
/** How long a row takes to move along by one print. */
const SECONDS_PER_PRINT = 7

/** Deals the prints out to the rows in turn, so every print is in exactly one row. */
const dealRows = (count: number) =>
  Array.from({ length: count }, (_, row) => shuffled.filter((_, index) => index % count === row))

/**
 * Everything behind the finale card: a veil that dims the map once the card is active, and the
 * collage of prints, mounted a card early so its images are on their way.
 */
export function FinaleBackdrop({ finaleIndex, active }: { finaleIndex: number; active: number }) {
  const visible = active === finaleIndex
  return (
    <>
      <div className="finale-veil" data-visible={visible} aria-hidden="true" />
      {active >= finaleIndex - 1 && <FinaleCollage visible={visible} />}
    </>
  )
}

/**
 * Every print, in rows that drift slowly left and right by turns, so all of them pass by. Each row
 * holds its prints twice and moves by exactly one set, so the loop has no seam.
 */
function FinaleCollage({ visible }: { visible: boolean }) {
  const count = useStackedLayout() ? STACKED_ROWS : ROWS
  return (
    <div className="finale-collage" data-visible={visible} aria-hidden="true" style={{ '--rows': count } as CSSProperties}>
      {dealRows(count).map((row, index) => (
        <div key={index} className="collage-track" style={{ animationDuration: `${row.length * SECONDS_PER_PRINT}s` }}>
          {[0, 1].flatMap((copy) => row.map((print) => (
            <span key={`${copy}-${print.src}`} className={print.portrait ? 'collage-print tall' : 'collage-print'}
              style={{ rotate: `${print.rotate}deg`, translate: `0 ${print.shiftY}%`, transitionDelay: `${print.delay}ms` }}>
              <img src={print.src} alt="" decoding="async" fetchPriority="low" />
            </span>
          )))}
        </div>
      ))}
    </div>
  )
}
