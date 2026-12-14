import type { JournalEntry } from '../../model'
import dentalTray from './dental-impression-tray.jpg'

export default {
  id: 'dental-impression-trays',
  section: 'kit',
  title: 'Dental impression trays',
  icon: { paths: 'M5 5v5a7 7 0 0 0 14 0V5h-3v5a4 4 0 0 1-8 0V5ZM12 17v4.5' },
  paragraphs: [
    'An impression tray (Abdrucklöffel in German) holds soft material against the teeth and gums. When that material sets, it leaves a negative mold of the patient’s mouth. The Science Museum Group records an English lower tray of nickel-plated brass dated 1920–40; the letter doesn’t describe the shape or material of the trays Strauss carried.',
    'In Erzurum, Strauss brought out a few trays to show guests how little equipment they had, and one guest bought four for 4.50 Turkish lira in all. Fritz joked that the buyer might bring them home as cookie molds; he didn’t know what they would be used for. The money paid for a proper meal and cocoa while they waited for the train to run again.[[p12-s35]][[p12-s36]][[p12-s37]][[p13-s14]]',
  ],
  figure: {
    src: dentalTray, alt: 'Two horseshoe-shaped metal impression trays with short handles, one with holes in the bowl.',
    caption: 'Historic lower impression trays of unknown date and provenance. These are not Strauss’s trays. Resized from the original photograph.',
    creator: 'Dentina54', source: 'https://commons.wikimedia.org/wiki/File:ZM_historische_Instrumente_(7).jpg',
    license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  },
} satisfies JournalEntry
