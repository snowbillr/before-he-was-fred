import type { JournalEntry } from '../../model'
import cadburyCocoa from './cadbury-cocoa-1900.webp'

export default {
  id: 'cocoa',
  section: 'food',
  title: 'Cocoa',
  icon: { paths: 'M5 9.5h11v2.5a5.5 5.5 0 0 1-11 0ZM16 10.5h1a2 2 0 0 1 0 4h-1.6M3 19.5h15M5.6 11.5h9.8M9 7c-.6-.8.6-1.6 0-2.4M12 7c-.6-.8.6-1.6 0-2.4' },
  paragraphs: [
    'On their evening in Erzurum they went into a small café with a radio “from which oriental music constantly poured at the greatest volume,” and drank cocoa and ate {{cake|cake}}.[[p11-s38]]',
  ],
  figure: {
    src: cadburyCocoa, alt: 'A drawing of a snowy inn yard where a woman hands a steaming cup up to passengers on a horse-drawn coach, above the words Cadbury’s Cocoa',
    caption: 'An advertisement for Cadbury’s Cocoa drawn by Cecil Aldin, from The Illustrated London News, January 20, 1900. Its winter travelers are taking a hot cup at an inn; it shows nothing of the Erzurum café.',
    creator: 'Cecil Aldin', source: 'https://commons.wikimedia.org/wiki/File:Cadbury_cocoa_ad_1900.jpg',
    license: 'Public domain', licenseUrl: 'https://commons.wikimedia.org/wiki/Template:PD-Art',
  },
} satisfies JournalEntry
