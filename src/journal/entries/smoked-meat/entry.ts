import type { JournalEntry } from '../../model'
import pastirma from './pastirma.webp'

export default {
  id: 'smoked-meat',
  section: 'food',
  title: 'Smoked meat',
  icon: { paths: 'M12 2.5v3M10.5 4a1.5 1.5 0 1 0 3 0M9 7.5h6c1.2 3 3 5.8 3 9a6 6 0 0 1-12 0c0-3.2 1.8-6 3-9ZM9.2 13.5c2 1 3.6-.8 5.6.2M8.5 17c2.2.8 4.8.8 7 0' },
  paragraphs: [
    'At five in the afternoon their train reached Çetinkaya, where the line divides, and they had to change.[[p14-s23]][[p14-s24]] “For the first time since Erzurum” there was a chance to buy bread, smoked meat, {{biscuits|biscuits}}, {{peanuts|peanuts}} and {{figs|figs}}, “which we did not let slip.”[[p14-s25]]',
  ],
  figure: {
    src: pastirma, alt: 'Thin slices of dark red cured beef with a spiced crust, on a white plate beside tomato wedges',
    caption: 'Sliced pastırma, Turkish cured beef coated in a spice paste, with tomato. Modern photograph, cropped and resized. Pastırma is air-dried rather than smoked; Fritz doesn’t say what kind of “smoked meat” he bought at Çetinkaya.',
    creator: 'E4024', source: 'https://commons.wikimedia.org/wiki/File:Turkish_pastirma_and_ecologic_tomato.jpg',
    license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', modern: true,
  },
} satisfies JournalEntry
