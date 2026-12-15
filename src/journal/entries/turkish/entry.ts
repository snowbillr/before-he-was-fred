import type { JournalEntry } from '../../model'
import { CountingCard } from './CountingCard'

export default {
  id: 'turkish',
  section: 'languages',
  title: 'Turkish',
  icon: { paths: 'M4.5 3.5h15v13h-15ZM10.5 7.2l2-1.5V13M10.5 13h4', label: 'bir' },
  paragraphs: [
    'Before they had any Turkish, they pointed. In Bayazit they went into an eatery’s kitchen, looked into the twenty or so pots on the stove, and pointed at what they wanted.[[p04-s35]][[p04-s36]] At the village headman’s house in Taşlıçay “communication was impossible,” but they conversed “excellently” with their hands over tea.[[p06-s29]][[p06-s30]]',
    'Snowbound there, waiting for gasoline, they first learned the Turkish numbers. Then Fritz made a list of the most important words, the ones they needed constantly, and only then began his letter.[[p06-s36]]',
    'Turkish had been written in a Latin-based alphabet only since 1928, when it replaced the Arabic script. Even so, the one sign Fritz quotes from Turkey is in English: Istanbul’s farewell poster.[[p17-s21]]',
  ],
  widget: CountingCard,
} satisfies JournalEntry
