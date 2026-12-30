import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { useReducedMotion, useStackedLayout } from './preferences'

// Small prints of every photograph and image on the site, past and present, built by
// scripts/collage-thumbs.sh. Only the URLs are bundled; the files load when the collage mounts.
// The build gives identical files one URL, so the set drops a picture that two entries share.
const prints = [...new Set(Object.values(import.meta.glob<string>('../assets/collage/*.webp', { eager: true, query: '?url', import: 'default' })))]

// A fixed shuffle and scatter, so the scrapbook starts the same on every visit.
function noise(seed: number) {
  const x = Math.sin(seed * 12.9898) * 43758.5453
  return x - Math.floor(x)
}
const shuffled = prints
  .map((src, index) => ({ src, order: noise(index + 1) }))
  .sort((a, b) => a.order - b.order)
  .map(({ src }, index) => ({
    src,
    rotate: (noise(index + 101) - 0.5) * 12,
    shiftX: (noise(index + 201) - 0.5) * 22,
    shiftY: (noise(index + 301) - 0.5) * 22,
    portrait: noise(index + 401) < 0.4,
    delay: Math.round(noise(index + 501) * 2200),
  }))
type Print = (typeof shuffled)[number]

/**
 * PROTOTYPE: two ways to bring in the pictures that don't fit on the screen, to be compared.
 * `table` sets new prints down over old ones; `fade` (`?collage=fade` in the address, before the #)
 * swaps prints in place. Keep one and drop the switch.
 */
type Style = 'table' | 'fade'
const style: Style = typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('collage') === 'fade' ? 'fade' : 'table'

/** Milliseconds between new prints, and before the first one, once the opening prints are down. */
const SWAP_EVERY = { table: 1300, fade: 1000 }[style]
const FIRST_SWAP = 3400

/**
 * Everything behind the finale card: a veil that dims the map once the card is active, and the
 * collage of prints, mounted a card early so its images are on their way.
 */
export function FinaleBackdrop({ finaleIndex, active }: { finaleIndex: number; active: number }) {
  const stacked = useStackedLayout()
  const near = active >= finaleIndex - 1
  const pause = usePause(near && stacked)
  const arrived = active === finaleIndex
  return (
    <>
      <div className="finale-veil" data-visible={arrived} aria-hidden="true" />
      {near && <FinaleCollage arrived={arrived} visible={arrived || (stacked && pause.reached)} open={stacked && pause.open} />}
    </>
  )
}

/** The soft upper edge of the pictures as they follow the card before; matches the mask in the CSS. */
const SOFT_EDGE = 60

/**
 * Stacked layouts leave a stretch of the page empty above the Fred card, for the pictures alone.
 * They follow right under the card before it: `--reveal` is where they start on the screen.
 * `reached`: that stretch has come into view. `open`: the Fred card is still low on the screen.
 */
function usePause(watch: boolean) {
  const [pause, setPause] = useState({ reached: false, open: false })
  useEffect(() => {
    if (!watch) return
    let frame = 0
    const update = () => {
      frame = 0
      const section = document.querySelector('.finale-section')
      const card = section?.querySelector('.story-card')
      if (!section || !card) return
      const { top } = section.getBoundingClientRect()
      const pinned = document.querySelector('.map')?.getBoundingClientRect().bottom ?? 0
      // The soft edge slides up behind the card before, and is gone once it gets to the pinned map.
      const travel = Math.min(1, Math.max(0, (window.innerHeight - top) / (window.innerHeight - pinned)))
      const reveal = top <= pinned ? -SOFT_EDGE : top - SOFT_EDGE * travel
      document.querySelector<HTMLElement>('.finale-collage')?.style.setProperty('--reveal', `${Math.round(reveal)}px`)
      const reached = top < window.innerHeight
      const open = card.getBoundingClientRect().top > window.innerHeight * 0.45
      setPause((now) => now.reached === reached && now.open === open ? now : { reached, open })
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update) }
    schedule()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [watch])
  return pause
}

type Grid = { columns: number; rows: number }

/** How many prints fill the space: always fewer than there are, so some are left to bring in. */
function fitGrid(width: number, height: number, stacked: boolean): Grid {
  const ratio = stacked ? 0.85 : 0.95
  const usual = stacked ? width / (width < 600 ? 3 : 5) : Math.min(170, Math.max(110, width * 0.1)) + 14
  const cell = Math.max(usual, Math.sqrt((width * height) / ratio / (shuffled.length * 0.75)))
  const columns = Math.max(1, Math.round(width / cell))
  return { columns, rows: Math.max(1, Math.round(height / ((width / columns) * ratio))) }
}

