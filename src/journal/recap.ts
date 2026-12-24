import type { Chapter } from '../story/model'
import type { JournalEntry } from './model'
import type { JournalIndex } from './order'

const RECAP_PICKS = 3

const textLength = ({ paragraphs, items = [] }: JournalEntry) =>
  [...paragraphs, ...items.flatMap((item) => item.paragraphs)].join('').length

/**
 * What a chapter's end offers from the journal: how many entries the reader found in it, and up to
 * three they haven't opened. Entries the chapter features come first, then those with a picture,
 * then the longest.
 */
export function journalRecap({ chapter, entries, index, collected, unread }: {
  chapter: Chapter
  entries: JournalEntry[]
  index: Pick<JournalIndex, 'firstSeen'>
  collected: ReadonlySet<string>
  unread: ReadonlySet<string>
}) {
  const featured = new Set(chapter.features)
  const found = entries.filter(({ id }) => collected.has(id) && index.firstSeen.get(id)?.chapter === chapter.id)
  const picks = found.filter(({ id }) => unread.has(id)).sort((a, b) =>
    Number(featured.has(b.id)) - Number(featured.has(a.id))
    || Number(!!b.figure) - Number(!!a.figure)
    || textLength(b) - textLength(a)).slice(0, RECAP_PICKS)
  return { found: found.length, picks }
}
