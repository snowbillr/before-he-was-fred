import type { JournalView } from '../story/overlay'
import type { SectionId } from './model'

/** Which page the reader is looking at on a phone, where only one shows at a time. */
export type JournalPane = 'contents' | 'intro' | 'entry'

/** The phone page a view shows: the entry, the section intro, or the contents (grid or list). */
export function journalPane(view: Pick<JournalView, 'entryId' | 'pane'>, hasEntry = Boolean(view.entryId)): JournalPane {
  if (hasEntry) return 'entry'
  return view.pane === 'intro' ? 'intro' : 'contents'
}

/** What a page turn animates: the whole spread, the grid page, the phone page, or the left page. */
export type Turn = { target: 'spread' | 'grid' | 'pane' | 'left'; direction: 1 | -1 } | null

type Shown = { section: JournalView['section']; page: number; pane: JournalPane; entryId?: string }

/**
 * How the journal moves from one view to the next. A new section turns the whole spread (forward
 * when its ribbon is further down); a new grid page turns the right page; on a phone, moving
 * between the contents and a reading page slides that page (forward into reading, back out of it);
 * on a wider screen a new entry only refreshes the left page. Pure, so it is unit-tested.
 */
export function journalTurn(previous: Shown | undefined, next: Shown, phone: boolean, sectionOrder: readonly SectionId[]): Turn {
  if (!previous) return null
  if (previous.section !== next.section) {
    return { target: 'spread', direction: sectionOrder.indexOf(next.section) > sectionOrder.indexOf(previous.section) ? 1 : -1 }
  }
  if (phone && previous.pane !== next.pane) {
    return { target: 'pane', direction: next.pane === 'contents' ? -1 : 1 }
  }
  // On a phone a grid page only shows on the contents page.
  if (previous.page !== next.page && (!phone || next.pane === 'contents')) {
    return { target: 'grid', direction: next.page > previous.page ? 1 : -1 }
  }
  if (!phone && previous.entryId !== next.entryId) return { target: 'left', direction: 1 }
  return null
}

const DURATION = 280

/**
 * Plays a turn on `element` with the Web Animations API, so it never needs a remount. With
 * `prefers-reduced-motion` it is only a short fade, with no movement.
 */
export function playTurn(element: HTMLElement | null, turn: Turn) {
  if (!element || !turn || typeof element.animate !== 'function') return
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduced) {
    element.animate([{ opacity: 0.4 }, { opacity: 1 }], { duration: 160, easing: 'ease-out' })
    return
  }
  const d = turn.direction
  const frames: Keyframe[] = {
    // The right page swings in from the spine, like a leaf settling.
    grid: [
      { opacity: 0.15, transform: `perspective(1400px) rotateY(${-14 * d}deg) translateX(${10 * d}px)`, transformOrigin: 'left center' },
      { opacity: 1, transform: 'none', transformOrigin: 'left center' },
    ],
    spread: [{ opacity: 0.2, transform: `translateX(${14 * d}px)` }, { opacity: 1, transform: 'none' }],
    pane: [{ opacity: 0.2, transform: `translateX(${28 * d}px)` }, { opacity: 1, transform: 'none' }],
    left: [{ opacity: 0.35 }, { opacity: 1 }],
  }[turn.target]
  element.animate(frames, { duration: turn.target === 'left' ? 180 : DURATION, easing: 'cubic-bezier(.2, .7, .3, 1)' })
}
