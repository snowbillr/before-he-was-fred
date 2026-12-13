import type { Chapter } from '../../story/model'
import ankaraPhoto from './ankara-station.jpg'
import mauroisPortrait from './andre-maurois.jpg'
import cetinkayaPhoto from './cetinkaya.jpg'
import cobandedePhoto from './cobandede-bridge.jpg'
import dentalTray from './dental-impression-tray.jpg'
import earthquakeMap from './earthquakes-in-turkey.webp'
import hasankalePhoto from './hasankale-castle.jpg'
import haydarpasaPhoto from './haydarpasa-station.jpg'
import sivasPhoto from './sivas-station.jpg'
import vakitFrontPage from './vakit-1939-12-28.jpg'

export default {
  id: 4,
  title: 'Through Earthquake Ruins',
  date: 'Jan 7–16, 1940',
  dek: 'With the pass behind him, Fritz wires home again from Erzurum. The railway west takes him and Strauss through the earthquake ruins of Erzincan and on to the Sea of Marmara.',
  waypoints: {
    delal: { label: 'Delal', coordinates: [42.2500, 39.8500], approximate: true },
    horasan: { label: 'Horasan', coordinates: [42.1733, 40.0450] },
    hasankale: { label: 'Hasankale', coordinates: [41.6708, 39.9806] },
    erzurum: { label: 'Erzurum', coordinates: [41.2679, 39.9043] },
    landslide: { label: 'Railway landslide', coordinates: [39.9900, 39.5660], approximate: true },
    erzincan: { label: 'Erzincan', coordinates: [39.5000, 39.7500], approximate: true },
    cetinkaya: { label: 'Çetinkaya', coordinates: [37.6167, 39.2500] },
    sivas: { label: 'Sivas', coordinates: [37.0179, 39.7477] },
    ankara: { label: 'Ankara', coordinates: [32.8597, 39.9334] },
    eskisehir: { label: 'Eskişehir', coordinates: [30.5206, 39.7767] },
    'izmit-gulf': { label: 'Gulf of İzmit rail corridor', coordinates: [29.8000, 40.7650], approximate: true },
    haydarpasa: { label: 'Haydarpaşa Terminal', coordinates: [29.0192, 40.9969] },
  },
  fieldNoteEntries: [
    {
      id: 'erzincan-relief',
      title: 'The 1939 Erzincan Earthquake',
      paragraphs: [
        'The earthquake struck at 1:57 a.m. local time on December 27, 1939. International catalogs such as the USGS list it as 23:57 UTC on December 26; that is the same moment, not a disagreement about the date.',
        'Fritz was not there. He passed through the city about sixteen days later, and only in hindsight did he write that without their delays they would have landed “right in the middle of the earthquake.”[[p07-s03]][[p07-s04]]',
      ],
      items: [
        {
          label: 'Dec 27, 1939 · The regional toll',
          paragraphs: [
            'The USGS lists a magnitude of 7.8 (surface-wave scale) and 32,700 deaths. A 2022 study in the Royal Society’s Notes and Records gives close to 33,000 dead, 100,000 injured and 250,000 left homeless across the region. It estimates that the quake ruptured roughly 360 km of the North Anatolian Fault at the surface.',
          ],
        },
        {
          label: 'Dec 28 · First reports',
          paragraphs: [
            'Istanbul’s Vakit led its front page with: “A bitter blow of nature: We have lost hundreds of our compatriots to the earthquake! Erzincan has become a ruin. The loss of life there could not be determined with certainty.” Those first figures were far below the final count.',
          ],
        },
        {
          label: 'About Jan 12, 1940 · What Fritz saw in Erzincan',
          paragraphs: [
            'During a four-hour stop he walked through the ruins of a city he called completely destroyed. Nothing had been cleared because of the bitter cold, and the few relief workers were caring for the injured in tents the cold got into.[[p14-s12]][[p14-s13]][[p14-s15]][[p14-s16]]',
            'He reported more than 13,000 dead out of 18,000 inhabitants.[[p14-s14]] That is the figure he gives for the city, not an official count, and it should not be compared directly with the regional totals above.',
          ],
        },
        {
          label: 'Jan 13 · What Fritz saw in Sivas',
          paragraphs: [
            'In the station police office he met a 14-year-old boy from Erzincan who had lost his parents and three brothers. The tracks were full of freight trains fitted out as makeshift hospitals for the injured from the earthquake zone.[[p14-s35]][[p14-s36]]',
          ],
        },
        {
          label: 'Afterward · Rebuilding',
          paragraphs: [
            'The Royal Society study documents Turkey’s request for information about earthquake-resistant concrete construction developed in California. In July 1944, Turkey adopted Law 4623, which established measures to take before and after earthquakes.',
            'Erzincan was rebuilt after the earthquake. The map pin marks today’s city as an approximate location for Fritz’s visit, not the footprint of the 1939 town or its station.',
          ],
        },
      ],
      figure: {
        src: vakitFrontPage,
        alt: 'Masthead and banner headline from the front page of the Istanbul newspaper Vakit, dated Thursday, 28 Birincikânun 1939.',
        caption: 'Vakit (Istanbul), Thursday, December 28, 1939, the day after the earthquake: masthead and headline only, translated above. The masthead’s “Birincikânun” is the old Turkish name for December, although Commons catalogs the scan as January. The page reports early figures, not the final toll, and shows nothing Fritz saw.',
        creator: 'Vakit Gazetesi; scan from İstanbul Üniversitesi Kütüphane ve Dokümantasyon Daire Başkanlığı',
        source: 'https://commons.wikimedia.org/wiki/File:Vakit_1939_birincikanun_28.pdf',
        license: 'PD-Turkey', licenseUrl: 'https://commons.wikimedia.org/wiki/Template:PD-Turkey',
        diagram: true,
      },
      additionalFigures: [
        {
          src: earthquakeMap,
          alt: 'Map of Turkey and neighboring areas showing earthquake locations, magnitudes and depths from 1900 to 2020.',
          caption: 'Earthquakes in Turkey, 1900–2020. This modern map shows the wider seismic setting, not the damage or Fritz’s route in 1939. Rendered from the original SVG.',
          creator: 'Phoenix7777',
          source: 'https://commons.wikimedia.org/wiki/File:Map_of_earthquakes_in_Turkey_1900-2020.svg',
          license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
          modern: true, diagram: true,
        },
      ],
    },
    {
      id: 'dental-impression-trays',
      title: 'Dental Impression Trays',
      paragraphs: [
        'An impression tray (Abdrucklöffel in German) holds soft material against the teeth and gums. When that material sets, it leaves a negative mold of the patient’s mouth. The Science Museum Group records an English lower tray of nickel-plated brass dated 1920–40; the letter doesn’t describe the shape or material of the trays Strauss carried.',
        'In Erzurum a guest bought four trays for 4.50 Turkish lira in all. Fritz joked that the buyer might bring them home as cookie molds; he didn’t know what they would be used for. The money helped pay for a proper meal and cocoa while they waited for the train to run again.[[p12-s35]][[p12-s36]][[p12-s37]][[p13-s14]]',
      ],
      figure: {
        src: dentalTray,
        alt: 'Two horseshoe-shaped metal impression trays with short handles, one with holes in the bowl.',
        caption: 'Historic lower impression trays of unknown date and provenance. These are not Strauss’s trays. Resized from the original photograph.',
        creator: 'Dentina54',
        source: 'https://commons.wikimedia.org/wiki/File:ZM_historische_Instrumente_(7).jpg',
        license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
      },
      fieldNoteRefs: [{ chapterId: 1, entryId: 'food-and-drink' }, { chapterId: 1, entryId: 'roadside-villages' }],
    },
    {
      id: 'wandlungen-der-liebe',
      title: 'Wandlungen der Liebe (André Maurois)',
      paragraphs: [
        'Wandlungen der Liebe is the German title of André Maurois’s novel Climats, published in French by Bernard Grasset in 1928. The bibliography Verbrannte und Verbannte records a 1929 German edition from R. Piper & Co. in Munich. Kate Sturge’s bibliography identifies Karl Stransky as the translator of a later printing.',
        'On the overnight train from Eskişehir, Fritz wrote that he would pick up his reading where he left off. The letter names the book but doesn’t say which printing he carried.[[p15-s07]]',
      ],
      figure: {
        src: mauroisPortrait,
        alt: 'Portrait of André Maurois in the Munich Hofgarten.',
        caption: 'André Maurois in Munich’s Hofgarten, date not established. Resized from the original photograph.',
        creator: 'Barbara Niggl Radloff',
        source: 'https://commons.wikimedia.org/wiki/File:FM-2019-1-5-9-71--Niggl-Radloff-B-Andre-Maurois-ONLINE.jpg',
        license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
      },
      fieldNoteRefs: [{ chapterId: 1, entryId: 'food-and-drink' }],
    },
  ],
  steps: [
    {
      id: 'delal-to-horasan', kind: 'leg', title: 'Delal → Horasan', date: 'Jan 7, 1940', detail: '6 a.m. departure',
      path: ['delal', 'horasan'], transport: { label: 'Four horse sleds', modes: ['sled'] }, atmosphere: 'frost',
      paragraphs: [
        'They had reached Delal the night before, on Jan 6, hoping for a bus out of the mountains.[[p10-s35]][[p10-s36]][[p10-s37]] No bus came. At six in the morning four sleds set out across the snowfields.[[p10-s38]][[p10-s39]] Fritz and Strauss had the worst horses and soon fell behind under “shredded dark clouds.”[[p10-s40]][[p10-s41]][[p10-s42]]',
      ],
    },
    {
      id: 'horasan', kind: 'stop', at: 'horasan', title: 'Horasan', date: 'Jan 7, 1940',
      paragraphs: [
        'After 16 km they reached the narrow-gauge railway near “Horassan.” The next train to Erzurum was due in five days, so they stayed with the sleds.[[p10-s43]][[p10-s44]][[p10-s45]]',
      ],
      context: {
        title: 'Two railways at Erzurum',
        paragraphs: ['The line Fritz describes here was the old Russian-built narrow-gauge railway from the east. The new line they would take west from Erzurum was standard gauge.'],
      },
    },
    {
      id: 'horasan-to-hasankale', kind: 'leg', title: 'Horasan → Hasankale', date: 'Jan 7, 1940',
      path: ['horasan', 'hasankale'], transport: { label: 'Horse sled', modes: ['sled'] }, atmosphere: 'frost',
      paragraphs: [
        'The headwind cut through blankets and clothes.[[p10-s46]] When Fritz’s feet threatened to freeze stiff again, he pulled off his mountain boots and could no longer get them back on, hobbling on top of them into a village teahouse.[[p11-s02]] Inside there was warmth, tea and dry flatbread, though the warmth made their vermin “extremely lively” again.[[p11-s03]][[p11-s04]]',
        'They lost sight of the caravan. The last 16 km felt like 60. They reached Hasankale around six that evening, after eleven and a half hours of actual travel from Delal.[[p11-s05]][[p11-s06]][[p11-s09]]',
      ],
      figure: {
        src: cobandedePhoto, alt: 'A many-arched stone bridge spans the Aras beneath a rocky hillside',
        caption: 'Çobandede Bridge over the Aras near Köprüköy, photographed in 2013. It stands in the corridor between Horasan and Hasankale, but the letter does not say the sleds crossed it.',
        creator: 'Mehmet Yıldırım', source: 'https://commons.wikimedia.org/wiki/File:Çobandede_Köprüsü.jpg',
        license: 'CC0 1.0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/', modern: true,
      },
      fieldNoteRefs: [{ chapterId: 1, entryId: 'food-and-drink' }, { chapterId: 1, entryId: 'roadside-villages' }],
    },
    {
      id: 'hasankale', kind: 'stop', at: 'hasankale', title: 'Hasankale (Pasinler)', date: 'Jan 7–8, 1940',
      paragraphs: [
        'After their “first warm meal in this decade,” they undressed and slept in clean beds in a warm room for the first time since Tabriz.[[p11-s10]]',
        'Fritz did not know when they could get beyond Erzurum: landslides from the recent earthquake had buried sections of the railway toward Erzincan.[[p11-s13]]',
      ],
      figure: {
        src: hasankalePhoto, alt: 'Stone walls and a tall arched entrance at Hasankale Castle',
        caption: 'Hasankale Castle above present-day Pasinler, photographed in 2023. The inn where the travelers stopped is not identified.',
        creator: 'D3moll3k', source: 'https://commons.wikimedia.org/wiki/File:HasanKale.jpg',
        license: 'CC0 1.0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/', modern: true,
      },
      fieldNoteRefs: [{ chapterId: 1, entryId: 'food-and-drink' }],
    },
    {
      id: 'hasankale-to-erzurum', kind: 'leg', title: 'Hasankale → Erzurum', date: 'Jan 8, 1940', detail: 'about 35 km',
      path: ['hasankale', 'erzurum'], transport: { label: 'Horse sled', modes: ['sled'] }, atmosphere: 'frost',
      paragraphs: [
        'In Hasankale the police held back their passports to push them onto a train to Erzurum, even though they had already paid for the sled and had no money to spare.[[p11-s17]][[p11-s18]][[p11-s19]] After a long argument, an official rode along to Erzurum carrying their documents.[[p11-s20]]',
        'Fritz rode with five men. One kept asking the same question in what sounded like French, then decided Fritz could not speak French either. At times the road had been shoveled out between three-meter walls of snow.[[p11-s21]][[p11-s22]][[p11-s23]][[p11-s25]]',
      ],
      fieldNoteRefs: [{ chapterId: 2, entryId: 'languages-of-the-journey' }],
    },
    {
      id: 'erzurum', kind: 'stop', at: 'erzurum', title: 'Erzurum', date: 'Jan 8–11, 1940',
      paragraphs: [
        'The “Palast Hotel” gave them an expensive, cold room. A German-speaking officer phoned the station and heard that a train would leave that evening.[[p11-s27]][[p11-s32]][[p11-s33]] They had cocoa and cake that evening.[[p11-s38]] That night a French-speaking policeman questioned them for over an hour and asked what they had done in Japan.[[p12-s01]][[p12-s02]][[p12-s05]][[p12-s06]]',
        'Heavy snow canceled the train. Fritz had sent a telegram from Bazargan before the border crossing.[[p04-s22]] Now he wired his parents again: they knew he was in this region, he wrote, and had surely heard of the earthquake. He hoped the cable would reach them quickly and reassure them; the letter does not say whether it did.[[p12-s08]][[p12-s10]][[p12-s11]] He also tried to sell his mountain boots, turning down the top offer of five lira.[[p12-s12]][[p12-s13]]',
        'Guests asked for dental treatment. Fritz and Strauss gestured that they couldn’t help.[[p12-s32]][[p12-s34]] Strauss brought out a few impression trays to show how little equipment they had. A guest bought four for 4.50 lira, and Fritz joked that he might bring them home as cookie molds.[[p12-s35]][[p12-s36]][[p12-s37]] After only two hours of sleep, Fritz tossed until morning in severe pain as chafing on his right heel developed into an abscess; the next morning Strauss sterilized his pocketknife over a match flame and drained it.[[p13-s02]][[p13-s03]]',
      ],
      fieldNoteRefs: [{ chapterId: 4, entryId: 'dental-impression-trays' }, { chapterId: 1, entryId: 'food-and-drink' }, { chapterId: 2, entryId: 'languages-of-the-journey' }],
    },
    {
      id: 'erzurum-to-landslide', kind: 'leg', title: 'Erzurum → Landslide', date: 'Jan 11–12, 1940', detail: '30 hours in third class',
      path: ['erzurum', 'landslide'], transport: { label: 'Third-class train', modes: ['train'] }, atmosphere: 'frost',
      paragraphs: [
        'The train pulled out at nine. It stuck in snow after 20 km and again barely 10 km later. At a small station they went to sleep without food or water.[[p13-s24]][[p13-s27]][[p13-s29]][[p13-s30]][[p13-s32]][[p13-s33]] At dawn Fritz hobbled to the village in his galoshes and found bread, spicy hard sausages that seemed to be made of felt, and a hot red cinnamon-tasting drink he called Dar-tschy.[[p13-s35]][[p13-s36]]',
        'At 1:15 p.m. on Jan 12, Fritz wrote that they had spent 30 hours on the train and had been standing for two hours at a landslide a little over 150 km from Erzurum. About 30 workers were blasting the last rock from a buried stretch of track some 50 m long.[[p12-s18]][[p12-s19]][[p12-s21]][[p12-s23]][[p12-s24]]',
        'He expected the line to be passable in two or three hours. Later he added that it was supposed to be clear in ten minutes; they had just been down to the river to drink, using his shaving-water heater as a cup.[[p12-s25]][[p14-s02]][[p14-s03]]',
      ],
      context: {
        title: 'An unnamed landslide',
        paragraphs: ['The map places the break roughly 50 km east of Erzincan along the railway, using the distance Fritz gives for the next train ride. He does not name the site.[[p14-s11]]'],
      },
      fieldNoteRefs: [{ chapterId: 1, entryId: 'food-and-drink' }, { chapterId: 1, entryId: 'roadside-villages' }],
    },
    {
      id: 'landslide-to-erzincan', kind: 'leg', title: 'Landslide → Erzincan', date: 'About Jan 12, 1940',
      path: ['landslide', 'erzincan'], transport: { label: 'On foot, then by train', modes: ['foot', 'train'] },
      paragraphs: [
        'A second train came out of the tunnel beyond the slide, and they had to change. They dragged five smaller bags 200 m through the frost. An officer they had played 66 with lent them two soldiers to carry the heavy trunks.[[p14-s05]][[p14-s06]][[p14-s08]]',
        'The new train was less comfortable: they had the last half compartment of an old carriage. To Erzincan, “the center of the catastrophe,” it was still 50 km, and that took four hours.[[p14-s09]][[p14-s10]][[p14-s11]]',
      ],
    },
    {
      id: 'erzincan', kind: 'stop', at: 'erzincan', title: 'Four hours in Erzincan', date: 'About Jan 12, 1940',
      paragraphs: [
        'Their train stopped in Erzincan for four hours. Fritz and Strauss walked through the ruins of what he called a completely destroyed city. It would fill pages, he wrote, to describe what he saw.[[p14-s12]][[p14-s13]]',
        'What he saw: everything still lay as the earthquake had left it, because the bitter cold made clearing the rubble hard. What he was told: of 18,000 inhabitants, more than 13,000 were dead.[[p14-s15]][[p14-s14]] That is his figure for the city; regional estimates put the toll at about 33,000.',
      ],
      context: {
        title: 'Where and when',
        paragraphs: [
          'The pin marks today’s Erzincan as an approximate location for the visit, not the footprint of the 1939 city.',
          'Fritz wrote up the transfer and the ruins under a Jan 15 heading. The travel sequence places the visit around the evening of Jan 12; he gives no time of arrival.[[p14-s04]][[p14-s11]]',
        ],
      },
      fieldNoteRefs: [{ chapterId: 4, entryId: 'erzincan-relief' }],
    },
    {
      id: 'erzincan-tents', kind: 'stop', at: 'erzincan', title: 'The tents', date: 'About Jan 12, 1940', steady: true,
      paragraphs: [
        'The few relief workers available were caring for the injured, who were housed in tents until they could be moved—tents the bitter cold cut straight through.[[p14-s16]]',
        '“The horror was written on our faces when we got back to the train,” Fritz wrote. “It couldn’t look any worse on a battlefield.”[[p14-s17]][[p14-s18]]',
      ],
      fieldNoteRefs: [{ chapterId: 4, entryId: 'erzincan-relief' }],
    },
    {
      id: 'erzincan-to-cetinkaya', kind: 'leg', title: 'Erzincan → Çetinkaya', date: 'Jan 12–13, 1940',
      path: ['erzincan', 'cetinkaya'], transport: { label: 'Overnight train', modes: ['train'] },
      paragraphs: [
        'Fritz tried to sleep in the luggage net. At four he climbed down, the pattern of the net pressed into his back, and joined the officers for poker and 66 until sunrise.[[p14-s19]][[p14-s20]][[p14-s21]][[p14-s22]]',
      ],
      fieldNoteRefs: [{ chapterId: 3, entryId: 'sixty-six' }],
    },
    {
      id: 'cetinkaya', kind: 'stop', at: 'cetinkaya', title: 'Çetinkaya', date: 'Jan 13, 1940',
      paragraphs: [
        'At five in the afternoon their train reached the junction where it turned south for Malatya. Before changing for Sivas, they drank tea and bought bread, smoked meat, biscuits, peanuts and figs.[[p14-s23]][[p14-s24]][[p14-s25]][[p14-s26]]',
        'They said goodbye to the family who had traveled with them since Karaköse. Their companion was on his way to Hatay, where he had been transferred to serve as mayor.[[p14-s28]][[p14-s29]]',
      ],
      figure: {
        src: cetinkayaPhoto, alt: 'Çetinkaya beyond open fields, with low hills behind it',
        caption: 'Çetinkaya in 2006. The junction here sent the travelers north toward Sivas while their first train continued south to Malatya.',
        creator: 'Hüseyin Öcal', source: 'https://commons.wikimedia.org/wiki/File:Çetinkaya_1_-_panoramio.jpg',
        license: 'CC BY 3.0', licenseUrl: 'https://creativecommons.org/licenses/by/3.0/', modern: true,
      },
      fieldNoteRefs: [{ chapterId: 1, entryId: 'food-and-drink' }],
    },
    {
      id: 'cetinkaya-to-sivas', kind: 'leg', title: 'Çetinkaya → Sivas', date: 'Jan 13, 1940',
      path: ['cetinkaya', 'sivas'], transport: { label: 'Connecting train', modes: ['train'] },
      paragraphs: [
        'On the Sivas train, Fritz noticed that the lined knitted gloves Gerd had given him were gone. They reached Sivas at nine that night and were told to expect the Ankara connection at two in the morning.[[p14-s26]][[p14-s27]][[p14-s30]]',
      ],
    },
    {
      id: 'sivas', kind: 'stop', at: 'sivas', title: 'Sivas', date: 'Jan 13–14, 1940',
      paragraphs: [
        'The thermometer outside the station read −28 °C. The station police invited them to stay in their warm office.[[p14-s32]][[p14-s33]][[p14-s34]]',
        'A 14-year-old boy from Erzincan was there too. He had lost his parents and three brothers in the earthquake; he alone had survived. On the tracks stood freight trains fitted out as makeshift hospitals for the injured from the earthquake zone.[[p14-s35]][[p14-s36]]',
        'The 2 a.m. connection never came. The police found them room to sleep in their old carriage. In the morning Fritz woke to find it standing alone on a siding, but the Ankara train hadn’t come yet.[[p14-s38]][[p14-s39]][[p14-s42]][[p14-s43]][[p14-s44]][[p14-s45]][[p14-s46]]',
      ],
      figure: {
        src: sivasPhoto, alt: 'An illuminated station building with a preserved steam locomotive out front',
        caption: 'Sivas station in 2012. This is not a photograph of the relief trains Fritz describes, and the locomotive on display is not one of them.',
        creator: 'Quintucket', source: 'https://commons.wikimedia.org/wiki/File:Sivas_Gar.jpg',
        license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', modern: true,
      },
      fieldNoteRefs: [{ chapterId: 4, entryId: 'erzincan-relief' }],
    },
    {
      id: 'sivas-to-ankara', kind: 'leg', title: 'Sivas → Ankara', date: 'Jan 14–15, 1940',
      path: ['sivas', 'ankara'], transport: { label: 'Train', modes: ['train'] },
      paragraphs: [
        'Their carriage was coupled to the Ankara train around ten in the morning, but they didn’t move until two in the afternoon. They reached Ankara at noon the next day.[[p14-s47]][[p14-s48]]',
      ],
    },
    {
      id: 'ankara', kind: 'stop', at: 'ankara', title: 'Ankara', date: 'Jan 15, 1940',
      paragraphs: [
        'The capital rose on hills in a broad valley. In the station restaurant they sat at white-clothed tables, ate their first warm meal in four days and shared a bottle of “excellent Ankara beer.”[[p14-s48]][[p14-s49]][[p15-s01]][[p15-s02]]',
      ],
      figure: {
        src: ankaraPhoto, alt: 'Ankara station’s stone façade with tall windows and a red Ankara Garı sign',
        caption: 'Ankara’s 1937 station building, photographed in 2020. Fritz and Strauss stopped here for a hot meal while waiting to continue west.',
        creator: 'Abu aamir', source: 'https://commons.wikimedia.org/wiki/File:Ankara_Gari.jpg',
        license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', modern: true,
      },
      fieldNoteRefs: [{ chapterId: 1, entryId: 'food-and-drink' }],
    },
    {
      id: 'ankara-to-eskisehir', kind: 'leg', title: 'Ankara → Eskişehir', date: 'Jan 15, 1940',
      path: ['ankara', 'eskisehir'], transport: { label: 'Train', modes: ['train'] }, atmosphere: 'frost',
      paragraphs: [
        'They continued west to Eskişehir. By eleven that night, Fritz was back on the train writing about their two-hour stop.[[p15-s03]][[p15-s04]]',
      ],
    },
    {
      id: 'eskisehir', kind: 'stop', at: 'eskisehir', title: 'Eskişehir', date: 'Jan 15, 1940', atmosphere: 'frost',
      paragraphs: [
        'They went to a teahouse and stocked up on fruit for the last overnight stretch to Istanbul.[[p15-s04]][[p15-s05]]',
      ],
      fieldNoteRefs: [{ chapterId: 1, entryId: 'food-and-drink' }],
    },
    {
      id: 'eskisehir-to-haydarpasa', kind: 'leg', title: 'Eskişehir → Haydarpaşa', date: 'Jan 15–16, 1940',
      path: ['eskisehir', 'izmit-gulf', 'haydarpasa'], transport: { label: 'Overnight train', modes: ['train'] }, water: 'marmara',
      paragraphs: [
        'Strauss stretched out asleep on the bench opposite. Fritz planned to keep reading Wandlungen der Liebe because severe pain in his foot would keep him from sleeping—hoping he could finally recover in Istanbul—though exhaustion won for a few hours.[[p15-s06]][[p15-s07]][[p15-s08]][[p15-s12]]',
        'When he opened the window in the dark, mild air came in. Where he had grown used to seeing snowfields, waves from the Sea of Marmara broke against the railway embankment. At sunrise he could see green meadows, boats, and islands dotted with villages.[[p15-s14]][[p15-s15]][[p15-s16]]',
      ],
      fieldNoteRefs: [{ chapterId: 4, entryId: 'wandlungen-der-liebe' }, { chapterId: 1, entryId: 'roadside-villages' }],
    },
    {
      id: 'haydarpasa', kind: 'stop', at: 'haydarpasa', title: 'Haydarpaşa Terminal', date: 'Jan 16, 1940', water: 'marmara',
      paragraphs: [
        'At about seven in the morning the train reached the end of the line on Istanbul’s Asian shore. Fritz and Strauss waited until the others had left before taking their trunks out.[[p15-s17]][[p15-s18]] The ferry to the European shore was only about 20 m from the station.[[p15-s19]][[p15-s20]]',
      ],
      figure: {
        src: haydarpasaPhoto, alt: 'Three large arches beneath the decorated ceiling of Haydarpaşa Terminal',
        caption: 'Inside Haydarpaşa Terminal in 2014. Fritz and Strauss changed from train to ferry here.',
        creator: 'Hamdigumus', source: 'https://commons.wikimedia.org/wiki/File:Haydarpaşa_Garı.jpg',
        license: 'CC0 1.0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/', modern: true,
      },
      context: {
        title: 'The surviving letter',
        paragraphs: ['Fritz wrote up the Marmara arrival and its aftermath in Brooklyn, using notes and memory.[[p15-s09]][[p15-s10]] Pages 18–19 are missing from the surviving letter. That gap falls later, on the journey through Greece.'],
      },
    },
  ],
} satisfies Chapter
