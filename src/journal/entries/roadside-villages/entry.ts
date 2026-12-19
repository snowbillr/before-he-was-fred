import type { JournalEntry } from '../../model'
import walledVillage from './walled-village-snow.webp'
import roadsideHut from './roadside-hut-gorge.webp'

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
    src: walledVillage, alt: 'The round-towered mud walls of a village beside a snow-covered field, with bare trees beyond',
    caption: 'The mud-brick walls and corner towers of a fortified village in Persia in winter, photographed in 1935: a Persian village of the period, like those along Fritz’s road. The archive records only “Persia.”',
    creator: 'Annemarie Schwarzenbach / Swiss National Library',
    source: 'https://commons.wikimedia.org/wiki/File:CH-NB_-_Persien-_befestigte_Siedlung_-_Annemarie_Schwarzenbach_-_SLA-Schwarzenbach-A-5-05-139.jpg',
    license: 'Public domain', licenseUrl: publicDomain,
  },
  additionalFigures: [{
    src: roadsideHut, alt: 'Travelers with rifles and pack horses stand beside a roadside hut at the foot of a rocky cliff in a gorge',
    caption: 'Travelers with rifles and pack horses at a roadside hut in a gorge in Persia, photographed by Antoin Sevruguin, undated: a halt on the road like the nameless stops of Fritz’s journey.',
    creator: 'Antoin Sevruguin / Rijksmuseum',
    source: 'https://commons.wikimedia.org/wiki/File:Reisgezelschap_bij_een_hut_langs_de_weg_in_een_kloof_in_Perzi%C3%AB,_RP-F-F01048-AS.jpg',
    license: 'Public domain', licenseUrl: publicDomain,
  }],
  sources: [
    { label: 'GeoNames: Tāzeh Kand, Zanjan province', url: 'https://www.geonames.org/17601' },
    { label: 'Tazeh Kand: the many Iranian villages of that name (Wikipedia)', url: 'https://en.wikipedia.org/wiki/Tazeh_Kand' },
  ],
} satisfies JournalEntry
