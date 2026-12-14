import type { JournalEntry } from '../../model'
import greece1935Drachma from './greece-1935-drachma.webp'

export default {
  id: 'drachma',
  section: 'money',
  title: 'Drachma',
  icon: { paths: 'M3 4.5h18v10H3ZM9 9.5a3 2.5 0 1 0 6 0a3 2.5 0 1 0-6 0M5.5 7v5M18.5 7v5', label: 'δρχ' },
  converter: { currency: 'drachma' },
  paragraphs: [
    'Greece was a short stretch. At Pythion customs made them have their large trunks and stove sealed and checked, “which cost a lot of money.”[[p17-s26]] By Piraeus their Greek money had run out.[[p20-s04]]',
  ],
  figure: {
    src: greece1935Drachma, alt: 'A 1,000-drachma Bank of Greece banknote dated 1 May 1935.',
    caption: 'Bank of Greece 1,000-drachma note dated May 1, 1935, from the first Bank of Greece series circulating in the late 1930s. Resized to WebP.',
    creator: 'Bank of Greece', source: 'https://commons.wikimedia.org/wiki/File:1000_Greek_Drachmae_1935_(Bank_of_Greece_first_series).png',
    license: 'Public domain', licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/', diagram: true,
  },
} satisfies JournalEntry
