import type { JournalEntry } from '../../model'

export default {
  id: 'dollars',
  section: 'money',
  title: 'U.S. dollars',
  icon: { paths: 'M3 4.5h18v10H3ZM13.6 7.3c-.4-.5-1-.8-1.7-.8-1 0-1.9.5-1.9 1.4 0 1.9 3.8 1 3.8 3 0 .9-.9 1.4-1.9 1.4-.8 0-1.5-.3-1.9-.9M12 5.5v1M12 12.3v1', label: 'USD' },
  converter: { currency: 'usd' },
  paragraphs: [
    'Fritz carried U.S. dollars for the journey. In Istanbul he showed his wallet with “Sommerchen’s dollars,” from which the onward journey would be paid, to get his papers.[[p16-s35]] At Piraeus, out of Greek money, he paid the porters and the motorboat out to the Egitto in dollars.[[p20-s04]]',
  ],
} satisfies JournalEntry
