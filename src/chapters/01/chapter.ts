import type { Chapter } from '../../story/model'
import snowyRoad from './snowy-road.webp'
import qazvinHotel from './qazvin-hotel.webp'
import roadsideTeahouse from './roadside-teahouse.webp'
import qezelOwzanBridge from './qezel-owzan-bridge.webp'
import tabrizArch from './tabriz-arch.webp'
import tehranMedicalFaculty from './tehran-medical-faculty.webp'
import tehranWinter from './tehran-winter-sevruguin.webp'
import kenendehStation from './qazvin-road-kenendeh.webp'
import qazvinTehranGate from './qazvin-tehran-gate.webp'
import aliabadCaravanserai from './caravanserai-aliabad.webp'
import elburzPassRoad from './elburz-pass-road-schwarzenbach.webp'

const publicDomain = 'https://creativecommons.org/publicdomain/mark/1.0/'
const schwarzenbach = 'Annemarie Schwarzenbach / Swiss National Library'

export default {
  id: 1,
  title: 'Departure from Tehran',
  date: 'Dec 19–20, 1939',
  dek: 'At dusk Fritz leaves his parents in Tehran and sets out for New York, overland, in the middle of winter. Before the first evening is out, it has begun to snow.',
  waypoints: {
    tehran: { label: 'Tehran', coordinates: [51.3890, 35.6892] },
    qazvin: { label: 'Qazvin', coordinates: [49.9981, 36.2688] },
    zanjan: { label: 'Zanjan', coordinates: [48.4963, 36.6736] },
    taserkand: { label: 'Taserkand', coordinates: [47.7000, 37.3000], approximate: true },
    mianeh: { label: 'Mianeh', coordinates: [47.7121, 37.4173] },
    tabriz: { label: 'Tabriz', coordinates: [46.2738, 38.0962] },
  },
  journalEntries: [
    {
      id: 'german-jewish-refuge',
      section: 'notes',
      title: 'German-Jewish Refuge in 1930s Iran',
      paragraphs: [
        'After the Nazis took power in Germany, a considerable number of persecuted German-Jewish scholars and scientists began asking about asylum in Iran, according to Encyclopaedia Iranica’s “Germans in Persia.” A documentary study in the University of Tabriz’s history journal follows the Iranian government’s recruitment of German-Jewish physicians under Reza Shah, and shows how bureaucratic, political and legal obstacles held that effort back.',
        'Historian Atina Grossmann’s own parents were among the German-Jewish refugees in Iran; a photograph accompanying her interview with the Zekelman Holocaust Center shows them in the Iranian desert in 1939. These refugees came before the Polish refugees who reached Iran later in the war.',
        'Fritz’s letter gives one family’s account. He was grateful to have gotten his parents out of the “immediate danger zone,” and he hoped they would be comfortable in Tehran until they could make their own crossing.[[p01-s11]][[p01-s05]] On the road, Strauss described himself and Fritz as Jewish emigrants.[[p02-s21]] Iran provided refuge for some people, but that does not mean admission was open or that Fritz held any particular asylum status.',
      ],
      figure: {
        src: tehranMedicalFaculty,
        alt: 'Men in dark suits and white coats stand among dissecting tables in a hall hung with anatomical charts.',
        caption: 'Reza Shah and the physician Abol Ghassem Bakhtiar at the opening of the Faculty of Medicine of the new University of Tehran, about 1934, in the school’s anatomy hall. The government’s efforts to recruit German-Jewish physicians, described above, came in these same years of building modern medicine in Iran.',
        creator: 'Unknown photographer',
        source: 'https://commons.wikimedia.org/wiki/File:OpeningCeremony-TehranUMedicine.jpg',
        license: 'PD-Iran', licenseUrl: 'https://commons.wikimedia.org/wiki/Template:PD-Iran',
      },
      sources: [
        { label: 'Encyclopaedia Iranica, “Germany ix. Germans in Persia”', url: 'https://www.iranicaonline.org/articles/germany-ix/' },
        { label: '“German Jewish Physicians in Iran During Reza Shah Era: A Documentary Examination of Migration and Employment,” Iranian Islamic Period History (University of Tabriz)', url: 'https://tuhistory.tabrizu.ac.ir/article_20966.html?lang=en' },
        { label: 'Zekelman Holocaust Center, “Q&A with Atina Grossmann on Jewish Refugees in India and Iran”', url: 'https://holocaustcenter.org/qa-with-atina-grossmann-on-jewish-refugees-in-india-and-iran/' },
      ],
    },
  ],
  steps: [
    {
      id: 'tehran', kind: 'stop', at: 'tehran', title: 'Tehran', date: 'Dec 19, 1939 · 5 p.m.',
      paragraphs: [
        'Fritz Riesenfeld was 27, a dentist from Berlin and a German Jew who had found refuge in Tehran. In December 1939 he set out for New York, going ahead of his parents, who stayed behind hoping to make the crossing themselves before long.[[p01-s05]] The route ran overland through Iran and Turkey in the dead of winter, and every delay would put at risk what he later called their “timely entry into America.”[[p16-s16]]',
        '“My beloved parents!” Fritz would write in {{german|German}} on Christmas Day.[[p01-s01]][[p01-s03]] Their farewell six days earlier had come so suddenly that everything he still meant to say “remained stuck in my chest.”[[p01-s06]] He waited nearly two hours in the garage, hoping they might come by once more. He thought back over his two years in Tehran and the loyal friends he had made there. He was also grateful he had been able to get his parents out of what he called “the immediate danger zone” in Nazi Germany.[[p01-s11]]',
        'Fritz was traveling with Justin Strauss, a fellow dentist.[[p01-s22]][[p04-s11]][[p04-s12]] Some of their luggage was already on its way to Tabriz on an earlier bus.[[p02-s11]][[p02-s18]] By then everyone was impatient to be off, and one passenger was still missing. At a quarter to five an Armenian girl finally arrived, with heaps of luggage, baskets of provisions, and a crowd of siblings and friends. Even the young man traveling with her had been waiting “full of impatience.”[[p01-s11]][[p01-s12]][[p01-s13]] After a noisy repacking, she sat beside the chauffeur and Fritz squeezed into the middle of the back seat.[[p01-s14]][[p01-s15]] They left Tehran at five, in the twilight, hardly speaking.[[p01-s17]][[p01-s18]]',
      ],
      figure: {
        src: tehranWinter, alt: 'Flat rooftops and walled courtyards of Tehran under snow, with bare trees and a tower in the distance',
        caption: 'Tehran’s rooftops under snow, photographed by Antoin Sevruguin, undated: the city Fritz left on a December evening in 1939.',
        creator: 'Antoin Sevruguin / Museum Rietberg',
        source: 'https://commons.wikimedia.org/wiki/File:Antoin-Sevruguin-Teheran-im-Winter-Museum-Rietberg-2023.00010.9.jpg',
        license: 'Public domain', licenseUrl: publicDomain,
      },
      context: {
        title: 'Reading the route from the letter',
        paragraphs: [
          'Fritz dated the letter December 25 and put the farewell six days earlier, which places their departure on December 19.[[p01-s01]][[p01-s06]]',
          'The map connects known or estimated stops; it does not trace the exact 1939 roads.',
        ],
      },
      journalRefs: ['german-jewish-refuge'],
    },
    {
      id: 'tehran-to-qazvin', kind: 'leg', title: 'Tehran → Qazvin', date: 'Dec 19, 1939', detail: 'evening · about 150 km',
      path: ['tehran', 'qazvin'], transport: { label: 'Hired car with chauffeur', modes: ['car'] },
      paragraphs: [
        'Light snow began even before Qazvin, enough to make the travelers a little uneasy.[[p01-s19]] A very thin layer had already turned the plain white.[[p01-s20]]',
      ],
      figure: {
        src: snowyRoad, alt: 'A straight road between snow-covered fields, with mountains faintly visible ahead',
        caption: 'A snowy Iranian road photographed in 1933–34, possibly near Hamadan: a winter road like the one to Qazvin, where light snow had already whitened the desert.',
        creator: schwarzenbach,
        source: 'https://commons.wikimedia.org/wiki/File:CH-NB_-_Persien,_Hamadan-_Landstrasse_(Lokalisierung_unsicher)_-_Annemarie_Schwarzenbach_-_SLA-Schwarzenbach-A-5-04-001.jpg',
        license: 'Public domain', licenseUrl: publicDomain,
      },
      additionalFigures: [{
        src: kenendehStation, alt: 'A brick post station with an arcade of arches, a horse carriage outside and tall poplars',
        caption: 'A post station at Kenendeh on the road to Qazvin, with a carriage at its arcade, undated: a stop on the same road decades before Fritz’s hired car.',
        creator: 'Unknown photographer / Rijksmuseum',
        source: 'https://commons.wikimedia.org/wiki/File:La_route_de_Kazrin_,_Kenendeh_,_Iran,_RP-F-00-6155.jpg',
        license: 'Public domain', licenseUrl: publicDomain,
      }],
    },
    {
      id: 'qazvin', kind: 'stop', at: 'qazvin', title: 'Qazvin', date: 'Dec 19, 1939 · 7:30 p.m.',
      paragraphs: [
        'Fritz and Strauss stopped for a short rest at the Grand Hotel.[[p01-s21]] Strauss had spent four days there on his way to Tehran and rushed back to its venerable radio set, “without noteworthy success.”[[p01-s22]]',
        'Fritz ordered {{borscht|borscht}} and {{tea|tea}} so they could save their bread.[[p01-s23]][[p01-s24]] The hotel charged them 8 {{kran|kran}} for the meager snack, which Fritz put down to how prosperous they looked.[[p01-s25]]',
      ],
      figure: {
        src: qazvinHotel, alt: 'A two-story hotel with arched openings and a columned porch, viewed above trees',
        caption: 'Qazvin, where Fritz and Strauss first stopped to rest: one of the town’s hotels, photographed between 1880 and 1896, decades before their visit.',
        creator: 'Antoin Sevruguin / Museum Rietberg',
        source: 'https://commons.wikimedia.org/wiki/File:Museum-Rietberg-Z%C3%BCrich-2023.00010.28.jpg',
        license: 'Public domain', licenseUrl: publicDomain,
      },
      additionalFigures: [{
        src: qazvinTehranGate, alt: 'A tiled gateway with minaret-like towers, men leading laden donkeys through it',
        caption: 'Qazvin’s Tehran Gate, the gate facing the road from Tehran, with travelers and laden donkeys. Undated photograph.',
        creator: 'Unknown photographer',
        source: 'https://commons.wikimedia.org/wiki/File:Tehran_Gate_in_Qazvin_-_Old.jpg',
        license: 'Rights status unknown', licenseUrl: 'https://commons.wikimedia.org/wiki/File:Tehran_Gate_in_Qazvin_-_Old.jpg',
      }],
    },
    {
      id: 'qazvin-to-zanjan', kind: 'leg', title: 'Qazvin → Zanjan', date: 'Night of Dec 19–20, 1939',
      path: ['qazvin', 'zanjan'], transport: { label: 'Hired car with chauffeur', modes: ['car'] },
      paragraphs: [
        'They drove on through the falling snow and reached Zanjan around midnight.[[p01-s26]]',
      ],
    },
    {
      id: 'zanjan', kind: 'stop', at: 'zanjan', title: 'Zanjan', date: 'Dec 19–20, 1939 · around midnight',
      paragraphs: [
        'Exhausted, they asked for a room at what Fritz called the town’s only hotel. Most doors were locked, and the key was nowhere to be found.[[p01-s27]][[p01-s28]] Once the other two travelers were settled, a door was forced open for Fritz and Strauss. It revealed just one bed, which suited them in the bitter cold.[[p01-s29]][[p01-s30]]',
        'The young man traveling with the girl came back to complain that his window had no glass. Fritz and Strauss murmured their deepest regrets: they could hardly fit two more people into their bed.[[p01-s31]][[p02-s01]][[p02-s02]] They slept well anyway. In the morning, the suspicious flutter of the “so-called curtains” made Fritz suspect their room was no better.[[p02-s03]]',
      ],
      figure: {
        src: aliabadCaravanserai, alt: 'The courtyard of a caravanserai with a long rectangular pool, arched rooms and two square towers',
        caption: 'A caravanserai courtyard with a pool and towers, labeled “Aliabad” on the print, photographed by Antoin Sevruguin, undated. Travelers on Persia’s roads lodged in places like this; in Zanjan, Fritz and Strauss found a room in the town’s only hotel.',
        creator: 'Antoin Sevruguin / Museum Rietberg',
        source: 'https://commons.wikimedia.org/wiki/File:Antoin-Sevruguin-Karawanserei-Museum-Rietberg-2023.00010.20.jpg',
        license: 'Public domain', licenseUrl: publicDomain,
      },
    },
    {
      id: 'zanjan-to-taserkand', kind: 'leg', title: 'Zanjan → Taserkand', date: 'Dec 20, 1939', detail: 'from 8:30 a.m.',
      path: ['zanjan', 'taserkand'], transport: { label: 'Hired car with chauffeur', modes: ['car'] },
      paragraphs: [
        'Past Zanjan the terrain grew hilly. Snow-white stretches gave way abruptly to bare ground and back again.[[p02-s04]][[p02-s05]] The girl, who Fritz thought had eaten a big breakfast, became terribly carsick. Fritz was grateful all over again that he was sitting in the back.[[p02-s06]][[p02-s07]]',
      ],
    },
    {
      id: 'taserkand', kind: 'stop', at: 'taserkand', title: 'Taserkand', date: 'Dec 20, 1939 · 10 a.m.',
      paragraphs: [
        'At ten they stopped in a small village Fritz called Taserkand. He describes it as a tea break, though he and Strauss actually drank delicious {{hot-milk|hot milk}}.[[p02-s08]]',
      ],
      figure: {
        src: roadsideTeahouse, alt: 'People gathered in the shade of trees at an outdoor teahouse',
        caption: 'A roadside teahouse in Persia, photographed in 1933–34, like the village tea stop where Fritz and Strauss drank warm milk.',
        creator: schwarzenbach,
        source: 'https://commons.wikimedia.org/wiki/File:CH-NB_-_Persien-_Strassenszene_-_Annemarie_Schwarzenbach_-_SLA-Schwarzenbach-A-5-04-179.jpg',
        license: 'Public domain', licenseUrl: publicDomain,
      },
      journalRefs: ['roadside-villages'],
    },
    {
      id: 'taserkand-to-mianeh', kind: 'leg', title: 'Taserkand → Mianeh', date: 'Dec 20, 1939', detail: 'late morning to lunch',
      path: ['taserkand', 'mianeh'], transport: { label: 'Hired car with chauffeur', modes: ['car'] },
      paragraphs: [
        'Before lunch the {{hired-car|car}} made it through a high, heavily snow-covered mountain range. Many other cars had become stuck in the snow.[[p02-s09]]',
        'Once across the mountains they stopped for lunch at Mianeh.[[p02-s09]] The {{roast-chicken|roast chicken}} and {{fried-potatoes|fried potatoes}} were both good and cheap.[[p02-s10]]',
      ],
      figure: {
        src: qezelOwzanBridge, alt: 'Engraving of a many-arched bridge over a river, with rocky peaks behind it',
        caption: 'The Maiden’s Bridge over the Qezel Owzan near Mianeh, drawn in 1840. The bridge carried the old road between Zanjan and Mianeh over the river.',
        creator: 'Eugène Flandin',
        source: 'https://commons.wikimedia.org/wiki/File:Kizil_Hauzen_Bridge_by_Eug%C3%A8ne_Flandin.jpg',
        license: 'Public domain', licenseUrl: publicDomain,
      },
      additionalFigures: [{
        src: elburzPassRoad, alt: 'A dirt road through a steep rocky gorge, with road workers clearing stones and horse carts on the road',
        caption: 'A mountain pass road in Iran’s Elburz range in 1935, with road workers and horse carts: the kind of road the travelers took over the high range before Mianeh.',
        creator: schwarzenbach,
        source: 'https://commons.wikimedia.org/wiki/File:CH-NB_-_Persien,_Elburs-Gebirge_(Elburz)-_Passstrasse_-_Annemarie_Schwarzenbach_-_SLA-Schwarzenbach-A-5-06-144.jpg',
        license: 'Public domain', licenseUrl: publicDomain,
      }],
      context: {
        title: 'The crossing before Mianeh',
        paragraphs: ['The Qaflankuh range near Mianeh is a plausible match, but Fritz did not name the mountains. The route shows the stop sequence, not a known pass or road alignment.[[p02-s09]] The lunch stop is read in the letter as Mianeh.[[p02-s09]]'],
      },
    },
    {
      id: 'mianeh-to-tabriz', kind: 'leg', title: 'Mianeh → Tabriz', date: 'Dec 20, 1939', detail: 'afternoon',
      path: ['mianeh', 'tabriz'], transport: { label: 'Hired car with chauffeur', modes: ['car'] },
      paragraphs: [
        'Fritz and Strauss both sprang up when they spotted their {{buses|luggage bus}} outside a lone teahouse, 100 km short of Tabriz by Fritz’s account. The bus had already been on the road four days.[[p02-s10]][[p02-s11]] On every rough stretch Strauss had teased Fritz about whether any of his postage stamps would survive. Seeing the bus was a relief.[[p02-s12]]',
        'The car wound up a high mountain in a seemingly endless series of switchbacks, into the clouds. The chauffeur pointed out where he said two Turkish planes had crashed after the Crown Prince’s wedding.[[p02-s13]]',
      ],
      journalRefs: ['april-1939-plane-crashes'],
    },
    {
      id: 'tabriz', kind: 'stop', at: 'tabriz', title: 'Tabriz', date: 'Dec 20, 1939 · 6:30 p.m.',
      paragraphs: [
        'They reached Tabriz at half past six.[[p02-s13]] Over {{tea|tea}}, Hamid-Aga, a garage owner recommended by Mr. Fischer, told them a truck was due to leave on Thursday for Trabzon, on Turkey’s Black Sea coast. He would try to get them aboard.[[p02-s14]][[p02-s15]] That became the plan: a truck all the way to the sea.',
        'They took what was supposedly the last room at the Grand Hotel, washed up, and went to the cinema. They slept there and carried on sleeping back at the hotel.[[p02-s16]][[p02-s17]] By morning their luggage had arrived.[[p02-s18]]',
      ],
      figure: {
        src: tabrizArch, alt: 'An arched window frames the rooftops and a broad avenue of Tabriz',
        caption: 'Tabriz seen through a window arch in 1935, four years before Fritz and Strauss reached the city.',
        creator: schwarzenbach,
        source: 'https://commons.wikimedia.org/wiki/File:CH-NB_-_Persien,_T%C3%A4bris_(T%C3%A4briz)-_Stadtansicht_-_Annemarie_Schwarzenbach_-_SLA-Schwarzenbach-A-5-06-043.jpg',
        license: 'Public domain', licenseUrl: publicDomain,
      },
    },
  ],
} satisfies Chapter
