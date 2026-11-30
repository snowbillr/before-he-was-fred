import type { Chapter } from '../../story/model'
import ankaraPhoto from './ankara-station.jpg'
import cetinkayaPhoto from './cetinkaya.jpg'
import cobandedePhoto from './cobandede-bridge.jpg'
import hasankalePhoto from './hasankale-castle.jpg'
import haydarpasaPhoto from './haydarpasa-station.jpg'
import sivasPhoto from './sivas-station.jpg'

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
    erzincan: { label: 'Erzincan', coordinates: [39.5000, 39.7500] },
    cetinkaya: { label: 'Çetinkaya', coordinates: [37.6167, 39.2500] },
    sivas: { label: 'Sivas', coordinates: [37.0179, 39.7477] },
    ankara: { label: 'Ankara', coordinates: [32.8597, 39.9334] },
    eskisehir: { label: 'Eskişehir', coordinates: [30.5206, 39.7767] },
    'izmit-gulf': { label: 'Gulf of İzmit rail corridor', coordinates: [29.8000, 40.7650], approximate: true },
    haydarpasa: { label: 'Haydarpaşa Terminal', coordinates: [29.0192, 40.9969] },
  },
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
        'The headwind cut through blankets and clothes. At a teahouse Fritz found warmth, tea and dry flatbread, but the warmth made their vermin “extremely lively” again.[[p10-s46]][[p11-s02]][[p11-s03]][[p11-s04]]',
        'They lost sight of the caravan. The last 16 km felt like 60. They reached Hasankale around six that evening, after eleven and a half hours of actual travel from Delal.[[p11-s05]][[p11-s06]][[p11-s09]]',
      ],
      figure: {
        src: cobandedePhoto, alt: 'A many-arched stone bridge spans the Aras beneath a rocky hillside',
        caption: 'Çobandede Bridge over the Aras near Köprüköy, photographed in 2013. It stands in the corridor between Horasan and Hasankale, but the letter does not say the sleds crossed it.',
        creator: 'Mehmet Yıldırım', source: 'https://commons.wikimedia.org/wiki/File:Çobandede_Köprüsü.jpg',
        license: 'CC0 1.0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/', modern: true,
      },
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
    },
    {
      id: 'hasankale-to-erzurum', kind: 'leg', title: 'Hasankale → Erzurum', date: 'Jan 8, 1940', detail: 'about 35 km',
      path: ['hasankale', 'erzurum'], transport: { label: 'Horse sled', modes: ['sled'] }, atmosphere: 'frost',
      paragraphs: [
        'The police wanted them to wait for a train, although they had already paid for the sled ride. After a long argument an official came along with their passports.[[p11-s17]][[p11-s18]][[p11-s19]][[p11-s20]]',
        'Fritz rode with five men. One kept asking the same question in what sounded like French, then decided Fritz could not speak French either. At times the road had been shoveled out between three-meter walls of snow.[[p11-s21]][[p11-s22]][[p11-s23]][[p11-s25]]',
      ],
    },
    {
      id: 'erzurum', kind: 'stop', at: 'erzurum', title: 'Erzurum', date: 'Jan 8–11, 1940',
      paragraphs: [
        'The “Palast Hotel” gave them an expensive, cold room. A German-speaking officer phoned the station and heard that a train would leave that evening.[[p11-s27]][[p11-s32]][[p11-s33]] That night a French-speaking policeman questioned them for over an hour and asked what they had done in Japan.[[p12-s01]][[p12-s02]][[p12-s05]][[p12-s06]]',
        'Heavy snow canceled the train. Fritz had sent a telegram from Bazargan before the border crossing.[[p04-s22]] Now he wired his parents again, thinking they might have heard about the earthquake. He hoped the message would reach them quickly and reassure them.[[p12-s08]][[p12-s10]][[p12-s11]] He also tried to sell his mountain boots, turning down the top offer of five lira.[[p12-s12]][[p12-s13]]',
        'Guests asked for dental treatment. Strauss brought out a few impression trays to show how little equipment they had. A guest bought four for 4.50 lira, and Fritz joked that he might bring them home as cookie molds.[[p12-s32]][[p12-s35]][[p12-s36]][[p12-s37]] The painful sore on Fritz’s right heel turned into an abscess, which Strauss lanced with a pocketknife sterilized over a match.[[p13-s02]][[p13-s03]]',
      ],
      context: {
        title: 'Dental tools, not cookie molds',
        paragraphs: ['An impression tray holds the soft material that takes the shape of a patient’s teeth and gums. The sale paid for a proper meal and cocoa while they waited for the railway to reopen.[[p13-s14]]'],
      },
    },
    {
      id: 'erzurum-to-landslide', kind: 'leg', title: 'Erzurum → Landslide', date: 'Jan 11–12, 1940', detail: '30 hours in third class',
      path: ['erzurum', 'landslide'], transport: { label: 'Third-class train', modes: ['train'] }, atmosphere: 'frost',
      paragraphs: [
        'The train pulled out at nine. It stuck in snow after 20 km and again barely 10 km later. At a small station they went to sleep without food or water.[[p13-s24]][[p13-s27]][[p13-s29]][[p13-s30]][[p13-s32]][[p13-s33]] At dawn Fritz found bread, hard sausages that seemed to be made of felt, and a hot red drink that tasted of cinnamon.[[p13-s35]][[p13-s36]]',
        'At 1:15 p.m. on Jan 12, Fritz wrote that they had spent 30 hours on the train and were still stopped at a landslide a little over 150 km from Erzurum. About 30 workers were blasting rock from a buried stretch of track some 50 m long.[[p12-s18]][[p12-s19]][[p12-s21]][[p12-s23]][[p12-s24]]',
      ],
      context: {
        title: 'An unnamed landslide',
        paragraphs: ['The map places the break roughly 50 km east of Erzincan along the railway, using the distance Fritz gives for the next train ride. He does not name the site.[[p14-s11]]'],
      },
    },
    {
      id: 'landslide-to-erzincan', kind: 'leg', title: 'Landslide → Erzincan', date: 'About Jan 12, 1940',
      path: ['landslide', 'erzincan'], transport: { label: 'On foot, then by train', modes: ['foot', 'train'] },
      paragraphs: [
        'A second train came out of the tunnel beyond the slide. They dragged five smaller bags 200 m through the frost. An officer they had played 66 with lent them two soldiers to carry the heavy trunks.[[p14-s05]][[p14-s06]][[p14-s08]]',
        'The remaining 50 km to Erzincan took four hours.[[p14-s11]]',
      ],
    },
    {
      id: 'erzincan', kind: 'stop', at: 'erzincan', title: 'Erzincan', date: 'About Jan 12, 1940',
      paragraphs: [
        'During a four-hour stop they walked through a city Fritz described as completely destroyed. He reported more than 13,000 dead out of 18,000 inhabitants. The bitter cold hampered the clearing of rubble, and the wounded waited in tents that did not keep it out.[[p14-s12]][[p14-s13]][[p14-s14]][[p14-s15]][[p14-s16]]',
        '“It couldn’t look any worse on a battlefield,” he wrote.[[p14-s18]]',
      ],
      context: {
        title: 'The earthquake of Dec 27, 1939',
        paragraphs: [
          'The magnitude 7.8 earthquake killed about 33,000 people across the region. Fritz’s figure is his report for the city itself, not a verified count.',
          'Fritz resumed the account of the transfer and the ruins under a Jan 15 heading. The travel sequence places the visit around the evening of Jan 12; Jan 15 is likely when he picked up the letter again.[[p14-s04]][[p14-s48]]',
        ],
      },
    },
    {
      id: 'erzincan-to-cetinkaya', kind: 'leg', title: 'Erzincan → Çetinkaya', date: 'Jan 12–13, 1940',
      path: ['erzincan', 'cetinkaya'], transport: { label: 'Overnight train', modes: ['train'] },
      paragraphs: [
        'Fritz tried to sleep in the luggage net. At four he climbed down, the pattern of the net pressed into his back, and joined the officers for poker and 66 until sunrise.[[p14-s19]][[p14-s20]][[p14-s21]][[p14-s22]]',
      ],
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
        'It was −28 °C outside. The station police invited them to stay in their warm office. There they met a 14-year-old boy from Erzincan who had lost his parents and three brothers. On the tracks stood freight cars fitted out as makeshift hospital wards.[[p14-s32]][[p14-s33]][[p14-s34]][[p14-s35]][[p14-s36]]',
        'When the connection failed to arrive, the police found them room to sleep in their old carriage. In the morning Fritz woke to find it standing alone on a siding, but the Ankara train hadn’t come yet.[[p14-s38]][[p14-s39]][[p14-s42]][[p14-s43]][[p14-s44]][[p14-s45]][[p14-s46]]',
      ],
      figure: {
        src: sivasPhoto, alt: 'An illuminated station building with a preserved steam locomotive out front',
        caption: 'Sivas station in 2012. The locomotive on display is not one of the relief trains Fritz describes.',
        creator: 'Quintucket', source: 'https://commons.wikimedia.org/wiki/File:Sivas_Gar.jpg',
        license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', modern: true,
      },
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
    },
    {
      id: 'eskisehir-to-haydarpasa', kind: 'leg', title: 'Eskişehir → Haydarpaşa', date: 'Jan 15–16, 1940',
      path: ['eskisehir', 'izmit-gulf', 'haydarpasa'], transport: { label: 'Overnight train', modes: ['train'] }, water: 'marmara',
      paragraphs: [
        'Strauss stretched out on the bench opposite. Fritz planned to read Wandlungen der Liebe because his heel hurt too much to sleep, but exhaustion won for a few hours.[[p15-s06]][[p15-s07]][[p15-s12]]',
        'When he opened the window in the dark, mild air came in. Where he had grown used to seeing snowfields, waves from the Sea of Marmara broke against the railway embankment. At sunrise he could see green meadows, boats, and islands off the shore.[[p15-s14]][[p15-s15]][[p15-s16]]',
      ],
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
