import type { JournalEntry } from '../../model'
import ruins from './erzincan-ruins-1939.webp'
import saltRuins from './salt-anatolia-ruins-1939.webp'
import vakitFrontPage from './vakit-1939-12-28.jpg'

export default {
  id: 'erzincan-relief',
  section: 'notes',
  title: 'The 1939 Erzincan Earthquake',
  paragraphs: [
    'The earthquake struck at 1:57 a.m. local time on December 27, 1939.',
    'Fritz was not there. He passed through the city about sixteen days later, and only in hindsight did he write that without their delays they would have landed “right in the middle of the earthquake.”[[p07-s03]][[p07-s04]]',
  ],
  timeline: true,
  items: [
    {
      date: 'Dec 27, 1939',
      label: 'The earthquake',
      paragraphs: [
        'The USGS lists a magnitude of 7.8 and 32,700 deaths. A 2022 study in the Royal Society’s Notes and Records gives close to 33,000 dead, 100,000 injured and 250,000 left homeless across the region. It estimates that the quake ruptured roughly 360 km of the North Anatolian Fault at the surface.',
      ],
    },
    {
      date: 'Dec 28, 1939',
      label: 'First reports',
      paragraphs: [
        'Istanbul’s Vakit led its front page with: “A bitter blow of nature: We have lost hundreds of our compatriots to the earthquake! Erzincan has become a ruin. The loss of life there could not be determined with certainty.” Those first figures were far below the final count.',
      ],
    },
    {
      date: 'About Jan 12, 1940',
      label: 'Fritz in Erzincan',
      paragraphs: [
        'During a four-hour stop he walked through the ruins of a city he called completely destroyed. Nothing had been cleared because of the bitter cold, and the few relief workers were caring for the injured in tents the cold got into.[[p14-s12]][[p14-s13]][[p14-s15]][[p14-s16]]',
        'He reported more than 13,000 dead out of 18,000 inhabitants.[[p14-s14]] That is the figure he gives for the city, not an official count, and it should not be compared directly with the regional totals above.',
      ],
    },
    {
      date: 'Jan 13, 1940',
      label: 'Fritz in Sivas',
      paragraphs: [
        'In the station police office he met a 14-year-old boy from Erzincan who had lost his parents and three brothers. The tracks were full of freight trains fitted out as makeshift hospitals for the injured from the earthquake zone.[[p14-s35]][[p14-s36]]',
      ],
    },
    {
      date: 'July 1944',
      label: 'Rebuilding',
      paragraphs: [
        'The Royal Society study documents Turkey’s request for information about earthquake-resistant concrete construction developed in California. In July 1944, Turkey adopted Law 4623, which set out measures to take before and after earthquakes.',
        'Erzincan was rebuilt after the earthquake. The map pin marks today’s city as an approximate location for Fritz’s visit, not the footprint of the 1939 town or its station.',
      ],
    },
  ],
  figure: {
    src: ruins,
    alt: 'A field of rubble and broken walls in a town, with a few damaged buildings and a fortress wall standing behind.',
    caption: 'Erzincan in ruins after the earthquake of December 1939. About sixteen days after the quake, Fritz walked through the destroyed city during a four-hour stop.',
    creator: 'Unknown photographer; Marmara University collection, via the “1939 Events Collage” on Wikimedia Commons', source: 'https://commons.wikimedia.org/wiki/File:1939_Events_Collage_V_1.1.jpg',
    license: 'PD-Turkey', licenseUrl: 'https://commons.wikimedia.org/wiki/Template:PD-Turkey',
  },
  additionalFigures: [{
    src: saltRuins,
    alt: 'Soldiers and townspeople stand beside the wreckage of collapsed timber-and-mud houses under bare winter trees, above a printed caption in French.',
    caption: '“Central Anatolia covered with ruins by the earthquake of December 27”: one of three press photographs on a page captioned in French, from the SALT Research archive in Istanbul.',
    creator: 'Unknown photographer (photo no. 39.671); SALT Research, FFTDOC01423A3', source: 'https://archives.saltresearch.org/handle/123456789/26001',
    license: 'Rights status unknown', licenseUrl: 'https://archives.saltresearch.org/handle/123456789/26001',
    diagram: true,
  }, {
    src: vakitFrontPage,
    alt: 'Masthead and banner headline from the front page of the Istanbul newspaper Vakit, dated Thursday, 28 Birincikânun 1939.',
    caption: 'Vakit (Istanbul), Thursday, December 28, 1939, the day after the earthquake: masthead and headline only, translated above. The masthead’s “Birincikânun” is the old Turkish name for December, although Commons catalogs the scan as January. The page reports the first, early casualty figures.',
    creator: 'Vakit Gazetesi; scan from İstanbul Üniversitesi Kütüphane ve Dokümantasyon Daire Başkanlığı',
    source: 'https://commons.wikimedia.org/wiki/File:Vakit_1939_birincikanun_28.pdf',
    license: 'PD-Turkey', licenseUrl: 'https://commons.wikimedia.org/wiki/Template:PD-Turkey',
    diagram: true,
  }],
  sources: [
    { label: 'USGS, Historic Earthquakes: Erzincan, Turkey, 1939 December 26 23:57 UTC (archived page)', url: 'https://webarchive.library.unt.edu/web/20090509190328/http://earthquake.usgs.gov/regional/world/events/1939_12_26.php' },
    { label: 'Tanfer Emin Tunç and Gökhan Tunç, “Transferring Technical Knowledge to Turkey: American Engineers, Scientific Experts, and the Erzincan Earthquake of 1939,” Notes and Records 76, no. 3 (2022): 387–406', url: 'https://doi.org/10.1098/rsnr.2020.0054' },
    { label: 'Vakit (Istanbul), December 28, 1939, front page (Wikimedia Commons)', url: 'https://commons.wikimedia.org/wiki/File:Vakit_1939_birincikanun_28.pdf' },
    { label: 'Resmî Gazete no. 5763 (July 22, 1944): Law 4623 on measures before and after earthquakes', url: 'https://www.resmigazete.gov.tr/arsiv/5763.pdf' },
    { label: 'Institution of Structural Engineers / EEFIT, Erzincan, Turkey field report: the city rebuilt after 1939', url: 'https://www.istructe.org/IStructE/media/Public/Resources/report-eefit-erzincan-turkey-20190812.pdf' },
  ],
} satisfies JournalEntry
