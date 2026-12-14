import type { JournalEntry } from '../../model'

export default {
  id: 'iraqi-banknote',
  section: 'money',
  title: 'The Iraqi banknote',
  icon: { paths: 'M3 4.5h18v10H3ZM10.3 7.8a1.8 1.8 0 1 1 2.7 1.6c-.6.4-1 .8-1 1.5v.3M12 13h.01' },
  converter: { currency: 'toman', amount: 10 },
  paragraphs: [
    'At Bazargan the customs director remarked that they couldn’t exchange their toman in Turkey anyway, and produced an Iraqi note, which Fritz bought for 10 toman.[[p04-s15]] The denomination is unclear in the scan.',
    'His assistant followed the example with {{border-swap|the border swap}}.[[p04-s16]]',
  ],
} satisfies JournalEntry
