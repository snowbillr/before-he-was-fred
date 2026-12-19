import type { JournalEntry } from '../../model'
import samovar from './samovar.webp'

export default {
  id: 'samovar',
  section: 'food',
  title: 'Samovar',
  icon: { paths: 'M8 8h8l.8 2.5c.9 2.3.9 4.7 0 7H7.2c-.9-2.3-.9-4.7 0-7ZM10 8V6h4v2M10.8 6a1.2 1.2 0 0 1 2.4 0M9 17.5 8 20.5h8l-1-3M16.8 13.5h2.7v1.8M7.2 10.5H5.5v3.5h1.7' },
  paragraphs: [
    'In Iran, the samovar supplies hot water for brewing and diluting strong tea, often served in small glasses.',
    'Fritz noticed one in Abdil’s two-room mud house in Bazargan: with a mat and a few cushions, it was the only furnishing.[[p04-s23]][[p04-s25]] He describes the lunch they ate there, but doesn’t say tea was served.[[p04-s26]]',
  ],
  figure: {
    src: samovar, alt: 'A large copper-colored samovar with a painted teapot on top',
    caption: 'A samovar like the one in Abdil’s hut at Bazargan. Modern example from Borujerd, Iran, resized.',
    creator: 'Asadi s', source: 'https://commons.wikimedia.org/wiki/File:Samovar_in_Borujerd_Iran.jpg',
    license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', modern: true,
  },
} satisfies JournalEntry
