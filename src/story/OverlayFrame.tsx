import { useLayoutEffect, useRef } from 'react'
import type { ReactNode } from 'react'

/**
 * The one `<dialog>` the letter and the journal share: a centered modal over the dimmed page
 * (a full-screen sheet on phones) with Esc, backdrop clicks, focus return and the action row.
 * Content swaps inside an open frame without closing it, so a hand-off keeps the backdrop.
 */
export function OverlayFrame({ open, kind, onClose, onClosed, closeLabel, back, children }: {
  open: boolean
  /** Which content is showing; a change while open moves focus to the new content's title. */
  kind?: string
  onClose: () => void
  /** Called after the dialog closes, to return focus to whatever opened it. */
  onClosed: () => void
  closeLabel: string
  back?: { label: string; onClick: () => void }
  children: ReactNode
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  const shownKind = useRef<string | undefined>(undefined)

  useLayoutEffect(() => {
    const element = dialog.current
    if (!element) return
    if (!open) {
      shownKind.current = undefined
      if (element.open) {
        element.close()
        onClosed()
      }
      return
    }
    if (!element.open) {
      element.showModal()
      closeButton.current?.focus({ preventScroll: true })
    } else if (shownKind.current !== kind) {
      // Content changed hands (journal ↔ letter). Content that already placed focus wins.
      const active = document.activeElement
      if (!active || active === document.body || !element.contains(active)) {
        element.querySelector<HTMLElement>('#overlay-title')?.focus({ preventScroll: true })
      }
    }
    shownKind.current = kind
  }, [open, kind, onClosed])

  return (
    <dialog ref={dialog} className={`overlay overlay-${kind ?? 'closed'}`} aria-labelledby="overlay-title"
      onCancel={(event) => { event.preventDefault(); onClose() }}
      onClick={(event) => {
        // The backdrop, or a box the content marks as open backdrop (the space under the journal's cover).
        const target = event.target as Element
        if (target === event.currentTarget || target.hasAttribute('data-overlay-backdrop')) onClose()
      }}>
      <div className="overlay-inner">
        <div className="overlay-actions">
          <button type="button" ref={closeButton} className="overlay-action" onClick={onClose}>× {closeLabel}</button>
          {back && <button type="button" className="overlay-action" onClick={back.onClick}>← {back.label}</button>}
        </div>
        <div className="overlay-content">{children}</div>
      </div>
    </dialog>
  )
}
