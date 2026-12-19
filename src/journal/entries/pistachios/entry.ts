import type { JournalEntry } from '../../model'
import pistachios from './pistachios-iran.webp'
import fruitStall from './sevruguin-fruit-stall.webp'

export default {
  id: 'pistachios',
  section: 'food',
  title: 'Pistachios',
  icon: { paths: 'M7 12.5C7 7.5 9 4 12 4s5 3.5 5 8.5S15 20 12 20s-5-2.5-5-7.5ZM9.6 6.4 12 11l2.4-4.6M10.5 14.5c.5 1.5 2.5 1.5 3 0' },
  paragraphs: [
    'At dusk on the bus from Khoy to Maku, they stopped in a small village. In what Fritz called a “picturesque opium den” they drank tea and scraped together a few more pistachios from the bottom of the briefcase.[[p03-s13]][[p03-s14]]',
    'In the letter he calls them “your pistachios, Junilein.”[[p03-s14]]',
  ],
  figure: {
    src: pistachios, alt: 'Pistachio nuts in their split shells, filling a box with patterned inner walls',
    caption: 'Pistachio nuts from Iran, the nuts Fritz carried in his briefcase. Modern photograph, resized.',
    creator: 'Amin', source: 'https://commons.wikimedia.org/wiki/File:Pistachio_nuts_from_Iran.jpg',
    license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', modern: true,
  },
  additionalFigures: [{
    src: fruitStall, alt: 'Men in turbans and caps sit in front of a market stall heaped with melons and baskets of goods',
    caption: 'A fruit and dry-goods stall in Persia, photographed by Antoin Sevruguin, who worked in Tehran until his death in 1933. Fritz’s pistachios came from home in Tehran, carried in his briefcase.',
    creator: 'Antoin Sevruguin', source: 'https://commons.wikimedia.org/wiki/File:Antoin_Sevruguin_fruitseller.jpg',
    license: 'Public domain', licenseUrl: 'https://commons.wikimedia.org/wiki/File:Antoin_Sevruguin_fruitseller.jpg',
  }],
} satisfies JournalEntry
