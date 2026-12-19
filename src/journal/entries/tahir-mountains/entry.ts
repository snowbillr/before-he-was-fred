import type { JournalEntry } from '../../model'
import agriTopography from './agri-topography.png'

export default {
  id: 'tahir-mountains',
  section: 'notes',
  title: 'The Tahir Mountains',
  paragraphs: [
    'On New Year’s Day Fritz described the climb from Eleşkirt and the high mountains still ahead of them at Türkali.[[p08-s25]][[p08-s27]] On the second attempt, on January 6, he wrote that they reached the “Passhöhe des Tahir Gebirges,” the pass summit of the Tahir Mountains.[[p10-s14]]',
    'The regional development agency SERKA’s Ağrı Discovery Guide lists Tahir among the northern mountain ranges. The Türkiye Culture Portal’s inventory places Tahir Gediği on Saç Dağı along the Erzurum–Eleşkirt road. These sources locate the regional feature, not the exact 1940 track, crest, or point where the travelers turned back in the whiteout.',
  ],
  figure: {
    src: agriTopography,
    alt: 'A relief map of Ağrı province showing mountains and valleys.',
    caption: 'A modern relief map of Ağrı province (2022). It shows the mountains and plains of the province the travelers crossed.',
    creator: 'Tschubby and GrandEscogriffe',
    source: 'https://commons.wikimedia.org/wiki/File:A%C4%9Fr%C4%B1_topographic_location_map.png',
    license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    modern: true,
  },
  sources: [
    { label: 'Serhat Development Agency (SERKA), Ağrı Turizm Keşif Rehberi (2012), PDF', url: 'https://www.serka.gov.tr/assets/upload/dosyalar/agri-turizm-kesif-rehberi.pdf' },
    { label: 'Türkiye Kültür Portalı, Tahir Geçidi Şehitliği (culture inventory, Ağrı)', url: 'https://kulturportali.gov.tr/turkiye/agri/kulturenvanteri/tahir-gecidi-sehitligi' },
  ],
} satisfies JournalEntry
