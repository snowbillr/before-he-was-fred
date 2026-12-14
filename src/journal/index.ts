import { chapters } from '../chapters'
import type { JournalEntry } from './model'
import { buildJournalIndex, mergeJournalEntries } from './order'

const modules = import.meta.glob<JournalEntry>('./entries/*/entry.ts', { eager: true, import: 'default' })

/** Journey-wide entries; the folder name is the id. */
export const journeyEntries = Object.values(modules)

/** Journey-wide and chapter-local entries together. IDs are unique across both. */
export const journalEntries = mergeJournalEntries(journeyEntries, chapters)

/** Where each entry is first seen, which step collects it, and each section's slot order. */
export const journalIndex = buildJournalIndex(chapters, journalEntries)
