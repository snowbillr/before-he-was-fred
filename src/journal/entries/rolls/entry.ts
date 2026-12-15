import type { JournalEntry } from '../../model'
import egitto from './egitto.jpg'

export default {
  id: 'rolls',
  section: 'food',
  title: 'Rolls',
  icon: { paths: 'M3 14c0-4 4-7 9-7s9 3 9 7-4 4.5-9 4.5S3 18 3 14ZM8 9.5l1.4 3M12 8.5v3.6M16 9.5l-1.4 3' },
  paragraphs: [
    'The Egitto, which carried them from Piraeus toward Brindisi, was “a 3500-ton luxury steamer,” Fritz wrote, “but the food was not up to it.”[[p20-s07]] They were so starved that they immediately ordered {{coffee|coffee}} with buttered rolls.[[p20-s08]]',
  ],
  figure: {
    src: egitto, alt: 'Side view of the passenger ship Egitto',
    caption: 'Egitto on a postcard, dated between 1928 and 1940 by the file record. Aboard her out of Piraeus, Fritz and Strauss ordered coffee with buttered rolls.',
    creator: 'Unknown photographer; Navi e Armatori, image 10401', source: 'https://it.wikipedia.org/wiki/File:MN_Egitto1.jpg',
    license: 'PD-Italia', licenseUrl: 'https://it.wikipedia.org/wiki/Template:PD-Italia',
  },
} satisfies JournalEntry
