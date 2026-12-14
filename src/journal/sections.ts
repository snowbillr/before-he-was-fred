import type { ComponentType } from 'react'
import type { JournalEntry, SectionId } from './model'
import { MoneyConverter } from './money/CurrencyConverter'

export interface JournalSection {
  id: SectionId
  /** Ribbon text. */
  label: string
  /** Heading on the section's intro page. */
  title: string
  intro: string[]
  /** How the right-hand page lists the section's entries: a contents list, or a grid of badges or stamps. */
  layout: 'contents' | 'icons' | 'stamps'
  /**
   * Always on the section's left page, below the intro or the open entry (Money's converter). It is
   * remounted for each entry, so it can start from that entry's settings.
   */
  widget?: ComponentType<{ entry?: JournalEntry }>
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
  {
    id: 'languages',
    label: 'Languages',
    title: 'Languages',
    intro: [
      'The letter is in German, but on the road Fritz and Strauss got by with whatever worked: French with a pharmacist and a customs director, a villager’s Persian, their driver as interpreter, Turkish numbers, a word list, their hands, and pointing at pots.',
      'Most of these badges are phrases and moments rather than whole languages. Each is added when you reach the card where it first comes up; until then its slot shows only a silhouette and the chapter.',
    ],
    layout: 'icons',
  },
  {
    id: 'money',
    label: 'Money',
    title: 'Money',
    intro: [
      'Between Tehran and New York the letter moves through Iranian kran, shahi and toman, Turkish lira, Greek drachmas and U.S. dollars. Each badge is added when you reach the card where it first comes up.',
      'The converter below is always here. Opening a currency badge sets it to that currency, and the border swap sets it to the 14 toman Fritz traded at Bazargan. It uses official 1939–40 exchange rates; what travelers actually got at a cash exchange is not known.',
    ],
    layout: 'icons',
    widget: MoneyConverter,
  },
  {
    id: 'kit',
    label: 'Kit & Pastimes',
    title: 'Kit & Pastimes',
    intro: [
      'What the travelers carried, wore, lost and passed the time with: mountain boots and galoshes, Strauss’s pocketknife, a photo album that closed a customs search, cards in a freezing inn and Skat on the liner.',
      'Each badge is added when you reach the card where it first comes up; until then its slot shows only a silhouette and the chapter.',
    ],
    layout: 'icons',
  },
]

export function getSection(id: SectionId) {
  return sections.find((section) => section.id === id) ?? sections[0]
}
