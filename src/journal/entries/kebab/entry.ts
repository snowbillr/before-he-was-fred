import type { JournalEntry } from '../../model'
import shashlik from './samarkand-shashlik-grill.webp'

export default {
  id: 'kebab',
  section: 'food',
  title: 'Kebab',
  subtitle: '“Kabab”',
  icon: { paths: 'M3.5 20.5 20.5 3.5M5.4 15.5 8 12.9l2.6 2.6L8 18.1ZM9.4 11.5 12 8.9l2.6 2.6L12 14.1ZM13.4 7.5 16 4.9l2.6 2.6L16 10.1Z' },
  paragraphs: [
    'In Khoy on December 22, after a morning in the bazaar, lunch was “good kebab” with {{doogh|doogh}} to drink.[[p03-s10]] Fritz typed it “Kabab.”[[p03-s10]]',
  ],
  figure: {
    src: shashlik, alt: 'A man in a turban and robe sitting behind a long charcoal grill, a boy in a striped robe standing beside him',
    caption: 'A shashlik seller at his charcoal grill in Samarkand, photographed in color by Sergei Prokudin-Gorskii between 1905 and 1915: grilled meat of the kind Fritz lunched on in Khoy.',
    creator: 'Sergei Prokudin-Gorskii / Library of Congress', source: 'https://www.loc.gov/item/2018680218/',
    license: 'No known restrictions', licenseUrl: 'https://www.loc.gov/item/2018680218/',
  },
} satisfies JournalEntry
