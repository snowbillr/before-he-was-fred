import type { Chapter } from '../story/model'
import type { JournalEntry } from './model'
import type { JournalIndex } from './order'

const RECAP_PICKS = 3

const textLength = ({ paragraphs, items = [] }: JournalEntry) =>
  [...paragraphs, ...items.flatMap((item) => item.paragraphs)].join('').length

/**
 * What a chapter's end offers from the journal: how many entries the reader found in `chapters`,
 * and up to three they haven't opened. Entries a chapter features come first, with their hooks, then those with a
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
  const featured = new Map(chapters.flatMap(({ features = [] }) => features.map(({ entry, hook }) => [entry, hook] as const)))
  const found = entries.filter(({ id }) => collected.has(id) && ids.has(index.firstSeen.get(id)?.chapter ?? -1))
  const picks = found.filter(({ id }) => unread.has(id)).sort((a, b) =>
    Number(featured.has(b.id)) - Number(featured.has(a.id))
    || Number(!!b.figure) - Number(!!a.figure)
    || textLength(b) - textLength(a)).slice(0, RECAP_PICKS)
    .map((entry) => ({ entry, hook: featured.get(entry.id) }))
  return { found: found.length, picks }
}
