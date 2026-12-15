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
    id: 'transport',
    label: 'Getting There',
    title: 'Getting There',
    intro: [
      'Everything that carried Fritz and Strauss from Tehran to New York: a hired car, crowded buses, a Chevrolet and a Ford truck in the snow, horse sleds and the horses that pulled them, slow trains and the Orient Express, a Bosphorus ferry, the Adriatic motorship they missed and the one they caught, and the Conte di Savoia.',
      'Each badge is added when you reach the card where it first comes up; until then its slot shows only a silhouette and the chapter.',
    ],
    layout: 'icons',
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
      'The languages Fritz and Strauss actually met on the road: the German of the letter itself, French with a pharmacist, a customs director and a policeman, an English-speaking man in a bazaar, Persian across Iran and into eastern Turkey, and the Turkish they began to learn in the snow.',
      'Each badge is added when you reach the card where that language first comes up; until then its slot shows only a silhouette and the chapter.',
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
    id: 'games',
    label: 'Games',
    title: 'Games',
    intro: [
      'How Fritz and Strauss passed the waiting: Sixty-Six in a freezing inn, cards and backgammon while the road stayed closed, poker with officers on a night train and, at last, on the liner, the Skat they had been waiting for.',
      'Each badge is added when you reach the card where that game first comes up; until then its slot shows only a silhouette and the chapter.',
    ],
    layout: 'icons',
  },
  {
    id: 'stamps',
    label: 'Passport',
    title: 'Passport',
    intro: [
      'One stamp for each frontier on the way from Tehran to New York: leaving Iran at Bazargan, into Turkey at Gürbulak and out of it at Istanbul, into Greece at Pythion and out at Piraeus, into Italy at Brindisi, the British control at Gibraltar and the arrival in New York. Gibraltar was a wartime control stop, not another country crossing.',
      'These stamps are illustrations, not reproductions of anything in Fritz’s passport. The letter never describes a border stamp. The one place it says a border post wrote something into their passports is Gürbulak, where Turkish customs entered their money, silver and collection because there were no seals.',
    ],
    layout: 'stamps',
  },
]

export function getSection(id: SectionId) {
  return sections.find((section) => section.id === id) ?? sections[0]
}
