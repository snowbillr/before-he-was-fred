import type { JournalEntry } from '../../model'
import germanJack from './german-jack.png'

export default {
  id: 'sixty-six',
  section: 'kit',
  title: 'Sixty-Six',
  subtitle: 'Sechsundsechzig',
  icon: { paths: 'M4.5 4.5l7-1.5 2.6 12-7 1.5ZM12.5 3.5h7v12.5h-7Z', label: '66' },
  paragraphs: [
    'Sixty-Six, or Sechsundsechzig, is a Central European trick-taking game for two. Fritz and Strauss played in the freezing inn at Kızıldize, “up to a hundred thousand,” Fritz joked, and then started over again.[[p05-s09]]',
    'At the landslide beyond Erzurum, an officer they had played 66 with on the train lent them two soldiers to drag their trunks.[[p14-s08]] On the night train out of Erzincan Fritz played {{poker|poker}} and 66 with the officers until sunrise.[[p14-s22]]',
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
    src: germanJack, alt: 'German-suited playing card with a mirrored green-and-red figure.',
    caption: 'A modern drawing of an Unter, the equivalent of a jack in a German-suited deck. This is not a card from Fritz’s deck. Rendered from the original SVG.',
    creator: 'Gunter Gerhardt', source: 'https://commons.wikimedia.org/wiki/File:Playing_card-german-blatt-11_jack.svg',
    license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/', diagram: true,
  },
} satisfies JournalEntry
