import { useStackedLayout } from './preferences'

/** Feedback #65 (prototype): set to false to turn the collage off (the veil stays). */
export const SHOW_FINALE_COLLAGE = true

// Small prints of every photograph and image on the site, past and present, built by
// scripts/collage-thumbs.sh. Only the URLs are bundled; the files load when the collage mounts.
const prints = Object.values(import.meta.glob<string>('../assets/collage/*.webp', { eager: true, query: '?url', import: 'default' }))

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
    rotate: (noise(index + 101) - 0.5) * 12,
    shiftX: (noise(index + 201) - 0.5) * 22,
    shiftY: (noise(index + 301) - 0.5) * 22,
    portrait: noise(index + 401) < 0.4,
    delay: Math.round(noise(index + 501) * 1600),
  }))

const PHONE_PRINTS = 24

/**
 * Everything behind the finale card: a veil that dims the map once the card is active, and the
 * collage of prints, mounted a card early so its images are on their way.
 */
export function FinaleBackdrop({ finaleIndex, active }: { finaleIndex: number; active: number }) {
  const visible = active === finaleIndex
  return (
    <>
      <div className="finale-veil" data-visible={visible} aria-hidden="true" />
      {SHOW_FINALE_COLLAGE && active >= finaleIndex - 1 && <FinaleCollage visible={visible} />}
    </>
  )
}

function FinaleCollage({ visible }: { visible: boolean }) {
  const stacked = useStackedLayout()
  const shown = stacked ? shuffled.slice(0, PHONE_PRINTS) : shuffled
  return (
    <div className="finale-collage" data-visible={visible} aria-hidden="true">
      {shown.map((print) => (
        <span key={print.src} className={print.portrait ? 'collage-print tall' : 'collage-print'}
          style={{ rotate: `${print.rotate}deg`, translate: `${print.shiftX}% ${print.shiftY}%`, transitionDelay: `${print.delay}ms` }}>
          <img src={print.src} alt="" decoding="async" fetchPriority="low" />
        </span>
      ))}
    </div>
  )
}
