import { useLayoutEffect, useRef } from 'react'

/**
 * Asked once, the first time a reader chooses an entry the story hasn't reached yet. It is its own
 * modal over the open journal, so Esc or a click outside only closes the warning.
 */
export function SpoilerWarning({ open, onAccept, onCancel }: {
  open: boolean
  onAccept: () => void
  onCancel: () => void
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  useLayoutEffect(() => {
    const element = dialog.current
    if (open && !element?.open) element?.showModal()
    // Closing hands focus back to the slot or mention that asked.
    else if (!open && element?.open) element.close()
  }, [open])

  return (
    <dialog ref={dialog} className="spoiler-warning" aria-labelledby="spoiler-title" aria-describedby="spoiler-text"
      onCancel={(event) => { event.preventDefault(); event.stopPropagation(); onCancel() }}
      onClose={(event) => { event.stopPropagation(); if (open) onCancel() }}
      onClick={(event) => { if (event.target === event.currentTarget) onCancel() }}>
      <div className="spoiler-warning-inner">
        <p className="kicker">Spoiler warning</p>
        <h2 id="spoiler-title">You haven’t reached this one yet</h2>
        <p id="spoiler-text">This journal entry comes from a part of the story you haven’t read, and it may give away what happens. If you go ahead, we won’t ask again for other entries.</p>
        <div className="spoiler-warning-actions">
          <button type="button" className="spoiler-accept" onClick={onAccept}>Show it anyway</button>
          <button type="button" className="spoiler-cancel" onClick={onCancel}>Keep it hidden</button>
        </div>
      </div>
    </dialog>
  )
}
