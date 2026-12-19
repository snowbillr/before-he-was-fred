import type { JournalEntry } from '../../model'
import lavashMaking from './lavash-making-1906.webp'

export default {
  id: 'lavash',
  section: 'food',
  title: 'Lavash',
  subtitle: '“hand towels”',
  icon: { paths: 'M3 7.5c3-1.5 6 1.5 9 0s6 1.5 9 0v9c-3 1.5-6-1.5-9 0s-6-1.5-9 0ZM12 7.5v9M6.5 11h.01M8.5 13.5h.01M15.5 10.5h.01M17.5 13h.01' },
  paragraphs: [
    'The “hand towels” Fritz ate with sheep’s cheese between Tabriz and Khoy may have been lavash, a thin flatbread. He doesn’t give the bread’s name.[[p02-s36]][[p02-s37]]',
    'His nickname stuck. The bread at supper near Maku was “hand towels of lesser quality,” and Abdil’s lunch in Bazargan came with “hand towel” beside the pilaf.[[p03-s16]][[p04-s26]] In Turkey there was flatbread with tea and honey from the road workers at Tahir, and dry flatbread wolfed down in a village teahouse on the way to Hasankale.[[p10-s30]][[p11-s04]]',
  ],
  figure: {
    src: lavashMaking, alt: 'Men and women sitting on the floor rolling out dough and stacking thin flatbreads beside a round tandoor oven set into the ground',
    caption: 'Making lavash, photographed in 1906: bakers roll out the thin dough and bake the sheets in a tandoor. Bread of this kind is what Fritz may have meant by “hand towels.”',
    creator: 'Unknown photographer', source: 'https://commons.wikimedia.org/wiki/File:The_making_of_lavash_1906.jpg',
    license: 'Rights status unknown', licenseUrl: 'https://commons.wikimedia.org/wiki/File:The_making_of_lavash_1906.jpg',
  },
} satisfies JournalEntry
