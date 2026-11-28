import { useEffect, useRef, useState } from 'react'

export function useSize<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [size, set] = useState({ w: 0, h: 0 })
  useEffect(() => {
    if (!ref.current) return
    const ro = new ResizeObserver(([e]) => set({ w: e.contentRect.width, h: e.contentRect.height }))
    ro.observe(ref.current)
    return () => ro.disconnect()
  }, [])
  return [ref, size] as const
}

export function useActiveStep(count: number, rootMargin = '-45% 0px -45% 0px') {
  const [active, setActive] = useState(-1)
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-step]'))
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(Number((e.target as HTMLElement).dataset.step))),
      { rootMargin },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [count, rootMargin])
  return active
}
