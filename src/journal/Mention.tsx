import type { KeyboardEvent, MouseEvent, PointerEvent } from 'react'
import { Badge } from './Badge'
import { getEntry } from './index'
import type { BadgeIcon } from './model'
import { useCollected } from './progress'

/** Shows an entry: its preview beside a card's mention, or the journal open at it. */
export type OpenEntry = (entryId: string, trigger: HTMLElement) => void

/** What a mouse does on a card's mention; touch and the keyboard use `onOpen`. */
export interface MentionMouse {
  /** The pointer came onto the mention (`over`), or left it. */
  hover: (entryId: string, trigger: HTMLElement, over: boolean) => void
  click: OpenEntry
}

/**
 * Field Notes have no badge of their own, so their mentions all share this glyph: a page with a
 * folded corner and a few lines of writing, drawn on the same 24×24 stroke-only grid as badges.
 */
const FIELD_NOTE_GLYPH: BadgeIcon = { paths: 'M6 3h9l4 4v14H6z M15 3v4h4 M9 11h7 M9 14.5h7 M9 18h4' }

/**
 * An inline `{{entry-id|text}}` mention, in the "Accent + icon" style: the words in bold accent,
 * followed by the entry's badge at full text size (a Field Note gets the shared note glyph). Until
 * the reader has collected the entry the words are plain ink and the badge is grey. With `onOpen` it is a link:
 * on a card it shows the entry's preview (with `mouse`, hovering does that and a click opens the
 * journal), inside the journal it turns to the entry;
 * without one (or for an entry not yet found, inside the journal) it is plain text.
 *
 * It is a `role="button"` span rather than a `<button>`: buttons are always atomic boxes, so a
 * mention that wraps would break inside its own box and strand the badge on a line of its own.
 */
export function Mention({ entryId, text, onOpen, mouse, hideUncollected = false }: {
  entryId: string
  text: string
  onOpen?: OpenEntry
  mouse?: MentionMouse
  /** Inside the journal: don't link to an entry the reader hasn't found yet. */
  hideUncollected?: boolean
}) {
  const collected = useCollected().has(entryId)
  const entry = getEntry(entryId)
  if (!entry) return text
  const icon = entry.icon ?? (entry.section === 'notes' ? FIELD_NOTE_GLYPH : undefined)
  // The last word and the badge never part at a line break.
  const split = text.trimEnd().search(/\S+$/)
  const head = split > 0 ? text.slice(0, split) : ''
  const tail = split > 0 ? text.slice(split) : text
  const content = (
    <>
      {head}
      <span className="mention-tail">{tail}{icon && <Badge icon={icon} state={collected ? 'collected' : 'silhouette'} inline />}</span>
    </>
  )
  if (!onOpen || (hideUncollected && !collected)) return <span className="mention" data-collected={collected}>{content}</span>
  const open = (event: MouseEvent<HTMLElement> | KeyboardEvent<HTMLElement>) => {
    event.preventDefault()
    const byMouse = 'pointerType' in event.nativeEvent && event.nativeEvent.pointerType === 'mouse'
    if (mouse && byMouse) mouse.click(entryId, event.currentTarget)
    else onOpen(entryId, event.currentTarget)
  }
  const hover = (over: boolean) => (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType === 'mouse') mouse?.hover(entryId, event.currentTarget, over)
  }
  return (
    <span role="button" tabIndex={0} className="mention" data-collected={collected} aria-haspopup="dialog"
      title={mouse ? undefined : `Open ${entry.title} in your journal`} onClick={open}
      onPointerEnter={hover(true)} onPointerLeave={hover(false)}
      onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') open(event) }}>
      {content}
    </span>
  )
}
