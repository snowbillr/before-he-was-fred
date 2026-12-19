import type { JournalEntry } from '../../model'
import borscht from './borscht.webp'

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
    src: borscht, alt: 'A bowl of red borscht with shredded cabbage and a spoonful of sour cream',
    caption: 'A bowl of borscht, the beet-and-cabbage soup of Russian and Ukrainian cooking, with sour cream. Modern photograph, resized.',
    creator: 'Loyna', source: 'https://commons.wikimedia.org/wiki/File:Borscht_(%D0%91%D0%BE%D1%80%D1%89).jpg',
    license: 'CC BY-SA 2.5', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.5/', modern: true,
  },
} satisfies JournalEntry
