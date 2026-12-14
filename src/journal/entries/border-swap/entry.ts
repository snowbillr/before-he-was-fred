import type { JournalEntry } from '../../model'

export default {
  id: 'border-swap',
  section: 'money',
  title: 'The border swap',
  subtitle: '14 toman for 7 lira',
  icon: { paths: 'M2.5 3.5h9V9h-9ZM12.5 15h9v5.5h-9ZM14 6.3h5.5l-2-2M10 17.8H4.5l2 2' },
  converter: { currency: 'toman', amount: 14 },
  paragraphs: [
    'Spurred on by the director’s good example, his assistant brought out 7 Turkish lira, and Fritz gave him 14 toman for them: 2 toman to the lira.[[p04-s16]] That left him only a little over 10 toman, which Strauss was holding for him.[[p04-s17]]',
    'It is the one exchange rate the letter records, and the converter uses it for its “Bazargan swap” line.',
  ],
} satisfies JournalEntry
