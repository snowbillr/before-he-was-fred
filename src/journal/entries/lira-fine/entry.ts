import type { JournalEntry } from '../../model'

export default {
  id: 'lira-fine',
  section: 'money',
  title: 'The 25-lira fine',
  icon: { paths: 'M12.6 3.4l5.7 5.7-2.1 2.1-5.7-5.7ZM14.4 8.1l-8.2 8.2M4 21h10M16.5 15l4 4M20.5 15l-4 4' },
  converter: { currency: 'lira', amount: 25 },
  paragraphs: [
    'On sailing day in Istanbul, after a two-minute hearing, their agent reported that the judge had sentenced them to 14 days in prison and a fine of 25 lira.[[p16-s37]] There was no answer to that, Fritz wrote; but after a while the agent added that the penalty was waived because it was the first time.[[p16-s39]]',
  ],
} satisfies JournalEntry
