import type { ComponentType } from 'react'
import type { JournalEntry, SectionId } from './model'
import { MoneyConverter } from './money/CurrencyConverter'

export interface JournalSection {
  id: SectionId
  /** Ribbon text. */
  label: string
  /** The ribbon's label on phones, where all seven ribbons share the width: one short word. */
  short: string
  /** The ribbon's icon on phones: 24×24 stroke-only path data, drawn like the badges. */
  icon: string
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
    short: 'Notes',
    icon: 'M3 6.5c3-1.5 6-1.5 9 0v12c-3-1.5-6-1.5-9 0ZM21 6.5c-3-1.5-6-1.5-9 0v12c3-1.5 6-1.5 9 0Z',
    title: 'Field Notes',
    intro: [
      'Background the letter takes for granted: the places, people, food, money and events Fritz mentions, explained with period sources.',
      'Notes are listed in the order they come up on the journey. Each one is also linked from the card where it first appears.',
    ],
    layout: 'contents',
  },
  {
    id: 'transport',
    label: 'Getting There',
    short: 'Travel',
    icon: 'M3 16v-3.5l2.5-4.5h8l3.5 4.5h3.5V16ZM9.5 8v4.5M4 12.5h13M5.5 16.5a2 2 0 1 0 4 0 2 2 0 1 0-4 0M14.5 16.5a2 2 0 1 0 4 0 2 2 0 1 0-4 0',
    title: 'Getting There',
    intro: [
      'Everything that carried Fritz and Strauss from Tehran to New York: a hired car, crowded buses, a Chevrolet and a Ford truck in the snow, horse sleds and the horses that pulled them, slow trains and the Orient Express, a Bosphorus ferry, the Adriatic motorship they missed and the one they caught, and the Conte di Savoia.',
    ],
    layout: 'icons',
  },
  {
    id: 'food',
    label: 'Food & Drink',
    short: 'Food',
    icon: 'M7.5 6.5h9c0 2-1.7 3-1.7 4.3 0 1.2 2.2 2.2 2.2 4.6a2.6 2.6 0 0 1-2.6 2.6H9.6A2.6 2.6 0 0 1 7 15.4c0-2.4 2.2-3.4 2.2-4.6 0-1.3-1.7-2.3-1.7-4.3ZM8.2 14h7.6M3.5 20.5h17M10.5 4.5c-.6-.8.6-1.6 0-2.4M13.5 4.5c-.6-.8.6-1.6 0-2.4',
    title: 'Food & Drink',
    intro: [
      'What Fritz and Strauss ate and drank on the way, from borscht in Qazvin to the liner’s menus: hotel suppers, village teahouses, a calf’s head in a snowbound hut and, more than once, nothing at all.',
      'Food words in the story are marked with their badge, and selecting one opens it here.',
    ],
    layout: 'icons',
  },
  {
    id: 'languages',
    label: 'Languages',
    short: 'Speech',
    icon: 'M4 5.5h16v10H10l-4 3.5v-3.5H4ZM8 9.5h8M8 12.5h5',
    title: 'Languages',
    intro: [
      'The languages Fritz and Strauss actually met on the road: the German of the letter itself, French with a pharmacist, a customs director and a policeman, an English-speaking man in a bazaar, Persian across Iran and into eastern Turkey, and the Turkish they began to learn in the snow.',
    ],
    layout: 'icons',
  },
  {
    id: 'money',
    label: 'Money',
    short: 'Money',
    icon: 'M18.5 12a6.5 6.5 0 1 1-13 0a6.5 6.5 0 1 1 13 0ZM15.5 12a3.5 3.5 0 1 1-7 0a3.5 3.5 0 1 1 7 0Z',
    title: 'Money',
    intro: [
      'Between Tehran and New York the letter moves through Iranian kran, shahi and toman, Turkish lira, Greek drachmas and U.S. dollars.',
      'The converter below uses official 1939–40 exchange rates; what travelers actually got at a cash exchange is not known.',
    ],
    layout: 'icons',
    widget: MoneyConverter,
  },
  {
    id: 'games',
    label: 'Games',
    short: 'Games',
    icon: 'M6 3.5h12v17H6ZM12 7.5c-2.2 2.2-3.8 3.3-3.8 5a2 2 0 0 0 3.4 1.4L11 16.5h2l-.6-2.6a2 2 0 0 0 3.4-1.4c0-1.7-1.6-2.8-3.8-5Z',
    title: 'Games',
    intro: [
      'How Fritz and Strauss passed the waiting: Sixty-Six in a freezing inn, cards and backgammon while the road stayed closed, poker with officers on a night train and, at last, on the liner, the Skat they had been waiting for.',
    ],
    layout: 'icons',
  },
  {
    id: 'stamps',
    label: 'Passport',
    short: 'Passport',
    icon: 'M12 3.5a8.5 8.5 0 1 0 0 17a8.5 8.5 0 1 0 0-17ZM12 7a5 5 0 1 0 0 10a5 5 0 1 0 0-10ZM9.5 12h5',
    title: 'Passport',
    intro: [
      'One stamp for each frontier on the way from Tehran to New York: leaving Iran at Bazargan, into Turkey at Gürbulak and out of it at Istanbul, into Greece at Pythion and out at Piraeus, into Italy at Brindisi, the British control at Gibraltar and the arrival in New York. Gibraltar was a wartime control stop, not another country crossing.',
    ],
    layout: 'stamps',
  },
]

export function getSection(id: SectionId) {
  return sections.find((section) => section.id === id) ?? sections[0]
}
