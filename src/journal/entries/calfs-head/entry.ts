import type { JournalEntry } from '../../model'
import calfsHead from './caillebotte-calfs-head.webp'

export default {
  id: 'calfs-head',
  section: 'food',
  title: 'Calf’s head',
  icon: { paths: 'M12 4.5c2.8 0 4.8 1.8 4.8 4.5 0 1.6-.6 3-1.3 4.3.8.7 1.3 1.7 1.3 2.9 0 2.1-1.7 3.8-3.8 3.8h-2c-2.1 0-3.8-1.7-3.8-3.8 0-1.2.5-2.2 1.3-2.9-.7-1.3-1.3-2.7-1.3-4.3 0-2.7 2-4.5 4.8-4.5ZM7.4 7.8C5.8 8.4 4.1 8 3 6.6c1.5-1 3.2-1.2 4.6-.5M16.6 7.8c1.6.6 3.3.2 4.4-1.2-1.5-1-3.2-1.2-4.6-.5M9.8 10h.01M14.2 10h.01M10.6 16.8h.01M13.4 16.8h.01M9.7 5.2 9 3.5M14.3 5.2l.7-1.7' },
  paragraphs: [
    'In snowbound Türkali, their travel companion, who lived somewhat more comfortably, invited them to eat.[[p09-s24]][[p09-s25]] A calf was slaughtered in the overcrowded room, and after hours of waiting the skinned head was served, lightly roasted, with bad flatbread and cheese.[[p09-s26]][[p09-s27]]',
    'Their host snipped off scraps of meat with a pocketknife, which they ate “with hunger and disgust”; the provisions they had bought in Karaköse were running out.[[p09-s28]]',
  ],
  // The painting's other half is a raw ox tongue: every view uses this crop, never the full picture.
  thumbPosition: 'top',
  figure: {
    src: calfsHead, alt: 'A painting of a skinned, pale calf’s head hanging from a hook against a grey-blue wall',
    caption: 'Gustave Caillebotte, Calf’s Head and Ox Tongue (detail), about 1882 (Art Institute of Chicago): a French butcher’s-shop still life.',
    creator: 'Gustave Caillebotte / Art Institute of Chicago', source: 'https://commons.wikimedia.org/wiki/File:Gustave_Caillebotte_-_Calf%27s_Head_and_Ox_Tongue_-_1999.561_-_Art_Institute_of_Chicago.jpg',
    license: 'Public domain', licenseUrl: 'https://commons.wikimedia.org/wiki/Template:PD-Art', diagram: true,
  },
} satisfies JournalEntry
