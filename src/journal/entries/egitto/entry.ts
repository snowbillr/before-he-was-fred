import type { JournalEntry } from '../../model'
import egitto from './egitto.jpg'

export default {
  id: 'egitto',
  section: 'transport',
  title: 'Egitto',
  icon: { paths: 'M2.5 11h19l-3 5h-13ZM5 11V8h13v3M8.5 8V5.5h2.5V8M7 13.5h.01M11 13.5h.01M15 13.5h.01', label: 'Egitto' },
  travelled: [
    '5/piraeus-to-brindisi',
  ],
  paragraphs: [
    'The Egitto was an Adriatica motorship built in 1928 and a sister ship of the Città di Bari. Fritz called it a “3,500-ton luxury steamer,” though the food did not live up to the description. That was his estimate, not an official measurement.[[p20-s07]]',
    'From Fritz’s account, the Egitto sailed from Piraeus around noon on January 22, 1940, and a tug pulled it through the Corinth Canal. It was due in Brindisi at noon on January 23 and arrived an hour early. Those dates and times come from the letter, not a confirmed Adriatica timetable.[[p20-s01]][[p20-s10]][[p20-s12]][[p20-s14]]',
  ],
  figure: {
    src: egitto,
    alt: 'Side view of the passenger ship Egitto.',
    caption: 'Egitto, the steamer that carried Fritz and Strauss from Piraeus, on a postcard dated between 1928 and 1940 by the file record.',
    creator: 'Unknown photographer; Navi e Armatori, image 10401',
    source: 'https://it.wikipedia.org/wiki/File:MN_Egitto1.jpg',
    license: 'PD-Italia', licenseUrl: 'https://it.wikipedia.org/wiki/Template:PD-Italia',
    diagram: true,
  },
} satisfies JournalEntry
