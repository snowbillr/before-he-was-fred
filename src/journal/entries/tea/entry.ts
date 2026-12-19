import type { JournalEntry } from '../../model'
import teaServer from './tea-server.webp'

export default {
  id: 'tea',
  section: 'food',
  title: 'Tea',
  icon: { paths: 'M7.5 6.5h9c0 2-1.7 3-1.7 4.3 0 1.2 2.2 2.2 2.2 4.6a2.6 2.6 0 0 1-2.6 2.6H9.6A2.6 2.6 0 0 1 7 15.4c0-2.4 2.2-3.4 2.2-4.6 0-1.3-1.7-2.3-1.7-4.3ZM8.2 14h7.6M3.5 20.5h17M10.5 4.5c-.6-.8.6-1.6 0-2.4M13.5 4.5c-.6-.8.6-1.6 0-2.4' },
  paragraphs: [
    'Tea runs through the whole letter. Fritz ordered it with borscht in Qazvin, and in Tabriz the garage owner Hamid-Aga explained the plan for a truck to Trabzon “over tea.”[[p01-s23]][[p02-s14]]',
    'At a supper stop on the night bus to Khoy they “drank tea in vast quantities”; the bill counted nine glasses.[[p02-s35]][[p03-s03]] On New Year’s Eve in Eleşkirt, tea was all Fritz had to drink Aunt Lottchen’s health.[[p08-s16]] Road workers in Tahir served it with flatbread and honey, and at the Çetinkaya junction they “drank plenty of tea” before the Sivas train.[[p10-s30]][[p14-s26]]',
  ],
  figure: {
    src: teaServer, alt: 'A man in white holds a tray of small glasses beside a counter with a samovar and teapots',
    caption: 'A server with a tray of tea glasses at an open-air refreshment stall in Persia, 1933–34, with a samovar on the counter behind him. The archive catalogs it as an outdoor coffee bar. On the road, Fritz drank his tea by the glass.',
    creator: 'Annemarie Schwarzenbach / Swiss National Library',
    source: 'https://commons.wikimedia.org/wiki/File:CH-NB_-_Persien-_Strassenszene_-_Annemarie_Schwarzenbach_-_SLA-Schwarzenbach-A-5-04-176.jpg',
    license: 'Public domain', licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
  },
} satisfies JournalEntry
