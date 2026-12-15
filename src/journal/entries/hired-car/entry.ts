import type { JournalEntry } from '../../model'

export default {
  id: 'hired-car',
  section: 'transport',
  title: 'The hired car',
  icon: { paths: 'M3 16v-3.5l2.5-4.5h8l3.5 4.5h3.5V16ZM9.5 8v4.5M4 12.5h13M5.5 16.5a2 2 0 1 0 4 0 2 2 0 1 0-4 0M14.5 16.5a2 2 0 1 0 4 0 2 2 0 1 0-4 0' },
  paragraphs: [
    'The journey began in a car with a chauffeur. When it came to pick them up in Tehran, the parting became a certainty, and it hit them hard.[[p01-s08]] At five o’clock they drove off: an Armenian girl beside the chauffeur, and the three men in the back, Fritz in the middle.[[p01-s15]]',
    'The car carried them through Qazvin and Zanjan to Tabriz. Before lunch in Mianeh it crossed a high, heavily snowed mountain range where many other cars had got stuck, and after Mianeh it wound up a high mountain in endless switchbacks, where the chauffeur pointed out the spot where two Turkish planes had crashed.[[p02-s09]][[p02-s13]] At 6:30 that evening they were in Tabriz.[[p02-s13]] The letter doesn’t name the make of the car.',
  ],
} satisfies JournalEntry
