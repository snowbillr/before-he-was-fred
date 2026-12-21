import type { JournalEntry } from '../../model'
import cezve from './turkish-coffee-cezve.webp'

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
    src: cezve, alt: 'Foamy Turkish coffee being poured from a hammered copper cezve into a small flowered porcelain cup on a saucer',
    caption: 'Turkish coffee poured from a copper cezve, the small long-handled pot it is brewed in, into the cup it is drunk from. Modern photograph, cropped.',
    creator: 'Müslüm Bayburs', source: 'https://commons.wikimedia.org/wiki/File:T%C3%BCrk_Kahvesi_-_Bakir_Cezve.jpg',
    license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/', modern: true,
  },
} satisfies JournalEntry
