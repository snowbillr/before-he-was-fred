import type { JournalEntry } from '../../model'

export default {
  id: 'motorboat-and-tug',
  section: 'transport',
  title: 'The motorboat and the tug',
  icon: { paths: 'M3 13h12.5l5.5-2-3 6H5.5ZM7.5 13v-3h5v3M10 10V7.5M3 20.5c1.5 0 1.5-1 3-1s1.5 1 3 1 1.5-1 3-1 1.5 1 3 1 1.5-1 3-1 1.5 1 3 1' },
  paragraphs: [
    'At Piraeus a motorboat took them out to the {{egitto|Egitto}}. Their Greek money had run out, so Fritz paid the porters and the motorboat in dollars. They reached the ship at the last second.[[p20-s04]][[p20-s05]]',
    'That afternoon, at the Isthmus of Corinth, a small tug towed the Egitto through the narrow canal, which Fritz called “a marvel of engineering.”[[p20-s10]]',
    'Distance traveled this way: not measured on its own. The map doesn’t draw the motorboat ride or the tow as separate legs; both are part of the Egitto’s crossing.',
  ],
} satisfies JournalEntry
