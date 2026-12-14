import type { Chapter } from '../story/model'
import type { JournalEntry, SectionId } from './model'

export interface JournalSlot {
  entry: JournalEntry
  /** Where the entry is first referenced, or undefined when nothing references it yet. */
  firstSeen?: { chapter: number; step: string }
}

/** Every journal entry, journey-wide first, then each chapter's own, in chapter order. */
export function mergeJournalEntries(journeyEntries: JournalEntry[], chapters: Chapter[]) {
  return [...journeyEntries, ...[...chapters].sort((a, b) => a.id - b.id).flatMap((chapter) => chapter.journalEntries ?? [])]
}

/** Entries in journey order: the order of each id's first `journalRefs` mention across the chapters. */
export function journalOrder(chapters: Chapter[], entries: JournalEntry[], section?: SectionId): JournalSlot[] {
  const byId = new Map(entries.map((entry) => [entry.id, entry]))
  const slots = new Map<string, JournalSlot>()
  for (const chapter of [...chapters].sort((a, b) => a.id - b.id)) {
    for (const step of chapter.steps) {
      for (const id of step.journalRefs ?? []) {
        const entry = byId.get(id)
        if (entry && !slots.has(id)) slots.set(id, { entry, firstSeen: { chapter: chapter.id, step: step.id } })
      }
    }
  }
  for (const entry of entries) if (!slots.has(entry.id)) slots.set(entry.id, { entry })
  const ordered = [...slots.values()]
  return section ? ordered.filter(({ entry }) => entry.section === section) : ordered
}

/** The entries a step points at, in the order it lists them; unknown ids are skipped. */
export function stepJournalEntries(step: { journalRefs?: string[] }, entries: JournalEntry[]) {
  return (step.journalRefs ?? []).flatMap((id) => entries.filter((entry) => entry.id === id).slice(0, 1))
}
