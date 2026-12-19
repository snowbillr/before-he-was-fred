import type { JournalEntry } from '../../model'
// TODO(image): download https://upload.wikimedia.org/wikipedia/commons/3/30/Flickr_lifeontheedge_3672951574--Home_fried_potatoes.jpg
// resize it to ~1280px wide, save it as ./home-fries.webp, then uncomment this import and the figure below.
// import homeFries from './home-fries.webp'

export default {
  id: 'fried-potatoes',
  section: 'food',
  title: 'Fried potatoes',
  icon: { paths: 'M3 12h14l-1 3.5a2.5 2.5 0 0 1-2.4 1.8H6.4A2.5 2.5 0 0 1 4 15.5ZM17 13.5h4.5M5.5 8.6a1.8 1.1 0 1 0 3.6 0 1.8 1.1 0 1 0-3.6 0M10.5 7.4a1.8 1.1 0 1 0 3.6 0 1.8 1.1 0 1 0-3.6 0' },
  paragraphs: [
    'With the roast chicken at Mianeh came fried potatoes. Fritz found the meal both good and cheap.[[p02-s10]]',
    'Potatoes were on the mat again at Abdil’s lunch in Bazargan, between the roast chicken and the flatbread.[[p04-s26]]',
  ],
  // figure: {
  //   src: homeFries, alt: 'A plate of pan-fried potato pieces',
  //   caption: 'Pan-fried potatoes, which Fritz had with roast chicken at Mianeh. Modern photograph, resized.',
  //   creator: 'Marshall Astor', source: 'https://commons.wikimedia.org/wiki/File:Flickr_lifeontheedge_3672951574--Home_fried_potatoes.jpg',
  //   license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/', modern: true,
  // },
} satisfies JournalEntry
