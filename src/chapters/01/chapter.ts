import type { Chapter } from '../../story/model'
import tehranCaravan from './tehran-caravan.webp'
import snowyRoad from './snowy-road.webp'
import qazvinHotel from './qazvin-hotel.webp'
import winterUplands from './winter-uplands.webp'
import roadsideTeahouse from './roadside-teahouse.webp'
import qezelOwzanBridge from './qezel-owzan-bridge.webp'
import tabrizArch from './tabriz-arch.webp'
import tehranMap from './tehran-map.jpg'
import vulteeV11 from './vultee-v11.png'
import samovar from './samovar.webp'
import lavash from './lavash.webp'
import doogh from './doogh.webp'
import qazvinPlateau from './qazvin-plateau.webp'
import iran10RialNote from './iran-10-rial-note.jpg'
import iran1938Coin from './iran-1938-coin.jpg'
import turkey1LiraNote from './turkey-1-lira-note.jpg'
import greece1935Drachma from './greece-1935-drachma.webp'

const publicDomain = 'https://creativecommons.org/publicdomain/mark/1.0/'
const schwarzenbach = 'Annemarie Schwarzenbach / Swiss National Library'

export default {
  id: 1,
  title: 'Departure from Tehran',
  date: 'Dec 19–20, 1939',
  dek: 'At dusk Fritz leaves his parents in Tehran, with much still unsaid. Six days later, a letter to them begins with the story of that goodbye and the snowy drive to Tabriz.',
  waypoints: {
    tehran: { label: 'Tehran', coordinates: [51.3890, 35.6892] },
    qazvin: { label: 'Qazvin', coordinates: [49.9981, 36.2688] },
    zanjan: { label: 'Zanjan', coordinates: [48.4963, 36.6736] },
    taserkand: { label: 'Taserkand', coordinates: [47.7000, 37.3000], approximate: true },
    mianeh: { label: 'Mianeh', coordinates: [47.7121, 37.4173] },
    tabriz: { label: 'Tabriz', coordinates: [46.2738, 38.0962] },
  },
  fieldNoteEntries: [
    {
      id: 'food-and-drink',
      title: 'Food & Drink Along the Road',
      paragraphs: [
        'At the Grand Hotel in Qazvin, borscht and tea let Fritz and Strauss save their bread for later. At Taserkand a “tea break” meant hot milk instead. Over tea in Tabriz, Hamid-Aga told them about a truck bound for Trabzon.[[p01-s23]][[p01-s24]][[p02-s08]][[p02-s14]]',
        'In Iran, the samovar supplies hot water for brewing and diluting strong tea, often served in small glasses. Fritz noticed a samovar in Abdil’s two-room mud house in Bazargan; he describes pilaf, roast chicken, potatoes, flatbread and grapes at lunch, but doesn’t say tea was served there.[[p04-s23]][[p04-s25]][[p04-s26]]',
        'The “hand towels” Fritz ate with sheep’s cheese between Tabriz and Khoy may have been lavash, a thin flatbread. He doesn’t give the bread’s name. Near Maku they tore off pieces, added cheese, yogurt or porridge with their fingers, and rolled the bread up “like a giant cigarette.” Their porridge was made with flour, sugar and mutton fat.[[p02-s36]][[p02-s37]][[p03-s16]][[p03-s17]] At Khoy he had kabab and “Dukh”: doogh is a yogurt-and-water drink often served with kebabs.[[p03-s10]]',
        'In snowbound Türkali, their host cut meat from a lightly roasted calf’s head with a pocketknife and served it with flatbread and cheese. When nobody went down to the river in the storm, they melted snow to drink.[[p09-s20]][[p09-s21]][[p09-s22]][[p09-s25]][[p09-s26]][[p09-s27]][[p09-s28]]',
        'In January 1940, after snow stopped their train in Turkey, Fritz found bread, spicy sausages and a hot red drink he called Dar-tschy. It tasted of cinnamon. The name sounds like Persian dārčīn (cinnamon), and hot cinnamon tea—a cinnamon infusion—is the most likely match. The letter doesn’t establish how his cup was made, what made it red, or whether it contained tea leaves.[[p06-s14]][[p13-s32]][[p13-s35]][[p13-s36]][[p14-s03]]',
        'Later, a railway junction offered bread, smoked meat, biscuits, peanuts, figs and tea. In Ankara they had their first hot meal in four days, with a bottle of Ankara beer. Aboard the Egitto they ordered coffee and rolls; on the Atlantic Fritz finally felt well enough to eat his way through the liner’s menus.[[p14-s25]][[p14-s26]][[p15-s01]][[p15-s02]][[p20-s07]][[p20-s08]][[p20-s36]]',
      ],
      figure: {
        src: samovar, alt: 'A large copper-colored samovar with a painted teapot on top',
        caption: 'A samovar in Borujerd, Iran. Modern example, not Abdil’s samovar. Resized.',
        creator: 'Asadi s',
        source: 'https://commons.wikimedia.org/wiki/File:Samovar_in_Borujerd_Iran.jpg',
        license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', modern: true,
      },
      additionalFigures: [
        {
          src: lavash, alt: 'Large sheets of thin flatbread stacked together',
          caption: 'Armenian lavash. Its thin sheets illustrate the kind of bread Fritz might have meant. Modern photograph, resized.',
          creator: 'Combrian', source: 'https://commons.wikimedia.org/wiki/File:Lavash_arm%C3%A9nien.jpg',
          license: 'CC0 1.0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/', modern: true,
        },
        {
          src: doogh, alt: 'A serving of the yogurt drink doogh',
          caption: 'Doogh served at an Iranian Azeri restaurant in Ankara. Modern photograph, resized.',
          creator: 'E4024', source: 'https://commons.wikimedia.org/wiki/File:Doogh_in_Ankara.jpg',
          license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', modern: true,
        },
      ],
    },
    {
      id: 'roadside-villages',
      title: 'Vanishing Roadside Villages',
      paragraphs: [
        'Some of Fritz’s stops are easier to place in the story than on a map. He puts his hot-milk stop at “Taserkand,” after Zanjan and before the snowy crossing on the way to Mianeh. “Tazeh Kand” is a possible reading, but several villages share that name. The map pin is an estimate, not an identification, and we don’t know whether the village disappeared, changed names, or still exists.[[p02-s04]][[p02-s08]][[p02-s09]]',
        'Other places appear without a name: a village where they stopped for supper between Tabriz and Khoy, a small village after the bus followed a riverbed on its way to Maku, and the village on the way to Hasankale where Fritz hobbled into a teahouse.[[p02-s34]][[p03-s13]][[p03-s14]][[p11-s01]][[p11-s02]] When snow halted the train beyond Erzurum, he had to try three huts in a nearby village before anyone could serve him something hot.[[p13-s32]][[p13-s35]][[p13-s36]]',
        'Other villages come with both names and details. Fritz calls the snowbound village beyond Bayazit “Kizildice.” At Delal he counted just four houses, one an inn. Details like these help establish the sequence of stops without giving us an exact route or telling us what happened to the settlements later.[[p04-s34]][[p04-s38]][[p09-s50]][[p09-s54]]',
      ],
      figure: {
        src: qazvinPlateau, alt: 'Historic aerial photograph of the edge of the Qazvin plateau and its rugged terrain',
        caption: 'The edge of the Qazvin plateau near Manjil, photographed in 1924–25 and published in Persienflug (1926). This view is not Taserkand or a confirmed part of Fritz’s route.',
        creator: 'Walter Mittelholzer / ETH-Bibliothek Zürich',
        source: 'https://commons.wikimedia.org/wiki/File:ETH-BIB-Abfall_der_Qasviner_Hochebene_beim_Manjil-Pass_zum_Kaspischen_Meer_aus_4000_m_H%C3%B6he-Persienflug_1924-1925-LBS_MH02-02-0116-AL-FL.tif',
        license: 'Public domain', licenseUrl: publicDomain,
      },
    },
    {
      id: 'german-jewish-refuge',
      title: 'German-Jewish Refuge in 1930s Iran',
      paragraphs: [
        'After the Nazis took power in Germany, persecuted German-Jewish scholars and scientists began asking about asylum in Iran, according to Encyclopaedia Iranica’s “Germans in Persia.” A documentary study from the University of Tabriz notes that a number of German-Jewish physicians found work there, even as the Iranian state remained ambivalent about admitting refugees.',
        'In an interview with The Zekelman Holocaust Center, historian Atina Grossmann describes a separate family case; a photograph accompanying the interview shows her parents in the Iranian desert in 1939. This was before the arrival of Polish refugees in Iran later in the war.',
        'Fritz’s letter gives one family’s account. He was grateful to have gotten his parents out of the “immediate danger zone,” and he hoped they would be comfortable in Tehran until they could make their own crossing.[[p01-s11]][[p01-s05]] On the road, Strauss described himself and Fritz as Jewish emigrants.[[p02-s21]] Iran provided refuge for some people, but that does not mean admission was open or that Fritz held any particular asylum status.',
      ],
      figure: {
        src: tehranMap,
        alt: 'A map of Tehran and the surrounding terrain, with roads and contour lines.',
        caption: 'A U.S. Department of Defense map showing Tehran and its surroundings. It illustrates the city’s geography, not the locations of refugee households.',
        creator: 'U.S. Department of Defense',
        source: 'https://commons.wikimedia.org/wiki/File:Txu-oclc-58750648-ni39-3.jpg',
        license: 'Public domain', licenseUrl: 'https://commons.wikimedia.org/wiki/Template:PD-USGov',
        modern: true,
      },
    },
    {
      id: 'april-1939-plane-crashes',
      title: 'The April 1939 Turkish Plane Crashes',
      paragraphs: [
        'The two Turkish planes came down on Saturday, April 29, 1939, on the return flight from the wedding celebrations of Iranian Crown Prince Mohammad Reza Pahlavi and Princess Fawzia of Egypt. Yeni Asır (May 2, 1939, p. 3) reported that heavy fog enveloped the planes over Tabriz around 10:30 a.m., forcing landings at Tabriz and near a village rendered as Miskin. İkdam (May 7, 1939, p. 3) reported that two airmen died on Iranian territory. May 2 and 7 were the publication dates; the exact impact sites remain unverified.',
        'The two men killed were mechanics: Ali Fethi Sülker (Makinist Astsubay Çavuş, 28th Squadron, 2nd Air Regiment) and Sıddık Uyar (a civilian mechanic in the 44th Squadron). The Ağrı Governor’s statement gives Sülker’s surname as Solker; the family aviation archive calls him Fethi Sülker. The governor’s statement says both pilots parachuted to safety.',
        'İkdam reported that the men’s remains arrived in Ağrı (Karaköse) on May 5 at 7 p.m. and that the military funeral began there on May 6 at 9 a.m. Ağrı was the site of the funeral, not an established crash location.',
        'In December, Fritz’s chauffeur pointed out a mountainside on the approach to Tabriz where he said the planes had crashed.[[p02-s13]] Fritz identified the wreckage he and Strauss walked among at Bazargan as those same planes; it was awaiting collection by the Turks.[[p04-s21]] Neither the chauffeur’s account nor the presence of wreckage at the border establishes where the planes came down.',
      ],
      figure: {
        src: vulteeV11,
        alt: 'Technical line drawing of an aircraft from above, from the side, and from the front.',
        caption: 'U.S. naval intelligence drawing from 1943 showing the Vultee V-11 family, not either crashed aircraft. A later aviation account identifies the aircraft as the V-11GBT variant; the contemporary newspaper reports do not.',
        creator: 'U.S. Office of Naval Intelligence',
        source: 'https://commons.wikimedia.org/wiki/File:Vultee_V-11_3-view_line_drawing.png',
        license: 'Public domain', licenseUrl: 'https://commons.wikimedia.org/wiki/Template:PD-USGov-Military',
        diagram: true,
      },
    },
    {
      id: 'money-on-the-journey',
      title: 'Money on the Journey',
      paragraphs: [
        'Between Tehran and New York, Fritz’s letter moves through Iranian kran, shahi, and toman, Turkish lira, Greek drachmas, and U.S. dollars. In Iran, a 1931 currency law replaced the older qerān (kran) at face value with the rial, while abolishing traditional names—yet in December 1939 Fritz still priced meals, socks, and transport in kran, shahi, and toman (1 toman = 10 kran/rials = 200 shahi).[[p01-s25]][[p02-s22]][[p03-s03]][[p03-s09]]',
        'Crossing out of Iran meant turning local cash into whatever worked next. At Bazargan customs on December 23, Fritz bought an Iraqi note for 10 toman and swapped 14 toman with an assistant for 7 Turkish lira—a documented cash swap of 2 toman per lira.[[p04-s15]][[p04-s16]] Once the 130-toman Tabriz–Trabzon deal collapsed at Karaköse, every remaining Turkish expense—sleds, Erzurum rail fares (17.50 lira each plus baggage), Strauss’s 4.50-lira sale of four dental impression trays, and Istanbul court and police expenses alongside a waived 25-lira fine—was counted in Turkish lira, not Italian lire.[[p07-s38]][[p08-s03]][[p11-s35]][[p12-s36]][[p16-s37]][[p16-s39]][[p16-s41]]',
        'In Istanbul, Fritz showed U.S. dollars at the exchange office to prove they could pay for their onward journey.[[p16-s35]] After crossing into Greece, their Greek money ran out before Piraeus, forcing Fritz to pay the harbour porters and motorboat to the Egitto in dollars.[[p20-s04]] Official 1939–40 exchange rates are used in the converter below; what travelers actually received at cash exchange booths is not verified.',
      ],
      widget: 'currency-converter',
      figure: {
        src: iran10RialNote,
        alt: 'A 10-rial banknote of Bank Melli Iran bearing a portrait of Reza Shah Pahlavi.',
        caption: 'Bank Melli Iran 10-rial note (equal to 1 toman or 10 kran), seventh series of Reza Shah Pahlavi, dated Farvardin 1317 (spring 1938). Resized.',
        creator: 'Central Bank of Iran',
        source: 'https://commons.wikimedia.org/wiki/File:%DB%B1%DB%B0_%D8%B1%DB%8C%D8%A7%D9%84_-_%D8%B3%D8%B1%DB%8C_%D9%87%D9%81%D8%AA%D9%85_%D8%B1%D8%B6%D8%A7_%D8%B4%D8%A7%D9%87_(%D8%B1%D9%88).jpg',
        license: 'PD-Iran',
        licenseUrl: 'https://commons.wikimedia.org/wiki/Template:PD-Iran',
        diagram: true,
      },
      additionalFigures: [
        {
          src: iran1938Coin,
          alt: 'A silver Iranian coin showing Reza Shah Pahlavi in uniform in profile.',
          caption: 'Pahlavi-era silver coin bearing a portrait of Reza Shah Pahlavi. Illustrates period Iranian coinage; exact coin denomination Fritz carried is not named in the letter. Resized.',
          creator: 'TruthBeethoven',
          source: 'https://commons.wikimedia.org/wiki/File:Reza_Shah_Pahlavi_1938_silver_coin.JPG',
          license: 'CC BY-SA 3.0',
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
        },
        {
          src: turkey1LiraNote,
          alt: 'A violet 1 Turkish lira banknote of the Central Bank of the Republic of Turkey showing a portrait of İsmet İnönü.',
          caption: 'Central Bank of the Republic of Turkey 1-lira note from the Second Emission (E2) series, bearing a portrait of President İsmet İnönü. Illustrates period Turkish lira currency.',
          creator: 'Central Bank of the Republic of Turkey / turkishbanknotes.info',
          source: 'https://commons.wikimedia.org/wiki/File:1_Turk_Liras%C4%B1_on.jpg',
          license: 'PD-TR-currency',
          licenseUrl: 'https://commons.wikimedia.org/wiki/Template:PD-TR-currency',
          diagram: true,
        },
        {
          src: greece1935Drachma,
          alt: 'A 1,000-drachma Bank of Greece banknote dated 1 May 1935.',
          caption: 'Bank of Greece 1,000-drachma note dated May 1, 1935, from the first Bank of Greece series circulating in the late 1930s. Resized to WebP.',
          creator: 'Bank of Greece',
          source: 'https://commons.wikimedia.org/wiki/File:1000_Greek_Drachmae_1935_(Bank_of_Greece_first_series).png',
          license: 'Public domain',
          licenseUrl: publicDomain,
          diagram: true,
        },
      ],
    },
  ],
  steps: [
    {
      id: 'tehran', kind: 'stop', at: 'tehran', title: 'Tehran', date: 'Dec 19, 1939 · 5 p.m.',
      paragraphs: [
        '“My beloved parents!” Fritz would write on Christmas Day.[[p01-s01]][[p01-s03]] Their farewell six days earlier had come so suddenly that everything he still meant to say “remained stuck in my chest.”[[p01-s06]] He waited nearly two hours in the garage, hoping they might come by once more. He thought back over his two years in Tehran and the loyal friends he had made there. He was also grateful he had been able to get his parents out of what he called “the immediate danger zone” in Nazi Germany.[[p01-s11]]',
        'Fritz was traveling with Strauss, a fellow dentist.[[p01-s22]][[p04-s11]][[p04-s12]] Some of their luggage was already on its way to Tabriz on an earlier bus.[[p02-s11]][[p02-s18]] When an Armenian girl arrived with heaps of luggage, baskets of provisions, and a crowd of siblings and friends, her own traveling companion was already waiting impatiently.[[p01-s12]][[p01-s13]] After a noisy repacking, she sat beside the chauffeur and Fritz squeezed into the middle of the back seat.[[p01-s14]][[p01-s15]] They left Tehran at five, in the twilight, hardly speaking.[[p01-s17]][[p01-s18]]',
      ],
      figure: {
        src: tehranCaravan, alt: 'A long line of camels and riders on open ground outside Tehran',
        caption: 'A caravan on the old track from Tehran toward Varamin, 1935. Camels still carried freight as motor travel expanded.',
        creator: schwarzenbach,
        source: 'https://commons.wikimedia.org/wiki/File:CH-NB_-_Persien,_Teheran-_Kamelkarawane_-_Annemarie_Schwarzenbach_-_SLA-Schwarzenbach-A-5-07-018.jpg',
        license: 'Public domain', licenseUrl: publicDomain,
      },
      context: {
        title: 'Reading the route from the letter',
        paragraphs: [
          'Fritz dated the letter December 25 and put the farewell six days earlier, which places their departure on December 19.[[p01-s01]][[p01-s06]]',
          'The map connects known or estimated stops; it does not trace the exact 1939 roads. This chapter is told on pages 1–2. Pages 18–19, from later in the journey, are missing.',
        ],
      },
      fieldNoteRefs: [{ chapterId: 1, entryId: 'german-jewish-refuge' }],
    },
    {
      id: 'tehran-to-qazvin', kind: 'leg', title: 'Tehran → Qazvin', date: 'Dec 19, 1939', detail: 'evening · about 150 km',
      path: ['tehran', 'qazvin'], transport: { label: 'Hired car with chauffeur', modes: ['car'] },
      paragraphs: [
        'Light snow began even before Qazvin, enough to make the travelers a little uneasy.[[p01-s19]] A very thin layer had already turned the plain white.[[p01-s20]]',
      ],
      figure: {
        src: snowyRoad, alt: 'A straight road between snow-covered fields, with mountains faintly visible ahead',
        caption: 'A snowy Iranian road photographed in 1933–34, possibly near Hamadan. It illustrates winter conditions, not the road Fritz took to Qazvin.',
        creator: schwarzenbach,
        source: 'https://commons.wikimedia.org/wiki/File:CH-NB_-_Persien,_Hamadan-_Landstrasse_(Lokalisierung_unsicher)_-_Annemarie_Schwarzenbach_-_SLA-Schwarzenbach-A-5-04-001.jpg',
        license: 'Public domain', licenseUrl: publicDomain,
      },
    },
    {
      id: 'qazvin', kind: 'stop', at: 'qazvin', title: 'Qazvin', date: 'Dec 19, 1939 · 7:30 p.m.',
      paragraphs: [
        'Fritz and Strauss stopped for a short rest at the Grand Hotel.[[p01-s21]] Strauss had spent four days there on his way to Tehran and rushed back to its venerable radio set, “without noteworthy success.”[[p01-s22]]',
        'Fritz ordered borscht and tea so they could save their bread.[[p01-s23]][[p01-s24]] The hotel charged them 8 kran for the meager snack, which Fritz put down to how prosperous they looked.[[p01-s25]]',
      ],
      figure: {
        src: qazvinHotel, alt: 'A two-story hotel with arched openings and a columned porch, viewed above trees',
        caption: 'A hotel in Qazvin photographed between 1880 and 1896. The archive does not identify it as the Grand Hotel where Fritz and Strauss stopped.',
        creator: 'Antoin Sevruguin / Museum Rietberg',
        source: 'https://commons.wikimedia.org/wiki/File:Museum-Rietberg-Z%C3%BCrich-2023.00010.28.jpg',
        license: 'Public domain', licenseUrl: publicDomain,
      },
      fieldNoteRefs: [{ chapterId: 1, entryId: 'food-and-drink' }, { chapterId: 1, entryId: 'money-on-the-journey' }],
    },
    {
      id: 'qazvin-to-zanjan', kind: 'leg', title: 'Qazvin → Zanjan', date: 'Night of Dec 19–20, 1939',
      path: ['qazvin', 'zanjan'], transport: { label: 'Hired car with chauffeur', modes: ['car'] },
      paragraphs: [
        'They drove on through the falling snow and reached Zanjan around midnight.[[p01-s26]]',
      ],
      figure: {
        src: winterUplands, alt: 'Snow lies in broad patches on the floor of a valley below bare mountain ridges',
        caption: 'An Iranian mountain landscape in 1935. The location is unspecified; the photograph illustrates the winter terrain.',
        creator: schwarzenbach,
        source: 'https://commons.wikimedia.org/wiki/File:CH-NB_-_Persien-_Berglandschaft_-_Annemarie_Schwarzenbach_-_SLA-Schwarzenbach-A-5-05-138.jpg',
        license: 'Public domain', licenseUrl: publicDomain,
      },
    },
    {
      id: 'zanjan', kind: 'stop', at: 'zanjan', title: 'Zanjan', date: 'Dec 19–20, 1939 · around midnight',
      paragraphs: [
        'Exhausted, they asked for a room at what Fritz called the town’s only hotel. Most doors were locked, and the key was nowhere to be found.[[p01-s27]][[p01-s28]] Once the other two travelers were settled, a door was forced open for Fritz and Strauss. It revealed just one bed, which suited them in the bitter cold.[[p01-s29]][[p01-s30]]',
        'The young man came back to complain that his window had no glass. Fritz and Strauss murmured their deepest regrets: they could hardly fit two more people into their bed.[[p01-s31]][[p02-s01]][[p02-s02]] They slept well anyway. In the morning, the suspicious flutter of the “so-called curtains” made Fritz suspect their room was no better.[[p02-s03]]',
      ],
    },
    {
      id: 'zanjan-to-taserkand', kind: 'leg', title: 'Zanjan → Taserkand', date: 'Dec 20, 1939', detail: 'from 8:30 a.m.',
      path: ['zanjan', 'taserkand'], transport: { label: 'Hired car with chauffeur', modes: ['car'] },
      paragraphs: [
        'Past Zanjan the terrain grew hilly. Snow-white stretches gave way abruptly to bare ground and back again.[[p02-s04]][[p02-s05]] The girl, who Fritz thought had eaten a big breakfast, became terribly carsick. Fritz was grateful all over again that he was sitting in the back.[[p02-s06]][[p02-s07]]',
      ],
      fieldNoteRefs: [{ chapterId: 1, entryId: 'food-and-drink' }],
    },
    {
      id: 'taserkand', kind: 'stop', at: 'taserkand', title: 'Taserkand', date: 'Dec 20, 1939 · 10 a.m.',
      paragraphs: [
        'At ten they stopped in a small village Fritz called Taserkand. He describes it as a tea break, though he and Strauss actually drank delicious hot milk.[[p02-s08]]',
      ],
      figure: {
        src: roadsideTeahouse, alt: 'People gathered in the shade of trees at an outdoor teahouse',
        caption: 'An Iranian teahouse photographed in 1933–34. The location is unspecified and is not known to be Taserkand.',
        creator: schwarzenbach,
        source: 'https://commons.wikimedia.org/wiki/File:CH-NB_-_Persien-_Strassenszene_-_Annemarie_Schwarzenbach_-_SLA-Schwarzenbach-A-5-04-179.jpg',
        license: 'Public domain', licenseUrl: publicDomain,
      },
      fieldNoteRefs: [{ chapterId: 1, entryId: 'food-and-drink' }, { chapterId: 1, entryId: 'roadside-villages' }],
    },
    {
      id: 'taserkand-to-mianeh', kind: 'leg', title: 'Taserkand → Mianeh', date: 'Dec 20, 1939', detail: 'late morning',
      path: ['taserkand', 'mianeh'], transport: { label: 'Hired car with chauffeur', modes: ['car'] },
      paragraphs: [
        'Before lunch the car made it through a high, heavily snow-covered mountain range. Many other cars had become stuck in the snow.[[p02-s09]]',
      ],
      figure: {
        src: qezelOwzanBridge, alt: 'Engraving of a many-arched bridge over a river, with rocky peaks behind it',
        caption: 'The Maiden’s Bridge over the Qezel Owzan near Mianeh, drawn in 1840. Fritz does not say which route they took through the mountains.',
        creator: 'Eugène Flandin',
        source: 'https://commons.wikimedia.org/wiki/File:Kizil_Hauzen_Bridge_by_Eug%C3%A8ne_Flandin.jpg',
        license: 'Public domain', licenseUrl: publicDomain,
      },
      context: {
        title: 'The crossing before Mianeh',
        paragraphs: ['The Qaflankuh range near Mianeh is a plausible match, but Fritz did not name the mountains. The route shows the stop sequence, not a known pass or road alignment.[[p02-s09]]'],
      },
      fieldNoteRefs: [{ chapterId: 1, entryId: 'food-and-drink' }],
    },
    {
      id: 'mianeh', kind: 'stop', at: 'mianeh', title: 'Mianeh', date: 'Dec 20, 1939 · around noon',
      paragraphs: [
        'Once across the mountains they stopped for lunch, at a place read in the letter as Mianeh.[[p02-s09]] The roast chicken and fried potatoes were both good and cheap.[[p02-s10]]',
      ],
      fieldNoteRefs: [{ chapterId: 1, entryId: 'food-and-drink' }],
    },
    {
      id: 'mianeh-to-tabriz', kind: 'leg', title: 'Mianeh → Tabriz', date: 'Dec 20, 1939', detail: 'afternoon',
      path: ['mianeh', 'tabriz'], transport: { label: 'Hired car with chauffeur', modes: ['car'] },
      paragraphs: [
        'Fritz and Strauss both sprang up when they spotted their luggage bus outside a lone teahouse, 100 km short of Tabriz by Fritz’s account. The bus had already been on the road four days.[[p02-s10]][[p02-s11]] On every rough stretch Strauss had teased Fritz about whether any of his postage stamps would survive. Seeing the bus was a relief.[[p02-s12]]',
        'The car wound up a high mountain in a seemingly endless series of switchbacks, into the clouds. The chauffeur pointed out where he said two Turkish planes had crashed after the Crown Prince’s wedding.[[p02-s13]]',
      ],
      fieldNoteRefs: [{ chapterId: 1, entryId: 'april-1939-plane-crashes' }, { chapterId: 1, entryId: 'food-and-drink' }],
    },
    {
      id: 'tabriz', kind: 'stop', at: 'tabriz', title: 'Tabriz', date: 'Dec 20, 1939 · 6:30 p.m.',
      paragraphs: [
        'They reached Tabriz at half past six.[[p02-s13]] Over tea, Hamid-Aga, a garage owner recommended by Mr. Fischer, told them a truck was due to leave for Trabzon on Thursday. He would try to get them aboard.[[p02-s14]][[p02-s15]]',
        'They took what was supposedly the last room at the Grand Hotel, washed up, and went to the cinema. They slept there and carried on sleeping back at the hotel.[[p02-s16]][[p02-s17]] By morning their luggage had arrived.[[p02-s18]]',
      ],
      figure: {
        src: tabrizArch, alt: 'An arched window frames the rooftops and a broad avenue of Tabriz',
        caption: 'Tabriz seen through a window arch in 1935, four years before Fritz and Strauss reached the city.',
        creator: schwarzenbach,
        source: 'https://commons.wikimedia.org/wiki/File:CH-NB_-_Persien,_T%C3%A4bris_(T%C3%A4briz)-_Stadtansicht_-_Annemarie_Schwarzenbach_-_SLA-Schwarzenbach-A-5-06-043.jpg',
        license: 'Public domain', licenseUrl: publicDomain,
      },
      fieldNoteRefs: [{ chapterId: 1, entryId: 'food-and-drink' }],
    },
  ],
} satisfies Chapter
