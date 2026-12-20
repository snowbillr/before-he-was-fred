import type { JournalEntry } from '../../model'
import fordTruck from './ford-truck-1938.webp'

export default {
  id: 'ford-truck',
  section: 'transport',
  title: 'The Ford',
  icon: { paths: 'M3 14.5V8.5c0-2 2-3 5-3s5 1 5 3v6ZM13 8.5h4l3 3v3h-7ZM6 6v8.5M10 6v8.5M5 14.5a1.6 1.6 0 1 0 3.2 0M14.8 14.5a1.6 1.6 0 1 0 3.2 0', label: 'Ford' },
  travelled: [
    '3/night-drive',
    '3/broken-axle',
  ],
  paragraphs: [
    'At Kızıldize their chauffeur had to go back to the border about the confiscated tires, and arranged another truck for them: a Ford with no side windows left, covered only by a makeshift tarpaulin.[[p05-s14]][[p05-s15]][[p05-s16]] Five of them set off in it in the late afternoon.[[p05-s17]]',
    'In the deep snow no road could be made out, and the heavy trucks crawled forward at walking pace in first gear.[[p05-s20]][[p05-s23]] The Ford, driving in front, got stuck; the chauffeur got every bit of power out of the engine, and the body shook as if it would burst at any moment.[[p05-s25]][[p05-s27]] Two men had to shovel it free.[[p05-s29]] With nothing eaten for 24 hours, the five of them prepared to spend the night crammed into the open car.[[p05-s47]]',
    'On December 27 they drove off in the cold Ford. In the haze they could barely see the drifted ruts and got stuck in the Chevrolet’s tracks, and as the engine strained to break free a rear axle broke, “and with that it was all over.”[[p07-s06]][[p07-s09]][[p07-s10]][[p07-s11]] Their luggage went from the Ford onto a {{winter-horse-sleds|horse sled}}.[[p07-s13]]',
  ],
  figure: {
    src: fordTruck, alt: 'A man in a cap sits in an old open Ford converted into a light truck, its bed loaded with sacks, parked in grass',
    caption: 'A farmer waits in his broken-down Ford, an old Model T converted into a light truck, for the garageman near Amite, Louisiana, October 1938. Fritz’s truck out of Kızıldize was also a Ford. Photograph by Russell Lee for the Farm Security Administration (cropped).',
    creator: 'Russell Lee / Farm Security Administration, Library of Congress', source: 'https://www.loc.gov/item/2017738459/',
    license: 'Public domain', licenseUrl: 'https://www.loc.gov/rr/print/res/071_fsab.html',
  },
} satisfies JournalEntry
