import type { JournalEntry } from '../../model'

export default {
  id: 'pocketknife',
  section: 'kit',
  title: 'Strauss’s pocketknife',
  icon: { paths: 'M3 14.5h13a2.5 2.5 0 0 1 0 5H5.5A2.5 2.5 0 0 1 3 17ZM5 14.5l12.5-9c1.5 1 1.5 3.2 0 4.5L13 14.5M6.5 17h.01' },
  paragraphs: [
    'At Tahir, with villagers crowding the {{doctor|“Doctor,”}} Strauss ceremoniously pulled out his pocketknife, flipped it open, and signed to them to undress.[[p10-s24]]',
    'In Erzurum it served as a lancet: Strauss sterilized it over a match flame and drained the abscess on Fritz’s right heel.[[p13-s02]][[p13-s03]] In Istanbul he tried once more, but nothing came out.[[p15-s28]]',
  ],
} satisfies JournalEntry
