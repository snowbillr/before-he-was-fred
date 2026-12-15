import type { JournalEntry } from '../../model'
// TODO(image): download https://upload.wikimedia.org/wikipedia/commons/7/7a/Michetta_%28pane%291.JPG
// resize it to ~1280px wide, save it as ./michetta.webp, then uncomment this import and the figure below.
// import michetta from './michetta.webp'

export default {
  id: 'rolls',
  section: 'food',
  title: 'Rolls',
  icon: { paths: 'M3 14c0-4 4-7 9-7s9 3 9 7-4 4.5-9 4.5S3 18 3 14ZM8 9.5l1.4 3M12 8.5v3.6M16 9.5l-1.4 3' },
  paragraphs: [
    'The Egitto, which carried them from Piraeus toward Brindisi, was “a 3500-ton luxury steamer,” Fritz wrote, “but the food was not up to it.”[[p20-s07]] They were so starved that they immediately ordered {{coffee|coffee}} with buttered rolls.[[p20-s08]]',
  ],
  // figure: {
  //   src: michetta, alt: 'A round, puffed Italian bread roll with a star-shaped top',
  //   caption: 'A michetta, or rosetta, the classic Italian bread roll. Modern photograph. The Egitto was an Italian ship, but Fritz doesn’t say what kind of rolls it served.',
  //   creator: 'NederlandsNederlands', source: 'https://commons.wikimedia.org/wiki/File:Michetta_(pane)1.JPG',
  //   license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/', modern: true,
  // },
} satisfies JournalEntry
