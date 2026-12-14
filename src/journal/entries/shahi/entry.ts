import type { JournalEntry } from '../../model'

export default {
  id: 'shahi',
  section: 'money',
  title: 'Shahi',
  icon: { paths: 'M12 7a3.5 3.5 0 1 1-7 0a3.5 3.5 0 1 1 7 0ZM19 10a3.5 3.5 0 1 1-7 0a3.5 3.5 0 1 1 7 0ZM8.5 6v2M15.5 9v2', label: 'shahi' },
  converter: { currency: 'shahi', amount: 10 },
  paragraphs: [
    'The smallest coin in the letter: 20 shahi made a kran, 200 a toman. On the night bus to Khoy the host asked 2 kran for nine glasses of tea and immense amounts of bread and cheese, expecting to be bargained down. When they paid 10 shahi on top, he was visibly affected.[[p03-s03]]',
  ],
} satisfies JournalEntry
