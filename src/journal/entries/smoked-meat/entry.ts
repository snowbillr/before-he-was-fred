import type { JournalEntry } from '../../model'
import cetinkaya from './cetinkaya.jpg'

export default {
  id: 'smoked-meat',
  section: 'food',
  title: 'Smoked meat',
  icon: { paths: 'M12 2.5v3M10.5 4a1.5 1.5 0 1 0 3 0M9 7.5h6c1.2 3 3 5.8 3 9a6 6 0 0 1-12 0c0-3.2 1.8-6 3-9ZM9.2 13.5c2 1 3.6-.8 5.6.2M8.5 17c2.2.8 4.8.8 7 0' },
  paragraphs: [
    'At five in the afternoon their train reached Çetinkaya, where the line divides, and they had to change.[[p14-s23]][[p14-s24]] “For the first time since Erzurum” there was a chance to buy bread, smoked meat, {{biscuits|biscuits}}, {{peanuts|peanuts}} and {{figs|figs}}, “which we did not let slip.”[[p14-s25]]',
  ],
  figure: {
    src: cetinkaya, alt: 'Çetinkaya beyond open fields, with low hills behind it',
    caption: 'Çetinkaya in 2006. At the junction here Fritz and Strauss bought bread, smoked meat, biscuits, peanuts and figs.',
    creator: 'Hüseyin Öcal', source: 'https://commons.wikimedia.org/wiki/File:%C3%87etinkaya_1_-_panoramio.jpg',
    license: 'CC BY 3.0', licenseUrl: 'https://creativecommons.org/licenses/by/3.0/', modern: true,
  },
} satisfies JournalEntry
