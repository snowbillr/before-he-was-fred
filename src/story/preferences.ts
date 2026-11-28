import { useSyncExternalStore } from 'react'

const motion = window.matchMedia('(prefers-reduced-motion: reduce)')

function subscribe(listener: () => void) {
  motion.addEventListener('change', listener)
  return () => motion.removeEventListener('change', listener)
}

export function useReducedMotion() {
  return useSyncExternalStore(subscribe, () => motion.matches)
}
