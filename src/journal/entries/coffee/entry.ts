import type { JournalEntry } from '../../model'
import ataturkCoffee from './ataturk-coffee-1930.webp'

export default {
  id: 'coffee',
  section: 'food',
  title: 'Coffee',
  icon: { paths: 'M5.5 8 7 10l-.8 7.6A2.2 2.2 0 0 0 8.4 20h3.2a2.2 2.2 0 0 0 2.2-2.4L13 10l1.5-2ZM13.5 11l7-3M8.5 5.5c-.7-.9.7-1.8 0-2.7M11 5.5c-.7-.9.7-1.8 0-2.7' },
  paragraphs: [
    'Back at the Türkali gendarmerie after the failed crossing of the Tahir Mountains, they had their ice crusts scraped off and undressed completely.[[p09-s10]][[p09-s11]] The gendarmes “made coffee and tea, and brought bread.”[[p09-s14]]',
    'Coffee turns up again aboard the Egitto out of Piraeus. The food was not up to the “luxury steamer,” and they were so starved that they ordered coffee with buttered {{rolls|rolls}}.[[p20-s07]][[p20-s08]]',
  ],
  figure: {
    src: ataturkCoffee, alt: 'Atatürk, in a dark suit and hat, sips from a small coffee cup beside a small white table',
    caption: 'Mustafa Kemal Atatürk drinking Turkish coffee on June 2, 1930. A photograph of how Turkish coffee was served in the period, not of the gendarmes’ coffee or the Egitto’s.',
    creator: 'Unknown photographer', source: 'https://commons.wikimedia.org/wiki/File:Atat%C3%BCrk_drinking_Turkish_coffee,_1930.jpg',
    license: 'PD-Turkey', licenseUrl: 'https://commons.wikimedia.org/wiki/Template:PD-Turkey',
  },
} satisfies JournalEntry
