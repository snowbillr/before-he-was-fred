import type { JournalEntry } from '../../model'
import turkey1LiraNote from './turkey-1-lira-note.jpg'

export default {
  id: 'turkish-lira',
  section: 'money',
  title: 'Turkish lira',
  icon: { paths: 'M3 4.5h18v10H3ZM6 7.5h12M6 11.5h5', label: 'TL' },
  converter: { currency: 'lira', amount: 9 },
  paragraphs: [
    'From the border on, Fritz counted in Turkish lira. They made the chauffeur pay half of the sled to Erzurum, 9 lira, since they had already paid through to Trabzon.[[p08-s03]] In Erzurum the railway charged 17.50 lira a person plus 1.50 lira for every 10 kg of baggage over 50 kg.[[p11-s35]] Fritz turned down 5 lira for his mountain boots, and four {{dental-impression-trays|impression trays}} sold for 4.50.[[p12-s12]][[p12-s13]][[p12-s36]]',
    'In Istanbul it cost another 2 lira for a policeman to ride with them to the bank.[[p16-s41]]',
  ],
  figure: {
    src: turkey1LiraNote, alt: 'A violet 1 Turkish lira banknote of the Central Bank of the Republic of Turkey showing a portrait of İsmet İnönü.',
    caption: 'Central Bank of the Republic of Turkey 1-lira note from the Second Emission (E2) series, bearing a portrait of President İsmet İnönü. Illustrates period Turkish lira currency.',
    creator: 'Central Bank of the Republic of Turkey / turkishbanknotes.info', source: 'https://commons.wikimedia.org/wiki/File:1_Turk_Liras%C4%B1_on.jpg',
    license: 'PD-TR-currency', licenseUrl: 'https://commons.wikimedia.org/wiki/Template:PD-TR-currency', diagram: true,
  },
} satisfies JournalEntry
