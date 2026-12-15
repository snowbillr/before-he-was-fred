import type { JournalEntry } from '../../model'
// TODO(image): download https://upload.wikimedia.org/wikipedia/commons/f/f7/Honey_comb.jpg
// resize it to ~1280px wide, save it as ./honeycomb.webp, then uncomment this import and the figure below.
// import honeycomb from './honeycomb.webp'

export default {
  id: 'honey',
  section: 'food',
  title: 'Honey',
  icon: { paths: 'M6.5 10h11v6.5a4 4 0 0 1-4 4h-3a4 4 0 0 1-4-4ZM5.5 10h13M7.5 6.5h9l-.8 3.5H8.3ZM9 10v2.5a1 1 0 0 0 2 0V10' },
  paragraphs: [
    'Over the Tahir pass at last, they reached the village of Tahir, where road workers brought them tea, flatbread and honey, “on which we feasted.”[[p10-s30]] Afterward they had to write their names in a guestbook, and were even seen off on their way.[[p10-s31]]',
  ],
  // figure: {
  //   src: honeycomb, alt: 'A slab of golden honeycomb',
  //   caption: 'Honeycomb, photographed by a Turkish Wikipedia contributor. Modern photograph, resized; not the road workers’ honey at Tahir.',
  //   creator: 'Merdal', source: 'https://commons.wikimedia.org/wiki/File:Honey_comb.jpg',
  //   license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/', modern: true,
  // },
} satisfies JournalEntry
