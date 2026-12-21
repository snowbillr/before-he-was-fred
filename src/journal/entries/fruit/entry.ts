import type { JournalEntry } from '../../model'
import konyaMarket from './konya-market-1915.webp'

export default {
  id: 'fruit',
  section: 'food',
  title: 'Fruit',
  icon: { paths: 'M8 10c-1-.8-4.5-1-4.5 3.2 0 3.2 2 6.3 3.6 6.3.5 0 .6-.3.9-.3s.4.3.9.3c1.6 0 3.6-3.1 3.6-6.3C12.5 9 9 9.2 8 10ZM8 10V7.5M8.2 8.5c.8-1.4 2.2-1.6 3-1.2M17 7c1.3 0 1.8 1.2 1.8 2.5 0 1.5 2.2 2.8 2.2 5.8a4 4 0 0 1-8 0c0-3 2.2-4.3 2.2-5.8C15.2 8.2 15.7 7 17 7ZM17 7V5' },
  paragraphs: [
    'During a two-hour stop at Eskişehir they went into a teahouse and then stocked up on fruit for the last night on the train to Istanbul.[[p15-s04]][[p15-s05]]',
  ],
  figure: {
    src: konyaMarket, alt: 'A crowded open-air produce market under wooden sheds, with heaps of fruit and vegetables on the ground and a domed mosque behind',
    caption: 'Produce sellers in the market before a mosque in Konya, from an Underwood & Underwood stereograph published about 1915 (one half shown, cropped). Like Eskişehir, where Fritz and Strauss stocked up on fruit, Konya lies on the Anatolian plateau, on the railway that runs south from Eskişehir.',
    creator: 'Underwood & Underwood / Library of Congress', source: 'https://www.loc.gov/item/2009632272/',
    license: 'Public domain', licenseUrl: 'https://www.loc.gov/rr/print/195_copr.html',
  },
} satisfies JournalEntry
