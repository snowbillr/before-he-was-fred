import type { JournalEntry } from '../../model'
import marriage from './sixty-six-marriage.svg'

export default {
  id: 'sixty-six',
  section: 'games',
  title: 'Sixty-Six',
  subtitle: 'Sechsundsechzig',
  icon: { paths: 'M4.5 4.5l7-1.5 2.6 12-7 1.5ZM12.5 3.5h7v12.5h-7Z', label: '66' },
  paragraphs: [
    'Sixty-Six, or Sechsundsechzig, is a Central European trick-taking game for two, which made it the natural game for a pair of travelers. Snowbound in the freezing inn at Kızıldize, Fritz and Strauss pulled out the cards and played “up to a hundred thousand,” Fritz joked, and then started over again.[[p05-s09]] They played on until their chauffeur came to say he had to go back to Gürbulak.[[p05-s14]]',
    'On the railway it found them other partners. At the landslide beyond Erzurum, an officer they had played 66 with on the train lent them two soldiers to drag their trunks.[[p14-s08]] On the night train out of Erzincan Fritz played {{poker|poker}} and 66 with the officers until sunrise.[[p14-s22]]',
  ],
  items: [
    {
      label: 'The deck',
      paragraphs: ['In the 24-card version documented by Pagat, each suit has six cards: ace, ten, king, queen, jack and nine.'],
    },
    {
      label: 'The goal',
      paragraphs: ['Win tricks and declare a marriage (a king and queen of the same suit) to earn card points. A player who reaches at least 66 card points can claim the hand. The exact variant Fritz played is not recorded.'],
    },
  ],
  figure: {
    src: marriage, alt: 'Drawing of two playing cards, the king and queen of hearts, fanned together.',
    caption: 'A marriage in Sixty-Six: the king and queen of one suit, here hearts, with the German letters K (König) and D (Dame). An illustration drawn for this site, not a card from Fritz’s deck.',
    creator: 'Before He Was Fred (illustration)', source: 'https://github.com/snowbillr/before-he-was-fred',
    license: 'CC0 1.0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/', diagram: true,
  },
} satisfies JournalEntry
