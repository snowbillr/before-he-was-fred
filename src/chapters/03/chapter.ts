import type { Chapter } from '../../story/model'
import eleskirtPhoto from './eleskirt.jpg'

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
        title: 'Meanwhile · Erzincan, Dec 27',
        paragraphs: ['Around 2 a.m. on the day they left Taşlıçay, an earthquake struck about 300 km to the west. In hindsight, Fritz thought that without the delay they would have landed “right in the middle of the earthquake.”[[p07-s04]]'],
      },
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
      id: 'failed-crossing', kind: 'leg', title: 'Eleşkirt → Türkali → Tahir Pass', date: 'Jan 1, 1940', detail: 'turned back',
      path: ['eleskirt', 'turkali', 'tahir-pass', 'turkali'], transport: { label: 'Three horse sleds, then on foot', modes: ['sled', 'foot'] }, atmosphere: 'frost',
      paragraphs: [
        'Three sleds set out in drizzle, joined by a young Turk with his wife and four children. At Türkali’s gendarmerie, the driver telephoned Tahir, 18 km ahead, and was told the road was clear.[[p08-s28]]',
        'Within a few hundred meters the track vanished. The men walked ahead into a storm of ice crystals. Near the ridge the wind knocked Fritz flat.[[p08-s38]] Visibility fell below 5 m.',
        'Strauss disappeared for over an hour. He sank “up to his neck,” lost a rubber shoe, and crawled back on his belly.[[p08-s51]] One horse rolled 3 m down the slope.[[p08-s53]] The father fired twice into the air and the sound died in the storm.[[p09-s02]] After more than two hours they turned back, leaving two luggage sleds on the mountain.[[p09-s05]]',
      ],
    },
    {
      id: 'turkali', kind: 'stop', at: 'turkali', title: 'Türkali', date: 'Jan 1–6, 1940',
      paragraphs: [
        'The gendarmes scraped off their ice crusts and gave them coffee, tea, and bread.[[p09-s11]] Then came three nights in a dark room of stones and mud, lit only by a small skylight that drifted over with snow.[[p06-s17]] They drank melted snow out of a shared mug and were “almost eaten up by vermin.”[[p09-s23]]',
        'In the crowded room a calf was slaughtered and its lightly roasted head served. Their acquaintance set up a gramophone at the feast; none of the villagers had ever seen one.[[p09-s30]]',
        'On Jan 4 the luggage sleds were recovered and the gendarmes took them in.[[p09-s34]] On Jan 5 the first sled came over from the other side. Fritz wrote that he knew how shipwrecked people on a deserted island felt.[[p09-s49]]',
      ],
      context: { title: 'From the letter', paragraphs: ['“How endlessly depressing this decade is starting out for us.”[[p06-s16]]'] },
    },
    {
      id: 'tahir-crossing', kind: 'leg', title: 'Türkali → Tahir Pass → Tahir → Delal', date: 'Jan 6, 1940', detail: '6 a.m. – 8:30 p.m.',
      path: ['turkali', 'tahir-pass', 'tahir', 'delal'], transport: { label: 'On foot, then by horse sled', modes: ['foot', 'sled'] },
      paragraphs: [
        'Fritz was awake from 1 a.m., listening for wind. At 4:30 he watched the stars fade and went to wake the drivers.[[p10-s07]] They walked behind the sleds in warm sunshine, passed the scene of the disaster, and reached the pass after two hours.[[p10-s14]]',
        'They rode the luggage downhill. Fritz was tipped into the snow under the sled and left behind while Strauss told a story.[[p10-s16]] In Tahir by 10 a.m., villagers crowded the “Doctor” with ailments and Strauss produced only a pocketknife.[[p10-s24]]',
        'Road workers served tea, flatbread, and honey and asked them to sign a guestbook.[[p10-s30]] Strauss gave them his multi-tool. Then came another 20 km by sled to Delal.',
      ],
    },
    {
      id: 'delal', kind: 'stop', at: 'delal', title: 'Delal', date: 'Jan 6, 1940',
      paragraphs: [
        '“We are saved!” Fritz wrote from Delal. “Thanks be to Allah and his colleagues from the other religions!”[[p09-s50]][[p09-s51]][[p09-s52]] One of the village’s four houses was an inn. They were over the mountain and the road ahead to Erzurum was clear.[[p09-s54]]',
      ],
    },
  ],
} satisfies Chapter
