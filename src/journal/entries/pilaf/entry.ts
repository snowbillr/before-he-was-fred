import type { JournalEntry } from '../../model'
import chelow from './chelow-tahdig.webp'

export default {
  id: 'pilaf',
  section: 'food',
  title: 'Pilaf',
  subtitle: '“Pillow”',
  icon: { paths: 'M2.5 17.5h19M5 17.5c1 1.6 13 1.6 14 0M5 17.5c0-4.5 3-8 7-8s7 3.5 7 8M9 13.5l.9-.4M12 12l.9.3M14.6 14l.8-.5M11 15.4l.9-.2' },
  paragraphs: [
    'Abdil’s lunch in Bazargan was excellent, Fritz wrote, “consisting for the last time of genuine Iranian pilaf,” with roast chicken, potatoes, flatbread and grapes. They ate it squatting on a mat.[[p04-s23]][[p04-s26]]',
    'Fritz typed the word “Pillow.”[[p04-s26]]',
  ],
  figure: {
    src: chelow, alt: 'A mound of white long-grain rice topped with saffron rice, ringed by golden slices of crisp potato',
    caption: 'Persian steamed rice (chelow) topped with saffron rice and ringed with potato tahdig, the crisp layer from the bottom of the pot. Modern photograph, resized; it shows Iranian rice cooking in general, not Abdil’s pilaf.',
    creator: 'Roozitaa', source: 'https://commons.wikimedia.org/wiki/File:Chelow_With_tadig.jpg',
    license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/', modern: true,
  },
} satisfies JournalEntry
