import type { JournalEntry } from '../../model'
import { CurrencyConverter } from './CurrencyConverter'
import iran10RialNote from './iran-10-rial-note.jpg'
import iran1938Coin from './iran-1938-coin.jpg'
import turkey1LiraNote from './turkey-1-lira-note.jpg'
import greece1935Drachma from './greece-1935-drachma.webp'

const publicDomain = 'https://creativecommons.org/publicdomain/mark/1.0/'

export default {
  id: 'money-on-the-journey',
  section: 'notes',
  title: 'Money on the Journey',
  paragraphs: [
    'Between Tehran and New York, Fritz’s letter moves through Iranian kran, shahi, and toman, Turkish lira, Greek drachmas, and U.S. dollars. In Iran, a 1931 currency law replaced the older qerān (kran) at face value with the rial, while abolishing traditional names—yet in December 1939 Fritz still priced meals, socks, and transport in kran, shahi, and toman (1 toman = 10 kran/rials = 200 shahi).[[p01-s25]][[p02-s22]][[p03-s03]][[p03-s09]]',
    'Crossing out of Iran meant turning local cash into whatever worked next. At Bazargan customs on December 23, Fritz bought an Iraqi note for 10 toman and swapped 14 toman with an assistant for 7 Turkish lira—a documented cash swap of 2 toman per lira.[[p04-s15]][[p04-s16]] Once the 130-toman Tabriz–Trabzon deal collapsed at Karaköse, every remaining Turkish expense—sleds, Erzurum rail fares (17.50 lira each plus baggage), Strauss’s 4.50-lira sale of four dental impression trays, and Istanbul court and police expenses alongside a waived 25-lira fine—was counted in Turkish lira, not Italian lire.[[p07-s38]][[p08-s03]][[p11-s35]][[p12-s36]][[p16-s37]][[p16-s39]][[p16-s41]]',
    'In Istanbul, Fritz showed U.S. dollars at the exchange office to prove they could pay for their onward journey.[[p16-s35]] After crossing into Greece, their Greek money ran out before Piraeus, forcing Fritz to pay the harbour porters and motorboat to the Egitto in dollars.[[p20-s04]] Official 1939–40 exchange rates are used in the converter below; what travelers actually received at cash exchange booths is not verified.',
  ],
  widget: CurrencyConverter,
  figure: {
    src: iran10RialNote,
    alt: 'A 10-rial banknote of Bank Melli Iran bearing a portrait of Reza Shah Pahlavi.',
    caption: 'Bank Melli Iran 10-rial note (equal to 1 toman or 10 kran), seventh series of Reza Shah Pahlavi, dated Farvardin 1317 (spring 1938). Resized.',
    creator: 'Central Bank of Iran',
    source: 'https://commons.wikimedia.org/wiki/File:%DB%B1%DB%B0_%D8%B1%DB%8C%D8%A7%D9%84_-_%D8%B3%D8%B1%DB%8C_%D9%87%D9%81%D8%AA%D9%85_%D8%B1%D8%B6%D8%A7_%D8%B4%D8%A7%D9%87_(%D8%B1%D9%88).jpg',
    license: 'PD-Iran',
    licenseUrl: 'https://commons.wikimedia.org/wiki/Template:PD-Iran',
    diagram: true,
  },
  additionalFigures: [
    {
      src: iran1938Coin,
      alt: 'A silver Iranian coin showing Reza Shah Pahlavi in uniform in profile.',
      caption: 'Pahlavi-era silver coin bearing a portrait of Reza Shah Pahlavi. Illustrates period Iranian coinage; exact coin denomination Fritz carried is not named in the letter. Resized.',
      creator: 'TruthBeethoven',
      source: 'https://commons.wikimedia.org/wiki/File:Reza_Shah_Pahlavi_1938_silver_coin.JPG',
      license: 'CC BY-SA 3.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    },
    {
      src: turkey1LiraNote,
      alt: 'A violet 1 Turkish lira banknote of the Central Bank of the Republic of Turkey showing a portrait of İsmet İnönü.',
      caption: 'Central Bank of the Republic of Turkey 1-lira note from the Second Emission (E2) series, bearing a portrait of President İsmet İnönü. Illustrates period Turkish lira currency.',
      creator: 'Central Bank of the Republic of Turkey / turkishbanknotes.info',
      source: 'https://commons.wikimedia.org/wiki/File:1_Turk_Liras%C4%B1_on.jpg',
      license: 'PD-TR-currency',
      licenseUrl: 'https://commons.wikimedia.org/wiki/Template:PD-TR-currency',
      diagram: true,
    },
    {
      src: greece1935Drachma,
      alt: 'A 1,000-drachma Bank of Greece banknote dated 1 May 1935.',
      caption: 'Bank of Greece 1,000-drachma note dated May 1, 1935, from the first Bank of Greece series circulating in the late 1930s. Resized to WebP.',
      creator: 'Bank of Greece',
      source: 'https://commons.wikimedia.org/wiki/File:1000_Greek_Drachmae_1935_(Bank_of_Greece_first_series).png',
      license: 'Public domain',
      licenseUrl: publicDomain,
      diagram: true,
    },
  ],
} satisfies JournalEntry
