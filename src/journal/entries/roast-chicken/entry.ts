import type { JournalEntry } from '../../model'
// TODO(image): download https://upload.wikimedia.org/wikipedia/commons/d/d9/Max%27s_Roasted_Chicken_-_Evan_Swigart.jpg
// resize it to ~1280px wide, save it as ./roast-chicken.webp, then uncomment this import and the figure below.
// import roastChicken from './roast-chicken.webp'

export default {
  id: 'roast-chicken',
  section: 'food',
  title: 'Roast chicken',
  icon: { paths: 'M2.5 19h19M4 19c-1-4.6 2.6-9 8-9 3 0 5.4 1.2 6.6 3.2M20.2 19c.3-1.3.1-2.6-.4-3.7M12.5 15.5c-.3-2.6 1.6-4.6 3.8-4.4 2.2.2 3.2 2.3 2 4.2-1.1 1.6-3.6 2.4-5.8.2ZM18.4 12.2l2-2.4M19.6 8.6a1.1 1.1 0 1 1 1.6 1.4M20.4 9.8a1.1 1.1 0 1 1 1.4 1.6' },
  paragraphs: [
    'Lunch on December 20 was at Mianeh, after the car had crossed a high, heavily snowed mountain range where many other cars had got stuck.[[p02-s09]] They ate “good, cheap roast chicken” with {{fried-potatoes|fried potatoes}}.[[p02-s10]]',
    'Three days later roast chicken came round again at Abdil’s lunch in Bazargan, with {{pilaf|pilaf}}, potatoes, flatbread and grapes.[[p04-s26]]',
  ],
  // figure: {
  //   src: roastChicken, alt: 'A whole roast chicken',
  //   caption: 'A roast chicken, the dish of Fritz’s lunches at Mianeh and Bazargan. Modern photograph, resized.',
  //   creator: 'Evan Swigart', source: 'https://commons.wikimedia.org/wiki/File:Max%27s_Roasted_Chicken_-_Evan_Swigart.jpg',
  //   license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/', modern: true,
  // },
} satisfies JournalEntry
