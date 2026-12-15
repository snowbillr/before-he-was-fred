import type { JournalEntry } from '../../model'
import karasu from './karasu-erzurum.webp'

export default {
  id: 'river-water',
  section: 'food',
  title: 'River water',
  icon: { paths: 'M8 3.5h8v8a4 4 0 0 1-8 0ZM10 7c1 .9 3 .9 4 0M10 9.8c1 .9 3 .9 4 0M3 19c1.5-1 3-1 4.5 0s3 1 4.5 0 3-1 4.5 0 3 1 4.5 0M5 22c1.5-1 3-1 4.5 0s3 1 4.5 0 3-1 4.5 0' },
  paragraphs: [
    'Held up at a landslide on the line to Erzincan, Fritz noted that the track was supposed to be clear in ten minutes.[[p14-s02]] “We were just down at the river for a drink,” he wrote, “using the shaving-water heater as a drinking cup.”[[p14-s03]]',
  ],
  figure: {
    src: karasu, alt: 'A shallow river with a wide gravel bed, green bushes, and snow-capped mountains behind',
    caption: 'The Karasu, a headwater of the Euphrates, on the high plain west of Erzurum in May 2007. The railway from Erzurum toward Erzincan follows its valley for much of the way. Fritz doesn’t name the river he drank from. Modern photograph, resized.',
    creator: 'Herbert Frank', source: 'https://commons.wikimedia.org/wiki/File:Anatolische_Hochebene_westlich_von_Erzurum_(40381780741).jpg',
    license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/', modern: true,
  },
} satisfies JournalEntry
