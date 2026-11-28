import { useSyncExternalStore } from 'react'

const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
export const stackedLayout = window.matchMedia('(width < 1024px)')

function subscribeTo(query: MediaQueryList) {
  return (listener: () => void) => {
    query.addEventListener('change', listener)
    return () => query.removeEventListener('change', listener)
  }
}

const subscribeMotion = subscribeTo(motion)
const subscribeLayout = subscribeTo(stackedLayout)

export function useReducedMotion() {
  return useSyncExternalStore(subscribeMotion, () => motion.matches)
}

export function useStackedLayout() {
  return useSyncExternalStore(subscribeLayout, () => stackedLayout.matches)
}
