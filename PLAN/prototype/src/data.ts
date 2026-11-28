export type LonLat = [number, number]
export type Media = { src: string; caption: string; credit: string; modern?: boolean }
type Base = {
  id: string; title: string; date: string; text: string[]; quote: string
  media?: Media[]; context?: { title: string; body: string }; frost?: boolean
}
export type Stop = Base & { kind: 'stop'; coord: LonLat; approx?: boolean }
export type Leg = Base & { kind: 'leg'; mode: string; path: LonLat[] }
export type Step = Stop | Leg

const fp = (file: string, w = 900) =>
  `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=${w}`

export const P = {
  kizildize: [43.83, 39.63] as LonLat,
  taslicay: [43.3556, 39.6328] as LonLat,
  karakose: [43.0503, 39.7194] as LonLat,
  eleskirt: [42.6739, 39.7944] as LonLat,
  turkali: [42.45, 39.83] as LonLat,
  pass: [42.43, 39.86] as LonLat,
  tahir: [42.438, 39.864] as LonLat,
  delal: [42.25, 39.85] as LonLat,
}

export const journey: { name: string; c: LonLat }[] = [
  { name: 'Tehran', c: [51.389, 35.6892] }, { name: 'Qazvin', c: [49.9981, 36.2688] },
  { name: 'Zanjan', c: [48.4963, 36.6736] }, { name: 'Mianeh', c: [47.7121, 37.4173] },
  { name: 'Tabriz', c: [46.2738, 38.0962] }, { name: 'Khoy', c: [44.9521, 38.5524] },
  { name: 'Maku', c: [44.4533, 39.2931] }, { name: 'Bazargan', c: [44.3855, 39.3891] },
  { name: 'Doğubayazıt', c: [44.0839, 39.5461] }, { name: 'Kızıldize', c: P.kizildize },
  { name: 'Taşlıçay', c: P.taslicay }, { name: 'Karaköse', c: P.karakose },
  { name: 'Eleşkirt', c: P.eleskirt }, { name: 'Türkali', c: P.turkali }, { name: 'Delal', c: P.delal },
  { name: 'Horasan', c: [42.1733, 40.045] }, { name: 'Hasankale', c: [41.6708, 39.9806] },
  { name: 'Erzurum', c: [41.2679, 39.9043] }, { name: 'Erzincan', c: [39.5, 39.75] },
  { name: 'Çetinkaya', c: [37.6167, 39.25] }, { name: 'Sivas', c: [37.0179, 39.7477] },
  { name: 'Ankara', c: [32.8597, 39.9334] }, { name: 'Eskişehir', c: [30.5206, 39.7767] },
  { name: 'Istanbul', c: [29.0192, 40.9969] }, { name: 'Pythion', c: [26.6119, 41.3783] },
  { name: 'Salonika', c: [22.9444, 40.6401] }, { name: 'Piraeus', c: [23.6372, 37.9475] },
  { name: 'Corinth', c: [22.9886, 37.9264] }, { name: 'Brindisi', c: [17.9419, 40.6327] },
  { name: 'Naples', c: [14.2681, 40.8518] }, { name: 'Gibraltar', c: [-5.3536, 36.1408] },
  { name: 'New York', c: [-73.9442, 40.6782] },
]

export const chapter = {
  n: 3,
  title: 'The Tahir Pass Blizzard',
  dates: 'Dec 23, 1939 – Jan 6, 1940',
  dek: 'A night stranded at −35°, a broken axle, New Year’s Eve with only tea, a failed sled crossing in a blizzard, and five days trapped in a hut below the pass.',
  next: 'Through Earthquake Ruins',
  hero: {
    src: fp('Paul_von_Franken_-_Ishak-Pascha-Palast_mit_dem_Berg_Ararat_(1854).jpg', 1600),
    caption: 'Ishak Pasha Palace above Bayazit, with Ararat behind. Paul von Franken, 1854.',
    credit: 'Paul Franken · Wikimedia Commons · Public domain',
  },
}

