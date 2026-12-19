import { useSyncExternalStore } from 'react'

/** A media query; outside a browser (the tests' static renders) it never matches. */
function media(query: string): MediaQueryList {
  if (typeof window !== 'undefined') return window.matchMedia(query)
  return { matches: false, addEventListener() {}, removeEventListener() {} } as unknown as MediaQueryList
}

export const reducedMotion = media('(prefers-reduced-motion: reduce)')
/** The map pins above the story instead of beside it. */
export const stackedLayout = media('(width < 1024px)')
/** The journal and the letter show one page at a time; matches their CSS breakpoint. */
export const phoneLayout = media('(width <= 640px)')

function useMedia(query: MediaQueryList) {
  return useSyncExternalStore((listener) => {
    query.addEventListener('change', listener)
    return () => query.removeEventListener('change', listener)
  }, () => query.matches, () => query.matches)
}

export const useReducedMotion = () => useMedia(reducedMotion)
export const useStackedLayout = () => useMedia(stackedLayout)
export const usePhoneLayout = () => useMedia(phoneLayout)
