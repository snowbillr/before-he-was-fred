import { chapters } from '../chapters'
import type { Step } from '../story/model'
import type { JournalEntry } from './model'
import { buildJournalIndex, mergeJournalEntries, stepJournalEntries, stepKey } from './order'

const modules = import.meta.glob<JournalEntry>('./entries/*/entry.ts', { eager: true, import: 'default' })

/** Journey-wide entries; the folder name is the id. */
export const journeyEntries = Object.values(modules)

/** Journey-wide and chapter-local entries together. IDs are unique across both. */
export const journalEntries = mergeJournalEntries(journeyEntries, chapters)

/** Where each entry is first seen, which step collects it, and each section's slot order. */
export const journalIndex = buildJournalIndex(chapters, journalEntries)

const byId = new Map(journalEntries.map((entry) => [entry.id, entry]))
export const getEntry = (id: string) => byId.get(id)

/** What a story card shows of the journal: its Field Note buttons, its banner's stamp and the stamps it collects. */
export function cardJournal(chapter: number, step: Step) {
  return {
    journalEntries: stepJournalEntries(step, journalEntries),
    stamp: step.borderEvent?.stamp ? getEntry(step.borderEvent.stamp) : undefined,
    collectedStamps: (journalIndex.collectsAt.get(stepKey(chapter, step.id)) ?? []).flatMap((id) => {
      const entry = getEntry(id)
      return entry?.section === 'stamps' && entry.stamp ? [entry] : []
    }),
  }
}
