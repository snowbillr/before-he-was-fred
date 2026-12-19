import type { JournalEntry } from '../../model'
import streetCook from './istanbul-street-cook-1890.webp'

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
    src: streetCook, alt: 'A cook in a fez and apron stands under an awning at his street stall, with stacks of ring-shaped bread, loaves and pans of food in front of him',
    caption: 'A street cook’s stall in Istanbul, about 1890, with stacked bread and pans of cooked food (photochrom print). Half a century later, at the snowbound inn at Kızıldize, Fritz and Strauss were served their meat and egg in a tin bowl.',
    creator: 'Photoglob Co. / Detroit Publishing Co., Library of Congress', source: 'https://www.loc.gov/item/2001699448/',
    license: 'Public domain', licenseUrl: 'https://www.loc.gov/rr/print/res/114_detr.html',
  },
} satisfies JournalEntry
