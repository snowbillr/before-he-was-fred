import type { JournalEntry } from '../../model'
import grapeSeller from './grape-seller-1923.webp'

export default {
  id: 'grapes',
  section: 'food',
  title: 'Grapes',
  icon: { paths: 'M12 7V3.5M12 5c1.5-1.6 3.6-1.6 5 0-1.4 1.6-3.5 1.6-5 0M6 9a2 2 0 1 0 4 0 2 2 0 1 0-4 0M10 9a2 2 0 1 0 4 0 2 2 0 1 0-4 0M14 9a2 2 0 1 0 4 0 2 2 0 1 0-4 0M8 12.5a2 2 0 1 0 4 0 2 2 0 1 0-4 0M12 12.5a2 2 0 1 0 4 0 2 2 0 1 0-4 0M10 16a2 2 0 1 0 4 0 2 2 0 1 0-4 0' },
  paragraphs: [
    'Grapes ended Abdil’s lunch in Bazargan, after pilaf, roast chicken, potatoes and flatbread, all eaten squatting on a mat.[[p04-s26]]',
  ],
  figure: {
    src: grapeSeller, alt: 'A street seller with big wicker baskets on his back holds out a hanging scale to a man in a straw boater on a cobbled street',
    caption: 'A grape seller in Istanbul, photographed for the travel writer Frank G. Carpenter in 1923 (cropped from his album). A Turkish street vendor of the period, not Abdil’s grapes at Bazargan.',
    creator: 'Frank and Frances Carpenter Collection / Library of Congress', source: 'https://www.loc.gov/item/2011649912/',
    license: 'Public domain', licenseUrl: 'https://www.loc.gov/rr/print/195_copr.html',
  },
} satisfies JournalEntry
