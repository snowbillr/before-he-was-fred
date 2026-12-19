import type { JournalEntry } from '../../model'
import lighvanCheese from './lighvan-cheese.webp'

export default {
  id: 'sheeps-cheese',
  section: 'food',
  title: 'Sheep’s cheese',
  icon: { paths: 'M3 13.5 15.5 7l5.5 4v7.5H3ZM3 13.5h18M8 16a1 1 0 1 0 2 0 1 1 0 1 0-2 0M14 15.3a.8.8 0 1 0 1.6 0 .8.8 0 1 0-1.6 0M17.5 12a.6.6 0 1 0 1.2 0 .6.6 0 1 0-1.2 0' },
  paragraphs: [
    'At a supper stop halfway from Tabriz to Khoy, with their provisions run out, they ordered bread and cheese.[[p02-s34]][[p02-s36]] They got {{lavash|“hand towels”}} of the best quality and sheep’s cheese, which they “really relished,” along with the last two pickled cucumbers.[[p02-s37]][[p03-s01]][[p03-s02]]',
    'Bread and cheese with tea became a standby. They “stuffed our bellies full” with it again at Maku before their first ride in the Chevrolet.[[p03-s31]]',
  ],
  figure: {
    src: lighvanCheese, alt: 'Blocks of white cheese in brine in rows of plastic tubs',
    caption: 'Lighvan cheese, a white sheep’s-milk cheese from the village of Lighvan near Tabriz, in brine. Fritz ate sheep’s cheese on the road from Tabriz to Khoy. Modern photograph, resized.',
    creator: 'Fars News Agency', source: 'https://commons.wikimedia.org/wiki/File:Lighvan_cheese_1.jpg',
    license: 'CC BY 4.0', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/', modern: true,
  },
} satisfies JournalEntry
