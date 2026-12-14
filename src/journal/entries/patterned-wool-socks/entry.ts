import type { JournalEntry } from '../../model'
import khoyBazaar from './khoy-bazaar.jpg'

export default {
  id: 'patterned-wool-socks',
  section: 'kit',
  title: 'Patterned wool socks',
  icon: { paths: 'M8 3h6v9.5l4.4 3.2a2.5 2.5 0 0 1-1.5 4.5h-5A4.7 4.7 0 0 1 8 15.5ZM8 6.5h6M8 9.5l1.5 1.2L11 9.5l1.5 1.2L14 9.5' },
  paragraphs: [
    'In Khoy’s bazaar Fritz and Strauss each paid three kran for a pair of thick, colorful wool socks. To Fritz they looked more like slippers, and almost everyone there wore them.[[p03-s09]] On Strauss’s advice he pulled his {{mountain-boots|mountain boots}} on over them for the night drive in the snow.[[p05-s39]]',
    'The Khinalig State Cultural Reserve in the Republic of Azerbaijan documents thick, brightly patterned slipper socks called jorab in mountain villages there. They offer a regional comparison across the border, not evidence of the pattern, local name, or manufacture of the socks bought in Khoy.',
  ],
  figure: {
    src: khoyBazaar, alt: 'A covered passage inside Khoy Bazaar.',
    caption: 'Khoy Bazaar in 2008. The photograph shows the market, not the socks Fritz bought.',
    creator: 'Fabienkhan', source: 'https://commons.wikimedia.org/wiki/File:Iran_bazar_khoy.jpg',
    license: 'CC BY-SA 2.5', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.5/', modern: true,
  },
} satisfies JournalEntry
