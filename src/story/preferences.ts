import { useSyncExternalStore } from 'react'
import type { DistanceUnit } from './journeyProgress'

/** A media query; outside a browser (the tests' static renders) it never matches. */
function media(query: string): MediaQueryList {
  if (typeof window !== 'undefined') return window.matchMedia(query)
  return { matches: false, addEventListener() {}, removeEventListener() {} } as unknown as MediaQueryList
}

export const reducedMotion = media('(prefers-reduced-motion: reduce)')
/** The map pins above the story instead of beside it. Sideways phones (landscape, at most 30em
 *  tall) keep the side-by-side layout, where the map can use the full screen height. Matches the CSS. */
export const stackedLayout = media('(width < 1024px) and ((height > 30em) or (orientation: portrait))')
/** The letter stacks its scan above the text; matches its CSS breakpoint. */
export const phoneLayout = media('(width <= 640px)')
/** The journal shows one page at a time, on phones either way up; matches its CSS breakpoint. */
export const singlePageJournal = media('(width <= 640px), (height <= 30em)')

function useMedia(query: MediaQueryList) {
  return useSyncExternalStore((listener) => {
    query.addEventListener('change', listener)
    return () => query.removeEventListener('change', listener)
  }, () => query.matches, () => query.matches)
}

export const useReducedMotion = () => useMedia(reducedMotion)
export const useStackedLayout = () => useMedia(stackedLayout)
export const usePhoneLayout = () => useMedia(phoneLayout)

type Storage = Pick<globalThis.Storage, 'getItem' | 'setItem'>

/**
 * A remembered choice of the reader's, kept in `localStorage` under `key`. Storage may be missing
 * or throw (private windows, blocked site data); the choice then lasts for the visit.
 */
export function createPreference<T extends string>(key: string, values: readonly T[], fallback: T, storage: () => Storage | undefined) {
  const listeners = new Set<() => void>()
  let value: T | undefined
  const read = (): T => {
    if (value === undefined) {
      let stored: string | null = null
      try { stored = storage()?.getItem(key) ?? null } catch { /* unavailable */ }
      value = (values as readonly string[]).includes(stored ?? '') ? stored as T : fallback
    }
    return value
  }
  return {
    get: read,
    set(next: T) {
      value = next
      try { storage()?.setItem(key, next) } catch { /* unavailable */ }
      for (const listener of listeners) listener()
    },
    subscribe(listener: () => void) {
      listeners.add(listener)
      return () => { listeners.delete(listener) }
    },
  }
}

const browserStorage = () => (typeof window === 'undefined' ? undefined : window.localStorage)

/** Whether the reader has accepted the journal's spoiler warning; asked once, then remembered. */
export const JOURNAL_SPOILERS_KEY = 'bhwf.journal.spoilers.v1'
export const journalSpoilers = createPreference<'ask' | 'shown'>(JOURNAL_SPOILERS_KEY, ['ask', 'shown'], 'ask', browserStorage)

/** Miles or kilometres in the date ticker; miles until the reader switches. */
export const distanceUnit = createPreference<DistanceUnit>('bhwf.units.v1', ['mi', 'km'], 'mi', browserStorage)
export const useDistanceUnit = () => useSyncExternalStore(distanceUnit.subscribe, distanceUnit.get, () => 'mi' as DistanceUnit)
