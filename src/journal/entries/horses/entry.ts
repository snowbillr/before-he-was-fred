import type { JournalEntry } from '../../model'

export default {
  id: 'horses',
  section: 'transport',
  title: 'The horses',
  subtitle: '“Pferde”',
  icon: { paths: 'M10.5 21v-4.6c0-.9-.4-1.6-1.2-2L5.6 15.6c-1.4.5-2.6-.2-2.6-1.4 0-.5.2-1 .5-1.4L8 6.2 8.4 2.5l2 2.3 1.5-2.3.8 2.6c3.7 1.3 6.3 5 6.3 9.6V21M9.4 8.4h.01M5.3 12.9h.01M12.7 5.1c1.7.3 3 1.3 3.9 2.6M15 4.6c1.7.6 3 1.8 3.8 3.4' },
  travelled: [
    '3/broken-axle',
    '3/first-sled-day',
    '3/failed-crossing',
    '3/tahir-whiteout',
    '3/tahir-crossing',
    '4/delal-to-horasan',
    '4/horasan-to-hasankale',
    '4/hasankale-to-erzurum',
  ],
  paragraphs: [
    'For a week, horses did the work the trucks could not. The ones pulling their sled out of Karaköse “did not look particularly trustworthy,” Fritz wrote, “but made an honest effort.”[[p08-s04]]',
    'In the whiteout below the Tahir crest the horses stood stuck in the snow above their knees.[[p08-s39]] The drivers unharnessed them, and as they were led back past the sleds one fell and rolled 3 m down the slope; a path was dug to the side to get it back up.[[p08-s49]][[p08-s53]][[p09-s04]] On the way back down Fritz and Strauss sometimes rode the horses, but soon froze stiff for lack of movement.[[p09-s09]]',
    'Out of Delal they had “the worst horses” of the four sleds, and although their driver beat the poor animals constantly, the pace was pathetic.[[p10-s40]][[p10-s47]]',
  ],
} satisfies JournalEntry
