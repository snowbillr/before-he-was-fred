import type { JournalEntry } from '../../model'
import skatJacks from './skat-jacks.svg'
// TODO(image): download https://upload.wikimedia.org/wikipedia/commons/6/6a/Ni%C5%BCnik_%C5%BCo%C5%82%C4%99dny_z_wzoru_wuntuberskiego.png
// resize it to ~1280px wide, save it as ./unter-of-acorns-1870.webp, then uncomment this import and the additionalFigures below.
// import unterOfAcorns from './unter-of-acorns-1870.webp'

export default {
  id: 'skat',
  section: 'games',
  title: 'Skat',
  subtitle: '“Die langersehnte Skatrunde”',
  icon: { paths: 'M3.5 6.5l6-1.8 3.3 11-6 1.8ZM9.5 4h6.2v11.5H9.5ZM14.5 4.8l6 1.6-3 11.2-3-.8', label: 'Skat' },
  paragraphs: [
    'Of all the games in the letter, Skat is the one Fritz had been waiting for. Skat is often called Germany’s national card game, and it needs three players. All the way from Tehran there had only been two of them, so on land they played the two-handed {{sixty-six|Sixty-Six}} instead.',
    'On the Conte di Savoia most of the passengers were emigrants coming from Germany.[[p20-s27]] Fritz and Strauss ate at a table with some Hungarians, two ladies and a gentleman, and then fell in with some older couples from southern Germany, “and so soon had the long-awaited Skat game together.”[[p20-s28]][[p20-s29]] His word was Skatrunde, a Skat circle: a table of players, and a piece of home on the ship that was carrying them away from it. Fritz doesn’t say who sat in or which rules they played.',
  ],
  items: [
    {
      label: 'Where it comes from',
      paragraphs: ['Skat grew out of older card games in Altenburg, in Thuringia, in the early nineteenth century, and spread from there across the German-speaking lands. The game shares its name with the two cards set aside in each deal, the skat.'],
    },
    {
      label: 'How it is played',
      paragraphs: ['Three players are dealt ten cards each from a 32-card deck, and two go face down into the skat. The players bid against each other; the highest bidder takes the skat, discards two cards, names the game and plays alone against the other two.'],
    },
    {
      label: 'The jacks',
      paragraphs: ['In Skat the four jacks (Buben, or Wenzel in some regions) are always the highest trumps, in a fixed order: clubs, spades, hearts, diamonds. A hand rich in jacks is what every player hopes to pick up.'],
    },
  ],
  figure: {
    src: skatJacks, alt: 'Drawing of four playing cards fanned out: the jacks of clubs, spades, hearts and diamonds, each marked B.',
    caption: 'The four jacks, Skat’s highest trumps, from club down to diamond, marked B for Bube as on German French-suited cards. An illustration drawn for this site, not a card from the liner’s game.',
    creator: 'Before He Was Fred (illustration)', source: 'https://github.com/snowbillr/before-he-was-fred',
    license: 'CC0 1.0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/', diagram: true,
  },
  // additionalFigures: [{
  //   src: unterOfAcorns, alt: 'An old German-suited playing card: the Unter of Acorns, a standing figure holding an acorn',
  //   caption: 'The Unter of Acorns, the highest jack in German-suited Skat, from a German-suited deck of about 1870 (Bibliothèque nationale de France).',
  //   creator: 'Unknown card maker / Bibliothèque nationale de France', source: 'https://commons.wikimedia.org/wiki/File:Ni%C5%BCnik_%C5%BCo%C5%82%C4%99dny_z_wzoru_wuntuberskiego.png',
  //   license: 'CC0 1.0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
  // }],
} satisfies JournalEntry
