import type { Chapter } from '../../story/model'
import germanJack from '../german-jack.png'
import agriTopography from './agri-topography.png'
import eleskirtPhoto from './eleskirt.jpg'
import lakeCildirSled from './lake-cildir-sled.jpg'
import tahirJan1Schematic from './tahir-jan1-schematic.svg'
import tahirJan6Schematic from './tahir-jan6-schematic.svg'

export default {
  id: 3,
  title: 'The Tahir Pass Blizzard',
  date: 'Dec 23, 1939 – Jan 6, 1940',
  dek: 'Stranded by snow, Fritz begins his letter to Tehran on Christmas Day. On New Year’s Eve he raises a cup of tea to Aunt Lottchen, thinking of his loved ones in Shanghai.',
  waypoints: {
    kizildize: { label: 'Kızıldize', coordinates: [43.8300, 39.6300], approximate: true },
    taslicay: { label: 'Taşlıçay', coordinates: [43.3556, 39.6328] },
    karakose: { label: 'Karaköse', coordinates: [43.0503, 39.7194] },
    eleskirt: { label: 'Eleşkirt', coordinates: [42.6739, 39.7944] },
    turkali: { label: 'Türkali', coordinates: [42.4500, 39.8300], approximate: true },
    'tahir-turnaround': { label: 'Below the crest', coordinates: [42.4360, 39.8510], approximate: true },
    'tahir-pass': { label: 'Tahir Pass', coordinates: [42.4300, 39.8600], approximate: true },
    tahir: { label: 'Tahir', coordinates: [42.4380, 39.8640] },
    delal: { label: 'Delal', coordinates: [42.2500, 39.8500], approximate: true },
  },
  fieldNoteEntries: [
    {
      id: 'sixty-six',
      title: 'Sixty-Six (66)',
      paragraphs: [
        'Sixty-Six, or Sechsundsechzig, is a Central European trick-taking game for two. Fritz and Strauss played in the freezing inn at Kızıldize, “up to a hundred thousand,” Fritz joked. Later, Fritz played 66 with officers on the overnight train out of Erzincan.[[p05-s09]][[p14-s22]]',
      ],
      items: [
        {
          label: 'The deck',
          paragraphs: ['In the 24-card version documented by Pagat, each suit has six cards: ace, ten, king, queen, jack and nine.'],
        },
        {
          label: 'The goal',
          paragraphs: ['Win tricks and declare a marriage (a king and queen of the same suit) to earn card points. A player who reaches at least 66 card points can claim the hand. The exact variant Fritz played is not recorded.'],
        },
      ],
      figure: {
        src: germanJack,
        alt: 'German-suited playing card with a mirrored green-and-red figure.',
        caption: 'A modern drawing of an Unter, the equivalent of a jack in a German-suited deck. This is not a card from Fritz’s deck. Rendered from the original SVG.',
        creator: 'Gunter Gerhardt',
        source: 'https://commons.wikimedia.org/wiki/File:Playing_card-german-blatt-11_jack.svg',
        license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
        diagram: true,
      },
    },
    {
      id: 'winter-horse-sleds',
      title: 'Winter Horse Sleds of Eastern Anatolia (Atlı Kızak)',
      paragraphs: [
        'When the Ford broke down, Fritz and Strauss hired a horse sled in Taşlıçay and transferred luggage from the truck.[[p07-s12]][[p07-s13]] Fritz wrote that the horses gave their best on the way to Eleşkirt.[[p08-s04]] On the January 1 attempt to cross the Tahir Mountains, the horses sank past their knees in the snow.[[p08-s39]] Strauss went ahead in the whiteout, and more than an hour passed before Fritz saw him again.[[p08-s45]][[p08-s48]][[p08-s50]]',
        'On January 6 the sled carried them downhill toward Delal.[[p10-s35]] The next morning they traveled in a group of four sleds, including one carrying the post.[[p10-s38]][[p10-s39]][[p10-s40]]',
        'Anadolu Agency uses the Turkish name atlı kızak for horse-drawn sled rides on frozen Lake Çıldır in eastern Anatolia. Those rides offer a modern comparison, not a record of how people traveled the mountain roads in the winter of 1939–40.',
      ],
      figure: {
        src: lakeCildirSled,
        alt: 'A horse pulling a sled across frozen Lake Çıldır.',
        caption: 'A horse-drawn sled on frozen Lake Çıldır in 2020, not on Fritz’s January 1940 route.',
        creator: 'Ringofener',
        source: 'https://commons.wikimedia.org/wiki/File:Atl%C4%B1_K%C4%B1zak_in_%C3%87%C4%B1ld%C4%B1r_Lake.jpg',
        license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
        modern: true,
      },
    },
    {
      id: 'tahir-mountains',
      title: 'The Tahir Mountains',
      paragraphs: [
        'On New Year’s Day Fritz described the climb from Eleşkirt and the high mountains still ahead of them at Türkali.[[p08-s25]][[p08-s27]] On the second attempt, on January 6, he wrote that they reached the “Passhöhe des Tahir Gebirges,” the pass summit of the Tahir Mountains.[[p10-s14]]',
        'The regional development agency SERKA’s Ağrı Discovery Guide lists Tahir among the northern mountain ranges. The Türkiye Culture Portal’s inventory places Tahir Gediği on Saç Dağı along the Erzurum–Eleşkirt road. These sources locate the regional feature, not the exact 1940 track, crest, or point where the travelers turned back in the whiteout.',
      ],
      figure: {
        src: agriTopography,
        alt: 'A relief map of Ağrı province showing mountains and valleys.',
        caption: 'A modern relief map of Ağrı province (2022). It shows the regional terrain, not the precise alignment of Fritz’s route.',
        creator: 'Tschubby and GrandEscogriffe',
        source: 'https://commons.wikimedia.org/wiki/File:A%C4%9Fr%C4%B1_topographic_location_map.png',
        license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
        modern: true,
      },
    },
  ],
  steps: [
    {
      id: 'kizildize', kind: 'stop', at: 'kizildize', title: 'Kızıldize', date: 'Dec 23–24, 1939',
      paragraphs: [
        '“Unwashed, frozen, and hungry” in a dark, bitterly cold inn, they waited while the chauffeurs saw no way through the snow.[[p05-s04]][[p05-s07]] They played 66 “up to a hundred thousand” and started over.[[p05-s09]]',
        'By afternoon they could no longer stand the hunger. They were brought a tin bowl of “unappetizing chunks of meat with even more unappetizing egg over it.” Fritz wrote: “We pounced on it like wolves, even though the sight alone would normally have made us retch.” It tasted only of salt, and they left it after the first bites.[[p05-s10]][[p05-s11]][[p05-s12]][[p05-s13]]',
        'Then Ismael, their chauffeur, told them he had to go back to Gürbulak about the confiscated tires. He had arranged another truck for them: a Ford with no side windows left, covered only by a makeshift tarpaulin.[[p05-s14]][[p05-s15]][[p05-s16]] Late that afternoon five people set out in the Ford, followed by a second truck, a Chevrolet, carrying Strauss’s large luggage. They hoped to cover the nearly 100 km to Karaköse.[[p05-s17]][[p05-s18]][[p05-s19]]',
      ],
      fieldNoteRefs: [{ chapterId: 3, entryId: 'sixty-six' }, { chapterId: 1, entryId: 'food-and-drink' }, { chapterId: 1, entryId: 'roadside-villages' }],
    },
    {
      id: 'night-drive', kind: 'leg', title: 'Kızıldize → Taşlıçay', date: 'Dec 24–25, 1939', detail: 'overnight',
      path: ['kizildize', 'taslicay'], transport: { label: 'Ford truck, with a Chevrolet following', modes: ['truck'] }, atmosphere: 'frost',
      paragraphs: [
        'No road showed in the deep snow, only two drifted ruts, and the heavy trucks crawled in first gear.[[p05-s20]][[p05-s21]][[p05-s23]] After 20 km the Ford, in front, got stuck. Two men shoveled it free again and again. Fritz got out to help push and sank above his knees in snow.[[p05-s24]][[p05-s25]][[p05-s29]][[p05-s31]][[p05-s33]]',
        'Within seconds his nose froze shut. His feet went numb even in mountain boots over thick socks, and the stockings he had pulled over his gloves could not keep out the cold.[[p05-s36]][[p05-s39]][[p05-s40]] He “would gladly have given a kingdom for a warm bed.”[[p05-s41]]',
        'At the next rise one of the shovelers came back howling like a child and collapsed. They tore the rags off his feet, rubbed them with snow, dried them with Fritz’s blanket, and put Fritz’s glove stockings on him.[[p05-s45]][[p05-s46]] Still 40 km from Karaköse, with nothing eaten in 24 hours, the five of them prepared to spend the night crammed into the open truck.[[p05-s47]][[p05-s48]]',
        'The lighter Chevrolet squeezed past, until it too got stuck for good, out of gasoline.[[p05-s49]][[p06-s02]][[p06-s03]] The Ford backed down the track and stopped near a lonely house with barking dogs. Inside, they were given the better of two beds.[[p06-s05]][[p06-s06]][[p06-s12]]',
      ],
      fieldNoteRefs: [{ chapterId: 1, entryId: 'food-and-drink' }],
    },
    {
      id: 'taslicay', kind: 'stop', at: 'taslicay', title: 'Taşlıçay', date: 'Dec 25–27, 1939',
      paragraphs: [
        'They woke to a brilliant winter day and talked with their hands over tea at the village elder’s house.[[p06-s28]][[p06-s30]] At the inn they learned the night had brought “35 degrees of cold.” They had to wait for gasoline from Karaköse, 35 km away.[[p06-s32]] One villager spoke some Persian and became their interpreter.[[p06-s33]][[p06-s34]]',
        'After learning the Turkish numbers and making a word list, Fritz began his account.[[p06-s36]] He dated the first page December 25, 1939, at Taşlıçay in Asia Minor.[[p01-s01]][[p01-s02]] He hoped they could all spend the next Christmas together.[[p01-s05]] On a map, he told his father, follow the Euphrates up from Baghdad and take the southern headstream where the river divides. It leads to Karaköse, and near its very beginning lies Taşlıçay.[[p06-s37]][[p06-s38]]',
      ],
      context: {
        title: 'That same night, to the west · Dec 27, 1939',
        paragraphs: ['At 1:57 a.m., hours before the travelers left Taşlıçay, an earthquake destroyed Erzincan, more than 300 km to the west. Fritz only learned of it later. Looking back, he wrote that the delay he had cursed may have saved their health, perhaps their lives: without it they would have landed “right in the middle of the earthquake.”[[p07-s03]][[p07-s04]]'],
      },
      fieldNoteRefs: [{ chapterId: 4, entryId: 'erzincan-relief' }, { chapterId: 1, entryId: 'food-and-drink' }, { chapterId: 2, entryId: 'languages-of-the-journey' }, { chapterId: 1, entryId: 'roadside-villages' }],
    },
    {
      id: 'broken-axle', kind: 'leg', title: 'Taşlıçay → Karaköse', date: 'Dec 27, 1939',
      path: ['taslicay', 'karakose'], transport: { label: 'Ford truck, then horse sled', modes: ['truck', 'sled'] },
      paragraphs: [
        'With the gasoline delivered, they set off again in the cold Ford on December 27. In the haze they could barely make out the drifted ruts and got stuck in the Chevrolet’s tracks. Straining to break free, the engine snapped a rear axle, “and with that it was all over.”[[p07-s05]][[p07-s06]][[p07-s08]][[p07-s09]][[p07-s10]][[p07-s11]]',
        'They trudged back to Taşlıçay and, through the Persian-speaking villager, rented a horse sled. Their luggage went from the Ford onto it, all but Strauss’s two large cases, which were on the Chevrolet.[[p07-s12]][[p07-s13]] Fritz wrapped his wool shawl around his head and ears. Strauss had his invaluable ski cap but two left gloves; he had lost the right ones. Fritz’s feet soon froze in his mountain boots until he could no longer move them.[[p07-s15]][[p07-s16]][[p07-s18]]',
        'A few kilometers on, the Chevrolet’s chauffeur came toward them, gesturing wildly. His truck had slid off the road and overturned. Its sacks of goods lay scattered across the snow with Strauss’s cases.[[p07-s19]][[p07-s20]][[p07-s22]][[p07-s23]] They loaded both cases onto the sled and drove on, reaching Karaköse at nightfall.[[p07-s24]][[p07-s25]]',
      ],
      fieldNoteRefs: [{ chapterId: 3, entryId: 'winter-horse-sleds' }, { chapterId: 2, entryId: 'languages-of-the-journey' }, { chapterId: 1, entryId: 'roadside-villages' }],
    },
    {
      id: 'karakose', kind: 'stop', at: 'karakose', title: 'Karaköse', date: 'Dec 27–31, 1939',
      paragraphs: [
        'At the hotel Strauss pulled the shoes off Fritz’s feet, which were frozen stiff, and Fritz thawed them out in great pain.[[p07-s26]][[p07-s27]] Their room stayed so cold that by morning the water in the carafe had frozen to the bottom.[[p07-s32]][[p07-s36]]',
        'The 130 toman they had paid in Tabriz for the ride to Trabzon was spent, and they were on their own.[[p07-s38]] The road was closed to cars indefinitely. They ate a substantial meal.[[p07-s28]] Days passed with inquiries at the bus office, cards, backgammon, and writing. The Persian-speaking hotel keepers were their only interpreters.[[p07-s42]][[p07-s43]]',
        'The only way out was a 185 km sled ride to Erzurum. They made the chauffeur pay half of it, 9 lira, because they had already paid through to Trabzon.[[p08-s03]]',
      ],
      context: { title: 'A name on the map', paragraphs: ['Fritz wrote “Karagossa (Karagöse)” for the town then officially called Karakilise. It was later renamed Karaköse and is now Ağrı.'] },
      fieldNoteRefs: [{ chapterId: 1, entryId: 'food-and-drink' }, { chapterId: 2, entryId: 'languages-of-the-journey' }, { chapterId: 1, entryId: 'roadside-villages' }, { chapterId: 1, entryId: 'money-on-the-journey' }],
    },
    {
      id: 'first-sled-day', kind: 'leg', title: 'Karaköse → Eleşkirt', date: 'Dec 31, 1939',
      path: ['karakose', 'eleskirt'], transport: { label: 'Horse sled', modes: ['sled'] },
      paragraphs: [
        'The horses “did not look particularly trustworthy,” but they pulled as best they could.[[p08-s04]] The driver stopped to chat with everyone they met, then ran to catch up. The travelers walked much of the way.',
      ],
    },
    {
      id: 'eleskirt', kind: 'stop', at: 'eleskirt', title: 'Eleşkirt', date: 'Dec 31, 1939 – Jan 1, 1940',
      paragraphs: [
        'After 35 km they ate roast mutton, “the only edible thing.”[[p08-s10]][[p08-s11]] On New Year’s Eve in Eleşkirt, Fritz’s thoughts went to his loved ones in Shanghai. All he had for a toast to Aunt Lottchen was tea.[[p08-s16]]',
        'At 5 a.m. a faint “Prosit Neujahr, Fritz” woke him.[[p08-s19]] Strauss had barely slept: water had been dripping onto his bed all night.[[p08-s20]]',
      ],
      figure: {
        src: eleskirtPhoto, alt: 'A hillside park with a playground beside a road in the Eleşkirt area',
        caption: 'The Eleşkirt area in 2008. Fritz spent New Year’s Eve 1939 in Eleşkirt, the former village of Zedikan.',
        creator: 'Avanakapti', source: 'https://commons.wikimedia.org/wiki/File:Zedka.jpg',
        license: 'CC0 1.0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/', modern: true,
      },
      fieldNoteRefs: [{ chapterId: 1, entryId: 'food-and-drink' }, { chapterId: 2, entryId: 'languages-of-the-journey' }, { chapterId: 1, entryId: 'roadside-villages' }],
    },
    {
      id: 'failed-crossing', kind: 'leg', title: 'Eleşkirt → Türkali', date: 'Jan 1, 1940', detail: 'dawn – 10 a.m.',
      path: ['eleskirt', 'turkali'], transport: { label: 'Three horse sleds', modes: ['sled'] },
      paragraphs: [
        'Three sleds set out at dawn in fine drizzling rain: Fritz and Strauss on one, joined the night before by a young Turk, his wife, four children, and luggage on two others.[[p08-s22]][[p08-s23]][[p08-s24]]',
        'They climbed steadily into the dreaded mountains at a walk until around 10 a.m., after 22 km, when they halted before the gendarmerie in Türkali. Ahead rose the high mountains they had to cross, which Fritz calls the Tahir Mountains.[[p08-s25]][[p08-s27]][[p10-s14]] The driver telephoned Tahir, 18 km away, and was told the road was clear. They drove on.[[p08-s28]][[p08-s29]]',
      ],
      fieldNoteRefs: [{ chapterId: 3, entryId: 'tahir-mountains' }, { chapterId: 1, entryId: 'roadside-villages' }],
    },
    {
      id: 'tahir-whiteout', kind: 'leg', title: 'Below the Tahir Crest', date: 'Jan 1, 1940', detail: 'turned back',
      path: ['turkali', 'tahir-turnaround', 'turkali'], transport: { label: 'Three horse sleds, then on foot', modes: ['sled', 'foot'] },
      atmosphere: 'frost', steady: true,
      figure: {
        src: tahirJan1Schematic,
        alt: 'Not-to-scale schematic of January 1: the sleds left Türkali, turned back short of the Tahir crest in a whiteout, and retreated 6 km; Tahir and Delal beyond the crest were not reached.',
        caption: 'Not-to-scale schematic of the January 1 attempt, drawn from Fritz’s letter (pp. 8–9). The distance is Fritz’s; the turnaround point is approximate, and no exact elevation or GPS trace is claimed.',
        creator: 'Before He Was Fred (schematic from Fritz’s letter)',
        source: 'https://github.com/snowbillr/before-he-was-fred',
        license: 'CC0 1.0',
        licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
        diagram: true,
      },
      paragraphs: [
        'After a few hundred meters every track disappeared in deep snow. The men walked ahead to feel for the road—knee-deep meant they were still on it—while sharp ice crystals whipped into their faces. For hours they fought upward step by step, sweating despite the cold.[[p08-s30]][[p08-s31]][[p08-s32]][[p08-s33]][[p08-s34]][[p08-s36]]',
        'Short of the ridge, around a bend, the storm knocked Fritz flat.[[p08-s37]][[p08-s38]] The horses stood stuck past their knees. “It was the end. We could not see 5 m ahead.” The storm howled, the children cried from the covered sled, and drivers and travelers alike were crusted in ice from head to foot.[[p08-s39]][[p08-s40]][[p08-s41]][[p08-s42]][[p08-s43]][[p08-s44]]',
        'One driver and Strauss went ahead into the whiteout to search for a way.[[p08-s45]] The driver came back. Strauss did not. Over an hour passed, Fritz sick with worry, while the horses were unharnessed.[[p08-s46]][[p08-s47]][[p08-s48]][[p08-s49]] At last Strauss crawled back on his belly, completely out of breath. He had sunk in up to his neck and lost a rubber overshoe.[[p08-s50]][[p08-s51]]',
      ],
    },
    {
      id: 'turkali-retreat', kind: 'stop', at: 'turkali', title: 'Retreat to Türkali', date: 'Jan 1, 1940',
      atmosphere: 'frost', steady: true,
      paragraphs: [
        'Trying to lead the horses back past the sleds, one fell and rolled 3 m down the slope; the father fired twice into the air and the shots died in the storm.[[p08-s53]][[p09-s02]][[p09-s03]] They dug a side path to pull the horse back up.[[p09-s04]]',
        'With their last strength they turned the children’s sled around and left the two luggage sleds on the mountain after more than two hours in the storm.[[p09-s05]][[p09-s06]] Their outward track had long blown over, and the 6 km back to Türkali stretched endlessly. When they rode the horses for a while, they soon froze stiff from sitting still.[[p09-s07]][[p09-s08]][[p09-s09]]',
        'The first house they reached was the gendarmerie. They had their ice crusts scraped off and undressed completely. Fritz poured the water out of his shoes and wrung out his trousers and socks. In many places the wet had inflamed his skin, and drying off hurt badly.[[p09-s10]][[p09-s11]][[p09-s12]][[p09-s13]] The gendarmes made coffee and tea and brought bread.[[p09-s14]]',
      ],
      fieldNoteRefs: [{ chapterId: 1, entryId: 'food-and-drink' }, { chapterId: 1, entryId: 'roadside-villages' }],
    },
    {
      id: 'turkali', kind: 'stop', at: 'turkali', title: 'Türkali', date: 'Jan 1–6, 1940', steady: true,
      paragraphs: [
        'That evening they landed in a dark room of stones and mud lit only by a 20 cm ceiling opening drifted over with snow.[[p09-s15]][[p06-s17]][[p06-s18]] Writing from Türkali on January 3, Fritz described three nights indoors: drinking melted snow from a shared tin bowl, “almost eaten up by vermin.”[[p06-s14]][[p09-s20]][[p09-s22]][[p09-s23]]',
        'One evening their travel companion invited them for a meal: a calf was slaughtered in the crowded room and its lightly roasted head served while he set up a gramophone none of the villagers had ever seen.[[p09-s24]][[p09-s26]][[p09-s30]]',
        'On January 4, in clear weather, the two luggage sleds were brought back from the mountain. The gendarmes took Fritz and Strauss into their own quarters and made them a bed from two benches and a mattress.[[p09-s34]][[p09-s36]]',
        'Writing again on January 5, Fritz kept urging the drivers to try, but they would wait for sleds from the other side. He lived “in constant fear” that the weather would turn.[[p09-s33]][[p09-s42]][[p09-s43]][[p09-s44]] At 3 p.m. the first sled came over from the other side, with ten more to follow. This, Fritz wrote, must be how shipwrecked people on a deserted island feel when they see a ship on the horizon.[[p09-s45]][[p09-s46]][[p09-s47]][[p09-s49]] One of the officers who made it across spoke a little German.[[p09-s55]][[p10-s02]]',
      ],
      context: { title: 'From the letter · Türkali, Jan 3, 1940', paragraphs: ['“How endlessly depressing this decade is starting out for us.”[[p06-s16]]'] },
      fieldNoteRefs: [{ chapterId: 1, entryId: 'food-and-drink' }, { chapterId: 2, entryId: 'languages-of-the-journey' }, { chapterId: 1, entryId: 'roadside-villages' }],
    },
    {
      id: 'tahir-crossing', kind: 'leg', title: 'Türkali → Tahir Pass → Tahir → Delal', date: 'Jan 6, 1940', detail: '6 a.m. – 8:30 p.m.',
      path: ['turkali', 'tahir-pass', 'tahir', 'delal'], transport: { label: 'On foot, then by horse sled', modes: ['foot', 'sled'] },
      figure: {
        src: tahirJan6Schematic,
        alt: 'Not-to-scale schematic of January 6: from Türkali at 6 a.m. past the January 1 turnaround to the Tahir crest after two hours, Tahir at 10 a.m. (18 km), and Delal about 20 km further at about 8:30 p.m.',
        caption: 'Not-to-scale schematic of the January 6 crossing, drawn from Fritz’s letter (pp. 9–10). Distances and times are Fritz’s; no exact elevation or GPS trace is claimed.',
        creator: 'Before He Was Fred (schematic from Fritz’s letter)',
        source: 'https://github.com/snowbillr/before-he-was-fred',
        license: 'CC0 1.0',
        licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
        diagram: true,
      },
      paragraphs: [
        'Fritz was awake from 1 a.m. listening for wind. At 4:30 he watched the stars fade and went to wake the driver; they set out at 6 a.m.[[p10-s04]][[p10-s07]][[p10-s08]][[p10-s09]] Walking behind the luggage sled in clear sun, they passed the scene of the disaster, reached the pass of the Tahir Mountains after two hours, and walked two hours along the heights.[[p10-s10]][[p10-s11]][[p10-s14]]',
        'Riding the luggage downhill, the sled slid and tipped Fritz into the snow while Strauss told a story and did not notice his audience crawling out 50 m behind.[[p10-s16]][[p10-s17]] By 10 a.m. they had covered the 18 km to Tahir, where villagers crowded the “Doctor” until Strauss ceremoniously opened his pocketknife.[[p10-s20]][[p10-s23]][[p10-s24]]',
        'Road workers served tea, flatbread, and honey and asked them to sign a guestbook first; Strauss gave them his multi-tool.[[p10-s30]][[p10-s31]][[p10-s32]] Then came another 20 km downhill by sled to Delal, arriving about 8:30 p.m.[[p10-s35]][[p09-s53]]',
      ],
      fieldNoteRefs: [{ chapterId: 1, entryId: 'food-and-drink' }, { chapterId: 2, entryId: 'languages-of-the-journey' }, { chapterId: 1, entryId: 'roadside-villages' }],
    },
    {
      id: 'delal', kind: 'stop', at: 'delal', title: 'Delal', date: 'Jan 6, 1940',
      paragraphs: [
        '“We are saved!” Fritz wrote from Delal. “Thanks be to Allah and his colleagues from the other religions!”[[p09-s50]][[p09-s51]][[p09-s52]] One of the village’s four houses was an inn. They were over the mountain and the road ahead to Erzurum was clear.[[p09-s54]]',
      ],
      fieldNoteRefs: [{ chapterId: 1, entryId: 'roadside-villages' }],
    },
  ],
} satisfies Chapter
