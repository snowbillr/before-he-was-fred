import type { Chapter } from '../story/model'
import { EntryThumb } from './EntryThumb'
import { journalEntries, journalIndex } from './index'
import type { OpenEntry } from './Mention'
import { useCollected, useUnread } from './progress'
import { journalRecap } from './recap'
import { getSection } from './sections'

const COUNT_WORDS = ['', 'One', 'Two', 'Three']

/** At a chapter's end: what the reader found in it, and up to three finds they haven't opened yet. */
export function ChapterRecap({ chapters, journey = false, openEntry }: {
  /** The chapters it looks back over: the one just read, or all of them at the journey's end. */
  chapters: Chapter[]
  journey?: boolean
  openEntry: OpenEntry
}) {
  const { found, picks } = journalRecap({ chapters, entries: journalEntries, index: journalIndex, collected: useCollected(), unread: useUnread() })
  if (!found) return null
  return (
    <section className="chapter-recap" aria-labelledby="chapter-recap-title">
      <p className="kicker">Your journal</p>
      <h2 id="chapter-recap-title">You found {found} {found === 1 ? 'thing' : 'things'} {journey ? 'along the way' : 'in this chapter'}</h2>
      {picks.length > 0 ? (
        <>
          <p>{COUNT_WORDS[picks.length]} you haven’t opened yet:</p>
          <ul>
            {picks.map(({ entry, hook }) => (
              <li key={entry.id}>
                <button type="button" aria-haspopup="dialog" onClick={(event) => openEntry(entry.id, event.currentTarget)}>
                  <EntryThumb entry={entry} />
                  <span><span className="chapter-recap-section">{getSection(entry.section).label}</span>{entry.title}{hook && <span className="chapter-recap-hook">{hook}</span>}</span>
                </button>
              </li>
            ))}
          </ul>
        </>
      ) : <p>You’ve opened every one.</p>}
    </section>
  )
}
