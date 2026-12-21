import type { JournalEntry } from '../../model'
import pasinlerSheet from './pasinler-sheet-1941-tahir.webp'
import tahirMap from './tahir-mountains-map.webp'

export default {
  id: 'tahir-mountains',
  section: 'notes',
  title: 'The Tahir Mountains',
  paragraphs: [
    'On New Year’s Day Fritz described the climb from Eleşkirt and the high mountains still ahead of them at Türkali.[[p08-s25]][[p08-s27]] On the second attempt, on January 6, he wrote that they reached the “Passhöhe des Tahir Gebirges,” the pass summit of the Tahir Mountains.[[p10-s14]]',
    'The regional development agency SERKA’s Ağrı Discovery Guide lists Tahir among the northern mountain ranges. The Türkiye Culture Portal’s inventory places Tahir Gediği on Saç Dağı along the Erzurum–Eleşkirt road. These sources locate the regional feature, not the exact 1940 track, crest, or point where the travelers turned back in the whiteout.',
  ],
  figure: {
    src: tahirMap,
    alt: 'A relief map of the western part of Ağrı province, marked with the Tahir Mountains and the Tahir Pass west of Eleşkirt, and a dashed route from Karaköse through Eleşkirt and over the pass toward Horasan.',
    caption: 'The Tahir Mountains and the Tahir Pass, where the road from Eleşkirt climbs toward Erzurum, on a modern relief map of Ağrı province. The dashed line follows the travelers’ route from Karaköse over the pass to Horasan, drawn through this site’s waypoints; the pass is placed approximately.',
    creator: 'Tschubby and GrandEscogriffe (base map, 2022); labels and route added for this site', source: 'https://commons.wikimedia.org/wiki/File:A%C4%9Fr%C4%B1_topographic_location_map.png',
    license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    diagram: true,
  },
  additionalFigures: [{
    src: pasinlerSheet,
    alt: 'Detail of an old topographic map with brown contours: the main road climbs from Velibaba Pass past Hedik and the Kız Kasan Pass over Saç Hill to the village of Tahir, with an arrow marked Eleşkirt at the edge.',
    caption: 'The road over the mountains on a map of the time: from the Velibaba Pass past Hedik, over Saç Hill by the Kız Kasan Pass, down to the village of Tahir and on toward Eleşkirt. Detail of the Pasinler sheet, compiled by the British War Office in 1941 and reprinted by the U.S. Army Map Service in 1943.',
    creator: 'Geographical Section, General Staff (War Office), 1941; U.S. Army Map Service, 1943; University of Texas Libraries', source: 'https://maps.lib.utexas.edu/maps/ams/turkey/',
    license: 'Public domain', licenseUrl: 'https://maps.lib.utexas.edu/maps/faq.html',
    diagram: true,
  }],
  sources: [
    { label: 'Serhat Development Agency (SERKA), Ağrı Turizm Keşif Rehberi (2012), PDF', url: 'https://www.serka.gov.tr/assets/upload/dosyalar/agri-turizm-kesif-rehberi.pdf' },
    { label: 'Türkiye Kültür Portalı, Tahir Geçidi Şehitliği (culture inventory, Ağrı)', url: 'https://kulturportali.gov.tr/turkiye/agri/kulturenvanteri/tahir-gecidi-sehitligi' },
  ],
} satisfies JournalEntry
