import type { KeyboardEvent, MouseEvent } from 'react'
import { Badge } from './Badge'
import { journalEntries } from './index'
import { useCollected } from './progress'

const entries = new Map(journalEntries.map((entry) => [entry.id, entry]))

export type OpenMention = (entryId: string, trigger: HTMLElement) => void

/**
 * An inline `{{entry-id|text}}` mention, in the "Accent + icon" style: the words in bold accent,
 * followed by the entry's badge at full text size. Until the reader has collected the entry the
 * words are plain ink and the badge is grey. With `onOpen` it opens the journal at the entry;
 * without one (or for an entry not yet found, inside the journal) it is plain text.
 *
 * It is a `role="button"` span rather than a `<button>`: buttons are always atomic boxes, so a
 * mention that wraps would break inside its own box and strand the badge on a line of its own.
 */
export function Mention({ entryId, text, onOpen, hideUncollected = false }: {
  entryId: string
  text: string
  onOpen?: OpenMention
  /** Inside the journal: don't link to an entry the reader hasn't found yet. */
  hideUncollected?: boolean
}) {
  const collected = useCollected().has(entryId)
  const entry = entries.get(entryId)
  if (!entry) return text
  // The last word and the badge never part at a line break.
  const split = text.trimEnd().search(/\S+$/)
  const head = split > 0 ? text.slice(0, split) : ''
  const tail = split > 0 ? text.slice(split) : text
  const content = (
    <>
      {head}
      <span className="mention-tail">{tail}{entry.icon && <Badge icon={entry.icon} state={collected ? 'collected' : 'silhouette'} inline />}</span>
    </>
  )
  if (!onOpen || (hideUncollected && !collected)) return <span className="mention" data-collected={collected}>{content}</span>
  const open = (event: MouseEvent<HTMLElement> | KeyboardEvent<HTMLElement>) => {
    event.preventDefault()
    onOpen(entryId, event.currentTarget)
  }
  return (
    <span role="button" tabIndex={0} className="mention" data-collected={collected} aria-haspopup="dialog"
      title={`Open ${entry.title} in your journal`} onClick={open}
      onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') open(event) }}>
      {content}
    </span>
  )
}
