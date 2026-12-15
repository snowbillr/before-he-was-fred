import type { JournalEntry } from '../../model'
// TODO(image): download https://upload.wikimedia.org/wikipedia/commons/9/9f/Medovik.jpg
// resize it to ~1280px wide, save it as ./medovik.webp, then uncomment this import and the figure below.
// import medovik from './medovik.webp'

export default {
  id: 'cake',
  section: 'food',
  title: 'Cake',
  icon: { paths: 'M3 11.5 17.5 5l3.5 3v11.5H3ZM3 11.5h18M3 15.5h18M16.5 4a1.3 1.3 0 1 0 0-.01' },
  paragraphs: [
    'The cake came with the cocoa in a small Erzurum café, loud with radio music. It was, Fritz wrote, “as in the small Russian confectionery of blessed memory.”[[p11-s38]]',
  ],
  // figure: {
  //   src: medovik, alt: 'A slice of layered honey cake',
  //   caption: 'A slice of medovik, a layered honey cake common in Russian confectioneries. Modern photograph, resized. Fritz doesn’t say what cake the Erzurum café served, only that it reminded him of “the small Russian confectionery of blessed memory.”',
  //   creator: 'Edinburgh blog', source: 'https://commons.wikimedia.org/wiki/File:Medovik.jpg',
  //   license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/', modern: true,
  // },
} satisfies JournalEntry
