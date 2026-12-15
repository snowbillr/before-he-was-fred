import type { JournalEntry } from '../../model'
import driedFigs from './dried-figs.webp'

export default {
  id: 'figs',
  section: 'food',
  title: 'Figs',
  icon: { paths: 'M12 4.5c0 1.2.8 2 2 2.8 3 2 5 4.5 5 7.7a7 7 0 0 1-14 0c0-3.2 2-5.7 5-7.7 1.2-.8 2-1.6 2-2.8ZM12 4.5V2.5M12 10.5c-2 1.5-3.5 3.3-3.5 4.8a3.5 3.5 0 0 0 7 0c0-1.5-1.5-3.3-3.5-4.8ZM11 14.5h.01M13 14.5h.01M12 16.5h.01' },
  paragraphs: [
    'Figs rounded out the shopping at Çetinkaya, after bread, smoked meat, biscuits and peanuts.[[p14-s25]]',
  ],
  figure: {
    src: driedFigs, alt: 'A tray of halved dried figs, green and purple skins around red, seedy centers',
    caption: 'Dried figs. Modern photograph, resized; it shows the fruit in general, not the figs bought at Çetinkaya.',
    creator: 'Wyatt Tyrone Smith', source: 'https://commons.wikimedia.org/wiki/File:Dried_figs.jpg',
    license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', modern: true,
  },
} satisfies JournalEntry
