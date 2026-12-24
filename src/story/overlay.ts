import type { SectionId } from '../journal/model'
import type { SentenceId } from './model'

/**
 * Where the journal is open. `pane: 'intro'` is the section intro as its own page on phones
 * (wider screens always show it beside the contents). `resume` restores the pages after a trip to
 * the letter: the scroll of each page and of the spread (phones scroll the spread), and focus on
 * the citation used, or on the "Fritz's letter" link when `citationIndex` is absent.
 */
export type JournalView = {
  section: SectionId
  entryId?: string
  page?: number
  pane?: 'intro'
  resume?: JournalResume
}
/**
 * How the journal was opened, for analytics: the header's Journal button, a mouse click on a
 * mention, a mention's preview, a
 * border slip's stamp, a card's featured strip or the recap at a chapter's end.
 */
export type JournalVia = 'button' | 'mention' | 'preview' | 'stamp' | 'feature' | 'recap'
export type JournalResume = { scroll: { left: number; right: number; spread: number }; citationIndex?: number }
/**
 * The whole letter as one scroll, opened at the page `key`. From a citation, `cited` holds the cited
 * sentences (a run of adjacent citations): they stay marked, and the first is on the reading line.
 */
/** `via` names, for analytics, a way in that isn't a citation or the full letter (a chapter's start). */
export type LetterView = { key: string; cited?: SentenceId[]; via?: 'chapter start' }
/** The letter from its first page: "Read the Full Letter" and the cover. */
export const letterStart: LetterView = { key: 'page-1' }
export type Overlay =
  | { kind: 'letter'; view: LetterView; returnTo?: JournalView }
  | { kind: 'journal'; view: JournalView }
  | null

export type OverlayAction =
  /** Open the letter; from inside the journal, `returnTo` is the journal view to come back to. */
  | { type: 'open-letter'; view: LetterView; returnTo?: JournalView }
  | { type: 'open-journal'; view: JournalView; via: JournalVia }
  /** Move within the open journal. (The letter scrolls on its own and never navigates.) */
  | { type: 'navigate'; view: JournalView }
  | { type: 'back' }
  | { type: 'close' }

/** At most one overlay is open; opening one replaces the other. */
export function overlayReducer(state: Overlay, action: OverlayAction): Overlay {
  switch (action.type) {
    case 'open-letter':
      return action.returnTo ? { kind: 'letter', view: action.view, returnTo: action.returnTo } : { kind: 'letter', view: action.view }
    case 'open-journal':
      return { kind: 'journal', view: action.view }
    case 'navigate':
      return state?.kind === 'journal' ? { kind: 'journal', view: action.view } : state
    case 'back':
      return state?.kind === 'letter' && state.returnTo ? { kind: 'journal', view: state.returnTo } : null
    case 'close':
      return null
  }
}
