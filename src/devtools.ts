import { PROGRESS_KEY, READ_KEY, resetJournal } from './journal/progress'
import { PLACE_KEY } from './story/place'

export interface ResetJournalOptions {
  /** Also forget the reader's last card, so the "welcome back" offer doesn't appear. */
  place?: boolean
  /** Reload the page afterwards (default), so every view starts from the cleared state. */
  reload?: boolean
}

/**
 * Clears journal progress (collected and read entries) from this browser and reloads, for testing
 * collecting from scratch. Run `bhwfResetJournal()` in the devtools console, or
 * `bhwfResetJournal({ place: true })` to forget the reader's place too. Harmless, so it ships in
 * production builds. A chapter page collects its active card again as soon as it reloads.
 */
export function bhwfResetJournal({ place = false, reload = true }: ResetJournalOptions = {}) {
  const keys = place ? [PROGRESS_KEY, READ_KEY, PLACE_KEY] : [PROGRESS_KEY, READ_KEY]
  resetJournal() // the in-memory sets, for browsers whose storage throws
  try {
    for (const key of keys) window.localStorage.removeItem(key)
  } catch { /* storage blocked: only memory held progress */ }
  console.info(`Before He Was Fred: cleared ${keys.join(', ')}.${reload ? ' Reloading…' : ''}`)
  if (reload) window.location.reload()
}

declare global {
  interface Window { bhwfResetJournal: typeof bhwfResetJournal }
}

if (typeof window !== 'undefined') window.bhwfResetJournal = bhwfResetJournal
