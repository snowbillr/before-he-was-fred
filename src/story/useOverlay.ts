import { startTransition, useCallback, useReducer, useRef, useState } from 'react'
import { track } from '../analytics'
import { overlayReducer } from './overlay'
import type { JournalVia, JournalView, LetterView, OverlayAction } from './overlay'

/**
 * The page's single overlay: its state and the trigger to return focus to. Hand-offs run as
 * transitions, so an open frame keeps its content until the other one has loaded.
 */
export function useOverlay() {
  const [overlay, dispatchNow] = useReducer(overlayReducer, null)
  const [used, setUsed] = useState(false)
  const trigger = useRef<HTMLElement | null>(null)
  const dispatch = useCallback((action: OverlayAction) => {
    trackOpen(action)
    startTransition(() => dispatchNow(action))
  }, [])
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
    openJournal: (view: JournalView, via: JournalVia, from: HTMLElement) => open({ type: 'open-journal', view, via }, from),
  }
}

export type OverlayState = ReturnType<typeof useOverlay>

/** Opening the letter or the journal, from wherever: a card, the finale, or inside the journal. */
function trackOpen(action: OverlayAction) {
  if (action.type === 'open-letter') {
    track('letter_opened', {
      start: action.view.key,
      via: action.view.via ?? (action.view.cited ? 'citation' : 'full letter'),
      from: action.returnTo ? 'journal' : 'story',
    })
  } else if (action.type === 'open-journal') {
    track('journal_opened', { via: action.via, section: action.view.section, entry: action.view.entryId })
  }
}
