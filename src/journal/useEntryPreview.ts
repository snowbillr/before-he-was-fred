import { useCallback, useEffect, useRef, useState } from 'react'
import { track } from '../analytics'
import { getEntry } from './index'
import type { JournalEntry } from './model'
import { collect } from './progress'

/** Resting on a mention this long opens its preview, so passing over the text doesn't. */
const OPEN_DELAY = 180
/** Time to cross from the mention to the preview before it closes. */
const CLOSE_DELAY = 350
/** A hovered preview counts as seen, for analytics, once it has stayed open this long. */
const SEEN_DELAY = 1000

type Preview = { entry: JournalEntry; trigger: HTMLElement; route: string; by: 'hover' | 'press' }

/**
 * The one preview open beside a card's mention. A mouse opens it by hovering, and it closes when the
 * pointer leaves both the mention and the preview. A tap or the keyboard opens it until dismissed.
 * It belongs to the `route` it was opened on.
 */
export function useEntryPreview(route: string) {
  const [state, setState] = useState<Preview | null>(null)
  const preview = state?.route === route ? state : null
  const timer = useRef<number | undefined>(undefined)
  const wait = useCallback((action: () => void, delay: number) => {
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(action, delay)
  }, [])
  const hold = useCallback(() => window.clearTimeout(timer.current), [])
  const close = useCallback(() => {
    hold()
    setState(null)
  }, [hold])
  useEffect(() => hold, [hold, route])

  useEffect(() => {
    if (!preview) return
    const seen = () => track('journal_entry_previewed', { entry: preview.entry.id, section: preview.entry.section, by: preview.by })
    if (preview.by === 'press') return seen()
    const timeout = window.setTimeout(seen, SEEN_DELAY)
    return () => window.clearTimeout(timeout)
  }, [preview])

  const show = (id: string, trigger: HTMLElement, by: Preview['by']) => {
    const entry = getEntry(id)
    if (!entry) return
    collect([id])
    setState({ entry, trigger, route, by })
  }
  const leave = () => {
    if (preview?.by === 'press') return
    wait(close, CLOSE_DELAY)
  }
  return {
    preview,
    close,
    /** A tap or Enter on a mention: shows its preview, or closes it when it was opened that way. */
    press(id: string, trigger: HTMLElement) {
      hold()
      if (preview?.by === 'press' && preview.trigger === trigger) close()
      else show(id, trigger, 'press')
    },
    /** The mouse came onto a mention, or left it. */
    hover(id: string, trigger: HTMLElement, over: boolean) {
      if (!over) return leave()
      if (preview?.trigger === trigger) return hold()
      wait(() => show(id, trigger, 'hover'), OPEN_DELAY)
    },
    /** The mouse came onto the preview itself (`hold` keeps it open), or left it. */
    hold,
    leave,
  }
}
