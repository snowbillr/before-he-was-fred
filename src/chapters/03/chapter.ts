import type { Chapter } from '../../story/model'
import villageFlags from './anatolian-village-flags-schwarzenbach.webp'
import eleskirtMap from './eleskirt-karakilise-map-1914.webp'
import quoteStrip1 from './quote-1.webp'
import quoteStrip2 from './quote-2.webp'
import quoteStrip3 from './quote-3.webp'
import quoteStrip4 from './quote-4.webp'

export default {
  id: 3,
  title: 'The Tahir Pass Blizzard',
  date: 'Dec 23, 1939 – Jan 6, 1940',
  quote: '“Far and wide only mountains and vast amounts of snow.”[[p05-s38]]',
  quoteScan: {
    german: 'Weit und breit nur Berge und Unmengen Schnee.',
    strips: [
      { src: quoteStrip1, width: 288, height: 56 },
      { src: quoteStrip2, width: 171, height: 56 },
      { src: quoteStrip3, width: 435, height: 56 },
      { src: quoteStrip4, width: 541, height: 56 },
    ],
  },
  dek: 'Their truck breaks an axle, and the only way on is by horse sled over the Tahir Pass. Snowbound on Christmas Day, Fritz begins his letter home.',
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
  features: [
    { entry: 'tahir-mountains', hook: 'Where was the pass they struggled to cross?' },
    { entry: 'calfs-head', hook: 'What was dinner like in a snowbound village?' },
    { entry: 'erzincan-relief', hook: 'What did a newspaper report the day after the earthquake?' },
  ],
  steps: [
    {
      id: 'kizildize', kind: 'stop', at: 'kizildize', title: 'Kızıldize', date: 'Dec 23–24, 1939', time: '1939-12-23T22:00', timeApprox: true,
      paragraphs: [
        '“Unwashed, frozen, and hungry” in a dark, bitterly cold inn, they waited while the chauffeurs saw no way through the snow.[[p05-s04]][[p05-s07]] They played {{sixty-six|66}} “up to a hundred thousand” and started over.[[p05-s09]]',
        'By afternoon they could no longer stand the hunger. They were brought a tin bowl of “{{chunks-of-meat|unappetizing chunks of meat}} with even more unappetizing egg over it.” Fritz wrote: “We pounced on it like wolves, even though the sight alone would normally have made us retch.” It tasted only of salt, and they left it after the first bites.[[p05-s10]][[p05-s11]][[p05-s12]][[p05-s13]]',
        'Then Ismael, their chauffeur, told them he had to go back to Gürbulak about the confiscated tires. He had arranged another truck for them: a {{ford-truck|Ford}} with no side windows left, covered only by a makeshift tarpaulin.[[p05-s14]][[p05-s15]][[p05-s16]] Late that afternoon five people set out in the Ford, followed by a second truck, a Chevrolet, carrying Strauss’s large luggage. They hoped to cover the nearly 100 km to Karaköse.[[p05-s17]][[p05-s18]][[p05-s19]]',
      ],
    },
    {
      id: 'night-drive', kind: 'leg', title: 'Kızıldize → Taşlıçay', date: 'Dec 24–25, 1939', time: '1939-12-24T16:00', timeApprox: true, detail: 'overnight',
      path: ['kizildize', 'taslicay'], transport: { label: 'Ford truck, with a Chevrolet following', modes: ['truck'] },
      paragraphs: [
        'No road showed in the deep snow, only two drifted ruts, and the heavy trucks crawled in first gear.[[p05-s20]][[p05-s21]][[p05-s23]] After 20 km the Ford, in front, got stuck. Two men shoveled it free again and again. Fritz got out to help push and sank above his knees in snow.[[p05-s24]][[p05-s25]][[p05-s29]][[p05-s31]][[p05-s33]]',
        'Within seconds his nose froze shut. His feet went numb even in mountain boots over thick socks, and the stockings he had pulled over his gloves could not keep out the cold.[[p05-s36]][[p05-s39]][[p05-s40]] He cursed “the whole journey, America, and in particular human helplessness in the face of the forces of nature,” and he “would gladly have given a kingdom for a warm bed.”[[p05-s41]]',
        'At the next rise one of the shovelers came back howling like a child and collapsed. They tore the rags off his feet, rubbed them with snow, dried them with Fritz’s blanket, and put Fritz’s glove stockings on him.[[p05-s45]][[p05-s46]] Still 40 km from Karaköse, with nothing eaten in 24 hours, the five of them prepared to spend the night crammed into the open truck.[[p05-s47]][[p05-s48]]',
        'The lighter Chevrolet squeezed past, until it too got stuck for good, out of gasoline.[[p05-s49]][[p06-s02]][[p06-s03]] Fritz had dozed off and woke as the Ford began rolling backward. After about 200 m it stopped beside “a lonely house lying about 30 m from the road.”[[p06-s04]][[p06-s05]][[p06-s06]]',
        'The chauffeur walked up to it through “a pack of furiously barking dogs” and knocked. In the middle of the night, a man opened the door to strangers off the road, called off the dogs, and let them in.[[p06-s07]][[p06-s08]][[p06-s09]] There was one room, with two beds and a small iron stove. A second man got up from the other bed and made a fire, and after a few words with the chauffeur the travelers were given “the better bed.” They lay down and were asleep at once.[[p06-s10]][[p06-s11]][[p06-s12]][[p06-s13]]',
        'In the morning they learned that it had been “35 degrees below zero in the night.”[[p06-s32]]',
      ],
    },
    {
      id: 'taslicay', kind: 'stop', at: 'taslicay', title: 'Taşlıçay', date: 'Dec 25–27, 1939', time: '1939-12-25T05:00', timeApprox: true,
      paragraphs: [
        'They woke to “a glorious sunny winter day” and walked to a friendly village nearby.[[p06-s24]][[p06-s25]] When Fritz’s nose froze shut he stepped into the first house to warm up. It was the village headman’s, and “we were received very kindly.” Nobody shared a language, but “we conversed excellently with our hands for a while, during which we were served tea.”[[p06-s26]][[p06-s27]][[p06-s28]][[p06-s29]][[p06-s30]] At the inn they learned they had to wait for gasoline from Karaköse, 35 km away.[[p06-s32]] The whole village came to stare, and one villager who spoke some {{persian|Persian}} “took it upon himself to interpret for us.”[[p06-s33]][[p06-s34]]',
        'After learning the {{turkish|Turkish numbers}} and making a word list, Fritz began his account.[[p06-s36]] He dated the first page December 25, 1939, at Taşlıçay in Asia Minor.[[p01-s01]][[p01-s02]] He hoped they could all spend the next Christmas together.[[p01-s05]] On a map, he told his father, follow the Euphrates up from Baghdad and take the southern headstream where the river divides. It leads to Karaköse, and near its very beginning lies Taşlıçay.[[p06-s37]][[p06-s38]]',
        'For two more days they waited there, cursing the delay. At 1:57 a.m. on December 27, the morning they were finally to leave, {{erzincan-relief|an earthquake}} destroyed the city of Erzincan, more than 300 km to the west, and killed tens of thousands of people. Fritz learned of it only later; two weeks on, his road west would take him through its ruins.[[p14-s11]] Looking back, he wrote: “back then we did not yet know that our health, perhaps even our lives, were saved by it. For without delays we would have landed with astonishing precision right in the middle of the earthquake.”[[p07-s03]][[p07-s04]]',
      ],
      figure: {
        src: villageFlags, alt: 'A mud-brick village behind a wooden scaffold hung with Turkish flags, with two boys climbing it',
        caption: 'A mud-brick village in central Anatolia with a festive arch of Turkish flags, photographed in 1933–34: a village of the kind where Fritz and Strauss spent Christmas 1939.',
        creator: 'Annemarie Schwarzenbach / Swiss National Library',
        source: 'https://commons.wikimedia.org/wiki/File:CH-NB_-_T%C3%BCrkei,_Anatolien-_Dorf_-_Annemarie_Schwarzenbach_-_SLA-Schwarzenbach-A-5-02-185.jpg',
        license: 'Public domain', licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
      },
    },
    {
      id: 'broken-axle', kind: 'leg', title: 'Taşlıçay → Karaköse', date: 'Dec 27, 1939', time: '1939-12-27T09:00', timeApprox: true,
      path: ['taslicay', 'karakose'], transport: { label: 'Ford truck, then horse sled', modes: ['truck', 'sled'] },
      paragraphs: [
        'With the gasoline delivered, they set off again in the cold Ford on December 27. In the haze they could barely make out the drifted ruts and got stuck in the Chevrolet’s tracks. Straining to break free, the engine snapped a rear axle, “and with that it was all over.”[[p07-s05]][[p07-s06]][[p07-s08]][[p07-s09]][[p07-s10]][[p07-s11]]',
        'They trudged back to Taşlıçay and, through the Persian-speaking villager, rented a {{winter-horse-sleds|horse sled}}. Their luggage went from the Ford onto it, all but Strauss’s two large cases, which were on the Chevrolet.[[p07-s12]][[p07-s13]] Fritz wrapped his wool shawl around his head and ears. Strauss had his invaluable ski cap but two left gloves; he had lost the right ones. Fritz’s feet soon froze in his mountain boots until he could no longer move them.[[p07-s15]][[p07-s16]][[p07-s18]]',
        'A few kilometers on, the Chevrolet’s chauffeur came toward them, gesturing wildly. His truck had slid off the road and overturned. Its sacks of goods lay scattered across the snow with Strauss’s cases.[[p07-s19]][[p07-s20]][[p07-s22]][[p07-s23]] They loaded both cases onto the sled and drove on, reaching Karaköse at nightfall.[[p07-s24]][[p07-s25]]',
      ],
    },
    {
      id: 'karakose', kind: 'stop', at: 'karakose', title: 'Karaköse', date: 'Dec 27–31, 1939', time: '1939-12-27T17:00', timeApprox: true,
      paragraphs: [
        'At the hotel Strauss pulled the shoes off Fritz’s feet, which were frozen stiff, and Fritz thawed them out in great pain.[[p07-s26]][[p07-s27]] Their room stayed so cold that by morning the water in the carafe had frozen to the bottom.[[p07-s32]][[p07-s36]]',
        'The plan was finished. “We were rid of our 130 toman,” Fritz wrote, “sat in Karagossa instead of Trebizond, and knew that we had to rely on ourselves alone.”[[p07-s38]] The road was closed to cars indefinitely, and the Black Sea was out of reach. They ate a substantial meal.[[p07-s28]] Days passed with inquiries at the bus office, {{playing-cards|cards}}, {{backgammon|backgammon}}, and writing.[[p07-s40]] The hotel’s innkeepers were “charming,” the only people they could talk to because they spoke Persian, and they “helped us in a touching way to get further.”[[p07-s41]][[p07-s42]]',
        'With the road closed to cars, the only way out was a 185 km sled ride over the mountains to Erzurum and the railway west.[[p07-s43]] They made the chauffeur pay half of it, 9 {{turkish-lira|lira}}, because they had already paid through to Trabzon.[[p08-s03]]',
      ],
      context: { title: 'A name on the map', paragraphs: ['Fritz wrote “Karagossa (Karagöse)” for the town then officially called Karakilise. It was later renamed Karaköse and is now Ağrı.'] },
    },
    {
      id: 'first-sled-day', kind: 'leg', title: 'Karaköse → Eleşkirt', date: 'Dec 31, 1939', time: '1939-12-31T09:00', timeApprox: true,
      path: ['karakose', 'eleskirt'], transport: { label: 'Horse sled', modes: ['sled'] },
      paragraphs: [
        'The {{horses|horses}} “did not look particularly trustworthy,” but they pulled as best they could.[[p08-s04]] The driver stopped to chat with everyone they met, then ran to catch up. The travelers walked much of the way.',
      ],
    },
    {
      id: 'eleskirt', kind: 'stop', at: 'eleskirt', title: 'Eleşkirt', date: 'Dec 31, 1939 – Jan 1, 1940', time: '1939-12-31T16:00',
      paragraphs: [
        'After 35 km they ate {{roast-mutton|roast mutton}}, “the only edible thing.”[[p08-s10]][[p08-s11]] On New Year’s Eve in Eleşkirt, Fritz’s thoughts went to “the loved ones in Shanghai,” family he does not name; the Riesenfelds’ own road to America would later run through Shanghai. All he had for a toast to Aunt Lottchen was {{tea|tea}}.[[p08-s16]]',
        'At 5 a.m. a faint “Prosit Neujahr, Fritz” woke him.[[p08-s19]] Strauss had barely slept: water had been dripping onto his bed all night.[[p08-s20]]',
      ],
      figure: {
        src: eleskirtMap, alt: 'A faded topographic map in Ottoman script, with brown contour lines, blue streams and dashed roads crossing a plain between two towns',
        caption: 'Eleşkirt, labeled “Alaşkird (Toprakkale)” at top left, and Karakilise, today’s Ağrı, at right, on the Ottoman General Staff’s 1:200,000 map of 1914. The roads across the plain between them were Fritz and Strauss’s first day by sled, on New Year’s Eve 1939.',
        creator: 'Ottoman General Staff (Erkân-ı Harbiye-i Umumiye) / Bibliothèque nationale de France',
        source: 'https://commons.wikimedia.org/wiki/File:Karakilise_(Karak%C3%B6se)_-_btv1b101009368.jpg',
        license: 'Public domain', licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
      },
    },
    {
      id: 'failed-crossing', kind: 'leg', title: 'Eleşkirt → Türkali', date: 'Jan 1, 1940', time: '1940-01-01T07:00', timeApprox: true, detail: 'dawn – 10 a.m.',
      path: ['eleskirt', 'turkali'], transport: { label: 'Three horse sleds', modes: ['sled'] },
      paragraphs: [
        'Three sleds set out at dawn in fine drizzling rain: Fritz and Strauss on one, joined the night before by a young Turk, his wife, four children, and luggage on two others.[[p08-s22]][[p08-s23]][[p08-s24]]',
        'They climbed steadily into the dreaded mountains at a walk until around 10 a.m., after 22 km, when they halted before the gendarmerie in Türkali. Ahead rose the high mountains they had to cross, which Fritz calls the {{tahir-mountains|Tahir Mountains}}.[[p08-s25]][[p08-s27]][[p10-s14]] The driver telephoned Tahir, 18 km away, and was told the road was clear. They drove on.[[p08-s28]][[p08-s29]]',
      ],
    },
    {
      id: 'tahir-whiteout', kind: 'leg', title: 'Below the Tahir Crest', date: 'Jan 1, 1940', time: '1940-01-01T10:30', timeApprox: true, detail: 'turned back',
      path: ['turkali', 'tahir-turnaround', 'turkali'], transport: { label: 'Three horse sleds, then on foot', modes: ['sled', 'foot'] },
      steady: true,
      paragraphs: [
        'After a few hundred meters every track disappeared in deep snow. The men walked ahead to feel for the road—knee-deep meant they were still on it—while sharp ice crystals whipped into their faces. For hours they fought upward step by step, sweating despite the cold.[[p08-s30]][[p08-s31]][[p08-s32]][[p08-s33]][[p08-s34]][[p08-s36]]',
        'Short of the ridge, around a bend, the storm knocked Fritz flat.[[p08-s37]][[p08-s38]] The horses stood stuck past their knees. “It was the end. We could not see 5m ahead.” The storm howled, the children cried from the covered sled, and drivers and travelers alike were crusted in ice from head to foot.[[p08-s39]][[p08-s40]][[p08-s41]][[p08-s42]][[p08-s43]][[p08-s44]]',
        'One driver and Strauss went ahead into the whiteout to search for a way.[[p08-s45]] The driver came back. Strauss did not. Over an hour passed, Fritz sick with worry, while the horses were unharnessed.[[p08-s46]][[p08-s47]][[p08-s48]][[p08-s49]] At last Strauss crawled back on his belly, completely out of breath. He had sunk in up to his neck and lost a rubber overshoe.[[p08-s50]][[p08-s51]]',
      ],
    },
    {
      id: 'turkali-retreat', kind: 'stop', at: 'turkali', title: 'Retreat to Türkali', date: 'Jan 1, 1940', time: '1940-01-01T14:00', timeApprox: true,
      steady: true,
      paragraphs: [
        '“Moving forward was out of the question.” Trying to lead the horses back past the sleds, one fell and rolled 3 m down the slope, and every attempt to pull it up only sent it deeper.[[p08-s52]][[p08-s53]][[p08-s54]] “The situation was desperate.” The father crawled out from under the sled’s cover and fired his revolver twice into the air; “the bang died away in the storm.”[[p09-s01]][[p09-s02]][[p09-s03]] They dug a side path to get the horse back up.[[p09-s04]]',
        'With their last strength they turned the children’s sled around and started back, “after we had been up there in this hell for over 2 hours.” The two luggage sleds stayed on the mountain.[[p09-s05]][[p09-s06]] Their outward track had long blown over, and the 6 km back to Türkali stretched endlessly. When they rode the horses for a while, they soon froze stiff from sitting still.[[p09-s07]][[p09-s08]][[p09-s09]]',
        'The first house they reached was the gendarmerie. They had their ice crusts scraped off and undressed completely. Fritz poured the water out of his shoes and wrung out his trousers and socks. In many places the wet had inflamed his skin, and drying off hurt badly.[[p09-s10]][[p09-s11]][[p09-s12]][[p09-s13]] “The gendarmes were very helpful”: they made {{coffee|coffee}} and tea and brought bread.[[p09-s14]]',
      ],
    },
    {
      id: 'turkali', kind: 'stop', at: 'turkali', title: 'Türkali', date: 'Jan 1–6, 1940', time: '1940-01-01T19:00', timeApprox: true, steady: true,
      paragraphs: [
        'That evening they landed in a dark room of stones and mud, lit only by a 20 cm ceiling opening drifted over with snow.[[p09-s15]][[p06-s17]][[p06-s18]] “It is hard for me to bring myself to write,” Fritz began from Türkali on January 3. “How endlessly depressing this decade is starting out for us.”[[p06-s14]][[p06-s15]][[p06-s16]] He described three nights in that hole: drinking {{melted-snow|melted snow}} from a shared tin bowl, “almost eaten up by vermin.”[[p09-s20]][[p09-s22]][[p09-s23]]',
        'One evening their travel companion, who lived “somewhat more comfortably,” invited them for a meal: a calf was slaughtered in the crowded room and its {{calfs-head|lightly roasted head}} served while he set up a gramophone none of the villagers had ever seen.[[p09-s24]][[p09-s25]][[p09-s26]][[p09-s30]]',
        'On January 4, in clear weather, the two luggage sleds were brought back from the mountain. The gendarmes took Fritz and Strauss into their own quarters and made them a bed from two benches and a mattress.[[p09-s34]][[p09-s36]]',
        'Writing again on January 5, Fritz kept urging the drivers to try, but they would wait for sleds from the other side. He lived “in constant fear” that the weather would turn.[[p09-s33]][[p09-s42]][[p09-s43]][[p09-s44]] At 3 p.m. the first sled came over from the other side, with ten more to follow. This, Fritz wrote, must be how shipwrecked people on a deserted island feel when they see a ship on the horizon.[[p09-s45]][[p09-s46]][[p09-s47]][[p09-s49]] One of the officers who made it across spoke a little {{german|German}}.[[p09-s55]][[p10-s02]]',
      ],
    },
    {
      id: 'tahir-crossing', kind: 'leg', title: 'Türkali → Tahir Pass → Tahir → Delal', date: 'Jan 6, 1940', time: '1940-01-06T06:00', detail: '6 a.m. – 8:30 p.m.',
      path: ['turkali', 'tahir-pass', 'tahir', 'delal'], transport: { label: 'On foot, then by horse sled', modes: ['foot', 'sled'] },
      paragraphs: [
        'Fritz was awake from 1 a.m. listening for wind. At 4:30 he watched the stars fade and went to wake the driver; they set out at 6 a.m., “after a warm farewell from the gendarmes, who had shown us such friendly hospitality.”[[p10-s04]][[p10-s07]][[p10-s08]][[p10-s09]] Walking behind the luggage sled in clear sun, they passed the scene of the disaster, reached the pass of the Tahir Mountains after two hours, and walked two hours along the heights.[[p10-s10]][[p10-s11]][[p10-s14]] “The same mountains that had beaten us back so cruelly,” Fritz wrote, “were now a thrilling experience for us.”[[p10-s15]]',
        'On the way down they could ride their luggage, gliding into the valley, until the sled suddenly slid over to Fritz’s side and he “lay relatively gently in the snow, the sled on top of me.” The sled carried on. Strauss, still aboard, launched into “one of his notorious pranks from his youth and did not notice that his audience was meanwhile crawling out of the snow 50m behind the sled.” Only Fritz’s shouting made the driver look round.[[p10-s16]][[p10-s17]][[p10-s18]]',
        'By 10 a.m. they had covered the 18 km to Tahir and were free. The gendarmes there received them “very nicely” and telephoned the news of their rescue back.[[p10-s20]][[p10-s21]] At the inn the whole village crowded in, “with mouths gaping and fingers stuck in them,” and on the strength of the word “Doctor” wanted their stomach and other ailments cured. Strauss “ceremoniously pulled out his pocketknife, flipped it open, and indicated to the people that they should undress.” The patients “preferred to slip away into the crowd.”[[p10-s22]][[p10-s23]][[p10-s24]][[p10-s25]]',
        'Walking on, worn out, they came to a road-workers’ house high on the road, and the workers asked them in. They served tea, {{lavash|flatbread}}, and {{honey|honey}}, had the travelers sign their guestbook “in first place,” and saw them off on their way; Strauss gave them his multi-tool.[[p10-s28]][[p10-s29]][[p10-s30]][[p10-s31]][[p10-s32]] “We constantly meet this rustic hospitality here,” Fritz wrote. “In other countries, where hands are held out at every possible and impossible opportunity, people should take an example from it.”[[p10-s33]][[p10-s34]] Then came another 20 km downhill by sled to Delal, arriving about 8:30 p.m.[[p10-s35]][[p09-s53]]',
      ],
    },
    {
      id: 'delal', kind: 'stop', at: 'delal', title: 'Delal', date: 'Jan 6, 1940', time: '1940-01-06T20:30',
      paragraphs: [
        '“We are saved!” Fritz wrote from Delal. “Thanks be to Allah and his colleagues from the other religions!”[[p09-s50]][[p09-s51]][[p09-s52]] One of the village’s four houses was an inn. They were over the mountain and the road ahead to Erzurum was clear.[[p09-s54]]',
      ],
    },
  ],
} satisfies Chapter
