import type { JournalEntry } from '../../model'
import earthquakeMap from './earthquakes-in-turkey.webp'
import vakitFrontPage from './vakit-1939-12-28.jpg'

export default {
  id: 'erzincan-relief',
  section: 'notes',
  title: 'The 1939 Erzincan Earthquake',
  paragraphs: [
    'The earthquake struck at 1:57 a.m. local time on December 27, 1939. International catalogs such as the USGS list it as 23:57 UTC on December 26; that is the same moment, not a disagreement about the date.',
    'Fritz was not there. He passed through the city about sixteen days later, and only in hindsight did he write that without their delays they would have landed “right in the middle of the earthquake.”[[p07-s03]][[p07-s04]]',
  ],
  items: [
    {
      label: 'Dec 27, 1939 · The regional toll',
      paragraphs: [
        'The USGS lists a magnitude of 7.8 (surface-wave scale) and 32,700 deaths. A 2022 study in the Royal Society’s Notes and Records gives close to 33,000 dead, 100,000 injured and 250,000 left homeless across the region. It estimates that the quake ruptured roughly 360 km of the North Anatolian Fault at the surface.',
      ],
    },
    {
      label: 'Dec 28 · First reports',
      paragraphs: [
        'Istanbul’s Vakit led its front page with: “A bitter blow of nature: We have lost hundreds of our compatriots to the earthquake! Erzincan has become a ruin. The loss of life there could not be determined with certainty.” Those first figures were far below the final count.',
      ],
    },
    {
      label: 'About Jan 12, 1940 · What Fritz saw in Erzincan',
      paragraphs: [
        'During a four-hour stop he walked through the ruins of a city he called completely destroyed. Nothing had been cleared because of the bitter cold, and the few relief workers were caring for the injured in tents the cold got into.[[p14-s12]][[p14-s13]][[p14-s15]][[p14-s16]]',
        'He reported more than 13,000 dead out of 18,000 inhabitants.[[p14-s14]] That is the figure he gives for the city, not an official count, and it should not be compared directly with the regional totals above.',
      ],
    },
    {
      label: 'Jan 13 · What Fritz saw in Sivas',
      paragraphs: [
        'In the station police office he met a 14-year-old boy from Erzincan who had lost his parents and three brothers. The tracks were full of freight trains fitted out as makeshift hospitals for the injured from the earthquake zone.[[p14-s35]][[p14-s36]]',
      ],
    },
    {
      label: 'Afterward · Rebuilding',
      paragraphs: [
        'The Royal Society study documents Turkey’s request for information about earthquake-resistant concrete construction developed in California. In July 1944, Turkey adopted Law 4623, which established measures to take before and after earthquakes.',
        'Erzincan was rebuilt after the earthquake. The map pin marks today’s city as an approximate location for Fritz’s visit, not the footprint of the 1939 town or its station.',
      ],
    },
  ],
  figure: {
    src: vakitFrontPage,
    alt: 'Masthead and banner headline from the front page of the Istanbul newspaper Vakit, dated Thursday, 28 Birincikânun 1939.',
    caption: 'Vakit (Istanbul), Thursday, December 28, 1939, the day after the earthquake: masthead and headline only, translated above. The masthead’s “Birincikânun” is the old Turkish name for December, although Commons catalogs the scan as January. The page reports early figures, not the final toll, and shows nothing Fritz saw.',
    creator: 'Vakit Gazetesi; scan from İstanbul Üniversitesi Kütüphane ve Dokümantasyon Daire Başkanlığı',
    source: 'https://commons.wikimedia.org/wiki/File:Vakit_1939_birincikanun_28.pdf',
    license: 'PD-Turkey', licenseUrl: 'https://commons.wikimedia.org/wiki/Template:PD-Turkey',
    diagram: true,
  },
  additionalFigures: [
    {
      src: earthquakeMap,
      alt: 'Map of Turkey and neighboring areas showing earthquake locations, magnitudes and depths from 1900 to 2020.',
      caption: 'Earthquakes in Turkey, 1900–2020. This modern map shows the wider seismic setting, not the damage or Fritz’s route in 1939. Rendered from the original SVG.',
      creator: 'Phoenix7777',
      source: 'https://commons.wikimedia.org/wiki/File:Map_of_earthquakes_in_Turkey_1900-2020.svg',
      license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
      modern: true, diagram: true,
    },
  ],
} satisfies JournalEntry
