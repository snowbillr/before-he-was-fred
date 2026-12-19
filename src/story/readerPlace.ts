import { chapters } from '../chapters'
import { parseChapterHash } from './model'
import { createPlaceStore, shouldOfferResume } from './place'
import type { Place } from './place'

const placeStore = createPlaceStore(chapters, () => (typeof window === 'undefined' ? undefined : window.localStorage))

/** Remembers the reader's chapter and card, for the next visit. */
export const savePlace = (place: Place) => placeStore.save(place)

/** The address the site was opened at; the resume offer lasts only until the reader moves away from it. */
export const launchHash = typeof window === 'undefined' ? '' : window.location.hash

const launchRoute = parseChapterHash(launchHash)
const savedAtLaunch = placeStore.load()

/**
 * Where the reader left off last visit, if they opened the site somewhere else. Read once, at
 * startup: the first chapter render saves its own place over the stored one.
 */
export const resumePlace: Place | null =
  shouldOfferResume(savedAtLaunch, launchRoute && { chapter: launchRoute.chapter, step: launchRoute.step }, chapters)
    ? savedAtLaunch
    : null
