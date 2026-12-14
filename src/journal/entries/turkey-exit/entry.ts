import type { JournalEntry } from '../../model'

export default {
  id: 'turkey-exit',
  section: 'stamps',
  title: 'Turkey: exit visa, Istanbul',
  subtitle: 'with an expulsion order',
  stamp: { country: 'TURKEY', mark: 'EXIT VISA', place: 'ISTANBUL', date: '19 JAN 1940', ink: '#3f2a1d', shape: 'rect' },
  paragraphs: [
    'The Istanbul police threatened court and fines because the travelers had exceeded the 24-hour registration period and had been in the country longer than 14 days.[[p16-s01]] At the hearing, a sentence of 14 days in prison and a 25-lira fine was handed down, then waived because it was their first offence.[[p16-s37]][[p16-s39]]',
    'They were taken to the main police station to collect their exit visas, and then to the fingerprint department, where a card for another Fritz whose father was also named Wilhelm held them up until photographs proved the other man was bald.[[p17-s02]][[p17-s06]][[p17-s07]]',
    '“By half past 5 we finally had not only the exit visas but also the expulsion order to leave the country that same day.”[[p17-s08]] They left that night on the Orient Express, in a compartment of their own with a policeman, who stayed with them until the morning.[[p17-s20]][[p17-s23]]',
  ],
} satisfies JournalEntry
