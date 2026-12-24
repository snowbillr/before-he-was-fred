import type { Chapter } from '../story/model'
import type { JournalEntry } from './model'
import type { JournalIndex } from './order'

const RECAP_PICKS = 3

const textLength = ({ paragraphs, items = [] }: JournalEntry) =>
  [...paragraphs, ...items.flatMap((item) => item.paragraphs)].join('').length

/**
 * What a chapter's end offers from the journal: how many entries the reader found in `chapters`,
 * and up to three they haven't opened. Entries a card features come first, then those with a
 * picture, then the longest. The finale passes every chapter, to look back over the whole journey.
 */
export function journalRecap({ chapters, entries, index, collected, unread }: {
  chapters: Chapter[]
  entries: JournalEntry[]
  index: Pick<JournalIndex, 'firstSeen'>
  collected: ReadonlySet<string>
  unread: ReadonlySet<string>
}) {
  const ids = new Set(chapters.map(({ id }) => id))
  const featured = new Set(chapters.flatMap(({ steps }) => steps.flatMap(({ feature }) => feature ? [feature.entry] : [])))
  // A card can feature an entry found in an earlier chapter; it belongs to that chapter's count.
  const found = entries.filter(({ id }) => collected.has(id) && ids.has(index.firstSeen.get(id)?.chapter ?? -1))
  const picks = found.filter(({ id }) => unread.has(id)).sort((a, b) =>
    Number(featured.has(b.id)) - Number(featured.has(a.id))
    || Number(!!b.figure) - Number(!!a.figure)
    || textLength(b) - textLength(a)).slice(0, RECAP_PICKS)
  return { found: found.length, picks }
}
