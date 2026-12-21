import type { JournalEntry } from '../../model'
import menu from './conte-di-savoia-menu-1935.webp'

export default {
  id: 'liners-menus',
  section: 'food',
  title: 'The liner’s menus',
  icon: { paths: 'M3 5l9 2 9-2v14l-9 2-9-2ZM12 7v14M5.5 9.5l4 .8M5.5 12.5l4 .8M5.5 15.5l4 .8M14.5 10.3l4-.8M14.5 13.3l4-.8M14.5 16.3l4-.8' },
  paragraphs: [
    'On the Atlantic Fritz spent most of the crossing in the cabin, “right on the edge of seasickness.”[[p20-s35]] On the day before they reached New York he was back on his feet and “tried to make up for lost time by eating my way up and down the menus.”[[p20-s36]]',
  ],
  figure: {
    src: menu, alt: 'An open printed menu in Italian and English: Colazione on the left page and Luncheon on the right, from antipasto and soups to cheeses, fruit, wine and coffee, dated September 18, 1935, Tourist Class',
    caption: 'A Tourist Class luncheon menu, in Italian and English, for September 18, 1935. It was offered for sale as a Conte di Savoia menu, but the ship’s name does not appear on these pages.',
    creator: 'Unknown printer (menu, 1935); photograph from an eBay listing', source: 'https://www.ebay.com/itm/364131793997',
    license: 'Rights status unknown', licenseUrl: 'https://www.ebay.com/itm/364131793997',
    diagram: true,
  },
} satisfies JournalEntry
