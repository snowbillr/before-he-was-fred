import { useEffect, useState } from 'react'
import { journalEntries } from './index'
import { dismissRecent, useRecentlyCollected } from './progress'

const titles = new Map(journalEntries.map((entry) => [entry.id, entry.title]))
const HIDE_AFTER = 4000

function listTitles(ids: string[]) {
  const names = ids.map((id) => titles.get(id) ?? id)
  if (names.length <= 2) return names.join(' and ')
  return `${names.slice(0, 2).join(', ')} and ${names.length - 2} more`
}

/**
 * "Added to your journal: …" near the bottom of the story column. A polite live region that
 * never takes focus; it hides itself after a few seconds unless the reader is pointing at it or
 * has tabbed into it.
 */
export function JournalNotice({ onView }: { onView: (entryId: string) => void }) {
  const recent = useRecentlyCollected()
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const paused = hovered || focused

  useEffect(() => {
    if (!recent || paused) return
    const timer = window.setTimeout(dismissRecent, HIDE_AFTER)
    return () => window.clearTimeout(timer)
  }, [recent, paused])

  return (
    <div className="journal-notice-region" aria-live="polite">
      {recent && (
        <div className="journal-notice" onPointerEnter={() => setHovered(true)} onPointerLeave={() => setHovered(false)}
          onFocus={() => setFocused(true)} onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false)
          }}>
          <p><span className="journal-notice-label">Added to your journal:</span> {listTitles(recent.ids)}</p>
          <button type="button" aria-haspopup="dialog" onClick={() => {
            onView(recent.ids[recent.ids.length - 1])
            setFocused(false)
            setHovered(false)
            dismissRecent()
          }}>View</button>
        </div>
      )}
    </div>
  )
}
