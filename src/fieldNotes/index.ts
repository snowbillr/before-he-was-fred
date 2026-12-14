import type { FieldNoteEntry } from '../story/model'

const entries = import.meta.glob<FieldNoteEntry>('./*/note.ts', { eager: true, import: 'default' })

/** Journey-wide Field Notes, referenced from any chapter as `{ shared: id }`. */
export const sharedFieldNotes = Object.values(entries)
