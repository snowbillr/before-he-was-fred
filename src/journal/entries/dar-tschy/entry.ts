import type { JournalEntry } from '../../model'
import cinnamonTea from './cinnamon-tea.webp'

export default {
  id: 'dar-tschy',
  section: 'food',
  title: 'Dar-tschy',
  icon: { paths: 'M5 10h10l-1 8.5a2 2 0 0 1-2 1.8H8a2 2 0 0 1-2-1.8ZM13.5 3.8l5.5 8.4M15.8 2.6l5.5 8.4M13.5 3.8l2.3-1.2M19 12.2l2.3-1.2M8 7.5c-.6-.8.6-1.6 0-2.4M11 7.5c-.6-.8.6-1.6 0-2.4' },
  paragraphs: [
    'After snow stopped their train in Turkey, Fritz found bread, {{spicy-sausages|spicy sausages}} and a hot red drink he called Dar-tschy. It tasted of cinnamon.[[p13-s35]][[p13-s36]]',
    'The name sounds like Persian dārčīn (cinnamon), and hot cinnamon tea—a cinnamon infusion—is the most likely match. The letter doesn’t establish how his cup was made, what made it red, or whether it contained tea leaves.',
  ],
  figure: {
    src: cinnamonTea, alt: 'A tulip-shaped Turkish tea glass of clear red cinnamon tea on a saucer',
    caption: 'Cinnamon tea (tarçın çayı) in a Turkish tea glass: a drink like the red, cinnamon-tasting “Dar-tschy” Fritz found near Erzincan. Modern photograph, resized.',
    creator: 'Hari1414', source: 'https://commons.wikimedia.org/wiki/File:Tar%C3%A7%C4%B1n_%C3%A7ay%C4%B1_2013-11-23_01-56.jpg',
    license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/', modern: true,
  },
} satisfies JournalEntry
