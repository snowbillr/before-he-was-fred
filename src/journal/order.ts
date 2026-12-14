import { mentionedIds } from '../story/model.ts'
import type { Chapter, Step } from '../story/model'
import type { JournalEntry, SectionId } from './model'

/** Every journal entry, journey-wide first, then each chapter's own, in chapter order. */
export function mergeJournalEntries(journeyEntries: JournalEntry[], chapters: Chapter[]) {
  return [...journeyEntries, ...[...chapters].sort((a, b) => a.id - b.id).flatMap((chapter) => chapter.journalEntries ?? [])]
}

/**
 * Every journal id a step points at, in reading order and without repeats: the border banner's
 * stamp (it sits above the text), inline `{{id|text}}` mentions in its paragraphs, then its
 * context note, then the card's `journalRefs`. This is the one place that knows where references
 * come from, so the index and collecting agree.
 */
export function stepReferences(step: Partial<Pick<Step, 'journalRefs' | 'paragraphs' | 'context' | 'borderEvent'>>): string[] {
  const text = [...(step.paragraphs ?? []), ...(step.context?.paragraphs ?? [])]
  const stamp = step.borderEvent?.stamp ? [step.borderEvent.stamp] : []
  return [...new Set([...stamp, ...text.flatMap(mentionedIds), ...(step.journalRefs ?? [])])]
}

export interface JournalIndex {
  /** Where each referenced entry first comes up on the journey. */
  firstSeen: Map<string, { chapter: number; step: string }>
  /** `${chapter}/${step}` → the ids first referenced at that step, which it collects. */
  collectsAt: Map<string, string[]>
  /** Each section's entries in order of first appearance; entries nothing references go last. */
  order: Map<SectionId, JournalEntry[]>
}

export const stepKey = (chapter: number, step: string) => `${chapter}/${step}`

/** Derived, not declared: walks the chapters in order and works out where each entry is found. */
export function buildJournalIndex(chapters: Chapter[], entries: JournalEntry[]): JournalIndex {
  const byId = new Map(entries.map((entry) => [entry.id, entry]))
  const firstSeen = new Map<string, { chapter: number; step: string }>()
  const collectsAt = new Map<string, string[]>()
  for (const chapter of [...chapters].sort((a, b) => a.id - b.id)) {
    for (const step of chapter.steps) {
      for (const id of stepReferences(step)) {
        if (!byId.has(id) || firstSeen.has(id)) continue
        firstSeen.set(id, { chapter: chapter.id, step: step.id })
        const key = stepKey(chapter.id, step.id)
        collectsAt.set(key, [...(collectsAt.get(key) ?? []), id])
      }
    }
  }
  const order = new Map<SectionId, JournalEntry[]>()
  const ranked = [...firstSeen.keys(), ...entries.map(({ id }) => id).filter((id) => !firstSeen.has(id))]
  for (const id of ranked) {
    const entry = byId.get(id)!
    order.set(entry.section, [...(order.get(entry.section) ?? []), entry])
  }
  return { firstSeen, collectsAt, order }
}

/** The entries a step points at, in the order it lists them; unknown ids are skipped. */
export function stepJournalEntries(step: { journalRefs?: string[] }, entries: JournalEntry[]) {
  return (step.journalRefs ?? []).flatMap((id) => entries.filter((entry) => entry.id === id).slice(0, 1))
}
