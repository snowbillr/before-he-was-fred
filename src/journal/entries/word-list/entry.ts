import type { JournalEntry } from '../../model'
import turkishAlphabet from './turkish-alphabet.webp'

export default {
  id: 'word-list',
  section: 'languages',
  title: 'Fritz’s word list',
  icon: { paths: 'M6 2.5h11a1.5 1.5 0 0 1 1.5 1.5v16a1.5 1.5 0 0 1-1.5 1.5H6ZM9 7h6.5M9 10.5h6.5M9 14h4.5M4.5 6h3M4.5 10h3M4.5 14h3M4.5 18h3' },
  paragraphs: [
    'After the numbers, Fritz made a list of the most important words, the ones they needed constantly, and then began his letter.[[p06-s36]] He doesn’t give the list.',
    'Turkish had been written in a Latin-based alphabet only since 1928, when it replaced the Arabic script.',
  ],
  figure: {
    src: turkishAlphabet, alt: 'Mustafa Kemal Atatürk beside an outdoor chalkboard, with spectators watching',
    caption: 'Mustafa Kemal Atatürk presenting the new Turkish alphabet in Kayseri, September 20, 1928. Resized.',
    creator: 'Presidency of the Republic of Turkey', source: 'https://commons.wikimedia.org/wiki/File:Ataturk-September_20,_1928.jpg',
    license: 'PD-Turkey', licenseUrl: 'https://commons.wikimedia.org/wiki/Template:PD-Turkey',
  },
} satisfies JournalEntry
