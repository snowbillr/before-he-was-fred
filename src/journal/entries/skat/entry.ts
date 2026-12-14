import type { JournalEntry } from '../../model'
import germanJack from './german-jack.png'

export default {
  id: 'skat',
  section: 'kit',
  title: 'Skat',
  icon: { paths: 'M3.5 6.5l6-1.8 3.3 11-6 1.8ZM9.5 4h6.2v11.5H9.5ZM14.5 4.8l6 1.6-3 11.2-3-.8', label: 'Skat' },
  paragraphs: [
    'Skat is a German trick-taking game for three, played with 32 cards. Players bid to decide who will play alone against the other two. That is a different setup from the two-player {{sixty-six|Sixty-Six}} Fritz and Strauss had played on land.',
    'On the liner, with some older couples from southern Germany, the travelers finally had enough company for the “long-awaited” game of Skat. Fritz doesn’t say exactly who sat in or which variant they played.[[p20-s29]]',
  ],
  figure: {
    src: germanJack, alt: 'German-suited playing card with a mirrored green-and-red figure.',
    caption: 'A modern drawing of an Unter, the equivalent of a jack in a German-suited deck. This is not a card from Fritz’s deck. Rendered from the original SVG.',
    creator: 'Gunter Gerhardt', source: 'https://commons.wikimedia.org/wiki/File:Playing_card-german-blatt-11_jack.svg',
    license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/', diagram: true,
  },
} satisfies JournalEntry
