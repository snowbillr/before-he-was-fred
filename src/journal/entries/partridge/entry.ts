import type { JournalEntry } from '../../model'
// TODO(image): download https://upload.wikimedia.org/wikipedia/commons/8/8e/Alectoris_chukar_hm.jpg
// resize it to ~1280px wide, save it as ./chukar-1880.webp, then uncomment this import and the figure below.
// import chukar from './chukar-1880.webp'

export default {
  id: 'partridge',
  section: 'food',
  title: 'Partridge',
  icon: { paths: 'M3 13.5c2.5 0 3.5-4.5 8.5-4.5 1-3 5.5-3.5 7-.5l2.5 1-2.6.8C18.4 15 15.5 18 11 18c-3.5 0-6-2-8-4.5ZM16.5 8.8h.01M8 13.5c2 1.2 4.5 1.2 6.5-.3M10 18v2.5M13 17.6v2.9' },
  paragraphs: [
    'In Tabriz, once the deal for the truck was struck, Fritz and Strauss ate “an excellent portion of partridge” at the hotel. It filled them both up, Fritz wrote, “despite our huge appetite.”[[p02-s25]]',
  ],
  // figure: {
  //   src: chukar, alt: 'An illustrated plate of a chukar partridge',
  //   caption: 'The chukar, the partridge native to Iran’s mountains, in an 1880 plate from Hume and Marshall’s Game Birds of India, Burmah and Ceylon. Fritz doesn’t say what kind of partridge the Tabriz hotel served.',
  //   creator: 'Stanley Wilson, in Hume and Marshall', source: 'https://commons.wikimedia.org/wiki/File:Alectoris_chukar_hm.jpg',
  //   license: 'Public domain', licenseUrl: 'https://commons.wikimedia.org/wiki/Template:PD-old',
  // },
} satisfies JournalEntry
