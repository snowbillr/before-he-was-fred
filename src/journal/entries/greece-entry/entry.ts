import type { JournalEntry } from '../../model'

export default {
  id: 'greece-entry',
  section: 'stamps',
  title: 'Greece: entry, Pythion',
  stamp: { country: 'GREECE', mark: 'ENTRY', place: 'PYTHION', date: '20 JAN 1940', ink: '#1e3a8a', shape: 'round' },
  paragraphs: [
    'In the morning their police escort left them, and at the next station they were in Pythion, Greece, where they had to change trains.[[p17-s23]] Pythion is the first Greek stop Fritz names. The connecting train to Athens had already gone because their express was late, and the next one was not due for 24 hours.[[p17-s24]]',
    'They endured the customs inspection and had to have the large trunks and the stove sealed and checked, which cost a lot of money. They spent the night in the station waiting room.[[p17-s26]][[p17-s27]]',
  ],
} satisfies JournalEntry
