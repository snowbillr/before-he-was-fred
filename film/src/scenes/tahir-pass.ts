import type { Scene } from './model.ts'

/**
 * The script of the Tahir Pass scene, and the only file to edit for what is said and shown.
 * The film retimes itself: a shot lasts as long as its lines, plus its pauses.
 */
export const tahirPass: Scene = {
  id: 'tahir-pass',
  title: 'The Tahir Pass',
  shots: [
    {
      id: 'opening', lead: 2, tail: 1, wind: 0.25,
      visual: { kind: 'letter', page: 6, sentences: ['p06-s14', 'p06-s15', 'p06-s16'], zoom: [1.55, 2.1] },
      lines: [
        { id: 'schwer', voice: 'german', text: 'Es fällt mir schwer, mich zum Schreiben zu überwinden.', cite: 'p06-s15' },
        { id: 'hard-to-write', voice: 'fritz', text: 'It is hard for me to bring myself to write.', cite: 'p06-s15', pause: 0.4 },
        { id: 'decade', voice: 'fritz', text: 'How endlessly depressing this decade is starting out for us.', cite: 'p06-s16' },
      ],
    },
    { id: 'title', lead: 4, tail: 0, wind: 0.35, visual: { kind: 'title', title: 'The Tahir Pass', subtitle: 'New Year’s Day, 1940' } },
    {
      id: 'who', tail: 0.5, wind: 0,
      visual: { kind: 'map', portrait: true, from: { center: [10, 40], scale: 620 }, to: { center: [44, 39], scale: 1500 }, until: [3, 'karakose'] },
      lines: [
        { id: 'who', voice: 'narrator', text: 'Fritz Riesenfeld was a dentist from Berlin, twenty-seven years old. In December 1939 he left Tehran for New York, with a fellow refugee named Strauss.', say: 'Fritz Riesenfeld was a dentist from Berlin, twenty-seven years old. In December nineteen thirty-nine, he left Tehran for New York, with a fellow refugee named Strauss.' },
      ],
    },
    {
      id: 'closed-road', lead: 0.2, tail: 0.6, wind: 0.1, dissolve: 0,
      visual: { kind: 'map', from: { center: [44, 39], scale: 1500 }, to: { center: [42.75, 39.78], scale: 24000 }, until: [3, 'failed-crossing'] },
      lines: [
        { id: 'closed-road', voice: 'narrator', text: 'By New Year’s, the road through eastern Turkey was closed to cars. The only way out was by horse sled, over the Tahir Mountains.' },
      ],
    },
    {
      id: 'three-sleds', wind: 0.2,
      visual: { kind: 'photo', photo: 'sledge' },
      lines: [
        { id: 'three-sleds', voice: 'narrator', text: 'Three sleds set out at dawn. Fritz and Strauss were on one. A young Turk, his wife and their four children had joined them with two more.' },
      ],
    },
    {
      id: 'telephone', tail: 1, wind: 0.2,
      visual: { kind: 'sheet' },
      lines: [
        { id: 'telephone', voice: 'narrator', text: 'By ten o’clock they had reached Türkali, below the high mountains. The driver telephoned ahead to Tahir, and was told the road was clear.' },
        { id: 'drove-on', voice: 'fritz', text: 'So we drove on.', cite: 'p08-s29', pause: 0.8 },
      ],
    },
    {
      id: 'lost-trace', lead: 1.6, wind: 0.5,
      visual: {
        kind: 'terrain', route: true, light: ['paper', 'storm'], fog: [26000, 5200], snow: [0, 0.6],
        from: { east: 3600, north: -4600, up: 900, heading: -32, tilt: -9 }, to: { east: 1700, north: -2300, up: 420, heading: -26, tilt: -6 },
      },
      lines: [
        { id: 'every-trace', voice: 'fritz', text: 'After a few hundred meters every trace was lost in the deep snow.', cite: 'p08-s30' },
      ],
    },
    {
      id: 'knee-deep', wind: 0.6,
      visual: { kind: 'depth', sunk: 'knee' },
      lines: [
        { id: 'one-man', voice: 'fritz', text: 'One man went ahead to find the path.', cite: 'p08-s31' },
        { id: 'knees', voice: 'fritz', text: 'If he sank into the snow only up to his knees, then we were on the right path.', cite: 'p08-s32' },
      ],
    },
    {
      id: 'higher', wind: 0.85, tail: 0.3,
      visual: { kind: 'climb', snow: [0.5, 1] },
      lines: [
        { id: 'sharper', voice: 'fritz', text: 'The higher we came, the sharper the storm became, the snow ever deeper.', cite: 'p08-s35' },
        { id: 'step-by-step', voice: 'fritz', text: 'So for hours we fought our way forward step by step.', cite: 'p08-s36' },
      ],
    },
    {
      id: 'blown-over', wind: 1, dissolve: 0, lead: 0.4, tail: 0.6,
      visual: { kind: 'climb', snow: [1, 1.5], fall: true },
      lines: [
        { id: 'suddenly', voice: 'fritz', text: 'I suddenly lay in the snow. The dreadful storm had blown me over.', cite: 'p08-s37 p08-s38' },
      ],
    },
    {
      id: 'the-end', wind: 1, dissolve: 0.3, tail: 1.2,
      visual: { kind: 'whiteout' },
      lines: [
        { id: 'schluss', voice: 'german', text: 'Es war Schluss.', cite: 'p08-s40' },
        { id: 'the-end', voice: 'fritz', text: 'It was the end. We could not see 5m ahead.', say: 'It was the end. We could not see five meters ahead.', cite: 'p08-s40 p08-s41', pause: 0.3 },
      ],
    },
    {
      id: 'missing', wind: 0.75, tail: 3.2,
      visual: { kind: 'whiteout', figure: true },
      lines: [
        { id: 'search', voice: 'narrator', text: 'Strauss and one of the drivers went ahead to look for a way through. The driver came back.' },
        { id: 'strauss-missing', voice: 'fritz', text: 'Strauss remained missing.', cite: 'p08-s47', pause: 0.9 },
        { id: 'over-an-hour', voice: 'fritz', text: 'Over an hour had passed and I was extremely worried about him.', cite: 'p08-s48', pause: 2.6 },
      ],
    },
    {
      id: 'neck-deep', wind: 0.6,
      visual: { kind: 'depth', sunk: 'neck' },
      lines: [
        { id: 'came-back', voice: 'fritz', text: 'Finally Strauss came back, completely out of breath.', cite: 'p08-s50' },
        { id: 'neck', voice: 'fritz', text: 'He had sunk in up to his neck, had lost a rubber overshoe in the process, and had to crawl back on his belly.', cite: 'p08-s51' },
      ],
    },
    {
      id: 'revolver', wind: 0.9, tail: 0,
      visual: { kind: 'climb', snow: [1, 1], stuck: true },
      lines: [
        { id: 'revolver', voice: 'narrator', text: 'The children’s father crawled out from under the cover of their sled, drew a revolver, and fired twice into the air.' },
      ],
    },
    {
      id: 'shots', wind: 0.7, dissolve: 0, lead: 2.8, tail: 1.4,
      visual: { kind: 'shots' },
      lines: [
        { id: 'bang', voice: 'fritz', text: 'The bang died away in the storm.', cite: 'p09-s03' },
      ],
    },
    {
      id: 'turn-back', wind: 0.7,
      visual: { kind: 'retreat' },
      lines: [
        { id: 'turn-back', voice: 'narrator', text: 'With the last of their strength they turned the children’s sled around. The other two stayed on the mountain.' },
        { id: 'six-km', voice: 'fritz', text: 'The 6 km to Türkali stretched endlessly.', say: 'The six kilometers to Türkali stretched endlessly.', cite: 'p09-s08' },
      ],
    },
    {
      id: 'gendarmerie', wind: 0.35, lead: 1,
      visual: { kind: 'house' },
      lines: [
        { id: 'first-house', voice: 'fritz', text: 'The first house we reached was the gendarmerie.', cite: 'p09-s10' },
        { id: 'helpful', voice: 'fritz', text: 'The gendarmes were very helpful, made coffee and tea, and brought bread.', cite: 'p09-s14' },
      ],
    },
    {
      id: 'waiting', wind: 0.18, tail: 1.2,
      visual: { kind: 'hole' },
      lines: [
        { id: 'five-nights', voice: 'narrator', text: 'They waited five nights to try again.' },
        { id: 'listened', voice: 'fritz', text: 'I listened constantly for noises from outside. A rising wind would have meant our ruin.', cite: 'p10-s05 p10-s06', pause: 1 },
      ],
    },
    {
      id: 'dawn', wind: 0.06, lead: 1.2, tail: 2.4, dissolve: 1.4,
      visual: {
        kind: 'terrain', light: ['night', 'dawn'], fog: [30000, 60000], snow: [0, 0],
        from: { east: 1500, north: -2600, up: 260, heading: -30, tilt: 2 }, to: { east: 700, north: -900, up: 780, heading: -14, tilt: -5 },
      },
      lines: [
        { id: 'stars', voice: 'fritz', text: 'At half past 4 I was outside and watched the stars fade.', say: 'At half past four I was outside, and watched the stars fade.', cite: 'p10-s07' },
        { id: 'thrilling', voice: 'fritz', text: 'The same mountains that had beaten us back so cruelly were now a thrilling experience for us.', cite: 'p10-s15', pause: 2.6 },
      ],
    },
    {
      id: 'saved', wind: 0, lead: 1.2, tail: 1.6,
      visual: { kind: 'letter', page: 9, sentences: ['p09-s50', 'p09-s51', 'p09-s52'], zoom: [1.7, 2.1] },
      lines: [
        { id: 'gerettet', voice: 'german', text: 'Wir sind gerettet!', cite: 'p09-s51' },
        { id: 'saved', voice: 'fritz', text: 'We are saved! Thanks be to Allah and his colleagues from the other religions!', cite: 'p09-s51 p09-s52', pause: 0.3 },
      ],
    },
    { id: 'end', lead: 6.5, tail: 0, wind: 0, dissolve: 1, visual: { kind: 'end' } },
  ],
  music: [
    // The bleak theme; then its storm, placed so that it breaks off (at 5:00 in the recording) as 'the-end' ends.
    { file: 'schubert-d959-andantino.mp3', from: 'opening', until: 'lost-trace', offset: 0, gain: 0.95, fadeIn: 1.5, fadeOut: 4 },
    { file: 'schubert-d959-andantino.mp3', from: 'lost-trace', until: 'missing', offset: 263.5, gain: 0.42, fadeIn: 5, fadeOut: 1.5 },
    // Only wind while Strauss is missing. The theme comes back on the way down.
    { file: 'schubert-d959-andantino.mp3', from: 'turn-back', until: 'dawn', offset: 362, gain: 0.85, fadeIn: 4, fadeOut: 3 },
    { file: 'schubert-d664-andante.mp3', from: 'dawn', until: 'end', offset: 0, gain: 0.75, fadeIn: 1.5, fadeOut: 6.3 },
  ],
}
