import type { JournalEntry } from '../../model'
import qazvinHotel from './qazvin-hotel.webp'

export default {
  id: 'borscht',
  section: 'food',
  title: 'Borscht',
  icon: { paths: 'M3 11h18a9 7 0 0 1-18 0ZM9 20.5h6M15 11a2.5 2.5 0 0 1 5 0M17.5 8.5l-.8-2.6M17.5 8.5l1.8-2.1M7 8c-.8-1.2.8-2 0-3.5M11 8c-.8-1.2.8-2 0-3.5' },
  paragraphs: [
    'On the first evening out of Tehran, at the Grand Hotel in Qazvin, Fritz ordered borscht and {{tea|tea}} so that he and Strauss could keep their sandwiches for later.[[p01-s23]][[p01-s24]]',
    'The hotel charged them 8 kran for what Fritz called “this meager snack,” which he put down to the prosperous impression they made.[[p01-s25]]',
  ],
  figure: {
    src: qazvinHotel, alt: 'A two-story hotel with arched openings and a columned porch, viewed above trees',
    caption: 'A hotel in Qazvin photographed between 1880 and 1896. The archive does not identify it as the Grand Hotel where Fritz ordered borscht.',
    creator: 'Antoin Sevruguin / Museum Rietberg', source: 'https://commons.wikimedia.org/wiki/File:Museum-Rietberg-Z%C3%BCrich-2023.00010.28.jpg',
    license: 'Public domain', licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
  },
} satisfies JournalEntry
