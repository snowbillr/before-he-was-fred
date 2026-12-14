import type { Chapter } from '../../story/model'
import araratPhoto from './ararat.jpg'
import julfaRoadPhoto from './julfa-road.jpg'
import kebabPhoto from './kebab-cook.jpg'
import khoyBazaar from './khoy-bazaar.jpg'
import makuEngraving from './maku.jpg'
import tabrizPhoto from './tabriz.jpg'
import teahousePhoto from './teahouse.jpg'
import turkishAlphabet from './turkish-alphabet.webp'

export default {
  id: 2,
  title: 'The Persian Frontier',
  date: 'Dec 21–23, 1939',
  dek: 'At Iran’s frontier, Fritz sends his parents a telegram from Bazargan. Across the border in Turkey, the snow keeps falling until there’s doubt the truck can go on.',
  waypoints: {
    tabriz: { label: 'Tabriz', coordinates: [46.2738, 38.0962] },
    khoy: { label: 'Khoy', coordinates: [44.9521, 38.5524] },
    maku: { label: 'Maku', coordinates: [44.4533, 39.2931] },
    bazargan: { label: 'Bazargan', coordinates: [44.3855, 39.3891], approximate: true },
    gurbulak: { label: 'Gürbulak', coordinates: [44.3525, 39.4164], approximate: true },
    dogubayazit: { label: 'Doğubayazıt', coordinates: [44.0839, 39.5461] },
    kizildize: { label: 'Kızıldize', coordinates: [43.8300, 39.6300], approximate: true },
  },
  fieldNoteEntries: [
    {
      id: 'borders-and-route',
      title: 'Borders & Route',
      paragraphs: [
        'Fritz’s journey began in Tehran, Iran, and took him through Turkey, Greece, and Italy to the United States. The stop at Gibraltar was a British wartime control stop, not another country crossing.',
      ],
      items: [
        {
          label: 'Iran → Turkey · Dec 23, 1939',
          paragraphs: [
            'Fritz sent a telegram from Bazargan, where Iranian customs inspected their luggage. They drove on to Gürbulak, where Turkish customs entered their valuables in their passports and searched the truck. The exact crossing route is not known.[[p01-s04]][[p04-s11]][[p04-s28]][[p04-s31]][[p04-s32]]',
          ],
        },
        {
          label: 'Turkey → Greece · Jan 20, 1940',
          paragraphs: [
            'In Istanbul they received exit visas and an order to leave Turkey that day. Their police escort left the Orient Express one station before Pythion, the first Greek stop Fritz names. They underwent baggage checks and spent the night in the station after missing their connection.[[p17-s08]][[p17-s23]][[p17-s24]][[p17-s26]][[p17-s27]]',
            'Page 17 traces the onward train journey through Alexandroupolis and Salonika, past Thebes, to Piraeus at about 11:30 a.m. Pages 18–19 are missing; page 20 picks up with word of a noon sailing.[[p17-s28]][[p17-s33]][[p17-s35]][[p17-s36]][[p17-s37]][[p20-s01]]',
          ],
        },
        {
          label: 'Greece → Italy · Jan 22–23, 1940',
          paragraphs: [
            'At Piraeus they exchanged their tickets and boarded the Egitto. Fritz places their arrival in Brindisi on January 23, where passport and baggage checks delayed them. His account dates the sailing to the previous day; no January timetable has been verified.[[p20-s01]][[p20-s03]][[p20-s07]][[p20-s12]][[p20-s14]]',
          ],
        },
        {
          label: 'Gibraltar · Jan 26, 1940',
          paragraphs: [
            'Two days out of Naples, the Conte di Savoia stopped for six hours at Gibraltar and British authorities came aboard.[[p20-s30]][[p20-s32]] A January 20, 1940 U.S. State Department memorandum describes British contraband control at Gibraltar. Fritz does not say what, if anything, was searched on this sailing.',
          ],
        },
        {
          label: 'United States · Feb 1, 1940',
          paragraphs: [
            'Fritz describes Manhattan’s skyline emerging from the haze as the ship entered New York Harbor. The Conte di Savoia passenger manifest, List 18, dates the arrival; the letter does not give the berth or describe immigration checks.[[p20-s38]]',
          ],
        },
      ],
    },
    {
      id: 'languages-of-the-journey',
      title: 'Languages of the Journey',
      paragraphs: [
        'The letter is in German, but on the road the travelers needed whatever language worked. In Tabriz, Isaac Rabinowitsch interpreted in French when they struggled to understand Hamid-Aga. Fritz also sought out an English-speaking man there; much later, he quoted the English “Istanbul welcomes you!” sign as their train left the city under guard.[[p02-s19]][[p02-s20]][[p02-s26]][[p02-s27]][[p17-s20]][[p17-s21]][[p17-s22]]',
        'At Iranian customs, Fritz greeted the director with “Salam aleikum,” an Arabic-origin greeting meaning “peace be upon you.” The director replied with a question in French. On the Turkish side, nobody at customs spoke Persian or another language the travelers knew, so their driver Ismael interpreted.[[p04-s05]][[p04-s06]][[p04-s29]][[p04-s30]]',
        'At Taşlıçay they conversed with their hands over tea. Later a villager who knew some Persian became their interpreter. Fritz and Strauss learned Turkish numbers, and Fritz started a list of words they kept needing. He doesn’t give the list or say how far they learned to count.[[p06-s28]][[p06-s29]][[p06-s30]][[p06-s33]][[p06-s34]][[p06-s36]]',
        'Turkish numbers, 1–10: 1 bir, 2 iki, 3 üç, 4 dört, 5 beş. Then 6 altı, 7 yedi, 8 sekiz, 9 dokuz, 10 on.',
        'Pointing to pots got them dinner in Bayazit; in Erzurum they used gestures to explain that they couldn’t treat the people asking for dental help. German also proved useful: in Istanbul a German-speaking railway official heard Fritz out, and the travelers were allowed to put their cases in the corridor.[[p04-s34]][[p04-s35]][[p04-s36]][[p12-s32]][[p12-s34]][[p17-s18]][[p17-s19]]',
      ],
      figure: {
        src: turkishAlphabet, alt: 'Mustafa Kemal Atatürk beside an outdoor chalkboard, with spectators watching',
        caption: 'Mustafa Kemal Atatürk presenting the new Turkish alphabet in Kayseri, September 20, 1928. Resized.',
        creator: 'Presidency of the Republic of Turkey',
        source: 'https://commons.wikimedia.org/wiki/File:Ataturk-September_20,_1928.jpg',
        license: 'PD-Turkey', licenseUrl: 'https://commons.wikimedia.org/wiki/Template:PD-Turkey',
      },
    },
    {
      id: 'patterned-wool-socks',
      title: 'Patterned Wool Socks of Iranian Azerbaijan',
      paragraphs: [
        'In Khoy’s bazaar, Fritz and Strauss each paid three kran for a pair of thick, colorful wool socks. To Fritz they looked more like slippers.[[p03-s09]]',
        'The Khinalig State Cultural Reserve in the Republic of Azerbaijan documents thick, brightly patterned slipper socks called jorab in mountain villages there. They offer a regional comparison across the border, not evidence of the pattern, local name, or manufacture of the socks bought in Khoy.',
      ],
      figure: {
        src: khoyBazaar,
        alt: 'A covered passage inside Khoy Bazaar.',
        caption: 'Khoy Bazaar in 2008. The photograph shows the market, not the socks Fritz bought.',
        creator: 'Fabienkhan',
        source: 'https://commons.wikimedia.org/wiki/File:Iran_bazar_khoy.jpg',
        license: 'CC BY-SA 2.5', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.5/',
        modern: true,
      },
    },
  ],
  steps: [
    {
      id: 'tabriz', kind: 'stop', at: 'tabriz', title: 'Tabriz', date: 'Dec 21, 1939',
      paragraphs: [
        'At the garage in Tabriz, Fritz changed out of the shoes that had been hurting his feet.[[p02-s18]] He and Strauss spoke again with the garage owner, Hamid-Aga, but they could barely understand one another. Hamid-Aga took them to the pharmacy opposite, where an older man interpreted in French.[[p02-s14]][[p02-s19]][[p02-s20]] When Strauss mentioned that they were Jewish emigrants, the pharmacist told them he was a Lithuanian Jew and helped them, Fritz wrote, “in a touching way.” His name was Isaac Rabinowitsch.[[p02-s21]][[p02-s27]]',
        'With Rabinowitsch’s help, Fritz and Strauss made a deal in the bazaar with Abdil, the manager of a transport firm Fritz does not name.[[p02-s22]][[p03-s04]] They agreed on 130 toman for a ride to Trabzon in a 1½-ton Chevrolet with room for three.[[p02-s22]][[p02-s23]] Their luggage went straight onto the truck. Fritz and Strauss would take the bus as far as Bazargan while Abdil rode in the Chevrolet.[[p02-s24]] They shared a serving of partridge at the hotel and later asked for an English-speaking man at the bazaar.[[p02-s25]][[p02-s26]]',
      ],
      figure: {
        src: tabrizPhoto,
        alt: 'Low buildings and trees in Tabriz seen through a gap between stone walls.',
        caption: 'Annemarie Schwarzenbach photographed Tabriz in 1935, four years before Fritz and Strauss arranged their onward journey there.',
        creator: 'Annemarie Schwarzenbach · Swiss National Library',
        source: 'https://commons.wikimedia.org/wiki/File:CH-NB_-_Persien,_T%C3%A4bris_(T%C3%A4briz)-_Stadtansicht_-_Annemarie_Schwarzenbach_-_SLA-Schwarzenbach-A-5-06-035.jpg',
        license: 'Public domain',
        licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
      },
      context: {
        title: 'Dating the journey',
        paragraphs: [
          'Fritz began his letter on December 25, six days after leaving Tehran, and dated his telegram from Bazargan to the 23rd. The dates between those events are reconstructed from his account.[[p01-s01]][[p01-s04]][[p01-s06]] The lines on the map connect waypoints rather than tracing the exact 1939 roads. Pages 18 and 19 of the letter are missing; this stretch is recorded on pages 2–4.',
        ],
      },
      fieldNoteRefs: [{ chapterId: 1, entryId: 'food-and-drink' }, { chapterId: 2, entryId: 'languages-of-the-journey' }, { chapterId: 1, entryId: 'money-on-the-journey' }],
    },
    {
      id: 'tabriz-to-khoy', kind: 'leg', title: 'Tabriz → Khoy', date: 'Dec 21–22, 1939', detail: 'evening to about 1 a.m.',
      path: ['tabriz', 'khoy'], transport: { label: 'Night bus', modes: ['bus'] },
      paragraphs: [
        'Scheduled for 3 p.m., the bus left at about 5:15, with passengers packed tight even in the aisle.[[p02-s28]][[p02-s30]][[p02-s31]] In the dark it followed the railway toward Julfa at first, crossing the tracks again and again.[[p02-s32]]',
        'They stopped for supper in a small village, drank tea and watched the men pray. With almost nothing left of their provisions, Fritz and Strauss ordered sheep’s cheese and sheets of flatbread that Fritz called “hand towels.”[[p02-s34]][[p02-s35]][[p02-s36]][[p02-s37]][[p03-s02]] The host asked two kran for nine glasses of tea and heaps of bread and cheese. He had expected them to bargain; instead they added ten shahi.[[p03-s03]]',
      ],
      figure: {
        src: julfaRoadPhoto,
        alt: 'Archival card with two photos: a straight dirt road and an open plain near Julfa.',
        caption: 'Two views near Julfa, 1935. Fritz’s bus followed the railway toward Julfa at first; the photographs show the area, not the bus’s exact route.',
        creator: 'Annemarie Schwarzenbach · Swiss National Library',
        source: 'https://commons.wikimedia.org/wiki/File:CH-NB_-_Persien,_Djulfa-_Landschaft_-_Annemarie_Schwarzenbach_-_SLA-Schwarzenbach-A-5-06-036.jpg',
        license: 'Public domain',
        licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
      },
      fieldNoteRefs: [{ chapterId: 1, entryId: 'food-and-drink' }, { chapterId: 1, entryId: 'roadside-villages' }],
    },
    {
      id: 'khoy', kind: 'stop', at: 'khoy', title: 'Khoy', date: 'Dec 22, 1939',
      paragraphs: [
        'At one in the morning they reached Khoy.[[p03-s05]] They pounded on the Esplanade hotel door for ten minutes without stirring anyone inside. The noise brought a policeman, who helped them make more of it until the door opened.[[p03-s06]][[p03-s07]] Given the hotel’s best two-bed room, they shared one bed and slept well.[[p03-s08]]',
        'Next morning in the bazaar they each paid three kran for thick, colorful wool socks that looked more like slippers. For lunch they had kebab and doogh, a tart yogurt drink.[[p03-s09]][[p03-s10]]',
      ],
      figure: {
        src: kebabPhoto,
        alt: 'A crowd watches as a seated street cook tends skewers over a small brazier.',
        caption: 'A street cook grills liver kebabs in Tehran before 1933. The photograph illustrates the food, not the travelers’ lunch in Khoy.',
        creator: 'Antoin Sevruguin',
        source: 'https://commons.wikimedia.org/wiki/File:Antoin_Sevruguin_27_Cooking_liver_kababs_in_Tehran.jpg',
        license: 'Public domain',
        licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
      },
      fieldNoteRefs: [{ chapterId: 2, entryId: 'patterned-wool-socks' }, { chapterId: 1, entryId: 'food-and-drink' }, { chapterId: 1, entryId: 'money-on-the-journey' }],
    },
    {
      id: 'khoy-to-maku', kind: 'leg', title: 'Khoy → Maku', date: 'Dec 22, 1939', detail: '3–11 p.m.',
      path: ['khoy', 'maku'], transport: { label: 'Mountain bus', modes: ['bus'] },
      paragraphs: [
        'At three they left in an ancient bus loaded mostly with junk. There were only seven people. On the mountain climbs it wheezed along in first gear “slower than a pedestrian,” stopping every two kilometers, Fritz recalled, to top up the boiling radiator.[[p03-s10]][[p03-s11]][[p03-s12]] At dusk they stopped in a small village, where they drank tea in what Fritz called a “picturesque opium den” and dug a few pistachios out of their bag.[[p03-s13]][[p03-s14]]',
        'About ten kilometers before Maku, they found the Chevrolet waiting. The two men took them to supper, but Fritz and Strauss did not ride in the truck until the next morning.[[p03-s15]][[p03-s16]][[p03-s31]] Fritz thought the roads were worse than German dirt tracks, but the mountains stood out so sharply in the moonlight that he found the ride delightful all the same.[[p03-s21]][[p03-s22]][[p03-s23]]',
      ],
      figure: {
        src: teahousePhoto,
        alt: 'People sit at an outdoor Iranian teahouse in the shade of trees.',
        caption: 'An Iranian teahouse photographed in 1933–34. It is not the roadside stop that Fritz described.',
        creator: 'Annemarie Schwarzenbach · Swiss National Library',
        source: 'https://commons.wikimedia.org/wiki/File:CH-NB_-_Persien-_Strassenszene_-_Annemarie_Schwarzenbach_-_SLA-Schwarzenbach-A-5-04-179.jpg',
        license: 'Public domain',
        licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
      },
      fieldNoteRefs: [{ chapterId: 1, entryId: 'food-and-drink' }, { chapterId: 1, entryId: 'roadside-villages' }],
    },
    {
      id: 'maku', kind: 'stop', at: 'maku', title: 'Maku', date: 'Dec 22–23, 1939',
      paragraphs: [
        'They got to Maku at eleven at night. Fritz found no hotel, not even a teahouse, so two benches and a mattress in the bus waiting room made a surprisingly comfortable bed.[[p03-s19]][[p03-s24]][[p03-s25]][[p03-s26]]',
        'In the morning they saw red-washed houses clinging “like birds’ nests” to the slope above them. A sheer rock wall rose over the houses and looked, to Fritz, as if it might crush everything below it.[[p03-s27]][[p03-s28]]',
      ],
      figure: {
        src: makuEngraving,
        alt: 'Engraving of Maku with stone buildings climbing a slope beneath a towering cliff.',
        caption: 'Eugène Flandin’s 1840 view of Maku shows the cliff that looms over Fritz’s account nearly a century later.',
        creator: 'Eugène Flandin',
        source: 'https://commons.wikimedia.org/wiki/File:Makou_border_city_of_Armenia_by_Eug%C3%A8ne_Flandin.jpg',
        license: 'Public domain',
        licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
      },
      fieldNoteRefs: [{ chapterId: 1, entryId: 'roadside-villages' }],
    },
    {
      id: 'maku-to-bazargan', kind: 'leg', title: 'Maku → Bazargan', date: 'Dec 23, 1939', detail: 'about 9 a.m.',
      path: ['maku', 'bazargan'], transport: { label: 'Chevrolet truck', modes: ['truck'] },
      paragraphs: [
        'After tea, bread, and cheese, they left at nine on their first ride in the Chevrolet.[[p03-s31]] With room for only three, the driver Ismael rode on the mudguard.[[p03-s32]][[p03-s04]]',
        'Fritz remembered a level road and put the distance at four kilometers. The mapped endpoints are farther apart even in a straight line, so that mileage cannot be taken as the full Maku–Bazargan distance.[[p03-s33]]',
      ],
      fieldNoteRefs: [{ chapterId: 1, entryId: 'food-and-drink' }],
    },
    {
      id: 'bazargan', kind: 'stop', at: 'bazargan', title: 'Bazargan', date: 'Dec 23, 1939', atmosphere: 'haze',
      paragraphs: [
        'Before they reached Iranian customs, Ismael, their driver, had warned Fritz and Strauss that the customs director had two teeth that were causing him terrible pain. Fritz worried what kind of mood he would be in.[[p03-s04]][[p04-s02]][[p04-s03]] Fritz greeted the director with “Salam aleikum.”[[p04-s05]] The director spoke to him in French, and while an assistant searched their bags, he asked the two dentists for help. Fritz and Strauss examined him and suggested what he could do at home; they had no instruments or medicine with them.[[p04-s06]][[p04-s11]][[p04-s12]] They looked through Strauss’s photo album together. When Fritz’s album came out, the director told his assistant to close the bags.[[p04-s13]][[p04-s14]] He sold Fritz an Iraqi banknote for ten toman. The note’s denomination is unclear in the scan.[[p04-s15]]',
        'The director said the view of Ararat had been beautiful the day before. Now the summit was hidden in a “black, impenetrable wall of fog,” and Fritz joked about looking in vain for Noah’s Ark.[[p04-s19]][[p04-s20]] On the road to Tabriz, their chauffeur had pointed out a mountain where he said two Turkish planes had crashed after the crown prince’s wedding.[[p02-s13]] Fritz identified the wreckage at Bazargan as the remains of those planes. After saying goodbye to the director, Fritz and Strauss walked among the wreckage, which was awaiting collection by the Turks.[[p04-s21]]',
        'In the village Fritz sent a telegram to his parents in Tehran.[[p04-s22]] Writing to them at Christmas, he called himself an old fool for forgetting to use it to congratulate them on their 28th wedding anniversary.[[p01-s04]] Then Abdil, the transport manager, took them to his two-room mud house. Among its few furnishings was a samovar. They ate pilaf, roast chicken, potatoes, flatbread, and grapes sitting on a mat.[[p04-s23]][[p04-s25]][[p04-s26]]',
      ],
      figure: {
        src: araratPhoto,
        alt: 'Bands of cloud hang over snow-covered Mount Ararat above green fields.',
        caption: 'Mount Ararat from the Turkish side of the frontier in 2011. In 1939, Fritz could not see the summit from Bazargan.',
        creator: 'Adam Jones',
        source: 'https://commons.wikimedia.org/wiki/File:Mt._Ararat_with_Cupola_of_Cloud_-_Near_Turkish-Iranian_Frontier_at_Gurbulak_-_Turkey_(5804760810).jpg',
        license: 'CC BY-SA 2.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
        modern: true,
      },
      fieldNoteRefs: [{ chapterId: 1, entryId: 'april-1939-plane-crashes' }, { chapterId: 1, entryId: 'food-and-drink' }, { chapterId: 2, entryId: 'languages-of-the-journey' }, { chapterId: 1, entryId: 'roadside-villages' }, { chapterId: 1, entryId: 'money-on-the-journey' }],
    },
    {
      id: 'border-crossing', kind: 'leg', title: 'Bazargan → Gürbulak', date: 'Dec 23, 1939', detail: 'afternoon',
      path: ['bazargan', 'gurbulak'], transport: { label: 'Chevrolet truck', modes: ['truck'] },
      borderEvent: { kind: 'crossing', title: 'Iran → Turkey', detail: 'Bazargan to Gürbulak by truck' },
      paragraphs: [
        'After lunch they drove between the hills to the Turkish border village of Gürbulak, which Fritz put about four kilometers from Bazargan.[[p04-s26]][[p04-s28]] The exact 1939 crossing route is not known.',
      ],
      fieldNoteRefs: [{ chapterId: 2, entryId: 'borders-and-route' }, { chapterId: 1, entryId: 'food-and-drink' }, { chapterId: 1, entryId: 'roadside-villages' }],
    },
    {
      id: 'gurbulak', kind: 'stop', at: 'gurbulak', title: 'Gürbulak', date: 'Dec 23, 1939',
      paragraphs: [
        'Nobody at Turkish customs spoke Persian or any other language the travelers knew, so Ismael interpreted. Customs listed their money, silver, and collection in their passports because there were no seals.[[p04-s29]][[p04-s30]][[p04-s31]]',
        'The officers took two brand-new tires from Ismael and searched the truck down to the smallest detail. While they waited, Fritz and Strauss walked on the hills and wrote rude words in the fresh snow.[[p04-s32]][[p04-s33]]',
      ],
      fieldNoteRefs: [{ chapterId: 2, entryId: 'languages-of-the-journey' }, { chapterId: 1, entryId: 'roadside-villages' }],
    },
    {
      id: 'into-the-snow', kind: 'leg', title: 'Gürbulak → Doğubayazıt → Kızıldize', date: 'Dec 23, 1939', detail: 'after dark',
      path: ['gurbulak', 'dogubayazit', 'kizildize'], transport: { label: 'Chevrolet truck', modes: ['truck'] }, atmosphere: 'frost',
      paragraphs: [
        'They drove on at dark to Bayazit, now Doğubayazıt. The restaurant had menus and white tablecloths, but Fritz and Strauss went into the kitchen, peered into the twenty or so pots on the stove, and pointed to what they wanted.[[p04-s34]][[p04-s35]][[p04-s36]]',
        'The snow thickened after supper. Another 25 kilometers brought them to a small village already deep in snow, which Fritz called “Kizildice.”[[p04-s37]][[p04-s38]] They would have to find out whether the trucks could go any farther.',
      ],
      fieldNoteRefs: [{ chapterId: 1, entryId: 'food-and-drink' }, { chapterId: 2, entryId: 'languages-of-the-journey' }, { chapterId: 1, entryId: 'roadside-villages' }],
    },
  ],
} satisfies Chapter
