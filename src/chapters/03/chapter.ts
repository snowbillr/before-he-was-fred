import type { Chapter } from '../../story/model'
import eleskirtPhoto from './eleskirt.jpg'
import tahirSchematic from './tahir-pass-schematic.svg'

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
  evidenceEntries: [
    {
      id: 'two-trucks',
      title: 'The two trucks',
      paragraphs: ['The convoy set out from Kızıldize late in the afternoon, hoping to reach Karaköse, nearly 100 km away.[[p05-s17]][[p05-s19]]'],
      items: [
        {
          label: 'Ford',
          paragraphs: [
            'The replacement truck had no side windows, just a makeshift tarpaulin cover. It set out in front with five people aboard, including Fritz and Strauss.[[p05-s16]][[p05-s17]][[p05-s25]]',
            'Once fuel arrived, it set out again but broke a rear axle trying to get out of the Chevrolet’s ruts. Fritz and Strauss transferred to a sled.[[p07-s05]][[p07-s11]][[p07-s13]]',
          ],
        },
        {
          label: 'Chevrolet',
          paragraphs: [
            'It started behind the Ford with Strauss’s two large cases aboard, then squeezed past the Ford before getting stuck and running out of gasoline.[[p05-s18]][[p07-s13]][[p05-s49]][[p06-s02]][[p06-s03]]',
            'From the sled they later found it overturned off the road, the cases scattered among sacks of goods. They loaded both cases onto the sled and went on.[[p07-s22]][[p07-s23]][[p07-s24]]',
          ],
        },
      ],
    },
    {
      id: 'tahir-attempts',
      title: 'Two attempts at the Tahir Pass',
      paragraphs: [
        'Fritz’s letter records two climbs from Türkali five days apart. On January 1 they turned back short of the crest in a whiteout; on January 6 they crossed in clear sun to Tahir and Delal.[[p08-s37]][[p09-s05]][[p10-s14]][[p10-s20]]',
        'On the map, the dashed background line shows the eventual route over the mountains; the January 1 active trace stops at an approximate turnaround short of the crest. No exact elevation or turnaround coordinates are documented.',
      ],
      items: [
        {
          label: 'Jan 1 · Turned back',
          paragraphs: [
            'After a 10 a.m. call from Türkali reported the road clear, three sleds climbed into a storm where visibility fell below 5 m.[[p08-s27]][[p08-s28]][[p08-s41]]',
            'Short of the crest they recovered a fallen horse, turned the children’s sled, left two luggage sleds behind, and retreated 6 km to the gendarmerie.[[p08-s37]][[p09-s04]][[p09-s05]][[p09-s06]][[p09-s08]]',
          ],
        },
        {
          label: 'Jan 6 · Crossed',
          paragraphs: [
            'Setting out at 6 a.m. in clear sun, they passed the January 1 site, reached the crest in two hours, and arrived in Tahir (18 km by Fritz’s account) by 10 a.m.[[p10-s09]][[p10-s11]][[p10-s14]][[p10-s20]]',
            'After tea, flatbread, and honey at a road-workers’ house, another 20 km by sled brought them to Delal about 8:30 p.m.[[p10-s30]][[p10-s35]][[p09-s53]]',
          ],
        },
      ],
      figure: {
        src: tahirSchematic,
        alt: 'Not-to-scale schematic of the two Tahir Pass attempts: on Jan 1 the party left Türkali and turned back short of the crest in a whiteout; on Jan 6 they crossed the crest in clear sun to Tahir (18 km) and Delal (20 km further).',
        caption: 'Not-to-scale schematic of the January 1 retreat and January 6 crossing, drawn from Fritz’s letter (pp. 8–10). Distances and turnaround are Fritz’s estimates; no exact elevation or GPS trace is claimed.',
        creator: 'Before He Was Fred (schematic from Fritz’s letter)',
        source: 'https://github.com/snowbillr/before-he-was-fred',
        license: 'CC0 1.0',
        licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
      },
    },
    {
      id: 'turkali-refuge',
      title: 'Refuge timeline in Türkali',
      paragraphs: [
        'Between the aborted climb and the crossing, Fritz dated entries from Türkali on January 3 and January 5.[[p06-s14]][[p09-s33]]',
      ],
      items: [
        {
          label: 'Jan 1 · First shelter',
          paragraphs: [
            'After the 6 km retreat, the gendarmes scraped off their ice crusts and gave them coffee, tea, and bread before they spent the first of three nights in the dark stone-and-mud room.[[p09-s08]][[p09-s11]][[p09-s14]][[p09-s15]]',
          ],
        },
        {
          label: 'Jan 4 · Sleds returned',
          paragraphs: [
            'In clear weather the two luggage sleds left on the mountain were brought back, and the gendarmes took Fritz and Strauss into their quarters on two benches with a mattress.[[p09-s34]][[p09-s36]]',
          ],
        },
        {
          label: 'Jan 5 · First sled across',
          paragraphs: [
            'Calm weather held while the drivers waited for traffic from the other side; at 3 p.m. the first sled arrived from Tahir, with ten others expected to follow.[[p09-s39]][[p09-s43]][[p09-s45]][[p09-s46]][[p09-s47]]',
          ],
        },
        {
          label: 'Jan 6 · Their attempt',
          paragraphs: [
            'Awake from 1 a.m. listening for wind, Fritz woke the driver after 4:30 a.m. and they set out at 6 a.m. in clear sun, reaching Tahir at 10 a.m.[[p10-s04]][[p10-s07]][[p10-s08]][[p10-s09]][[p10-s20]]',
          ],
        },
      ],
    },
  ],
  steps: [
    {
      id: 'kizildize', kind: 'stop', at: 'kizildize', title: 'Kızıldize', date: 'Dec 23–24, 1939',
      paragraphs: [
        '“Unwashed, frozen, and hungry” in a dark, bitterly cold inn, they waited while the chauffeurs saw no way through the snow.[[p05-s04]] They played 66 “up to a hundred thousand” and started over.[[p05-s09]] Hunger drove them to pounce “like wolves” on chunks of meat topped with an even less appetizing egg.[[p05-s12]]',
        'Their chauffeur had to go back to Gürbulak about the confiscated tires, so they were transferred to another truck.[[p05-s14]]',
      ],
      context: {
        title: 'What is 66?',
        paragraphs: ['A Central European trick-taking game, also called Sechsundsechzig. Players use a 24-card deck; winning tricks and declaring a king–queen pair earns points. The first to 66 card points wins the hand.'],
      },
    },
    {
      id: 'night-drive', kind: 'leg', title: 'Kızıldize → Taşlıçay', date: 'Dec 24–25, 1939', detail: 'overnight',
      path: ['kizildize', 'taslicay'], transport: { label: 'Ford truck, with a Chevrolet following', modes: ['truck'] }, atmosphere: 'frost',
      paragraphs: [
        'After 20 km the Ford got stuck. Two men shoveled it free again and again. Fritz got out to help push and sank above his knees in snow.[[p05-s33]] His nose froze shut; he “would gladly have given a kingdom for a warm bed.”[[p05-s41]]',
        'The Chevrolet got past them, then got stuck and ran out of gasoline.[[p06-s03]] The Ford backed down the track and stopped near a lonely house with barking dogs. Inside, they were given the better of two beds.[[p06-s06]][[p06-s12]]',
      ],
      evidenceRefs: [{ chapterId: 3, entryId: 'two-trucks' }],
    },
    {
      id: 'taslicay', kind: 'stop', at: 'taslicay', title: 'Taşlıçay', date: 'Dec 25–27, 1939',
      paragraphs: [
        'They woke to a brilliant winter day and talked with their hands over tea at the village elder’s house. At the inn they learned the night had brought “35 degrees of cold.” They had to wait for gasoline from Karaköse, 35 km away.[[p06-s32]]',
        'After learning the Turkish numbers and making a word list, Fritz began his account.[[p06-s36]] He dated the first page December 25, 1939, at Taşlıçay in Asia Minor.[[p01-s01]][[p01-s02]] He hoped they could all spend the next Christmas together.[[p01-s05]] To find the town, he told his father to trace the Euphrates north from Baghdad.[[p06-s37]][[p06-s38]]',
      ],
      context: {
        title: 'That same night, to the west · Dec 27, 1939',
        paragraphs: ['At 1:57 a.m., hours before the travelers left Taşlıçay, an earthquake destroyed Erzincan, more than 300 km to the west. Fritz only learned of it later. Looking back, he wrote that the delay he had cursed may have saved their health, perhaps their lives: without it they would have landed “right in the middle of the earthquake.”[[p07-s03]][[p07-s04]]'],
      },
      evidenceRefs: [{ chapterId: 4, entryId: 'erzincan-relief' }],
    },
    {
      id: 'broken-axle', kind: 'leg', title: 'Taşlıçay → Karaköse', date: 'Dec 27, 1939',
      path: ['taslicay', 'karakose'], transport: { label: 'Ford truck, then horse sled', modes: ['truck', 'sled'] },
      paragraphs: [
        'The gasoline had arrived, but the Ford got stuck in the Chevrolet’s ruts and broke a rear axle trying to get free.[[p07-s05]][[p07-s11]] They rented a sled. Fritz’s feet were so stiff with cold he couldn’t move them, and Strauss had his invaluable ski cap but two left gloves.[[p07-s18]][[p07-s16]]',
        'A few kilometers on, they found the Chevrolet overturned off the road. They recovered Strauss’s two scattered cases and loaded them onto the sled.[[p07-s22]][[p07-s24]] They reached Karaköse at dark.[[p07-s25]]',
      ],
    },
    {
      id: 'karakose', kind: 'stop', at: 'karakose', title: 'Karaköse', date: 'Dec 27–31, 1939',
      paragraphs: [
        'The road was closed to cars indefinitely. Days passed with inquiries at the bus office, cards, backgammon, and writing. The Persian-speaking hotel keepers were their only interpreters.[[p07-s43]]',
        'The only way out was a 185 km sled ride to Erzurum. They made the chauffeur pay half of it, 9 lira, because they had already paid through to Trabzon.[[p08-s03]]',
      ],
      context: { title: 'A name on the map', paragraphs: ['Fritz wrote “Karagossa (Karagöse)” for the town then officially called Karakilise. It was later renamed Karaköse and is now Ağrı.'] },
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
    },
    {
      id: 'failed-crossing', kind: 'leg', title: 'Eleşkirt → Türkali', date: 'Jan 1, 1940', detail: 'dawn – 10 a.m.',
      path: ['eleskirt', 'turkali'], transport: { label: 'Three horse sleds', modes: ['sled'] },
      paragraphs: [
        'Three sleds set out at dawn in fine drizzling rain: Fritz and Strauss on one, joined the night before by a young Turk, his wife, four children, and luggage on two others.[[p08-s22]][[p08-s23]][[p08-s24]]',
        'They climbed steadily into the dreaded mountains at a walk until around 10 a.m., after 22 km, when they halted before the gendarmerie in Türkali.[[p08-s25]][[p08-s27]] The driver telephoned Tahir, 18 km away, and was told the road was clear. They drove on.[[p08-s28]][[p08-s29]]',
      ],
    },
    {
      id: 'tahir-whiteout', kind: 'leg', title: 'Below the Tahir Crest', date: 'Jan 1, 1940', detail: 'turned back',
      path: ['turkali', 'tahir-turnaround', 'turkali'], transport: { label: 'Three horse sleds, then on foot', modes: ['sled', 'foot'] },
      atmosphere: 'frost', steady: true,
      paragraphs: [
        'After a few hundred meters every track disappeared in deep snow. The men walked ahead to feel for the road—knee-deep meant they were still on it—while sharp ice crystals whipped into their faces.[[p08-s30]][[p08-s31]][[p08-s32]][[p08-s33]]',
        'Short of the ridge, around a bend, the storm knocked Fritz flat.[[p08-s37]][[p08-s38]] The horses stood stuck past their knees. “We could not see 5 m ahead,” while the children cried from the covered sled.[[p08-s39]][[p08-s41]][[p08-s43]]',
        'One driver and Strauss went ahead into the whiteout to search for a way.[[p08-s45]] The driver returned; Strauss stayed missing for over an hour until he crawled back on his belly, out of breath, having sunk to his neck and lost a rubber overshoe.[[p08-s46]][[p08-s47]][[p08-s48]][[p08-s50]][[p08-s51]]',
      ],
      evidenceRefs: [{ chapterId: 3, entryId: 'tahir-attempts' }],
    },
    {
      id: 'turkali-retreat', kind: 'stop', at: 'turkali', title: 'Retreat to Türkali', date: 'Jan 1, 1940',
      atmosphere: 'frost', steady: true,
      paragraphs: [
        'Trying to lead the horses back past the sleds, one fell and rolled 3 m down the slope; the father fired twice into the air and the shots died in the storm.[[p08-s53]][[p09-s02]][[p09-s03]] They dug a side path to pull the horse back up.[[p09-s04]]',
        'With their last strength they turned the children’s sled around and left the two luggage sleds on the mountain after more than two hours in the storm.[[p09-s05]][[p09-s06]] Their outward track had long blown over, and the 6 km back to Türkali stretched endlessly.[[p09-s07]][[p09-s08]]',
        'The first house they reached was the gendarmerie. They had their ice crusts scraped off, poured water from their shoes, and wrung out trousers and socks while the gendarmes made coffee, tea, and brought bread.[[p09-s10]][[p09-s11]][[p09-s12]][[p09-s14]]',
      ],
    },
    {
      id: 'turkali', kind: 'stop', at: 'turkali', title: 'Türkali', date: 'Jan 1–6, 1940', steady: true,
      paragraphs: [
        'That evening they landed in a dark room of stones and mud lit only by a 20 cm ceiling opening drifted over with snow.[[p09-s15]][[p06-s17]][[p06-s18]] Writing from Türkali on January 3, Fritz described three nights indoors: drinking melted snow from a shared tin bowl, “almost eaten up by vermin.”[[p06-s14]][[p09-s20]][[p09-s22]][[p09-s23]]',
        'One evening their travel companion invited them for a meal: a calf was slaughtered in the crowded room and its lightly roasted head served while he set up a gramophone none of the villagers had ever seen.[[p09-s24]][[p09-s26]][[p09-s30]]',
        'On January 4, in clear weather, the luggage sleds were brought back and the gendarmes took them in.[[p09-s34]][[p09-s36]] At 3 p.m. on January 5 the first sled came over from the other side; Fritz wrote that they knew how shipwrecked people on a deserted island felt.[[p09-s45]][[p09-s46]][[p09-s49]]',
      ],
      context: { title: 'From the letter · Türkali, Jan 3, 1940', paragraphs: ['“How endlessly depressing this decade is starting out for us.”[[p06-s16]]'] },
      evidenceRefs: [{ chapterId: 3, entryId: 'turkali-refuge' }],
    },
    {
      id: 'tahir-crossing', kind: 'leg', title: 'Türkali → Tahir Pass → Tahir → Delal', date: 'Jan 6, 1940', detail: '6 a.m. – 8:30 p.m.',
      path: ['turkali', 'tahir-pass', 'tahir', 'delal'], transport: { label: 'On foot, then by horse sled', modes: ['foot', 'sled'] },
      paragraphs: [
        'Fritz was awake from 1 a.m. listening for wind. At 4:30 he watched the stars fade and went to wake the driver; they set out at 6 a.m.[[p10-s04]][[p10-s07]][[p10-s08]][[p10-s09]] Walking behind the luggage sled in clear sun, they passed the scene of the disaster, reached the Tahir crest after two hours, and walked two hours along the heights.[[p10-s11]][[p10-s14]]',
        'Riding the luggage downhill, the sled slid and tipped Fritz into the snow while Strauss told a story and did not notice his audience crawling out 50 m behind.[[p10-s16]][[p10-s17]] By 10 a.m. they had covered the 18 km to Tahir, where villagers crowded the “Doctor” until Strauss ceremoniously opened his pocketknife.[[p10-s20]][[p10-s23]][[p10-s24]]',
        'Road workers served tea, flatbread, and honey and asked them to sign a guestbook first; Strauss gave them his multi-tool.[[p10-s30]][[p10-s31]][[p10-s32]] Then came another 20 km downhill by sled to Delal, arriving about 8:30 p.m.[[p10-s35]][[p09-s53]]',
      ],
      evidenceRefs: [{ chapterId: 3, entryId: 'tahir-attempts' }],
    },
    {
      id: 'delal', kind: 'stop', at: 'delal', title: 'Delal', date: 'Jan 6, 1940',
      paragraphs: [
        '“We are saved!” Fritz wrote from Delal. “Thanks be to Allah and his colleagues from the other religions!”[[p09-s50]][[p09-s51]][[p09-s52]] One of the village’s four houses was an inn. They were over the mountain and the road ahead to Erzurum was clear.[[p09-s54]]',
      ],
    },
  ],
} satisfies Chapter
