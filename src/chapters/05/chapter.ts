import type { Chapter } from '../../story/model'
import istanbulFishSellers from './istanbul-fish-sellers-schwarzenbach.webp'
import alexandroupolisStation from './alexandroupolis-station.jpg'
import corinthCanal from './corinth-canal.jpg'
import galataBridge from './galata-bridge.jpg'
import naplesVesuvius from './naples-vesuvius.jpg'
import piraeusHarbour from './piraeus-harbour.jpg'
import salonikaLane from './salonika-lane.jpg'
import simplonOrientMap from './simplon-orient-map.jpg'
import quoteStrip1 from './quote-1.webp'
import quoteStrip2 from './quote-2.webp'
import quoteStrip3 from './quote-3.webp'
import quoteStrip4 from './quote-4.webp'

export default {
  id: 5,
  title: 'The Race to Naples',
  date: 'Jan 16–24, 1940',
  quote: '“…the prelude to an unimaginable theater began.”[[p16-s03]]',
  quoteScan: {
    german: '…der Auftakt eines unvorstellbaren Theaters begann.',
    strips: [
      { src: quoteStrip1, width: 118, height: 56 },
      { src: quoteStrip2, width: 428, height: 42 },
      { src: quoteStrip3, width: 498, height: 42 },
      { src: quoteStrip4, width: 517, height: 42 },
    ],
  },
  dek: 'Fritz and Strauss reach Istanbul safely and arrange passage to Naples. Then their ship sails while they wait for permission to leave Turkey.',
  waypoints: {
    haydarpasa: { label: 'Haydarpaşa Terminal', coordinates: [29.0192, 40.9969] },
    galata: { label: 'Galata', coordinates: [28.9744, 41.0225] },
    istanbul: { label: 'Istanbul', coordinates: [28.9784, 41.0082], approximate: true },
    sirkeci: { label: 'Sirkeci station', coordinates: [28.9765, 41.0152] },
    pythion: { label: 'Pythion', coordinates: [26.6119, 41.3783] },
    alexandroupolis: { label: 'Alexandroupolis', coordinates: [25.8739, 40.8457] },
    xanthi: { label: 'Xanthi', coordinates: [24.8880, 41.1350] },
    drama: { label: 'Drama', coordinates: [24.1471, 41.1490] },
    serres: { label: 'Serres', coordinates: [23.5497, 41.0856] },
    salonika: { label: 'Salonika', coordinates: [22.9444, 40.6401] },
    platy: { label: 'Platy', coordinates: [22.5340, 40.6350], approximate: true },
    katerini: { label: 'Katerini', coordinates: [22.5030, 40.2710], approximate: true },
    litohoro: { label: 'Litochoro', coordinates: [22.5500, 40.0890], approximate: true },
    platamon: { label: 'Platamon', coordinates: [22.6000, 39.9950], approximate: true },
    tempi: { label: 'Tempi Valley', coordinates: [22.5260, 39.8730], approximate: true },
    larissa: { label: 'Larissa', coordinates: [22.4191, 39.6390] },
    paleofarsalos: { label: 'Paleofarsalos', coordinates: [22.2420, 39.2780], approximate: true },
    lianokladi: { label: 'Lianokladi', coordinates: [22.3650, 38.8990], approximate: true },
    bralos: { label: 'Bralos', coordinates: [22.4590, 38.7410], approximate: true },
    tithorea: { label: 'Tithorea', coordinates: [22.6720, 38.5700], approximate: true },
    thebes: { label: 'Thebes', coordinates: [23.3189, 38.3220] },
    oinoi: { label: 'Oinoi', coordinates: [23.5860, 38.3180], approximate: true },
    afidnes: { label: 'Afidnes', coordinates: [23.8260, 38.1430], approximate: true },
    'athens-rail': { label: 'Athens railway', coordinates: [23.7210, 37.9930], approximate: true },
    'piraeus-junction': { label: 'Piraeus rail junction', coordinates: [23.6527, 37.95603], approximate: true },
    'piraeus-rail-bend': { label: 'Piraeus rail bend', coordinates: [23.63742, 37.95312], approximate: true },
    'piraeus-yard': { label: 'Piraeus harbour tracks', coordinates: [23.63536, 37.95079], approximate: true },
    'agios-dionysios': { label: 'Agios Dionysios station', coordinates: [23.6358392, 37.9483109] },
    piraeus: { label: 'Piraeus', coordinates: [23.6372, 37.9475] },
    'saronic-gulf': { label: 'Saronic Gulf', coordinates: [23.5500, 37.8400], approximate: true },
    'corinth-approach': { label: 'Corinth Canal approach', coordinates: [23.0550, 37.8860], approximate: true },
    'corinth-east': { label: 'Corinth Canal east mouth', coordinates: [23.00945, 37.91653] },
    'corinth-canal': { label: 'Corinth Canal', coordinates: [22.98526, 37.93371] },
    'corinth-west': { label: 'Corinth Canal west mouth', coordinates: [22.95999, 37.95178] },
    'gulf-of-corinth': { label: 'Gulf of Corinth', coordinates: [22.4800, 38.1900], approximate: true },
    'rio-approach': { label: 'Rio Strait approach', coordinates: [21.9100, 38.3700], approximate: true },
    'rio-strait': { label: 'Rio Strait', coordinates: [21.7710, 38.3250], approximate: true },
    'gulf-of-patras': { label: 'Gulf of Patras', coordinates: [21.3500, 38.2650], approximate: true },
    'ionian-sea': { label: 'Ionian Sea', coordinates: [20.4400, 38.5800], approximate: true },
    'adriatic-sea': { label: 'Adriatic Sea', coordinates: [18.4000, 40.6500], approximate: true },
    'brindisi-approach': { label: 'Brindisi harbour approach', coordinates: [18.0100, 40.6600], approximate: true },
    'brindisi-entrance': { label: 'Brindisi harbour entrance', coordinates: [17.9945, 40.6550], approximate: true },
    'brindisi-channel': { label: 'Brindisi harbour channel', coordinates: [17.9885, 40.6530], approximate: true },
    brindisi: { label: 'Brindisi harbour', coordinates: [17.9600, 40.6500], approximate: true },
    'brindisi-station': { label: 'Brindisi station', coordinates: [17.9390, 40.6342] },
    foggia: { label: 'Foggia', coordinates: [15.5431, 41.4622] },
    naples: { label: 'Naples', coordinates: [14.2681, 40.8518] },
  },
  features: [
    { entry: 'conte-di-savoia', hook: 'Two lines on the ship’s passenger list: Strauss and Riesenfeld.' },
  ],
  steps: [
    {
      id: 'haydarpasa-to-galata', kind: 'leg', title: 'Haydarpaşa → Galata', date: 'Jan 16, 1940', time: '1940-01-16T08:00', timeApprox: true, detail: 'After 7 a.m.',
      path: ['haydarpasa', 'galata'], transport: { label: 'Ferry across the Bosphorus', modes: ['ferry'] },
      paragraphs: [
        'Fritz and Strauss crossed the Bosphorus on the {{bosphorus-ferry|ferry}}. “Over there, in the rain, lay Europe,” Fritz wrote. “We took leave of the continent that had granted us asylum for almost 3 years, and after 20 minutes reached Europe at Galata on the Golden Horn.”[[p15-s20]][[p15-s21]]',
      ],
      context: {
        title: 'Galata or Pera',
        paragraphs: ['“Galata” is a handwritten correction to the typescript’s “Pera.”[[p15-s21]]'],
      },
      figure: {
        src: galataBridge,
        alt: 'Crowds cross the Galata Bridge, with boats on the Golden Horn and the Galata Tower in the distance.',
        caption: 'Galata Bridge and the Golden Horn, photographed between 1909 and 1919. The ferry brought Fritz and Strauss to this side of the city two decades later.',
        creator: 'National Photo Company Collection, Library of Congress',
        source: 'https://commons.wikimedia.org/wiki/File:Galata_Bridge,_Constantinople_LCCN2016820955.jpg',
        license: 'Public domain',
        licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
      },
    },
    {
      id: 'istanbul', kind: 'stop', at: 'istanbul', title: 'Istanbul', date: 'Jan 16–17, 1940', time: '1940-01-16T09:00', timeApprox: true,
      paragraphs: [
        'Fritz hobbled beside Strauss into a cheap room and then a Turkish bath.[[p15-s23]][[p15-s24]] His foot looked bad—Strauss tried once more to open it without success—and every step hurt even in a wide rubber galosh worn over two thick Tabriz socks.[[p15-s27]][[p15-s28]][[p15-s29]]',
        'That evening they went up to Pera to call on Mr. Goldenberg, “a charming, refined gentleman,” who introduced them to his wife and daughter, helped them out with money and promised to do all he could.[[p15-s30]][[p15-s31]] It was Goldenberg’s sister who had recommended them to him, and Fritz never forgot it: “I cannot be grateful enough to Miss Goldenberg for her recommendation, for if her brother had not taken up our cause so energetically, we would probably still be sitting in Istanbul today.”[[p15-s32]]',
        'After a sleepless night of pain, Fritz went to the university clinic’s surgical department with a recommendation from Goldenberg’s daughter. A surgeon opened a deep abscess and sent him back with bandages and orders to stay in bed.[[p15-s34]][[p15-s35]][[p15-s36]] Fritz cancelled that evening’s dinner, so Goldenberg came to the hotel instead, with a plan already worked out: the Italian ship {{citta-di-bari|Città di Bari}} would sail for Naples in two days and arrive on the very day the Conte di Savoia left for New York. Goldenberg had already reserved their passage on the liner by telegram.[[p15-s33]][[p15-s37]][[p15-s38]][[p15-s39]][[p16-s20]] While Fritz rested, Strauss went to the police to register—and came back with a long face.[[p15-s37]][[p15-s40]]',
      ],
      figure: {
        src: istanbulFishSellers, alt: 'Fishmongers in aprons beside tubs heaped with large fish under a wooden arcade on a cobbled street',
        caption: 'Fish sellers on an Istanbul street, photographed in 1933–34: the city as it looked a few years before Fritz and Strauss arrived.',
        creator: 'Annemarie Schwarzenbach / Swiss National Library',
        source: 'https://commons.wikimedia.org/wiki/File:CH-NB_-_T%C3%BCrkei,_Istanbul-_Menschen_-_Annemarie_Schwarzenbach_-_SLA-Schwarzenbach-A-5-02-005.jpg',
        license: 'Public domain', licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
      },
      context: {
        title: 'Written later in Brooklyn',
        paragraphs: ['Fritz wrote this part on February 21, 1940, filling in his notes from memory after they had reached safety.[[p15-s09]][[p15-s10]]'],
      },
    },
    {
      id: 'istanbul-deadline', kind: 'stop', at: 'istanbul', title: 'The ship won’t wait', date: 'Jan 18–19, 1940', time: '1940-01-18T09:00', timeApprox: true,
      borderEvent: { kind: 'exit', title: 'Leaving Turkey', detail: 'Exit visas and an expulsion order', stamp: 'turkey-exit' },
      paragraphs: [
        'The police threatened court and penalties because Fritz and Strauss had missed the 24-hour registration deadline and had already been in Turkey more than 14 days.[[p16-s01]] The next morning Fritz shuffled to the station in one shoe and one galosh.[[p16-s03]] After hours of forms and lunch breaks, a judge adjourned their case to January 26. Through a travel agent sent by Goldenberg, Fritz protested that snowstorms and earthquakes were not their fault—and warned that further delays would cost them their chance to enter America and leave them stuck in Turkey for good.[[p16-s06]][[p16-s14]][[p16-s15]][[p16-s16]]',
        'That evening they told Goldenberg everything. He had already bought all their tickets, and he was confident that the appeal, a new hearing, the Italian visas and the money could all be managed in five hours the next day. Then they relaxed with the Goldenberg family “over a well-kept dinner in a pleasant circle.”[[p16-s19]][[p16-s20]][[p16-s21]][[p16-s24]]',
        'At 9 a.m. the next day they were back at the police, racing to get an appeal heard before the Città di Bari was due to sail at 2 p.m.[[p16-s18]][[p16-s20]][[p16-s25]][[p16-s26]] At 11 a.m. the judge arrived only for papers to be missing; at 11:30 a.m. the brief hearing ended with the agent reporting a sentence of 14 days in prison and {{lira-fine|a 25-lira fine}}.[[p16-s28]][[p16-s36]][[p16-s37]] Fritz and Strauss “just looked at each other uncomprehendingly, until I asked: What for?”[[p16-s38]] There was no answer, but after a while the agent added that the penalty was waived because it was their first offence.[[p16-s39]]',
        'The agent went to the harbour to try to hold the Città di Bari, but at 3 p.m. he came back saying the ship could wait no longer. It sailed without them.[[p17-s04]][[p17-s05]] A fingerprint mix-up with another Fritz whose father was also named Wilhelm cost more time until photos proved the other man was bald.[[p17-s06]][[p17-s07]] At 5:30 p.m. they finally had their exit visas—together with an expulsion order to leave Turkey that same day.[[p17-s08]]',
      ],
    },
    {
      id: 'istanbul-to-pythion', kind: 'leg', title: 'Istanbul → Pythion', date: 'Jan 19–20, 1940', time: '1940-01-19T22:30', detail: 'From about 10:30 p.m.',
      path: ['sirkeci', 'pythion'], transport: { label: 'Orient Express under police escort', modes: ['train'] },
      paragraphs: [
        'Fritz proposed racing to Athens by night train to catch the Città di Bari when it called at Piraeus two days later.[[p17-s09]][[p17-s11]] Under police guard they bought tickets and brought their luggage to the station, where the railway police held them for four hours—shoving them onto a bench when they protested—and refused to let Fritz phone Goldenberg. They did let them order food from the station restaurateur.[[p17-s12]][[p17-s13]][[p17-s14]][[p17-s15]][[p17-s16]]',
        'Around 10:30 p.m. they were escorted to the {{orient-express|Orient Express}} and placed in a compartment with a policeman. A German-speaking railway official heard Fritz out—they had no money left and had not been allowed to make the call that would settle the bill—and took their side: “It did us a lot of good to see the policeman get chewed out and have to allow us to put the suitcases in the corridor.”[[p17-s17]][[p17-s18]][[p17-s19]][[p17-s20]] As they pulled out, Fritz wrote, “a large colorful poster laughed down at us with the inscription: Istanbul welcomes you!” But “we had a different idea of welcome and were glad to get away from this hospitable city.”[[p17-s21]][[p17-s22]] The escort left in the morning, one station before they reached Pythion in Greece.[[p17-s23]]',
      ],
      figure: {
        src: simplonOrientMap,
        alt: 'A railway brochure map showing the Simplon-Orient and Taurus Express routes across Europe and western Asia.',
        caption: 'A Simplon-Orient and Taurus Express brochure map from around 1930. Fritz and Strauss were taking the westbound express only as far as the junction for Greece.',
        creator: 'J. Barreau & Cie., printer',
        source: 'https://commons.wikimedia.org/wiki/File:Simplon-orient-taurus-express-map-1930.jpg',
        license: 'Public domain',
        licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
      },
    },
    {
      id: 'pythion', kind: 'stop', at: 'pythion', title: 'Pythion', date: 'Jan 20, 1940', time: '1940-01-20T08:00', timeApprox: true,
      borderEvent: { kind: 'crossing', title: 'Turkey → Greece', detail: 'First documented stop in Greece', stamp: 'greece-entry' },
      paragraphs: [
        'The Orient Express ran late, and the Athens train left without them. With the next connection not due for 24 hours, Fritz thought they had missed the Città di Bari a second time and lost their chance to catch the New York liner.[[p17-s24]][[p17-s25]]',
        'Customs made them pay to seal and check their large trunks and stove. They spent the night in the waiting room.[[p17-s26]][[p17-s27]]',
      ],
    },
    {
      id: 'pythion-to-salonika', kind: 'leg', title: 'Pythion → Alexandroupolis → Salonika', date: 'Jan 21, 1940', time: '1940-01-21T08:00', timeApprox: true,
      path: ['pythion', 'alexandroupolis', 'xanthi', 'drama', 'serres', 'salonika'],
      transport: { label: 'Diesel railcar, then express train', modes: ['train', 'train'] },
      paragraphs: [
        'A diesel railcar took them through Thrace along the floodplain of a wide river, most likely the Evros. Fritz saw cranes and other birds in the flooded fields.[[p17-s27]]',
        'This time they made the connection. At Alexandroupolis they got two window seats in a cushioned express compartment.[[p17-s28]][[p17-s29]] Through Macedonia, green hills and small trees framed the snow-covered peaks. There was no tobacco to be seen and no sign of the famous sunshine.[[p17-s30]][[p17-s31]][[p17-s32]]',
      ],
      figure: {
        src: alexandroupolisStation,
        alt: 'A small station building beside several railway tracks at Dedeağaç.',
        caption: 'An 1893 postcard of a station at Dedeağaç, now Alexandroupolis. Fritz and Strauss changed trains in the city in 1940, long after the Ottoman-era scene shown here.',
        creator: 'Unknown photographer, possibly Paul Zepdji',
        source: 'https://commons.wikimedia.org/wiki/File:Military_train_station_of_Dedeagats_1893.jpg',
        license: 'Public domain',
        licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
      },
    },
    {
      id: 'salonika-to-piraeus', kind: 'leg', title: 'Salonika → Thebes → Piraeus', date: 'Jan 21–22, 1940', time: '1940-01-21T23:00', timeApprox: true,
      path: [
        'salonika', 'platy', 'katerini', 'litohoro', 'platamon', 'tempi', 'larissa',
        'paleofarsalos', 'lianokladi', 'bralos', 'tithorea', 'thebes', 'oinoi', 'afidnes', 'athens-rail',
        'piraeus-junction', 'piraeus-rail-bend', 'piraeus-yard', 'agios-dionysios',
      ],
      transport: { label: 'Overnight train', modes: ['train'] },
      paragraphs: [
        'At 10 p.m. in Salonika, now Thessaloniki, the compartment filled up. They spent a cramped night in their seats.[[p17-s33]] Past Thebes the next morning, they looked down towards Athens, with Piraeus and the “truly blue Mediterranean” behind it. [[p17-s35]] They rode straight on to Piraeus to ask about the next ship. The Conte di Savoia would sail from Naples in two days.[[p17-s36]][[p20-s13]]',
        'Here, at the bottom of page 17, the letter breaks off mid-sentence: “At half past 11 we arrived and…”[[p17-s37]]',
        'The next two pages, 18 and 19, did not survive with the rest of the letter.',
      ],
      context: {
        title: 'Arriving at Piraeus',
        paragraphs: ['Fritz names Piraeus, not the station. The map reconstructs the arrival at Agios Dionysios, the historical terminus for trains from Salonika.'],
      },
      figure: {
        src: salonikaLane,
        alt: 'A cobbled lane in Salonika runs downhill between houses towards the sea.',
        caption: 'A lane in Salonika in June 1937, leading down toward the sea, three years before Fritz’s train passed through the city. Image resized.',
        creator: 'Willy Pragher, Landesarchiv Baden-Württemberg, W 134 Nr. 012715',
        source: 'https://commons.wikimedia.org/wiki/File:Saloniki-_Gasse_nach_unten,_Hintergrund_Meer_-_LABW_-_Staatsarchiv_Freiburg_W_134_Nr._012715.jpg',
        license: 'CC BY 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
      },
    },
    {
      id: 'piraeus', kind: 'stop', at: 'piraeus', title: 'Piraeus', date: 'Jan 22, 1940, around noon', time: '1940-01-22T11:30',
      borderEvent: { kind: 'exit', title: 'Leaving Greece', detail: 'Fritz handled the formalities', stamp: 'greece-exit' },
      paragraphs: [
        'When the letter resumes, Fritz and Strauss have learned that a ship for Brindisi is due to leave at noon.[[p20-s01]] Because it belonged to the same shipping line as the Città di Bari, Strauss exchanged their tickets at the harbour while Fritz handled the formalities.[[p20-s02]][[p20-s03]] Out of {{drachma|Greek money}}, Fritz paid the porters and the {{motorboat-and-tug|motorboat}} in {{dollars|dollars}}.[[p20-s04]] “Half dead, we reached the ship at the last second,” he wrote, and a helpful steward showed them to their cabin.[[p20-s05]] She was the {{egitto|Egitto}}, a sister ship of the one they had missed.[[p20-s07]]',
      ],
      figure: {
        src: piraeusHarbour,
        alt: 'The low waterfront of Piraeus seen across open water in a hand-coloured slide.',
        caption: 'Piraeus seen from the water in 1937. Fritz and Strauss took a motorboat out to their ship in this harbour three years later. Digitized slide, rendered as a resized JPEG.',
        creator: 'Leo Wehrli, colour by Margrit Wehrli-Frey, ETH-Bibliothek Zürich, Dia 247-10912',
        source: 'https://commons.wikimedia.org/wiki/File:ETH-BIB-Pir%C3%A4us_vom_Meer-Dia_247-10912.tif',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
      },
    },
    {
      id: 'piraeus-to-brindisi', kind: 'leg', title: 'Piraeus → Corinth Canal → Brindisi', date: 'Jan 22–23, 1940', time: '1940-01-22T12:00',
      borderEvent: { kind: 'crossing', title: 'Greece → Italy', detail: 'Passport and baggage checks at Brindisi', stamp: 'italy-entry' },
      path: [
        'piraeus', 'saronic-gulf', 'corinth-approach', 'corinth-east', 'corinth-canal', 'corinth-west',
        'gulf-of-corinth', 'rio-approach', 'rio-strait', 'gulf-of-patras', 'ionian-sea', 'adriatic-sea',
        'brindisi-approach', 'brindisi-entrance', 'brindisi-channel', 'brindisi',
      ],
      transport: { label: 'Motor ship Egitto', modes: ['steamer'] },
      paragraphs: [
        'Famished, they ordered {{coffee|coffee}} and {{rolls|rolls}} aboard the {{egitto|Egitto}}.[[p20-s08]] By late afternoon a small {{motorboat-and-tug|tug}} was pulling the Egitto through the narrow Corinth Canal, which Fritz called “a marvel of engineering.”[[p20-s10]] Beyond the canal they reached open sea. The ship was due in Brindisi at noon the next day, with a 1 p.m. train to Naples. There was still hope of catching the Conte di Savoia on the 24th.[[p20-s11]][[p20-s12]][[p20-s13]]',
      ],
      figure: {
        src: corinthCanal,
        alt: 'A ship’s deck and rigging in front of the steep rock walls of the Corinth Canal.',
        caption: 'The Corinth Canal from the east in 1935. The archive identifies the ship as the Rodi, a sister ship of the Egitto. Digitized slide, rendered as a resized JPEG.',
        creator: 'Leo Wehrli, colour by Margrit Wehrli-Frey, ETH-Bibliothek Zürich, Dia 247-08907',
        source: 'https://commons.wikimedia.org/wiki/File:ETH-BIB-Kanal_von_Korinth,_von_Osten,_mit_Schiff_%22Rodi%22-Dia_247-08907.tif',
        license: 'CC BY-SA 4.0',
        licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
      },
      context: {
        title: 'Fritz’s estimate',
        paragraphs: ['Fritz estimated the canal at about 3 km; it is about 6.4 km long.[[p20-s10]]'],
      },
    },
    {
      id: 'brindisi', kind: 'stop', at: 'brindisi', title: 'Brindisi', date: 'Jan 23, 1940', time: '1940-01-23T11:00',
      paragraphs: [
        'The Egitto docked an hour early, but passport and baggage checks left just ten minutes to catch the 1 p.m. train.[[p20-s12]][[p20-s14]] Strauss got aboard with the small luggage while Fritz tried to check the two trunks. The clerk was at breakfast and the train left without him.[[p20-s15]][[p20-s16]] “So there I sat alone in Brindisi.”[[p20-s17]]',
      ],
    },
    {
      id: 'brindisi-to-naples', kind: 'leg', title: 'Brindisi → Foggia → Naples', date: 'Jan 23–24, 1940', time: '1940-01-23T15:00',
      path: ['brindisi-station', 'foggia', 'naples'], transport: { label: 'Afternoon train, then overnight train', modes: ['train', 'train'] },
      paragraphs: [
        'Fritz took the 3 p.m. train to Foggia, hoping a 6 p.m. connection would put him in Naples before Strauss, who was taking the southern route. But the train reached Foggia hours late, and the connection was gone.[[p20-s17]][[p20-s18]]',
        'There was still a train after midnight. Fritz arrived in Naples at 6:30 a.m. and found Strauss already waiting.[[p20-s19]]',
      ],
      context: {
        title: 'Two routes to Naples',
        paragraphs: ['The map traces Fritz’s approximate route via Foggia. The letter only calls Strauss’s journey “the southern route” and does not name any stops along it.[[p20-s17]]', 'Fritz expected to reach Foggia shortly after 5. He gives the actual arrival as around 1, but the hour is partly illegible in the scan.[[p20-s18]]'],
      },
    },
    {
      id: 'naples', kind: 'stop', at: 'naples', title: 'Naples', date: 'Jan 24, 1940, morning', time: '1940-01-24T06:30',
      paragraphs: [
        'Together again, they walked through the streets of Naples.[[p20-s19]][[p20-s20]] At the main post office Fritz tried to telephone Berlin. He had been looking forward to the call the whole trip, and was very disappointed when the official told him Germany was not accepting calls from abroad.[[p20-s21]][[p20-s22]]',
        'At nine they went to the shipping company in time to see the {{conte-di-savoia|Conte di Savoia}} come in—the New York liner they had feared losing since Istanbul.[[p20-s23]]',
      ],
      figure: {
        src: naplesVesuvius,
        alt: 'An ornate monument on the Naples waterfront with Mount Vesuvius in the distance.',
        caption: 'Naples and Vesuvius in 1938. Fritz reached the city early on the morning he was due to sail for New York.',
        creator: 'Willem van de Poll, Nationaal Archief, 191-1365',
        source: 'https://commons.wikimedia.org/wiki/File:Monument_in_Napels_met_zicht_op_de_Vesuvius,_Bestanddeelnr_191-1365.jpg',
        license: 'CC0 1.0',
        licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
      },
    },
  ],
} satisfies Chapter
