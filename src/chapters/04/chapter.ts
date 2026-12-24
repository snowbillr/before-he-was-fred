import type { Chapter } from '../../story/model'
import ankaraPhoto from './ankara-station-1940s.webp'
import cetinkayaPhoto from './cetinkaya.jpg'
import dentalTrayPhoto from './dental-impression-tray.jpg'
import hasankalePhoto from './hasankale-castle.jpg'
import horasanPhoto from './horasan-narrow-gauge.jpg'
import haydarpasaPhoto from './haydarpasa-station.jpg'
import sivasPhoto from './sivas-station.jpg'
import climatsCover from './climats-cover.webp'
import quoteStrip1 from './quote-1.webp'
import quoteStrip2 from './quote-2.webp'
import quoteStrip3 from './quote-3.webp'
import quoteStrip4 from './quote-4.webp'

export default {
  id: 4,
  title: 'Through Earthquake Ruins',
  date: 'Jan 7–16, 1940',
  quote: '“The horror was written on our faces when we got back to the train.”[[p14-s17]]',
  quoteScan: {
    german: 'Das Grauen stand uns im Gesicht geschrieben, als wir zum Zuge zurückkamen.',
    strips: [
      { src: quoteStrip1, width: 683, height: 56 },
      { src: quoteStrip2, width: 800, height: 56 },
      { src: quoteStrip3, width: 505, height: 56 },
      { src: quoteStrip4, width: 423, height: 56 },
    ],
  },
  dek: 'Over the pass at last, they reach the railway, but the line west runs through Erzincan, where an earthquake struck on the very night the snow held them back.',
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
  steps: [
    {
      id: 'delal-to-horasan', kind: 'leg', title: 'Delal → Horasan', date: 'Jan 7, 1940', time: '1940-01-07T06:00', detail: '6 a.m. departure',
      path: ['delal', 'horasan'], transport: { label: 'Four horse sleds', modes: ['sled'] },
      paragraphs: [
        'They had reached Delal the night before, on Jan 6, hoping for a bus out of the mountains.[[p10-s35]][[p10-s36]][[p10-s37]] No bus came. At six in the morning four sleds set out across the snowfields.[[p10-s38]][[p10-s39]] Fritz and Strauss had the worst horses and soon fell behind under “shredded dark clouds.”[[p10-s40]][[p10-s41]][[p10-s42]]',
      ],
    },
    {
      id: 'horasan', kind: 'stop', at: 'horasan', title: 'Horasan', date: 'Jan 7, 1940', time: '1940-01-07T10:00', timeApprox: true,
      paragraphs: [
        'After 16 km they reached the narrow-gauge railway near “Horassan.” The next train to Erzurum was due in five days, so they stayed with the sleds.[[p10-s43]][[p10-s44]][[p10-s45]]',
      ],
      context: {
        title: 'Two railways at Erzurum',
        paragraphs: ['The line Fritz describes here was the old Russian-built narrow-gauge railway from the east. The new line they would take west from Erzurum was standard gauge.'],
      },
      figure: {
        src: horasanPhoto, alt: 'A small narrow-gauge steam tank locomotive outside an arched stone engine shed, with curving track in the foreground',
        caption: 'A 750 mm narrow-gauge locomotive at the Horasan depot in 1956. This is the line Fritz describes as crossing Asia Minor from Erzurum to the Russian border: the Russian army built it from Sarıkamış to Erzurum in 1916. The standard-gauge line from the west, which Fritz and Strauss would take out of Erzurum, was completed only in 1939.',
        creator: 'Alan Swale', source: 'https://commons.wikimedia.org/wiki/File:33958_at_Horasan.jpg',
        license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
      },
    },
    {
      id: 'horasan-to-hasankale', kind: 'leg', title: 'Horasan → Hasankale', date: 'Jan 7, 1940', time: '1940-01-07T11:00', timeApprox: true,
      path: ['horasan', 'hasankale'], transport: { label: 'Horse sled', modes: ['sled'] },
      paragraphs: [
        'The headwind cut through blankets and clothes.[[p10-s46]] When Fritz’s feet threatened to freeze stiff again, he pulled off his mountain boots and could no longer get them back on, hobbling on top of them into a village teahouse.[[p11-s02]] Inside there was warmth, tea and dry flatbread, though the warmth made their vermin “extremely lively” again.[[p11-s03]][[p11-s04]]',
        'They lost sight of the caravan. The last 16 km felt like 60. They reached Hasankale around six that evening, after eleven and a half hours of actual travel from Delal.[[p11-s05]][[p11-s06]][[p11-s09]]',
      ],
    },
    {
      id: 'hasankale', kind: 'stop', at: 'hasankale', title: 'Hasankale (Pasinler)', date: 'Jan 7–8, 1940', time: '1940-01-07T18:00',
      paragraphs: [
        'After their “first warm meal in this decade,” they undressed and slept in clean beds in a warm room for the first time since Tabriz.[[p11-s10]]',
        'Fritz did not know when they could get beyond Erzurum: landslides from the recent earthquake had buried sections of the railway toward Erzincan.[[p11-s13]]',
      ],
      figure: {
        src: hasankalePhoto, alt: 'Stone walls and a tall arched entrance at Hasankale Castle',
        caption: 'Hasankale Castle above present-day Pasinler, the old Hasankale, photographed in 2023.',
        creator: 'D3moll3k', source: 'https://commons.wikimedia.org/wiki/File:HasanKale.jpg',
        license: 'CC0 1.0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/', modern: true,
      },
    },
    {
      id: 'hasankale-to-erzurum', kind: 'leg', title: 'Hasankale → Erzurum', date: 'Jan 8, 1940', time: '1940-01-08T10:00', timeApprox: true, detail: 'about 35 km',
      path: ['hasankale', 'erzurum'], transport: { label: 'Two horse sleds, with a police escort', modes: ['sled'] },
      paragraphs: [
        'At half past seven the next morning their sled driver came back from the police without their passports. They went straight to the police, who made them understand that they would have to wait in Hasankale until a train went to Erzurum, whenever that might be.[[p11-s17]][[p11-s18]] They explained that they had already paid for the sled to Erzurum and could not spend any more money.[[p11-s19]]',
        'After “a long palaver,” the police let them go on by sled after all, but not alone: “a small, fat official” came along, keeping their passports.[[p11-s20]] With him aboard their sled was full, so Fritz rode in a second sled with five men while Strauss went on with the official.[[p11-s21]] One of the five kept trying to talk to him. When he realized Fritz did not understand, he shouted at him in what were presumably meant to be {{french|French}} sounds: “Avéh vous arrivéh.”[[p11-s22]] Fritz could think of nothing sensible to say. The man repeated his question five times, his face ever more strained, then turned to the others and declared with contempt that Fritz couldn’t speak French either.[[p11-s23]]',
        'The 35 km to Erzurum crossed a difficult mountain range. At times the road had been laboriously shoveled out between three-meter walls of snow. Fritz’s sled reached the city ahead of Strauss and the escort.[[p11-s24]][[p11-s25]][[p11-s26]]',
      ],
    },
    {
      id: 'erzurum', kind: 'stop', at: 'erzurum', title: 'Erzurum', date: 'Jan 8–11, 1940', time: '1940-01-08T15:00', timeApprox: true,
      paragraphs: [
        'The sled driver took them to the “Palast Hotel,” where they paid a lot for a cold, dirty room, and the official left with their passports.[[p11-s27]][[p11-s28]] At police headquarters they met a senior official who spoke passable German and was, Fritz wrote, “extremely charming.” He telephoned the railway and learned that the first train to Istanbul would leave that evening at 6:50.[[p11-s32]][[p11-s33]] On the way back they ran into their traveling companion from Karaköse, who recommended his own hotel. They moved there and got “a nice clean room for the same price.”[[p11-s37]] They had {{cocoa|cocoa}} and {{cake|cake}} that evening.[[p11-s38]] That night a French-speaking policeman questioned them for over an hour and asked what they had done in Japan.[[p12-s01]][[p12-s02]][[p12-s05]][[p12-s06]]',
        'Heavy snow canceled the train. Fritz had sent a telegram from Bazargan before the border crossing.[[p04-s22]] Now he wired his parents again: they knew he was in this region, he wrote, and had surely heard of the earthquake. He hoped the cable would reach them quickly and reassure them; the letter does not say whether it did.[[p12-s08]][[p12-s10]][[p12-s11]] He also tried to sell his mountain boots, turning down the top offer of five lira.[[p12-s12]][[p12-s13]]',
        'Guests asked for dental treatment. Fritz and Strauss gestured that they couldn’t help.[[p12-s32]][[p12-s34]] Strauss brought out a few impression trays to show how little equipment they had, “and then the miracle happened”: after long haggling, a guest bought four for 4.50 lira. “That helped us a little further,” Fritz wrote, “and we did not ask whether he wanted to take the trays home to his wife as cookie cutters.”[[p12-s35]][[p12-s36]][[p12-s37]] After only two hours of sleep, Fritz tossed until morning in severe pain as chafing on his right heel developed into an abscess; the next morning Strauss sterilized his pocketknife over a match flame and drained it.[[p13-s02]][[p13-s03]]',
      ],
      figure: {
        src: dentalTrayPhoto, alt: 'Two horseshoe-shaped metal impression trays with short handles, one with holes in the bowl.',
        caption: 'Historic lower dental impression trays, of the kind Strauss sold in Erzurum, four for 4.50 lira. A tray holds soft material against the teeth and gums to take a mold of the mouth. Resized from the original photograph.',
        creator: 'Dentina54', source: 'https://commons.wikimedia.org/wiki/File:ZM_historische_Instrumente_(7).jpg',
        license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
      },
    },
    {
      id: 'erzurum-to-landslide', kind: 'leg', title: 'Erzurum → Landslide', date: 'Jan 11–12, 1940', time: '1940-01-11T09:00', detail: '30 hours in third class',
      path: ['erzurum', 'landslide'], transport: { label: 'Third-class train', modes: ['train'] },
      paragraphs: [
        'The day before, the policeman who had been shadowing them offered to find out when a train would go and let them know in time.[[p13-s12]][[p13-s13]] The {{trains|train}} pulled out at nine. It stuck in snow after 20 km and again barely 10 km later. At a small station they went to sleep without food or water.[[p13-s24]][[p13-s27]][[p13-s29]][[p13-s30]][[p13-s32]][[p13-s33]] At dawn Fritz hobbled to the village in his galoshes and found bread, {{spicy-sausages|spicy hard sausages}} that seemed to be made of felt, and a hot red cinnamon-tasting drink he called {{dar-tschy|Dar-tschy}}.[[p13-s35]][[p13-s36]]',
        'At 1:15 p.m. on Jan 12, Fritz wrote that they had spent 30 hours on the train and had been standing for two hours at a landslide a little over 150 km from Erzurum. About 30 workers were blasting the last rock from a buried stretch of track some 50 m long.[[p12-s18]][[p12-s19]][[p12-s21]][[p12-s23]][[p12-s24]]',
        'He expected the line to be passable in two or three hours. Later he added that it was supposed to be clear in ten minutes; they had just been down to the {{river-water|river to drink}}, using his shaving-water heater as a cup.[[p12-s25]][[p14-s02]][[p14-s03]]',
      ],
      context: {
        title: 'An unnamed landslide',
        paragraphs: ['The map places the break roughly 50 km east of Erzincan along the railway, using the distance Fritz gives for the next train ride. He does not name the site.[[p14-s11]]'],
      },
    },
    {
      id: 'landslide-to-erzincan', kind: 'leg', title: 'Landslide → Erzincan', date: 'About Jan 12, 1940', time: '1940-01-12T14:00', timeApprox: true,
      path: ['landslide', 'erzincan'], transport: { label: 'On foot, then by train', modes: ['foot', 'train'] },
      paragraphs: [
        'A second train came out of the tunnel beyond the slide, and they had to change. They dragged five smaller bags 200 m through the frost themselves. The workers wanted a lira to carry the two heavy trunks, more than they would spend. Then an officer they had played 66 with on the train lent them two soldiers to carry the trunks, “for which we gladly gave them 1/2 pound.”[[p14-s05]][[p14-s06]][[p14-s07]][[p14-s08]]',
        'The new train was less comfortable: they had the last half compartment of an old carriage. To Erzincan, “the center of the catastrophe,” it was still 50 km, and that took four hours.[[p14-s09]][[p14-s10]][[p14-s11]]',
      ],
    },
    {
      id: 'erzincan', kind: 'stop', at: 'erzincan', title: 'Four hours in Erzincan', date: 'About Jan 12, 1940', time: '1940-01-12T18:00', timeApprox: true,
      feature: { entry: 'erzincan-relief', hook: 'What did a newspaper report the day after the earthquake?' },
      paragraphs: [
        'Their train stopped in Erzincan for four hours. Fritz and Strauss walked through the ruins of what he called a completely destroyed city. It would fill pages, he wrote, to describe what he saw.[[p14-s12]][[p14-s13]]',
        'He wrote just enough to give a sense of it. Everything still lay as {{erzincan-relief|the earthquake}} had left it, because the bitter cold made clearing the rubble hard. He was told that of 18,000 inhabitants, more than 13,000 were dead.[[p14-s15]][[p14-s14]]',
      ],
      context: {
        title: 'Where and when',
        paragraphs: [
          'The pin marks today’s Erzincan as an approximate location for the visit, not the footprint of the 1939 city.',
          'Fritz wrote up the transfer and the ruins under a Jan 15 heading. The travel sequence places the visit around the evening of Jan 12; he gives no time of arrival.[[p14-s04]][[p14-s11]]',
          'The death toll of more than 13,000 is the figure Fritz was given for the city. Regional estimates put the toll at about 33,000.[[p14-s14]]',
        ],
      },
    },
    {
      id: 'erzincan-tents', kind: 'stop', at: 'erzincan', title: 'The tents', date: 'About Jan 12, 1940', time: '1940-01-12T19:00', timeApprox: true, steady: true,
      paragraphs: [
        'The few {{erzincan-relief|relief workers}} available were caring for the injured, who were housed in tents until they could be moved—tents the bitter cold cut straight through.[[p14-s16]]',
        '“The horror was written on our faces when we got back to the train,” Fritz wrote. “It cannot look worse on a battlefield either.”[[p14-s17]][[p14-s18]]',
      ],
    },
    {
      id: 'erzincan-to-cetinkaya', kind: 'leg', title: 'Erzincan → Çetinkaya', date: 'Jan 12–13, 1940', time: '1940-01-12T22:00', timeApprox: true,
      path: ['erzincan', 'cetinkaya'], transport: { label: 'Overnight train', modes: ['train'] },
      paragraphs: [
        'They climbed back aboard, and when the four-hour stop was over the same train carried them on west through the night.[[p14-s12]][[p14-s17]] Fritz tried to sleep in the luggage net. At four he climbed down, the pattern of the net pressed into his back, and joined the officers for {{poker|poker}} and {{sixty-six|66}} until sunrise.[[p14-s19]][[p14-s20]][[p14-s21]][[p14-s22]]',
      ],
    },
    {
      id: 'cetinkaya', kind: 'stop', at: 'cetinkaya', title: 'Çetinkaya', date: 'Jan 13, 1940', time: '1940-01-13T17:00',
      paragraphs: [
        'At five in the afternoon their train reached the junction where it turned south for Malatya. Before changing for Sivas, they drank tea and bought bread, {{smoked-meat|smoked meat}}, {{biscuits|biscuits}}, {{peanuts|peanuts}} and {{figs|figs}}.[[p14-s23]][[p14-s24]][[p14-s25]][[p14-s26]]',
        'They said goodbye to the family who had traveled with them since Karaköse. Their companion was on his way to Hatay, where he had been transferred to serve as mayor.[[p14-s28]][[p14-s29]]',
      ],
      figure: {
        src: cetinkayaPhoto, alt: 'Çetinkaya beyond open fields, with low hills behind it',
        caption: 'Çetinkaya in 2006. The junction here sent the travelers north toward Sivas while their first train continued south to Malatya.',
        creator: 'Hüseyin Öcal', source: 'https://commons.wikimedia.org/wiki/File:Çetinkaya_1_-_panoramio.jpg',
        license: 'CC BY 3.0', licenseUrl: 'https://creativecommons.org/licenses/by/3.0/', modern: true,
      },
    },
    {
      id: 'cetinkaya-to-sivas', kind: 'leg', title: 'Çetinkaya → Sivas', date: 'Jan 13, 1940', time: '1940-01-13T18:00', timeApprox: true,
      path: ['cetinkaya', 'sivas'], transport: { label: 'Connecting train', modes: ['train'] },
      paragraphs: [
        'On the Sivas train, Fritz noticed that the lined knitted gloves someone had given him more than two years before were gone. They reached Sivas at nine that night and were told to expect the Ankara connection at two in the morning.[[p14-s26]][[p14-s27]][[p14-s30]]',
      ],
    },
    {
      id: 'sivas', kind: 'stop', at: 'sivas', title: 'Sivas', date: 'Jan 13–14, 1940', time: '1940-01-13T21:00',
      paragraphs: [
        'The thermometer outside the station read −28 °C. When they went to the station police for their passports, the officers were “extremely friendly” and invited them to stay in their warm office.[[p14-s32]][[p14-s33]][[p14-s34]]',
        'A 14-year-old boy from Erzincan was there too. He had lost his parents and three brothers in the earthquake; he alone had survived. On the tracks stood freight trains fitted out as {{erzincan-relief|makeshift hospitals}} for the injured from the earthquake zone.[[p14-s35]][[p14-s36]]',
        'The 2 a.m. connection never came. The police took them back to their old carriage, which was warm and full of sleepers. A policeman tapped seven waiting passengers on the shoulder to carry their luggage, and an officer cleared two benches for them. In the morning Fritz woke to find it standing alone on a siding, but the Ankara train hadn’t come yet.[[p14-s38]][[p14-s39]][[p14-s40]][[p14-s41]][[p14-s42]][[p14-s43]][[p14-s44]][[p14-s45]][[p14-s46]]',
      ],
      figure: {
        src: sivasPhoto, alt: 'An illuminated station building with a preserved steam locomotive out front',
        caption: 'Sivas station in 2012. Fritz and Strauss arrived here at 9 p.m. on January 13 and waited in the station for the 2 a.m. connection to Ankara.',
        creator: 'Quintucket', source: 'https://commons.wikimedia.org/wiki/File:Sivas_Gar.jpg',
        license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', modern: true,
      },
    },
    {
      id: 'sivas-to-ankara', kind: 'leg', title: 'Sivas → Ankara', date: 'Jan 14–15, 1940', time: '1940-01-14T14:00',
      path: ['sivas', 'ankara'], transport: { label: 'Train', modes: ['train'] },
      paragraphs: [
        'Their carriage was coupled to the Ankara train around ten in the morning, but they didn’t move until two in the afternoon. They reached Ankara at noon the next day.[[p14-s47]][[p14-s48]]',
      ],
    },
    {
      id: 'ankara', kind: 'stop', at: 'ankara', title: 'Ankara', date: 'Jan 15, 1940', time: '1940-01-15T12:00',
      paragraphs: [
        'The capital rose on hills in a broad valley. In the station restaurant they sat at white-clothed tables, ate their first warm meal in four days and shared a bottle of “excellent {{ankara-beer|Ankara beer}}.”[[p14-s48]][[p14-s49]][[p15-s01]][[p15-s02]]',
      ],
      figure: {
        src: ankaraPhoto, alt: 'Black-and-white photo of Ankara’s Art Deco station: a stone hall with tall columns between two rounded towers, taxis parked in front and a horse-drawn carriage in the foreground',
        caption: 'Ankara’s Art Deco station, opened in 1937, seen from 19 May Square in the 1940s. Fritz and Strauss ate their first hot meal in four days in its restaurant while waiting to continue west.',
        creator: 'Turkish Directorate General of Press and Information (DGPI) archive', source: 'https://commons.wikimedia.org/wiki/File:19_May_Square,_Ankara_Railway_Station,_1940s_(16664879068).jpg',
        license: 'No known restrictions', licenseUrl: 'https://www.flickr.com/commons/usage/',
      },
    },
    {
      id: 'ankara-to-eskisehir', kind: 'leg', title: 'Ankara → Eskişehir', date: 'Jan 15, 1940', time: '1940-01-15T14:00', timeApprox: true,
      path: ['ankara', 'eskisehir'], transport: { label: 'Train', modes: ['train'] },
      paragraphs: [
        'They continued west to Eskişehir. By eleven that night, Fritz was back on the train writing about their two-hour stop.[[p15-s03]][[p15-s04]]',
      ],
    },
    {
      id: 'eskisehir', kind: 'stop', at: 'eskisehir', title: 'Eskişehir', date: 'Jan 15, 1940', time: '1940-01-15T20:30', timeApprox: true,
      paragraphs: [
        'They went to a teahouse and stocked up on {{fruit|fruit}} for the last overnight stretch to Istanbul.[[p15-s04]][[p15-s05]]',
      ],
    },
    {
      id: 'eskisehir-to-haydarpasa', kind: 'leg', title: 'Eskişehir → Haydarpaşa', date: 'Jan 15–16, 1940', time: '1940-01-15T22:30', timeApprox: true,
      path: ['eskisehir', 'izmit-gulf', 'haydarpasa'], transport: { label: 'Overnight train', modes: ['train'] }, water: 'marmara',
      paragraphs: [
        'Strauss stretched out asleep on the bench opposite. Fritz planned to keep reading Wandlungen der Liebe because severe pain in his foot would keep him from sleeping—hoping he could finally recover in Istanbul—though exhaustion won for a few hours.[[p15-s06]][[p15-s07]][[p15-s08]][[p15-s12]]',
        'When he opened the window in the dark, mild air came in. Where he had grown used to seeing snowfields, waves from the Sea of Marmara broke against the railway embankment. At sunrise he could see green meadows, boats, and islands dotted with villages.[[p15-s14]][[p15-s15]][[p15-s16]]',
      ],
      figure: {
        src: climatsCover, alt: 'Plain buff paper book cover reading “André Maurois de l’Académie française, Climats,” with a small woodcut of a woman reading and the publishers Calmann-Lévy and the Macmillan Company, New York',
        caption: 'The cover of Climats, the French original of Wandlungen der Liebe, in a later edition published by Calmann-Lévy and the Macmillan Company of New York. Fritz read the novel in its German translation.',
        creator: 'Calmann-Lévy / The Macmillan Company (publishers); scan by the Internet Archive', source: 'https://archive.org/details/climats0000andr_w4b4',
        license: 'Rights status unknown', licenseUrl: 'https://archive.org/details/climats0000andr_w4b4',
      },
      context: {
        title: 'The book on the night train',
        paragraphs: [
          'Wandlungen der Liebe (“Transformations of Love”) is the German title of Climats, a novel about love and marriage by the French writer André Maurois. Bernard Grasset published it in Paris in 1928. A German translation followed in 1929 from R. Piper & Co. in Munich, and an English one, Whatever Gods May Be, the same year. Fritz names the book but not the printing he carried.[[p15-s07]]',
          'Maurois had been elected to the Académie française in 1938. He was born Émile Herzog, the son of a Jewish textile manufacturer. On a Turkish night train, a German Jew on his way to America was reading him in German. Within a year, after the fall of France, Maurois too left for the United States.',
        ],
      },
    },
    {
      id: 'haydarpasa', kind: 'stop', at: 'haydarpasa', title: 'Haydarpaşa Terminal', date: 'Jan 16, 1940', time: '1940-01-16T07:00', timeApprox: true, water: 'marmara',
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
        paragraphs: ['Fritz wrote up the Marmara arrival and its aftermath in Brooklyn, using notes and memory.[[p15-s09]][[p15-s10]]'],
      },
    },
  ],
} satisfies Chapter
