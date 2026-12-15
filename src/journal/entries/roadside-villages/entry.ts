import type { JournalEntry } from '../../model'
import qazvinPlateau from './qazvin-plateau.webp'

const publicDomain = 'https://creativecommons.org/publicdomain/mark/1.0/'

export default {
  id: 'roadside-villages',
  section: 'notes',
  title: 'Vanishing Roadside Villages',
  paragraphs: [
    'Some of Fritz’s stops are easier to place in the story than on a map. He puts his hot-milk stop at “Taserkand,” after Zanjan and before the snowy crossing on the way to Mianeh. “Tazeh Kand” is a possible reading, but several villages share that name. The map pin is an estimate, not an identification, and we don’t know whether the village disappeared, changed names, or still exists.[[p02-s04]][[p02-s08]][[p02-s09]]',
    'Other places appear without a name: a village where they stopped for supper between Tabriz and Khoy, a small village after the bus followed a riverbed on its way to Maku, and the village on the way to Hasankale where Fritz hobbled into a teahouse.[[p02-s34]][[p03-s13]][[p03-s14]][[p11-s01]][[p11-s02]] When snow halted the train beyond Erzurum, he had to try three huts in a nearby village before anyone could serve him something hot.[[p13-s32]][[p13-s35]][[p13-s36]]',
    'Other villages come with both names and details. Fritz calls the snowbound village beyond Bayazit “Kizildice.” At Delal he counted just four houses, one an inn.[[p04-s34]][[p04-s38]][[p09-s50]][[p09-s54]]',
  ],
  figure: {
    src: qazvinPlateau, alt: 'Historic aerial photograph of the edge of the Qazvin plateau and its rugged terrain',
    caption: 'The edge of the Qazvin plateau near Manjil, photographed in 1924–25 and published in Persienflug (1926). This view is not Taserkand or a confirmed part of Fritz’s route.',
    creator: 'Walter Mittelholzer / ETH-Bibliothek Zürich',
    source: 'https://commons.wikimedia.org/wiki/File:ETH-BIB-Abfall_der_Qasviner_Hochebene_beim_Manjil-Pass_zum_Kaspischen_Meer_aus_4000_m_H%C3%B6he-Persienflug_1924-1925-LBS_MH02-02-0116-AL-FL.tif',
    license: 'Public domain', licenseUrl: publicDomain,
  },
  sources: [
    { label: 'GeoNames: Tāzeh Kand, Zanjan province', url: 'https://www.geonames.org/17601' },
    { label: 'Tazeh Kand: the many Iranian villages of that name (Wikipedia)', url: 'https://en.wikipedia.org/wiki/Tazeh_Kand' },
  ],
} satisfies JournalEntry
