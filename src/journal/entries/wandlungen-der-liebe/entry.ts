import type { JournalEntry } from '../../model'
import mauroisPortrait from './andre-maurois.jpg'

export default {
  id: 'wandlungen-der-liebe',
  section: 'kit',
  title: 'Wandlungen der Liebe',
  subtitle: 'André Maurois',
  icon: { paths: 'M5 3.5h12.5A1.5 1.5 0 0 1 19 5v15.5H6.5A1.5 1.5 0 0 1 5 19ZM5 19a1.5 1.5 0 0 1 1.5-1.5H19M12 13s-3-1.8-3-3.8a1.5 1.5 0 0 1 3-.6 1.5 1.5 0 0 1 3 .6c0 2-3 3.8-3 3.8Z' },
  paragraphs: [
    'Wandlungen der Liebe is the German title of André Maurois’s novel Climats, published in French by Bernard Grasset in 1928. The bibliography Verbrannte und Verbannte records a 1929 German edition from R. Piper & Co. in Munich. Kate Sturge’s bibliography identifies Karl Stransky as the translator of a later printing.',
    'On the overnight train from Eskişehir, with Strauss asleep on the bench opposite, Fritz wrote that he would keep reading, since the pain in his foot would not let him sleep. The letter names the book but doesn’t say which printing he carried.[[p15-s07]]',
  ],
  figure: {
    src: mauroisPortrait, alt: 'Portrait of André Maurois in the Munich Hofgarten.',
    caption: 'André Maurois in Munich’s Hofgarten, date not established. Resized from the original photograph.',
    creator: 'Barbara Niggl Radloff', source: 'https://commons.wikimedia.org/wiki/File:FM-2019-1-5-9-71--Niggl-Radloff-B-Andre-Maurois-ONLINE.jpg',
    license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  },
} satisfies JournalEntry
