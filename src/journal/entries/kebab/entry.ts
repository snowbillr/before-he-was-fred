import type { JournalEntry } from '../../model'
import kebabCook from './kebab-cook.jpg'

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
    src: kebabCook, alt: 'A crowd watches as a seated street cook tends skewers over a small brazier',
    caption: 'A street cook grills liver kebabs in Tehran before 1933. The photograph illustrates the food, not the travelers’ lunch in Khoy.',
    creator: 'Antoin Sevruguin', source: 'https://commons.wikimedia.org/wiki/File:Antoin_Sevruguin_27_Cooking_liver_kababs_in_Tehran.jpg',
    license: 'Public domain', licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
  },
} satisfies JournalEntry
