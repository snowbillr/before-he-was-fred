import type { JournalEntry } from '../../model'
import iran1938Coin from './iran-1938-coin.jpg'

export default {
  id: 'kran',
  section: 'money',
  title: 'Kran',
  icon: { paths: 'M18.5 9a6.5 6.5 0 1 1-13 0a6.5 6.5 0 1 1 13 0ZM15.5 9a3.5 3.5 0 1 1-7 0a3.5 3.5 0 1 1 7 0Z', label: 'kran' },
  converter: { currency: 'kran', amount: 8 },
  paragraphs: [
    'Fritz priced his first days in kran. The Grand Hotel in Qazvin took 8 kran for a meager snack of borscht and tea, which he put down to how prosperous they looked.[[p01-s25]] Nine glasses of tea and heaps of bread and cheese on the night bus came to 2 kran, and the wool socks in Khoy cost 3 kran a pair.[[p03-s03]][[p03-s09]]',
    'A 1931 currency law had replaced the old qerān (kran) with the rial at face value and abolished the traditional names, yet Fritz still counted in kran, {{shahi|shahi}} and {{toman|toman}}: 1 toman = 10 kran (rials) = 200 shahi.',
  ],
  figure: {
    src: iran1938Coin, alt: 'A silver Iranian coin showing Reza Shah Pahlavi in uniform in profile.',
    caption: 'Pahlavi-era silver coin bearing a portrait of Reza Shah Pahlavi. Illustrates period Iranian coinage; exact coin denomination Fritz carried is not named in the letter. Resized.',
    creator: 'TruthBeethoven', source: 'https://commons.wikimedia.org/wiki/File:Reza_Shah_Pahlavi_1938_silver_coin.JPG',
    license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
  },
} satisfies JournalEntry
