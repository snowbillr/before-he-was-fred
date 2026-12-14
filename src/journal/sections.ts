import type { SectionId } from './model'

export interface JournalSection {
  id: SectionId
  /** Ribbon text. */
  label: string
  /** Heading on the section's intro page. */
  title: string
  intro: string[]
  /** How the right-hand page lists the section's entries. */
  layout: 'contents' | 'icons' | 'stamps'
}

/** The journal's ribbons, in order. Later sections add rows here; nothing else hard-codes them. */
export const sections: JournalSection[] = [
  {
    id: 'notes',
    label: 'Field Notes',
    title: 'Field Notes',
    intro: [
      'Background the letter takes for granted: the places, people, food, money and events Fritz mentions, explained with period sources.',
      'Notes are listed in the order they come up on the journey. Each one is also linked from the card where it first appears.',
    ],
    layout: 'contents',
  },
]

export function getSection(id: SectionId) {
  return sections.find((section) => section.id === id) ?? sections[0]
}
