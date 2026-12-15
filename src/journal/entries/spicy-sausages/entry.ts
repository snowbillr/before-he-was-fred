import type { JournalEntry } from '../../model'
import sucukStrings from './sucuk-strings.webp'

export default {
  id: 'spicy-sausages',
  section: 'food',
  title: 'Spicy sausages',
  icon: { paths: 'M3 12.5A2.5 2.5 0 0 1 5.5 10h3a2.5 2.5 0 0 1 0 5h-3A2.5 2.5 0 0 1 3 12.5ZM11 12.5h2M13 12.5a2.5 2.5 0 0 1 2.5-2.5h3a2.5 2.5 0 0 1 0 5h-3a2.5 2.5 0 0 1-2.5-2.5ZM10 7.5c-.8-1.2 0-2.6 1-3.5.3 1.2 1.5 1.6 1.5 3a1.3 1.3 0 0 1-2.5.5ZM6 12.5h.01M16.5 12.5h.01' },
  paragraphs: [
    'Snow stopped their train for the night at a small station east of Erzincan. There was nothing to buy, not even water, and they lay down without having eaten all day.[[p13-s32]][[p13-s33]]',
    'At dawn Fritz went to the village in his galoshes. Only at the third hut was he lucky: besides a hot drink and bread he got “a few small hard sausages, which seemed to be pressed out of felt and were sharply spiced.”[[p13-s35]][[p13-s36]]',
  ],
  figure: {
    src: sucukStrings, alt: 'Long strings of small, dark, dry sausages hanging in a shop window, with wrapped slabs of cured meat between them',
    caption: 'Strings of sucuk, the dry, spiced Turkish sausage, hanging in a shop in Turkey, with wrapped slabs of pastırma between them. Modern photograph, resized. Fritz doesn’t name his sausages; sucuk is the likeliest kind.',
    creator: 'Cacar60', source: 'https://commons.wikimedia.org/wiki/File:Turkish_sausage_%22Sucuk%22_and_Turkish_Pastrami.jpg',
    license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', modern: true,
  },
} satisfies JournalEntry
