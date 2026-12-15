import type { JournalEntry } from '../../model'
import ankaraStation from './ankara-station.jpg'

export default {
  id: 'ankara-beer',
  section: 'food',
  title: 'Ankara beer',
  icon: { paths: 'M10 2.5h4M10.5 2.5v4.3c-2 1-3 2.5-3 4.7v8.5a1.5 1.5 0 0 0 1.5 1.5h6a1.5 1.5 0 0 0 1.5-1.5v-8.5c0-2.2-1-3.7-3-4.7V2.5M7.5 13h9v4.5h-9Z' },
  paragraphs: [
    'In the station restaurant in Ankara they sat at white-covered tables for their first warm meal in four days.[[p15-s01]] “With it we drank a bottle of excellent Ankara beer.”[[p15-s02]]',
  ],
  figure: {
    src: ankaraStation, alt: 'Ankara station’s stone façade with tall windows and a red Ankara Garı sign',
    caption: 'Ankara’s 1937 station building, photographed in 2020. Fritz and Strauss drank their Ankara beer in the station restaurant.',
    creator: 'Abu aamir', source: 'https://commons.wikimedia.org/wiki/File:Ankara_Gari.jpg',
    license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', modern: true,
  },
} satisfies JournalEntry
