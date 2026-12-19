import type { JournalEntry } from '../../model'
import iran10RialNote from './iran-10-rial-note.jpg'

export default {
  id: 'toman',
  section: 'money',
  title: 'Toman',
  icon: { paths: 'M3 4.5h18v10H3ZM15 9.5a3 3 0 1 1-6 0a3 3 0 1 1 6 0ZM5.5 7h.01M18.5 12h.01', label: 'toman' },
  converter: { currency: 'toman', amount: 130 },
  paragraphs: [
    'A toman was 10 kran, and Fritz used it for the big sums. In Tabriz they settled the trip to Trabzon for 130 toman.[[p02-s22]] At Karaköse, with the road closed and the Black Sea out of reach, “we were rid of our 130 toman.”[[p07-s38]]',
    'At the border the customs director remarked that they couldn’t exchange their toman in Turkey anyway.[[p04-s15]] Fritz spent most of what he had left on an {{iraqi-banknote|Iraqi note}} and {{border-swap|7 Turkish lira}}.[[p04-s16]][[p04-s17]]',
  ],
  figure: {
    src: iran10RialNote, alt: 'A 10-rial banknote of Bank Melli Iran bearing a portrait of Reza Shah Pahlavi.',
    caption: 'Bank Melli Iran 10-rial note (equal to 1 toman or 10 kran), seventh series of Reza Shah Pahlavi, dated Farvardin 1317 (spring 1938): the currency in which Fritz paid for the truck from Tabriz. Resized.',
    creator: 'Central Bank of Iran', source: 'https://commons.wikimedia.org/wiki/File:%DB%B1%DB%B0_%D8%B1%DB%8C%D8%A7%D9%84_-_%D8%B3%D8%B1%DB%8C_%D9%87%D9%81%D8%AA%D9%85_%D8%B1%D8%B6%D8%A7_%D8%B4%D8%A7%D9%87_(%D8%B1%D9%88).jpg',
    license: 'PD-Iran', licenseUrl: 'https://commons.wikimedia.org/wiki/Template:PD-Iran', diagram: true,
  },
} satisfies JournalEntry
