import type { Chapter } from './model'

/** Versioned so a future format can start fresh instead of misreading this one. */
export const PLACE_KEY = 'bhwf.place.v1'

/** Where the reader is: a chapter, and the step card they are on (none at the chapter intro). */
export interface Place {
  chapter: number
  step?: string
}

/**
 * Reads a stored place tolerantly: anything that isn't `{ chapter, step? }` naming a chapter and
 * step the story still has reads as no place, so edits to the chapters never strand a reader.
 */
export function parsePlace(raw: string | null | undefined, chapters: Pick<Chapter, 'id' | 'steps'>[]): Place | null {
  if (!raw) return null
  let value: unknown
  try {
    value = JSON.parse(raw)
  } catch {
    return null
  }
  if (!value || typeof value !== 'object') return null
  const { chapter, step } = value as Record<string, unknown>
  const found = chapters.find(({ id }) => id === chapter)
  if (!found) return null
  if (step === undefined) return { chapter: found.id }
  if (typeof step !== 'string' || !found.steps.some(({ id }) => id === step)) return null
  return { chapter: found.id, step }
}

export function serializePlace(place: Place): string {
  return JSON.stringify(place.step ? { chapter: place.chapter, step: place.step } : { chapter: place.chapter })
}

export const samePlace = (a: Place | null | undefined, b: Place | null | undefined) =>
  !!a && !!b && a.chapter === b.chapter && a.step === b.step

/**
 * Whether a reader who arrives at `landing` should be offered their last place. Not when they
 * land on it already, and not when it is the very start of the journey: there is nothing to
 * return to. `landing` is null on the cover.
 */
export function shouldOfferResume(saved: Place | null, landing: Place | null, chapters: Pick<Chapter, 'id'>[]) {
  if (!saved || samePlace(saved, landing)) return false
  return !(saved.chapter === chapters[0]?.id && !saved.step)
}

type StorageLike = Pick<Storage, 'getItem' | 'setItem'>

/** Loads and saves the place in `storage`; blocked site data (private browsing) just means no resume. */
export function createPlaceStore(chapters: Pick<Chapter, 'id' | 'steps'>[], storage: () => StorageLike | undefined) {
  return {
    load(): Place | null {
      try {
        return parsePlace(storage()?.getItem(PLACE_KEY), chapters)
      } catch {
        return null
      }
    },
    save(place: Place) {
      try {
        storage()?.setItem(PLACE_KEY, serializePlace(place))
      } catch { /* nothing to resume next time */ }
    },
  }
}
