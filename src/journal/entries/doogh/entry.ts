import type { JournalEntry } from '../../model'
import ayranCups from './ayran-copper-cups.webp'

export default {
  id: 'doogh',
  section: 'food',
  title: 'Doogh',
  subtitle: '“Dukh”',
  icon: { paths: 'M6 4.5h12l-1.6 15a1.5 1.5 0 0 1-1.5 1.3H9.1a1.5 1.5 0 0 1-1.5-1.3ZM6.4 8.5h11.2M9.5 6.5h.01M12 6.3h.01M14.5 6.6h.01' },
  paragraphs: [
    'With the kebab at Khoy, Fritz drank “excellent” Dukh, as he typed it.[[p03-s10]] Doogh is a yogurt-and-water drink, often served with kebabs.',
  ],
  figure: {
    src: ayranCups, alt: 'Two hammered copper mugs on a wooden table, each filled with white yogurt drink and topped with a dome of froth',
    caption: 'Frothy ayran in copper mugs. Ayran is the Turkish name for the yogurt-and-water drink that Iranians call doogh, the drink Fritz had with his kebab in Khoy. Modern photograph, resized.',
    creator: 'bnhsu', source: 'https://commons.wikimedia.org/wiki/File:Some_ayran_in_copper_cups.jpg',
    license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/', modern: true,
  },
} satisfies JournalEntry