function FinaleCollage({ arrived, visible, open }: { arrived: boolean; visible: boolean; open: boolean }) {
  const stacked = useStackedLayout()
  const box = useRef<HTMLDivElement>(null)
  const [grid, setGrid] = useState<Grid>()
  useEffect(() => {
    const element = box.current
    if (!element) return
    const observer = new ResizeObserver(() => {
      const next = fitGrid(element.offsetWidth, element.offsetHeight, stacked)
      setGrid((now) => now?.columns === next.columns && now.rows === next.rows ? now : next)
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [stacked])
  return (
    <div ref={box} className="finale-collage" data-visible={visible} data-arrived={arrived} data-open={open} data-style={style} aria-hidden="true"
      style={grid && { '--columns': grid.columns, '--rows': grid.rows } as CSSProperties}>
      {grid && <Prints key={`${grid.columns}x${grid.rows}`} grid={grid} visible={visible} />}
    </div>
  )
}

/** A print on the page. `top` prints are the ones in view; an `under` print has one lying on it. */
type Laid = { id: number; print: Print; slot: number; state: 'top' | 'under' | 'leaving'; since: number; opening?: boolean }

/** The slots (row by row) whose middle is on the screen and not behind a card or the map. */
function slotsInView({ columns, rows }: Grid) {
  const box = document.querySelector('.finale-collage')?.getBoundingClientRect()
  const card = document.querySelector('.finale-section .story-card')?.getBoundingClientRect()
  if (!box) return []
  const before = document.querySelector<HTMLElement>('.finale-collage')?.dataset.arrived === 'true'
    ? 0 : document.querySelector('.finale-section')?.getBoundingClientRect().top ?? 0
  return Array.from({ length: columns * rows }, (_, slot) => slot).filter((slot) => {
    const x = box.left + ((slot % columns) + 0.5) * (box.width / columns)
    const y = box.top + (Math.floor(slot / columns) + 0.5) * (box.height / rows)
    if (x < 0 || x > window.innerWidth || y < before || y > window.innerHeight) return false
    return !card || x < card.left || x > card.right || y < card.top || y > card.bottom
  })
}

/** The prints, and the turn-taking that brings every picture into view: longest unseen comes next. */
function Prints({ grid, visible }: { grid: Grid; visible: boolean }) {
  const reduced = useReducedMotion()
  const [laid, setLaid] = useState<Laid[]>(() => shuffled.slice(0, grid.columns * grid.rows)
    .map((print, slot) => ({ id: slot, print, slot, state: 'top', since: 0, opening: true })))
  const latest = useRef(laid)
  const seen = useRef(new Map<Print, number>())
  const turn = useRef(0)

  useEffect(() => {
    if (!visible || reduced) return
    let stopped = false
    let timer = 0
    const swap = async () => {
      const now = ++turn.current
      const inView = new Set(slotsInView(grid))
      const top = latest.current.filter(({ state }) => state === 'top')
      const shown = top.filter(({ slot }) => inView.has(slot))
      for (const { print } of shown) seen.current.set(print, now)
      // Replace one of the prints that have been in view longest.
      const oldest = [...shown].sort((a, b) => a.since - b.since).slice(0, Math.ceil(shown.length / 3))
      const old = oldest[Math.floor(Math.random() * oldest.length)]
      const next = shuffled.filter((print) => !shown.some((item) => item.print === print))
        .reduce<Print | undefined>((best, print) => best && (seen.current.get(best) ?? 0) <= (seen.current.get(print) ?? 0) ? best : print, undefined)
      if (old && next) {
        const image = new Image()
        image.src = next.src
        const ready = await image.decode().then(() => true, () => false)
        if (stopped) return
        if (ready) {
          const id = (slot: number) => (now + 1) * 1000 + slot
          // A picture lying behind the card trades places with the one it replaces, so none shows twice.
          const behind = top.find(({ print }) => print === next)
          const replaced = new Set([old.slot, behind?.slot])
          latest.current = [
            ...latest.current.filter(({ state, since }) => state !== 'leaving' || since > now - 2).map((item): Laid => {
              if (!replaced.has(item.slot) || item.state === 'leaving') return item
              return style === 'table' && item.state === 'top' ? { ...item, state: 'under' } : { ...item, state: 'leaving', since: now }
            }),
            { id: id(old.slot), print: next, slot: old.slot, state: 'top', since: now },
            ...(behind ? [{ id: id(behind.slot), print: old.print, slot: behind.slot, state: 'top' as const, since: now }] : []),
          ]
          seen.current.set(next, now)
          setLaid(latest.current)
        }
      }
      timer = window.setTimeout(swap, SWAP_EVERY)
    }
    timer = window.setTimeout(swap, turn.current ? SWAP_EVERY : FIRST_SWAP)
    return () => {
      stopped = true
      clearTimeout(timer)
    }
  }, [visible, reduced, grid])

  return laid.map(({ id, print, slot, state, opening }) => (
    <span key={id} className={print.portrait ? 'collage-print tall' : 'collage-print'} data-state={state}
      style={{
        gridArea: `${Math.floor(slot / grid.columns) + 1} / ${(slot % grid.columns) + 1}`,
        rotate: `${print.rotate}deg`,
        translate: `${print.shiftX}% ${print.shiftY}%`,
        '--delay': opening && state === 'top' ? `${print.delay}ms` : '0ms',
      } as CSSProperties}>
      <img src={print.src} alt="" decoding="async" fetchPriority="low" />
    </span>
  ))
}
