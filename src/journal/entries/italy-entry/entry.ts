import type { JournalEntry } from '../../model'

export default {
  id: 'italy-entry',
  section: 'stamps',
  title: 'Italy: entry, Brindisi',
  stamp: { country: 'ITALY', mark: 'ENTRY', place: 'BRINDISI', date: '23 JAN 1940', ink: '#14532d', shape: 'rect' },
  paragraphs: [
    'Their Italian visas came from Istanbul, where the travel agent fetched them while the travelers were being brought back to the police station.[[p17-s01]]',
    'The Egitto was due in Brindisi at noon on January 23, with a train for Naples at 1.[[p20-s12]] It arrived an hour early, “but our passport and customs inspections took so long that we only got to the station 10 minutes before the train left.”[[p20-s14]]',
    'Strauss got the small luggage aboard while Fritz tried to check the two large trunks, but the official had gone off to breakfast, and the train left without him.[[p20-s15]][[p20-s16]] They met again in Naples the next morning.[[p20-s19]]',
  ],
} satisfies JournalEntry
