import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { tokenize } from '../story/model'
import { EntryThumb } from './EntryThumb'
import type { JournalEntry } from './model'
import { getSection } from './sections'

/** Rich text as plain words: mentions keep their text, citations go (the full entry has them). */
const plainText = (text: string) => tokenize(text).map((token) => token.kind === 'cite' ? '' : token.text).join('')

const GAP = 8
const MARGIN = 12

/**
 * A small slip beside a mention on a story card: the entry's picture, title and opening lines, and
 * the way into the journal. It sits in the page (inside `.story`) so it scrolls with the text it
 * belongs to. Esc, a tap elsewhere or moving focus away closes it; `useEntryPreview` closes a hovered one. It doesn't mark the entry read.
 */
export function EntryPreview({ entry, trigger, takeFocus, onOpen, onClose, onHold, onLeave }: {
  entry: JournalEntry
  /** The mention it was opened from: it is placed by it, and focus returns there. */
  trigger: HTMLElement
  /** Opened by a tap or the keyboard: focus moves in. Hovering leaves it where it was. */
  takeFocus: boolean
  onOpen: () => void
  onClose: () => void
  /** The mouse came onto the preview, or left it. */
  onHold: () => void
  onLeave: () => void
}) {
  const root = useRef<HTMLDivElement>(null)
  const [position, setPosition] = useState<{ left: number; top: number }>()

  useLayoutEffect(() => {
    const place = () => {
      const element = root.current
      const parent = element?.offsetParent?.getBoundingClientRect()
      const lines = trigger.getClientRects()
      if (!element || !parent || !lines.length) return
      const first = lines[0]
      const last = lines[lines.length - 1]
      const height = element.offsetHeight
      // Stacked layouts pin the map over the top of the story; elsewhere only the top bar is in the way.
      const map = document.querySelector('.map')?.getBoundingClientRect()
      const bar = document.querySelector('.topbar')?.getBoundingClientRect().bottom ?? 0
      const ceiling = Math.max(bar, map && map.bottom < window.innerHeight ? map.bottom : 0)
      const below = window.innerHeight - last.bottom
      const above = first.top - ceiling
      const over = below < height + GAP + MARGIN && above > below
      const line = over ? first : last
      const right = document.documentElement.clientWidth - MARGIN - element.offsetWidth
      setPosition({
        left: Math.max(MARGIN, Math.min(line.left - 16, right)) - parent.left,
        top: (over ? first.top - GAP - height : last.bottom + GAP) - parent.top,
      })
    }
    place()
    window.addEventListener('resize', place)
    return () => window.removeEventListener('resize', place)
  }, [entry, trigger])

  useLayoutEffect(() => {
    if (takeFocus) root.current?.focus({ preventScroll: true })
  }, [entry, trigger, takeFocus])

  useEffect(() => {
    const pointer = (event: PointerEvent) => {
      const target = event.target as Node
      // The mention itself toggles the preview in its own click handler.
      if (!root.current?.contains(target) && !trigger.contains(target)) onClose()
    }
    const key = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      const focused = root.current?.contains(document.activeElement)
      onClose()
      if (focused) trigger.focus({ preventScroll: true })
    }
    document.addEventListener('pointerdown', pointer)
    document.addEventListener('keydown', key)
    return () => {
      document.removeEventListener('pointerdown', pointer)
      document.removeEventListener('keydown', key)
    }
  }, [trigger, onClose])

  return (
    <div ref={root} className="entry-preview" role="dialog" aria-labelledby="entry-preview-title" tabIndex={-1}
      style={position ?? { left: 0, top: 0, opacity: 0 }}
      onPointerEnter={(event) => { if (event.pointerType === 'mouse') onHold() }}
      onPointerLeave={(event) => { if (event.pointerType === 'mouse') onLeave() }}
      onBlur={(event) => {
        const next = event.relatedTarget
        if (next && !event.currentTarget.contains(next) && !trigger.contains(next)) onClose()
      }}>
      <div className="entry-preview-head">
        <EntryThumb entry={entry} />
        <div>
          <p className="entry-preview-section">{getSection(entry.section).label}</p>
          <h3 id="entry-preview-title">{entry.title}</h3>
        </div>
      </div>
      <p className="entry-preview-text">{plainText(entry.paragraphs[0])}</p>
      <div className="entry-preview-actions">
        <button type="button" className="entry-preview-open" aria-haspopup="dialog" onClick={onOpen}>Read more in the journal →</button>
        <button type="button" className="entry-preview-close" onClick={() => { onClose(); trigger.focus({ preventScroll: true }) }}>Close</button>
      </div>
    </div>
  )
}
