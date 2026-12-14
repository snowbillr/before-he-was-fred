import { startTransition, useCallback, useReducer, useRef, useState } from 'react'
import { overlayReducer } from './overlay'
import type { JournalView, LetterView, OverlayAction } from './overlay'

/**
 * The page's single overlay: its state and the trigger to return focus to. Hand-offs run as
 * transitions, so an open frame keeps its content until the other one has loaded.
 */
export function useOverlay() {
  const [overlay, dispatchNow] = useReducer(overlayReducer, null)
  const [used, setUsed] = useState(false)
  const trigger = useRef<HTMLElement | null>(null)
  const dispatch = useCallback((action: OverlayAction) => startTransition(() => dispatchNow(action)), [])
  const open = useCallback((action: OverlayAction, from: HTMLElement) => {
    trigger.current = from
    setUsed(true)
    dispatch(action)
  }, [dispatch])
  const restoreFocus = useCallback(() => {
    trigger.current?.focus({ preventScroll: true })
    trigger.current = null
  }, [])
  return {
    overlay,
    used,
    dispatch,
    restoreFocus,
    openLetter: (view: LetterView, from: HTMLElement) => open({ type: 'open-letter', view }, from),
    openJournal: (view: JournalView, from: HTMLElement) => open({ type: 'open-journal', view }, from),
  }
}

export type OverlayState = ReturnType<typeof useOverlay>
