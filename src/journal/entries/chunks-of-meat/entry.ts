import type { JournalEntry } from '../../model'
import kavurmaEggs from './kavurma-eggs.webp'

export default {
  id: 'chunks-of-meat',
  section: 'food',
  title: 'Unappetizing chunks of meat',
  icon: { paths: 'M3 11h18l-1.8 6a2 2 0 0 1-1.9 1.5H6.7A2 2 0 0 1 4.8 17ZM6 11c0-1.6 1.1-2.6 2.5-2.6S11 9.4 11 11M10.5 11c0-2 1.3-3 3-3s3 1 3 3M15.5 11c.3-1.3 1.3-2 2.5-1.5' },
  paragraphs: [
    'Snowbound in the inn at Kızıldize, by the afternoon they could no longer stand the hunger.[[p05-s10]] They were brought, in a tin bowl, “a slop of unappetizing chunks of meat with even more unappetizing egg over it.”[[p05-s11]]',
    '“We pounced on it like wolves,” Fritz wrote, “even though the sight alone would normally have made us retch.”[[p05-s12]] It tasted only of salt; they left it after the first bites, and the other guests took care of it.[[p05-s13]]',
  ],
  figure: {
    src: kavurmaEggs, alt: 'Small pieces of fried meat with a fried egg on top, in a metal pan',
    caption: 'Kavurma, fried chunks of meat, with egg, served in a pan at an Ankara restaurant. Modern photograph, resized. Fritz doesn’t name his dish; this is a well-made Turkish meat-and-egg dish, not the inn’s.',
    creator: 'E4024', source: 'https://commons.wikimedia.org/wiki/File:Kavurma_and_eggs.jpg',
    license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', modern: true,
  },
} satisfies JournalEntry
