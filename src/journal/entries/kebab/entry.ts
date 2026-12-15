import type { JournalEntry } from '../../model'
import koobideh from './koobideh-bonab.webp'

export default {
  id: 'kebab',
  section: 'food',
  title: 'Kebab',
  subtitle: '“Kabab”',
  icon: { paths: 'M3.5 20.5 20.5 3.5M5.4 15.5 8 12.9l2.6 2.6L8 18.1ZM9.4 11.5 12 8.9l2.6 2.6L12 14.1ZM13.4 7.5 16 4.9l2.6 2.6L16 10.1Z' },
  paragraphs: [
    'In Khoy on December 22, after a morning in the bazaar, lunch was “good kebab” with {{doogh|doogh}} to drink.[[p03-s10]] Fritz typed it “Kabab.”[[p03-s10]]',
  ],
  figure: {
    src: koobideh, alt: 'A long grilled minced-meat kebab on a plate with grilled tomatoes, a green pepper, onion and a lime half',
    caption: 'Kabab koobideh, minced-meat kebab, in the style of Bonab, a town near Tabriz in Iranian Azerbaijan. Modern photograph, resized. Fritz doesn’t say which kebab he ate in Khoy.',
    creator: 'Vathlu', source: 'https://commons.wikimedia.org/wiki/File:Iranian_Kabab_Koobideh_(Bonab_style).jpg',
    license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/', modern: true,
  },
} satisfies JournalEntry
