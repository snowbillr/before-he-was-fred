import type { JournalEntry } from '../../model'
import elburzCar from './elburz-road-car.webp'

export default {
  id: 'hired-car',
  section: 'transport',
  title: 'The hired car',
  icon: { paths: 'M3 16v-3.5l2.5-4.5h8l3.5 4.5h3.5V16ZM9.5 8v4.5M4 12.5h13M5.5 16.5a2 2 0 1 0 4 0 2 2 0 1 0-4 0M14.5 16.5a2 2 0 1 0 4 0 2 2 0 1 0-4 0' },
  travelled: [
    '1/tehran-to-qazvin',
    '1/qazvin-to-zanjan',
    '1/zanjan-to-taserkand',
    '1/taserkand-to-mianeh',
    '1/mianeh-to-tabriz',
  ],
  paragraphs: [
    'The journey began in a car with a chauffeur. When it came to pick them up in Tehran, the parting became a certainty, and it hit them hard.[[p01-s08]] At five o’clock they drove off: an Armenian girl beside the chauffeur, and the three men in the back, Fritz in the middle.[[p01-s15]]',
    'The car carried them through Qazvin and Zanjan to Tabriz. Before lunch in Mianeh it crossed a high, heavily snowed mountain range where many other cars had got stuck, and after Mianeh it wound up a high mountain in endless switchbacks, where the chauffeur pointed out the spot where two Turkish planes had crashed.[[p02-s09]][[p02-s13]] At 6:30 that evening they were in Tabriz.[[p02-s13]] The letter doesn’t name the make of the car.',
  ],
  figure: {
    src: elburzCar, alt: 'A motor car parked beside a large boulder on a stony mountain road, a figure standing behind it and cliffs beyond',
    caption: 'A motor car on a mountain road in northern Persia, 1933–34, a few years before Fritz’s own drive by hired car from Tehran to Tabriz.',
    creator: 'Annemarie Schwarzenbach / Swiss National Library',
    source: 'https://commons.wikimedia.org/wiki/File:CH-NB_-_Persien,_Elburs-Gebirge_(Elburz)-_Strassenszene_-_Annemarie_Schwarzenbach_-_SLA-Schwarzenbach-A-5-04-042.jpg',
    license: 'Public domain', licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
  },
} satisfies JournalEntry
