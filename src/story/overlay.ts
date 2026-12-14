import type { SectionId } from '../journal/model'
import type { SentenceId } from './model'

/** Where the journal is open. `resume` restores the left page after a trip to the letter. */
export type JournalView = {
  section: SectionId
  entryId?: string
  page?: number
  resume?: { scrollTop: number; citationIndex: number }
}
export type LetterView = { mode: 'citation'; sentenceId: SentenceId } | { mode: 'full'; key: string }
export type Overlay =
  | { kind: 'letter'; view: LetterView; returnTo?: JournalView }
  | { kind: 'journal'; view: JournalView }
  | null

export type OverlayAction =
  /** Open the letter; from inside the journal, `returnTo` is the journal view to come back to. */
  | { type: 'open-letter'; view: LetterView; returnTo?: JournalView }
  | { type: 'open-journal'; view: JournalView }
  /** Move within whichever overlay is open, keeping its way back. */
  | { type: 'navigate'; view: LetterView | JournalView }
  | { type: 'back' }
  | { type: 'close' }

const isLetterView = (view: LetterView | JournalView): view is LetterView => 'mode' in view

/** At most one overlay is open; opening one replaces the other. */
export function overlayReducer(state: Overlay, action: OverlayAction): Overlay {
  switch (action.type) {
    case 'open-letter':
      return action.returnTo ? { kind: 'letter', view: action.view, returnTo: action.returnTo } : { kind: 'letter', view: action.view }
    case 'open-journal':
      return { kind: 'journal', view: action.view }
    case 'navigate':
      if (state?.kind === 'letter' && isLetterView(action.view)) return { ...state, view: action.view }
      if (state?.kind === 'journal' && !isLetterView(action.view)) return { kind: 'journal', view: action.view }
      return state
    case 'back':
      return state?.kind === 'letter' && state.returnTo ? { kind: 'journal', view: state.returnTo } : null
    case 'close':
      return null
  }
}
