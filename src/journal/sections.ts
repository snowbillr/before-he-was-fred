import type { SectionId } from './model'

export interface JournalSection {
  id: SectionId
  /** Ribbon text. */
  label: string
  /** Heading on the section's intro page. */
  title: string
  intro: string[]
  /** How the right-hand page lists the section's entries: a contents list, or a grid of badges or stamps. */
  layout: 'contents' | 'icons' | 'stamps'
}

/** Badge and stamp grids hold at most this many slots a page; longer sections turn pages. */
export const SLOTS_PER_PAGE = 20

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
  {
    id: 'food',
    label: 'Food & Drink',
    title: 'Food & Drink',
    intro: [
      'What Fritz and Strauss ate and drank on the way, from borscht in Qazvin to the liner’s menus: hotel suppers, village teahouses, a calf’s head in a snowbound hut and, more than once, nothing at all.',
      'Each badge is added when you reach the card where it first comes up; until then its slot shows only a silhouette and the chapter. Food words in the story are marked with their badge, and selecting one opens it here.',
    ],
    layout: 'icons',
  },
]

export function getSection(id: SectionId) {
  return sections.find((section) => section.id === id) ?? sections[0]
}
