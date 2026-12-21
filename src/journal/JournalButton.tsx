import { useId, type Ref } from 'react'
import { journalEntries } from './index'
import { useCollected, useUnread } from './progress'

const total = journalEntries.length

/**
 * "Journal n/N" in the chapter top bar and in the same place on the cover. The counter
 * pulses briefly when it rises: keying the number restarts its CSS animation. A dot shows while
 * any collected entry is still unread. The counter's border is inked like the typewriter face:
 * an SVG filter roughens its edges and lets a little paper show through.
 */
export function JournalButton({ onOpen, className = '', ref }: {
  onOpen: (trigger: HTMLButtonElement) => void
  className?: string
  ref?: Ref<HTMLButtonElement>
}) {
  const count = useCollected().size
  const unread = useUnread().size
  const inkId = `journal-ink${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
  return (
    <button ref={ref} type="button" className={`journal-button ${className}`.trim()} aria-haspopup="dialog"
      aria-label={`Journal, ${count} of ${total} entries found${unread ? `, ${unread} unread` : ''}`} onClick={(event) => onOpen(event.currentTarget)}>
      Journal <span key={count} className="journal-button-count" aria-hidden="true">
        <span className="journal-button-frame" style={{ filter: `url(#${inkId})` }} />
        {count}/{total}
      </span>
      <svg className="journal-button-defs" aria-hidden="true" focusable="false">
        <filter id={inkId} x="-10%" y="-20%" width="120%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={7} result="grain" />
          <feDisplacementMap in="SourceGraphic" in2="grain" scale={0.9} xChannelSelector="R" yChannelSelector="G" result="rough" />
          <feColorMatrix in="grain" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.6 1.75" result="coverage" />
          <feComposite in="rough" in2="coverage" operator="in" />
        </filter>
      </svg>
      {unread > 0 && <span className="unread-dot" aria-hidden="true" />}
    </button>
  )
}
