import { chapters } from '../chapters'
import type { Step } from '../story/model'
import type { JournalEntry } from './model'
import { buildJournalIndex, stepJournalEntries } from './order'

const modules = import.meta.glob<JournalEntry>('./entries/*/entry.ts', { eager: true, import: 'default' })

/** Every journal entry, one folder each; the folder name is the id. */
export const journalEntries = Object.values(modules)

/** Where each entry is first seen, which step collects it, and each section's slot order. */
export const journalIndex = buildJournalIndex(chapters, journalEntries)

const byId = new Map(journalEntries.map((entry) => [entry.id, entry]))
export const getEntry = (id: string) => byId.get(id)

/** What a story card shows of the journal: its Field Note buttons and its border slip's stamp. */
export function cardJournal(step: Step) {
  return {
    journalEntries: stepJournalEntries(step, journalEntries),
    stamp: step.borderEvent?.stamp ? getEntry(step.borderEvent.stamp) : undefined,
  }
}
