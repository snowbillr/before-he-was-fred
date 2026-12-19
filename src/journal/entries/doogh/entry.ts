import type { JournalEntry } from '../../model'
import doogh from './doogh.webp'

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
    src: doogh, alt: 'A serving of the yogurt drink doogh',
    caption: 'Doogh, the yogurt drink Fritz had with his kebab in Khoy, served at an Iranian Azeri restaurant in Ankara. Modern photograph, resized.',
    creator: 'E4024', source: 'https://commons.wikimedia.org/wiki/File:Doogh_in_Ankara.jpg',
    license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', modern: true,
  },
} satisfies JournalEntry
