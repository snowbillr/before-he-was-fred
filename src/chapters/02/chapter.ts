import type { Chapter } from '../../story/model'
import araratPhoto from './ararat.jpg'
import foodStallPhoto from './istanbul-food-stall-1890.webp'
import julfaRoadPhoto from './julfa-road.jpg'
import kebabPhoto from './kebab-cook.jpg'
import makuEngraving from './maku.jpg'
import tabrizPhoto from './tabriz.jpg'
import quoteStrip1 from './quote-1.webp'
import quoteStrip2 from './quote-2.webp'
import quoteStrip3 from './quote-3.webp'
import quoteStrip4 from './quote-4.webp'
import quoteStrip5 from './quote-5.webp'
import quoteStrip6 from './quote-6.webp'

export default {
  id: 2,
  title: 'The Persian Frontier',
  date: 'Dec 21–23, 1939',
  quote: '“It had begun to snow and, as we drove on, the snow became ever denser.”[[p04-s37]]',
  quoteScan: {
    german: 'Es hatte angefangen zu schneien und, als wir weiterfuhren, wurde der Schnee immer dichter.',
    strips: [
      { src: quoteStrip1, width: 674, height: 56 },
      { src: quoteStrip2, width: 570, height: 56 },
      { src: quoteStrip3, width: 276, height: 56 },
      { src: quoteStrip4, width: 428, height: 56 },
      { src: quoteStrip5, width: 553, height: 56 },
      { src: quoteStrip6, width: 508, height: 56 },
    ],
  },
  dek: 'In Tabriz, Fritz and Strauss hire a truck to take them all the way to the Black Sea. They cross into Turkey, where the snow keeps falling until there’s doubt the truck can go on.',
  waypoints: {
    tabriz: { label: 'Tabriz', coordinates: [46.2738, 38.0962] },
    khoy: { label: 'Khoy', coordinates: [44.9521, 38.5524] },
    maku: { label: 'Maku', coordinates: [44.4533, 39.2931] },
    bazargan: { label: 'Bazargan', coordinates: [44.3855, 39.3891], approximate: true },
    gurbulak: { label: 'Gürbulak', coordinates: [44.3525, 39.4164], approximate: true },
    dogubayazit: { label: 'Doğubayazıt', coordinates: [44.0839, 39.5461] },
    kizildize: { label: 'Kızıldize', coordinates: [43.8300, 39.6300], approximate: true },
  },
  features: [
    { entry: 'chevrolet-truck', hook: 'What became of the truck that was to take them to the Black Sea?' },
  ],
  steps: [
    {
      id: 'tabriz', kind: 'stop', at: 'tabriz', title: 'Tabriz', date: 'Dec 21, 1939', time: '1939-12-21T12:00', timeApprox: true,
      paragraphs: [
        'At the garage in Tabriz, Fritz changed out of the shoes that had been hurting his feet.[[p02-s18]] He and Strauss spoke again with the garage owner, Hamid-Aga, but they could barely understand one another. Hamid-Aga took them to the pharmacy opposite, where an older man interpreted in {{french|French}}.[[p02-s14]][[p02-s19]][[p02-s20]] When Strauss mentioned that they were Jewish emigrants, the pharmacist told them he was a Lithuanian Jew and helped them, Fritz wrote, “in a touching way.” His name was Isaac Rabinowitsch.[[p02-s21]][[p02-s27]]',
        'Rabinowitsch walked them over to a friend in the transport trade, then sent his own assistant with them into the bazaar.[[p02-s22]] There Fritz and Strauss made a deal with Abdil, the manager of a transport firm.[[p02-s22]][[p03-s04]] They agreed on 130 {{toman|toman}} for a ride to Trabzon in a {{chevrolet-truck|1½-ton Chevrolet}} with room for three.[[p02-s22]][[p02-s23]] Their luggage went straight onto the truck. Fritz and Strauss would take the bus as far as Bazargan while Abdil rode in the Chevrolet.[[p02-s24]] They shared a serving of {{partridge|partridge}} at the hotel.[[p02-s25]] Back in the bazaar, an acquaintance of Mr. Fischer’s, sitting cross-legged, sent for his {{english|English-speaking son}}, who “was fetched for us at once.”[[p02-s26]]',
      ],
      figure: {
        src: tabrizPhoto,
        alt: 'Low buildings and trees in Tabriz seen through a gap between stone walls.',
        caption: 'Tabriz in 1935, four years before Fritz and Strauss arranged their onward journey there.',
        creator: 'Annemarie Schwarzenbach · Swiss National Library',
        source: 'https://commons.wikimedia.org/wiki/File:CH-NB_-_Persien,_T%C3%A4bris_(T%C3%A4briz)-_Stadtansicht_-_Annemarie_Schwarzenbach_-_SLA-Schwarzenbach-A-5-06-035.jpg',
        license: 'Public domain',
        licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
      },
      context: {
        title: 'Dating the journey',
        paragraphs: [
          'Fritz began his letter on December 25, six days after leaving Tehran, and dated his telegram from Bazargan to the 23rd. The dates between those events are reconstructed from his account.[[p01-s01]][[p01-s04]][[p01-s06]] The lines on the map connect waypoints rather than tracing the exact 1939 roads.',
        ],
      },
    },
    {
      id: 'tabriz-to-khoy', kind: 'leg', title: 'Tabriz → Khoy', date: 'Dec 21–22, 1939', time: '1939-12-21T17:15', timeApprox: true, detail: 'evening to about 1 a.m.',
      path: ['tabriz', 'khoy'], transport: { label: 'Night bus', modes: ['bus'] },
      paragraphs: [
        'Scheduled for 3 p.m., the bus left at about 5:15, with passengers packed tight even in the aisle.[[p02-s28]][[p02-s30]][[p02-s31]] In the dark it followed the railway toward Julfa at first, crossing the tracks again and again.[[p02-s32]]',
        'They stopped for supper in a small village, drank tea and watched the men pray. With almost nothing left of their provisions, Fritz and Strauss ordered {{sheeps-cheese|sheep’s cheese}} and sheets of flatbread that Fritz called {{lavash|“hand towels.”}}[[p02-s34]][[p02-s35]][[p02-s36]][[p02-s37]][[p03-s02]] The host asked two kran for nine glasses of {{tea|tea}} and heaps of bread and cheese. He had expected them to bargain; instead they added ten {{shahi|shahi}}.[[p03-s03]]',
      ],
      figure: {
        src: julfaRoadPhoto,
        alt: 'Archival card with two photos: a straight dirt road and an open plain near Julfa.',
        caption: 'Two views near Julfa, 1935. Fritz’s bus followed the railway toward Julfa at first; the photographs show the country around it.',
        creator: 'Annemarie Schwarzenbach · Swiss National Library',
        source: 'https://commons.wikimedia.org/wiki/File:CH-NB_-_Persien,_Djulfa-_Landschaft_-_Annemarie_Schwarzenbach_-_SLA-Schwarzenbach-A-5-06-036.jpg',
        license: 'Public domain',
        licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
      },
    },
    {
      id: 'khoy', kind: 'stop', at: 'khoy', title: 'Khoy', date: 'Dec 22, 1939', time: '1939-12-22T01:00',
      paragraphs: [
        'At one in the morning they reached Khoy.[[p03-s05]] They pounded on the Esplanade hotel door for ten minutes without stirring anyone inside. The noise brought a policeman. Instead of arresting them for disturbing the peace, Fritz wrote, “the sergeant helped produce further din, which then led to success.”[[p03-s06]][[p03-s07]] Given the hotel’s best two-bed room, they shared one bed and slept well.[[p03-s08]]',
        'Next morning in the bazaar they each paid three kran for thick, colorful wool socks that looked more like slippers. For lunch they had {{kebab|kebab}} and {{doogh|doogh}}, a tart yogurt drink.[[p03-s09]][[p03-s10]]',
      ],
      figure: {
        src: kebabPhoto,
        alt: 'A crowd watches as a seated street cook tends skewers over a small brazier.',
        caption: 'A street cook grills liver kebabs in Tehran before 1933. In Khoy, Fritz lunched on “good kebab.”',
        creator: 'Antoin Sevruguin',
        source: 'https://commons.wikimedia.org/wiki/File:Antoin_Sevruguin_27_Cooking_liver_kababs_in_Tehran.jpg',
        license: 'Public domain',
        licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
      },
    },
    {
      id: 'khoy-to-maku', kind: 'leg', title: 'Khoy → Maku', date: 'Dec 22, 1939', time: '1939-12-22T15:00', detail: '3–11 p.m.',
      path: ['khoy', 'maku'], transport: { label: 'Mountain bus', modes: ['bus'] },
      paragraphs: [
        'At three they left in an ancient bus loaded mostly with junk. There were only seven people. On the mountain climbs it wheezed along in first gear “slower than a pedestrian,” stopping every two kilometers, Fritz recalled, to top up the boiling radiator.[[p03-s10]][[p03-s11]][[p03-s12]] At dusk they stopped in a small village, where they drank tea in what Fritz called a “picturesque opium den” and dug a few {{pistachios|pistachios}} out of their bag.[[p03-s13]][[p03-s14]]',
        'About ten kilometers before Maku, they found the Chevrolet waiting, and the two men took them to supper in what Fritz called a dive: flatbread, {{yogurt|yogurt}}, and a porridge of flour, sugar, and {{mutton-fat-porridge|mutton fat}}.[[p03-s15]][[p03-s16]] They tore off pieces of bread, added cheese, yogurt or porridge with their fingers, and rolled each one up {{giant-cigarette|“like a giant cigarette.”}}[[p03-s17]] Fritz and Strauss did not ride in the truck until the next morning.[[p03-s31]] Fritz thought the roads were worse than German dirt tracks, but the mountains stood out so sharply in the moonlight that he found the ride delightful all the same.[[p03-s21]][[p03-s22]][[p03-s23]]',
      ],
    },
    {
      id: 'maku', kind: 'stop', at: 'maku', title: 'Maku', date: 'Dec 22–23, 1939', time: '1939-12-22T23:00',
      paragraphs: [
        'They got to Maku at eleven at night. Fritz found no hotel, not even a teahouse.[[p03-s19]][[p03-s24]] Their companions had brought their own beds and set them up in the bus waiting room. For Fritz and Strauss, “2 benches were placed next to each other and a mattress laid on top,” and they slept well.[[p03-s25]][[p03-s26]]',
        'In the morning they saw red-washed houses clinging “like birds’ nests” to the slope above them. A sheer rock wall rose over the houses and looked, to Fritz, as if it might crush everything below it.[[p03-s27]][[p03-s28]]',
      ],
      figure: {
        src: makuEngraving,
        alt: 'Engraving of Maku with stone buildings climbing a slope beneath a towering cliff.',
        caption: 'An 1840 view of Maku shows the cliff that looms over Fritz’s account nearly a century later.',
        creator: 'Eugène Flandin',
        source: 'https://commons.wikimedia.org/wiki/File:Makou_border_city_of_Armenia_by_Eug%C3%A8ne_Flandin.jpg',
        license: 'Public domain',
        licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
      },
    },
    {
      id: 'maku-to-bazargan', kind: 'leg', title: 'Maku → Bazargan', date: 'Dec 23, 1939', time: '1939-12-23T09:00', detail: 'about 9 a.m.',
      path: ['maku', 'bazargan'], transport: { label: 'Chevrolet truck', modes: ['truck'] },
      paragraphs: [
        'After tea, bread, and cheese, they left at nine on their first ride in the Chevrolet.[[p03-s31]] With room for only three, the driver Ismael rode on the mudguard.[[p03-s32]][[p03-s04]] Fritz remembered a level road of about four kilometers.[[p03-s33]]',
      ],
      context: {
        title: 'A short four kilometers',
        paragraphs: ['The mapped endpoints are farther apart than four kilometers even in a straight line, so Fritz’s figure cannot be the full Maku–Bazargan distance.[[p03-s33]]'],
      },
    },
    {
      id: 'bazargan', kind: 'stop', at: 'bazargan', title: 'Bazargan', date: 'Dec 23, 1939', time: '1939-12-23T10:00', timeApprox: true,
      borderEvent: { kind: 'exit', title: 'Leaving Iran', detail: 'Iranian customs at Bazargan', stamp: 'iran-exit' },
      paragraphs: [
        'Before they reached Iranian customs, Ismael, their driver, had warned Fritz and Strauss that the customs director had two teeth that were causing him terrible pain. Fritz worried what kind of mood he would be in.[[p03-s04]][[p04-s02]][[p04-s03]] Fritz greeted the director with {{persian|“Salam aleikum.”}}[[p04-s05]] The director spoke to him in {{french|French}}, and while an assistant searched their bags, he asked the two dentists for help. Fritz and Strauss examined him and suggested what he could do at home; they had no instruments or medicine with them.[[p04-s06]][[p04-s11]][[p04-s12]] They looked through Strauss’s photo album together. When Fritz’s album came out, the director told his assistant to close the bags.[[p04-s13]][[p04-s14]] He sold Fritz an {{iraqi-banknote|Iraqi banknote}} for ten toman.[[p04-s15]] Following his example, the assistant brought out Turkish money, and Fritz {{border-swap|gave him 14 toman for 7 lira}}.[[p04-s16]]',
        'The director said the view of Ararat had been beautiful the day before. Now the summit was hidden in a “black, impenetrable wall of fog,” and Fritz joked about looking in vain for Noah’s Ark.[[p04-s19]][[p04-s20]] On the road to Tabriz, their chauffeur had pointed out a mountain where he said {{april-1939-plane-crashes|two Turkish planes had crashed}} after the crown prince’s wedding.[[p02-s13]] Fritz identified the wreckage at Bazargan as the remains of those planes. After taking leave of the director “with mutual good wishes,” Fritz and Strauss walked among the wreckage, which was awaiting collection by the Turks.[[p04-s21]]',
        'In the village Fritz sent a telegram to his parents in Tehran.[[p04-s22]] Writing to them at Christmas, he called himself an old fool for forgetting to use it to congratulate them on their 28th wedding anniversary.[[p01-s04]] Then Abdil, the transport manager, “invited us to lunch in his hut,” a two-room house of mud. Its only furnishings were a {{samovar|samovar}}, a mat, and a few cushions, but the lunch “was excellent.” They ate {{pilaf|pilaf}}, roast chicken, potatoes, flatbread, and {{grapes|grapes}} sitting on a mat.[[p04-s23]][[p04-s25]][[p04-s26]]',
      ],
      figure: {
        src: araratPhoto,
        alt: 'Bands of cloud hang over snow-covered Mount Ararat above green fields.',
        caption: 'Mount Ararat from the Turkish side of the frontier near Gürbulak, 2011.',
        creator: 'Adam Jones',
        source: 'https://commons.wikimedia.org/wiki/File:Mt._Ararat_with_Cupola_of_Cloud_-_Near_Turkish-Iranian_Frontier_at_Gurbulak_-_Turkey_(5804760810).jpg',
        license: 'CC BY-SA 2.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
        modern: true,
      },
      context: {
        title: 'An Iraqi banknote',
        paragraphs: ['The denomination of the note the director sold Fritz is unclear in the scan.[[p04-s15]]'],
      },
    },
    {
      id: 'border-crossing', kind: 'leg', title: 'Bazargan → Gürbulak', date: 'Dec 23, 1939', time: '1939-12-23T14:00', timeApprox: true, detail: 'afternoon',
      path: ['bazargan', 'gurbulak'], transport: { label: 'Chevrolet truck', modes: ['truck'] },
      borderEvent: { kind: 'crossing', title: 'Iran → Turkey', detail: 'Bazargan to Gürbulak by truck', stamp: 'turkey-entry' },
      paragraphs: [
        'After lunch they drove between the hills to the Turkish border village of Gürbulak, which Fritz put about four kilometers from Bazargan.[[p04-s26]][[p04-s28]]',
      ],
      context: {
        title: 'The crossing point',
        paragraphs: ['The exact 1939 crossing route is not known. The map joins the two border villages directly.'],
      },
    },
    {
      id: 'gurbulak', kind: 'stop', at: 'gurbulak', title: 'Gürbulak', date: 'Dec 23, 1939', time: '1939-12-23T15:00', timeApprox: true,
      paragraphs: [
        'Nobody at Turkish customs spoke Persian or any other language the travelers knew, so Ismael interpreted. Customs listed their money, silver, and collection in their passports because there were no seals.[[p04-s29]][[p04-s30]][[p04-s31]]',
        'The officers took two brand-new tires from Ismael and searched the truck down to the smallest detail. While they waited, Fritz wrote, “we strolled on the hills and painted indecent words in the fresh snow.”[[p04-s32]][[p04-s33]]',
      ],
    },
    {
      id: 'into-the-snow', kind: 'leg', title: 'Gürbulak → Doğubayazıt → Kızıldize', date: 'Dec 23, 1939', time: '1939-12-23T18:00', timeApprox: true, detail: 'after dark',
      path: ['gurbulak', 'dogubayazit', 'kizildize'], transport: { label: 'Chevrolet truck', modes: ['truck'] },
      paragraphs: [
        'They drove on at dark to Bayazit, now Doğubayazıt. The restaurant had menus and white tablecloths, but Fritz and Strauss went into the kitchen, peered into the twenty or so pots on the stove, and pointed to what they wanted.[[p04-s34]][[p04-s35]][[p04-s36]]',
        'The snow thickened after supper. Another 25 kilometers brought them to a small village already deep in snow, which Fritz called “Kizildice.”[[p04-s37]][[p04-s38]] They would have to find out whether the trucks could go any farther.',
      ],
      figure: {
        src: foodStallPhoto,
        alt: 'A food seller in a fez and apron stands under an awning at his street stall, with stacks of ring-shaped bread, loaves and pans of food in front of him.',
        caption: 'A food stall on an Istanbul street, about 1890, with stacked bread and pans of ready food set out where customers could see them (photochrom print).',
        creator: 'Photoglob Co. / Detroit Publishing Co., Library of Congress',
        source: 'https://www.loc.gov/item/2001699448/',
        license: 'Public domain',
        licenseUrl: 'https://www.loc.gov/rr/print/res/114_detr.html',
      },
    },
  ],
} satisfies Chapter
