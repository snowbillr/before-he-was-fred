import type { JournalEntry } from '../../model'
import siberianSledge from './siberian-posting-sledge-1885.webp'

export default {
  id: 'winter-horse-sleds',
  section: 'transport',
  title: 'Horse sleds',
  subtitle: 'Atlı kızak',
  icon: { paths: 'M5.5 7.5h10v6h-10ZM3 16.5h15c2 0 3.5-1.3 3.5-3.3v-1.7M7.5 13.5v3M13.5 13.5v3M8.5 7.5v6M12.5 7.5v6' },
  travelled: [
    '3/broken-axle',
    '3/first-sled-day',
    '3/failed-crossing',
    '3/tahir-whiteout',
    '3/tahir-crossing',
    '4/delal-to-horasan',
    '4/horasan-to-hasankale',
    '4/hasankale-to-erzurum',
  ],
  paragraphs: [
    'When the Ford broke down, Fritz and Strauss hired a horse sled in Taşlıçay and transferred luggage from the truck.[[p07-s12]][[p07-s13]] Fritz wrote that the horses gave their best on the way to Eleşkirt.[[p08-s04]] On the January 1 attempt to cross the Tahir Mountains, the horses sank past their knees in the snow.[[p08-s39]] Strauss went ahead in the whiteout, and more than an hour passed before Fritz saw him again.[[p08-s45]][[p08-s48]][[p08-s50]]',
    'On January 6 the sled carried them downhill toward Delal.[[p10-s35]] The next morning they traveled in a group of four sleds, including one carrying the post.[[p10-s38]][[p10-s39]][[p10-s40]]',
    'In Turkish a horse-drawn sled is an atlı kızak. On frozen Lake Çıldır in eastern Anatolia, horse sleds still carry people across the ice each winter.',
  ],
  figure: {
    src: siberianSledge,
    alt: 'A covered sledge harnessed to horses on snow, a driver on the box and a bundled passenger inside.',
    caption: 'A Siberian posting sledge with its horses on a cold morning, photographed in 1885 by George A. Frost on George Kennan\'s journey: travel by horse sled in deep winter, as Fritz and Strauss crossed the Tahir pass in January 1940.',
    creator: 'George A. Frost / George Kennan Papers, Library of Congress',
    source: 'https://www.loc.gov/item/99615511/',
    license: 'No known restrictions', licenseUrl: 'https://www.loc.gov/item/99615511/',
  },
  sources: [
    { label: 'Anadolu Agency, “Buzla kaplı gölün vazgeçilmezi: Atlı kızak” (horse sleds on frozen Lake Çıldır)', url: 'https://h.aa.com.tr/tr/yasam/buzla-kapli-golun-vazgecilmezi-atli-kizak/1058548' },
  ],
} satisfies JournalEntry
