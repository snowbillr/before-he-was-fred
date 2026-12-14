import type { Ref } from 'react'
import { journalEntries } from './index'
import { useCollected } from './progress'

const total = journalEntries.length

/**
 * "Journal n/N" in the top bar (and on the cover once something is collected). The counter
 * pulses briefly when it rises: keying the number restarts its CSS animation.
 */
export function JournalButton({ onOpen, className = '', ref }: {
  onOpen: (trigger: HTMLButtonElement) => void
  className?: string
  ref?: Ref<HTMLButtonElement>
}) {
  const count = useCollected().size
  return (
    <button ref={ref} type="button" className={`journal-button ${className}`.trim()} aria-haspopup="dialog"
      aria-label={`Journal, ${count} of ${total} entries found`} onClick={(event) => onOpen(event.currentTarget)}>
      Journal <span key={count} className="journal-button-count" aria-hidden="true">{count}/{total}</span>
    </button>
  )
}
