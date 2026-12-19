import type { JournalEntry } from '../../model'
// TODO(image): download https://upload.wikimedia.org/wikipedia/commons/3/36/Roasted_Peanuts_with_shell.jpg
// resize it to ~1280px wide, save it as ./roasted-peanuts.webp, then uncomment this import and the figure below.
// import roastedPeanuts from './roasted-peanuts.webp'

export default {
  id: 'peanuts',
  section: 'food',
  title: 'Peanuts',
  icon: { paths: 'M12 3c2.5 0 4 2 4 4.2 0 1.6-1 2.3-1 3.8s1 2.2 1 3.8c0 2.2-1.5 4.2-4 4.2s-4-2-4-4.2c0-1.6 1-2.3 1-3.8s-1-2.2-1-3.8C8 5 9.5 3 12 3ZM10.5 6.5h3M10.5 15.5h3M10.8 18h2.4' },
  paragraphs: [
    'Peanuts were among the provisions bought at Çetinkaya, the first chance to buy food since Erzurum.[[p14-s25]]',
  ],
  // figure: {
  //   src: roastedPeanuts, alt: 'A pile of roasted peanuts in their shells',
  //   caption: 'Peanuts in the shell. Peanuts were among the provisions bought at Çetinkaya. Modern photograph, resized.',
  //   creator: 'Sanjay Acharya', source: 'https://commons.wikimedia.org/wiki/File:Roasted_Peanuts_with_shell.jpg',
  //   license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', modern: true,
  // },
} satisfies JournalEntry
