import { useLayoutEffect, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'

/**
 * "Reset journal": a small, quiet control at the foot of the contents page. It never resets in
 * one step: it first asks, with focus on the safe choice ("Keep my journal"), and Esc backs out
 * of the question without closing the journal. Afterwards a status line says what happened.
 */
export function JournalReset({ count, onReset }: { count: number; onReset: () => void }) {
  const [step, setStep] = useState<'idle' | 'confirm' | 'done'>('idle')
  const trigger = useRef<HTMLButtonElement>(null)
  const keep = useRef<HTMLButtonElement>(null)
  const status = useRef<HTMLParagraphElement>(null)
  const moved = useRef(false)

  useLayoutEffect(() => {
    if (!moved.current) return
    moved.current = false
    if (step === 'confirm') keep.current?.focus()
    else if (step === 'done') status.current?.focus()
    else trigger.current?.focus()
  }, [step])

  const go = (next: typeof step) => {
    moved.current = true
    setStep(next)
  }
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== 'Escape') return
    // Esc answers the question ("keep it"); it doesn't close the whole journal.
    event.preventDefault()
    event.stopPropagation()
    go('idle')
  }

  return (
    <div className="journal-reset">
      {step === 'confirm' ? (
        <div className="journal-reset-confirm" role="group" aria-labelledby="journal-reset-question" onKeyDown={onKeyDown}>
          <p id="journal-reset-question">
            Clear all {count} {count === 1 ? 'entry' : 'entries'} you’ve found? They’ll be collected again as you read. This can’t be undone.
          </p>
          <div className="journal-reset-actions">
            <button type="button" ref={keep} onClick={() => go('idle')}>Keep my journal</button>
            <button type="button" className="journal-reset-danger" onClick={() => {
              onReset()
              go('done')
            }}>Reset journal</button>
          </div>
        </div>
      ) : count > 0 && (
        <button type="button" ref={trigger} className="journal-reset-open" onClick={() => go('confirm')}>Reset journal…</button>
      )}
      <p ref={status} className="journal-reset-status" role="status" tabIndex={-1}>
        {step === 'done' && count === 0 ? 'Journal reset. Entries will be collected again as you read.' : ''}
      </p>
    </div>
  )
}
