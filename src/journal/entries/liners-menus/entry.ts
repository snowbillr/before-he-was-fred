import type { JournalEntry } from '../../model'
import conteDiSavoia from './conte-di-savoia.jpg'

export default {
  id: 'liners-menus',
  section: 'food',
  title: 'The liner’s menus',
  icon: { paths: 'M3 5l9 2 9-2v14l-9 2-9-2ZM12 7v14M5.5 9.5l4 .8M5.5 12.5l4 .8M5.5 15.5l4 .8M14.5 10.3l4-.8M14.5 13.3l4-.8M14.5 16.3l4-.8' },
  paragraphs: [
    'On the Atlantic Fritz spent most of the crossing in the cabin, “right on the edge of seasickness.”[[p20-s35]] On the day before they reached New York he was back on his feet and “tried to make up for lost time by eating my way up and down the menus.”[[p20-s36]]',
  ],
  figure: {
    src: conteDiSavoia, alt: 'Broadside view of the Italian ocean liner Conte di Savoia moored in port, with her two striped funnels against hillside buildings',
    caption: 'The Conte di Savoia in an undated 1932–1940 archival photograph. No menu from Fritz’s crossing is known to survive.',
    creator: 'Unknown photographer / John Oxley Library, State Library of Queensland', source: 'https://commons.wikimedia.org/wiki/File:StateLibQld_1_125659_Conte_di_Savoia_(ship).jpg',
    license: 'Public domain', licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
  },
} satisfies JournalEntry