export const steps: Step[] = [
  {
    kind: 'stop', id: 'kizildize', title: 'Kızıldize', date: 'Dec 23–24, 1939', coord: P.kizildize, approx: true,
    quote: 'p05-s04',
    text: [
      '“Unwashed, frozen, and hungry” in a dark, bitterly cold inn, they waited because the chauffeurs saw no way through the snow {p05-s04}. They played the card game 66 “to hundred-thousand” and then started over {p05-s09}.',
      'Hunger drove them to eat unappetizing chunks of meat with “even more unappetizing egg” over them, which they “pounced on like wolves” {p05-s12}. Their chauffeur had to go back to Gürbulak about the confiscated tires, so they were moved to another truck {p05-s14}.',
    ],
    context: { title: 'Sechsundsechzig (66)', body: 'A fast two-player trick-taking game played with a 24-card pack. The first to collect 66 card points wins the hand. Fritz and Strauss played it in every inn from Kızıldize to the Atlantic.' },
  },
  {
    kind: 'leg', id: 'kizildize-taslicay', title: 'Kızıldize → Taşlıçay', date: 'Dec 24–25, 1939 · overnight',
    mode: 'Ford truck, no side windows', path: [P.kizildize, P.taslicay], frost: true, quote: 'p05-s16',
    text: [
      'The replacement was a Ford with no side windows, “only sketchily covered with a tarpaulin”. A Chevrolet followed with Strauss’s large luggage {p05-s16}.',
      'Only two snowed-over ruts marked the road. After 20 km the Ford stuck, and from then on the men shoveled and pushed again and again, sinking above the knee. Fritz’s nose froze shut, and he “would have gladly given a kingdom for a warm bed” {p05-s41}. Then the Chevrolet ran out of gasoline {p06-s03}.',
      'Half asleep, Fritz felt the Ford rolling backward. Dogs barked at a lonely house 30 m from the road, where a stranger gave them the better of his two beds {p06-s06}.',
    ],
    media: [
      { src: fp("'31_Ford_Model_AA_(Auto_classique_Laval_'11).JPG"), caption: 'A 1931 Ford Model AA, the light truck that carried goods and passengers across 1930s Anatolia.', credit: 'Wikimedia Commons · Public domain', modern: true },
      { src: fp('1934._Chevrolet_truck_used_on_surveys_of_southern_Oregon_plots._Portland,_OR._(34358712024).jpg'), caption: 'A 1934 Chevrolet truck in service, the same generation as Fritz’s Chevrolet.', credit: 'US Forest Service · Public domain' },
    ],
  },
  {
    kind: 'stop', id: 'taslicay', title: 'Taşlıçay', date: 'Dec 25–27, 1939', coord: P.taslicay, quote: 'p06-s32',
    text: [
      'They woke to a brilliant sunny winter day. In the village elder’s house they talked with their hands over tea. In the inn they learned that the night had brought “35 degrees of cold” and that they had to wait for gasoline from Karaköse, 35 km away {p06-s32}.',
      'Fritz learned the Turkish numbers, drew up a word list, and began this very letter. He told his father to trace the Euphrates north from Baghdad on the map to find the place {p06-s37}.',
      'Looking back, Fritz realized the delay may have saved their lives: without it they would have arrived “right into the middle of the earthquake” {p07-s04}.',
    ],
    media: [
      { src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b0/Vakit_1939_birincikanun_28.pdf/page1-1280px-Vakit_1939_birincikanun_28.pdf.jpg', caption: 'Istanbul’s Vakit, Dec 28, 1939: “Erzincan has become a ruin.”', credit: 'Vakit · Wikimedia Commons · Public domain' },
    ],
    context: { title: 'Meanwhile, 300 km west', body: 'At about 2 AM on Dec 27, the morning they left Taşlıçay, the Erzincan earthquake (M7.8) destroyed the city they would pass through two weeks later.' },
  },
  {
    kind: 'leg', id: 'taslicay-karakose', title: 'Taşlıçay → Karaköse', date: 'Dec 27, 1939',
    mode: 'Ford truck, then horse sled', path: [P.taslicay, P.karakose], quote: 'p07-s11',
    text: [
      'The gasoline came, but in the haze the Ford drove into the Chevrolet’s ruts and broke an axle straining to get free {p07-s11}. They rented a sled in the village. Fritz’s feet froze in his mountain boots, and Strauss had his invaluable ski cap but two left gloves {p07-s16}.',
      'A few kilometers on, they found the Chevrolet overturned off the road with Strauss’s suitcases scattered in the snow {p07-s22}. They reached Karaköse at dark.',
    ],
    media: [
      { src: fp('Frozen_Çıldır_Lake.jpg'), caption: 'Horse sleighs on frozen Çıldır Lake, northeastern Turkey.', credit: 'Wikimedia Commons · CC BY-SA 4.0', modern: true },
    ],
  },
  {
    kind: 'stop', id: 'karakose', title: 'Karaköse', date: 'Dec 27–31, 1939', coord: P.karakose, quote: 'p07-s43',
    text: [
      'The road was “closed for cars for an indefinite time”. Days passed with inquiries at the bus office, cards and backgammon, and writing. The Persian-speaking hotel keepers were their only interpreters {p07-s43}.',
      'The only way out was a 185 km sled ride to Erzurum. They made the chauffeur pay half of it, 9 Lira, because they had already paid through to Trabzon {p08-s03}.',
    ],
    media: [
      { src: fp('Backgammon_and_Dominos_numbers_in_Ottoman_Turkish,_1907.jpg'), caption: 'How to call the dice in Ottoman Turkish, from a 1907 phrasebook.', credit: 'Wikimedia Commons · Public domain' },
    ],
    context: { title: 'Three names', body: 'Officially Karakilise until 1946, called Karaköse locally (Fritz writes “Karagossa”), and today Ağrı, after Mount Ararat.' },
  },
  {
    kind: 'leg', id: 'karakose-eleskirt', title: 'Karaköse → Eleşkirt', date: 'Dec 31, 1939 · 35 km',
    mode: 'horse sled', path: [P.karakose, P.eleskirt], quote: 'p08-s04',
    text: [
      'The horses “did not look particularly trustworthy”. The driver stopped for a chat with everyone they met and then ran behind, so the passengers walked much of the way {p08-s04}.',
    ],
    media: [
      { src: fp('Kösedağ,_Eleşkirt.JPG'), caption: 'Kösedağ, a mountain in the Eleşkirt district, in late May. At the end of December the sleds crossed this country under snow.', credit: 'Wikimedia Commons · Public domain', modern: true },
    ],
  },
  {
    kind: 'stop', id: 'eleskirt', title: 'Eleşkirt', date: 'New Year’s Eve, 1939', coord: P.eleskirt, quote: 'p08-s19',
    text: [
      'After 35 km they ate roast mutton legs, “the only edible thing”, and spent New Year’s Eve drinking tea. Fritz thought of family in Shanghai and toasted Aunt Lottchen with tea {p08-s16}.',
      'At 5 AM a faint “Prosit Neujahr, Fritz” woke him {p08-s19}. Strauss had barely slept because water dripped onto his bed all night {p08-s20}.',
    ],
    media: [
      { src: fp('Zedka.jpg'), caption: 'Eleşkirt, the former village of Zedikan.', credit: 'Wikimedia Commons · CC0', modern: true },
    ],
  },
  {
    kind: 'leg', id: 'failed-crossing', title: 'Eleşkirt → Türkali → the pass', date: 'Jan 1, 1940 · turned back',
    mode: 'three horse sleds, on foot', path: [P.eleskirt, P.turkali, P.pass], frost: true, quote: 'p08-s38',
    text: [
      'Three sleds set out in drizzling rain, joined by a young Turk with his wife and four children. At Türkali’s gendarmerie the driver telephoned Tahir, 18 km ahead, and was told the road was free {p08-s28}.',
      'Within a few hundred meters the track vanished. The men walked ahead into a storm of ice crystals. Near the ridge the wind knocked Fritz flat, and visibility fell below 5 m {p08-s38}.',
      'Strauss disappeared for over an hour. He came back having sunk “up to his neck”, lost a rubber shoe, and crawled back on his belly {p08-s51}. Leading the horses back past the sleds, one fell and rolled 3 m down the slope {p08-s53}. The father of the family fired a revolver twice into the air, and “the bang died in the storm” {p09-s02}.',
      'After more than two hours they turned back and left two luggage sleds on the mountain {p09-s05}.',
    ],
  },
  {
    kind: 'stop', id: 'turkali', title: 'Türkali', date: 'Jan 1–6, 1940 · stranded', coord: P.turkali, approx: true, quote: 'p06-s16',
    text: [
      'The gendarmes scraped off their ice crusts and gave them coffee, tea and bread {p09-s11}. Then came three nights in “a dark hole” of stones and mud, lit only by a 20 cm skylight drifted over with snow {p06-s17}.',
      'There were no cigarettes and no tea, they drank melted snow from a shared tin mug, and they were “almost eaten up by vermin” {p09-s23}. Their acquaintance set up a gramophone at the feast; none of the villagers had ever seen one {p09-s30}.',
      'On Jan 5 at 3 PM the first sled came over from the other side. This, Fritz wrote, is how “shipwrecked people on a deserted island” feel {p09-s49}.',
    ],
    media: [
      { src: fp('Jandarma_and_Reyber.jpg'), caption: 'A Turkish gendarme with a local guide, 1938.', credit: 'Wikimedia Commons · Public domain' },
    ],
    context: { title: '“How endlessly depressing this decade is starting”', body: 'Fritz opens the Türkali entry of the letter with this line, written in the hut by the light of the snowed-over skylight.' },
  },
  {
    kind: 'leg', id: 'crossing', title: 'Türkali → Tahir → Delal', date: 'Jan 6, 1940 · 6:00 AM → 8:30 PM',
    mode: 'on foot behind the luggage sleds', path: [P.turkali, P.tahir, P.delal], quote: 'p10-s07',
    text: [
      'Fritz was awake from 1 AM listening for wind. At 4:30 he watched the stars fade and went to wake the drivers {p10-s07}.',
      'The luggage rode while they walked behind in clear, warm sunshine. They passed the scene of their disaster, crossed the pass after two hours, and walked two more hours along the ridge {p10-s14}. Going downhill they glided on the luggage; Fritz was tipped into the snow under the sled {p10-s16}.',
      'In Tahir, villagers crowded the “Doctor” with ailments, and Strauss produced only a pocketknife {p10-s24}. Road workers served tea, flatbread and honey {p10-s30}. Then came 20 km by sled downhill to Delal.',
    ],
  },
  {
    kind: 'stop', id: 'delal', title: 'Delal', date: 'Jan 6, 1940 · 8:30 PM', coord: P.delal, approx: true, quote: 'p09-s51',
    text: [
      '“We are saved! Allah and his colleagues from the other religions be thanked!” Delal had only four houses, but one was an inn, and “the road to Erzurum is free” {p09-s51}.',
    ],
  },
]

export const stepCenter = (s: Step): LonLat => {
  if (s.kind === 'stop') return s.coord
  const a = s.path[0], b = s.path[s.path.length - 1]
  return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
}
