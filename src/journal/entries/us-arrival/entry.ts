import type { JournalEntry } from '../../model'

export default {
  id: 'us-arrival',
  section: 'stamps',
  title: 'United States: arrival, New York',
  stamp: { country: 'UNITED STATES', mark: 'ARRIVED', place: 'PORT OF NEW YORK', date: '1 FEB 1940', ink: '#312e81', shape: 'rect' },
  paragraphs: [
    '“It was far more impressive than in all the cinemas put together when the skyscrapers of Manhattan rose out of the haze”: the end, Fritz wrote, of “our remarkable journey!”[[p20-s38]]',
    'The Conte di Savoia passenger manifest, List 18, dates the arrival to February 1, 1940. The letter does not give the berth or describe immigration checks. Writing from Brooklyn on February 21, Fritz said they had reached their goal safe and sound three weeks earlier.[[p15-s09]][[p15-s10]]',
  ],
} satisfies JournalEntry
