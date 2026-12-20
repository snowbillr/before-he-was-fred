import type { JournalEntry } from '../../model'
import cittaDiBari from './citta-di-bari.png'
import cittaDiBariTripoli from './citta-di-bari-tripoli.png'

export default {
  id: 'citta-di-bari',
  section: 'transport',
  title: 'Città di Bari',
  icon: { paths: 'M2.5 11h19l-3 5h-13ZM5 11V8h13v3M8.5 8V5.5h2.5V8M7 13.5h.01M11 13.5h.01M15 13.5h.01', label: 'Bari' },
  paragraphs: [
    'The Città di Bari was an Adriatica passenger motorship built in Trieste in 1928. An Adriatica timetable from May 1938 lists it on a route linking Brindisi, Piraeus, Rhodes and Alexandria. That brochure does not establish its January 1940 schedule.',
    'Fritz and Strauss had booked the ship from Istanbul to Naples, but it sailed while they waited for their exit papers. They hoped to catch it at Piraeus, where their travel office expected it to call. Instead, they exchanged their tickets and boarded the Egitto there.[[p16-s20]][[p17-s05]][[p17-s11]][[p20-s03]][[p20-s07]]',
    'The Città di Bari was lost in a dockside fire and explosion at Tripoli on May 3, 1941. It was not the earlier ship of the same name torpedoed off Paxos in 1917.',
    'Distance traveled this way: none. Fritz and Strauss never boarded the Città di Bari.',
  ],
  figure: {
    src: cittaDiBari,
    alt: 'Broadside portrait of the passenger ship Città di Bari.',
    caption: 'Città di Bari, the steamer Fritz and Strauss tried twice to catch, on a retouched postcard dated between 1928 and 1940 by the file record.',
    creator: 'Unknown photographer; Navi e Armatori, image 10399',
    source: 'https://commons.wikimedia.org/wiki/File:MN_Citt%C3%A0_di_Bari1.PNG',
    license: 'PD-Italy, PD-1996', licenseUrl: 'https://commons.wikimedia.org/wiki/File:MN_Citt%C3%A0_di_Bari1.PNG#Licensing',
    diagram: true,
  },
  additionalFigures: [
    {
      src: cittaDiBariTripoli,
      alt: 'A cloud of smoke billowing above the port of Tripoli.',
      caption: 'The Città di Bari explosion in Tripoli on May 3, 1941, more than a year after the ship sailed from Istanbul without Fritz and Strauss.',
      creator: 'Luigi Dionisi; Cronologia, Luigi Dionisi biography',
      source: 'https://commons.wikimedia.org/wiki/File:Esplosione_CdBari.PNG',
      license: 'PD-Italy, PD-1996', licenseUrl: 'https://commons.wikimedia.org/wiki/File:Esplosione_CdBari.PNG#Licensing',
      diagram: true,
    },
  ],
} satisfies JournalEntry
