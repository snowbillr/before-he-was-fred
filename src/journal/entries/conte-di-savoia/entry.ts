import type { JournalEntry } from '../../model'
import contePassengerManifest from './conte-di-savoia-manifest.jpg'
// TODO(image): download https://upload.wikimedia.org/wikipedia/commons/3/36/%C2%ABConte_Di_Savoia%C2%BB_durante_le_sue_prove_in_mare.JPG
// resize it to ~1280px wide, save it as ./conte-di-savoia-1932.webp, then uncomment this import and the additionalFigures below.
// import conteSeaTrials from './conte-di-savoia-1932.webp'

export default {
  id: 'conte-di-savoia',
  section: 'transport',
  title: 'Conte di Savoia',
  icon: { paths: 'M2.5 11h19l-3 5h-13ZM4.5 11V8h15v3M8 8V4.5h2.5V8M13.5 8V4.5H16V8M7 13.5h.01M10.5 13.5h.01M14 13.5h.01', label: 'Savoia' },
  paragraphs: [
    'On the passenger manifest for the Conte di Savoia, Justin Strauss is on row 11 and Fritz Riesenfeld on row 12. List 18 records them sailing third class from Naples on January 24 and arriving in New York on February 1, 1940. Both men are listed as dentists whose last permanent residence was Teheran, Iran. Strauss’s final destination is recorded as New York, N.Y., and Fritz’s as Brooklyn, N.Y.',
    'The Conte di Savoia and its running mate Rex served the Italian Line’s express route between Genoa and New York. After war broke out in September 1939, the Conte di Savoia kept sailing with neutrality markings on its sides. Fritz recalled that most of their fellow passengers were emigrants coming from Germany.[[p20-s27]]',
    'The Italian Line promoted the liner’s three Sperry gyroscopic stabilizers with the claim that it was “the ship that doesn’t roll.” Fritz remembered waves hammering their outside cabin, and he spent much of the Atlantic crossing on the edge of seasickness.[[p20-s25]][[p20-s35]]',
  ],
  figure: {
    src: contePassengerManifest,
    alt: 'Passenger manifest detail. Row 11 lists Strauss, Justin, age 28, dentist; row 12 lists Riesenfeld, Fritz, age 27, dentist.',
    caption: 'List 18, departure sheet (cropped to show rows 11 and 12). The next scan in the reel gives the New York arrival date and reads “Third-Class Passengers Only.”',
    creator: 'U.S. Immigration and Naturalization Service, National Archives (NARA T715, reel 6439)',
    source: 'https://archive.org/details/passengercrewlis6439unit/page/n133/mode/1up',
    license: 'Public domain', licenseUrl: 'https://commons.wikimedia.org/wiki/Template:PD-USGov',
    diagram: true,
  },
  // additionalFigures: [{
  //   src: conteSeaTrials, alt: 'The liner Conte di Savoia at sea, with its two funnels',
  //   caption: 'The Conte di Savoia, the liner that carried Fritz and Strauss to New York, on its sea trials in the Gulf of Trieste, 1932.',
  //   creator: 'Unknown photographer', source: 'https://commons.wikimedia.org/wiki/File:%C2%ABConte_Di_Savoia%C2%BB_durante_le_sue_prove_in_mare.JPG',
  //   license: 'Public domain', licenseUrl: 'https://commons.wikimedia.org/wiki/File:%C2%ABConte_Di_Savoia%C2%BB_durante_le_sue_prove_in_mare.JPG',
  // }],
} satisfies JournalEntry
