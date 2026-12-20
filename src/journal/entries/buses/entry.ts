import type { JournalEntry } from '../../model'

export default {
  id: 'buses',
  section: 'transport',
  title: 'Buses',
  subtitle: '“Omnibus”',
  icon: { paths: 'M3.5 5.5h17v11h-17ZM3.5 10.5h17M7.5 5.5v5M11.5 5.5v5M15.5 5.5v5M5.5 16.5a1.8 1.8 0 0 0 3.6 0M15 16.5a1.8 1.8 0 0 0 3.6 0M3.5 13.5h2M18.5 13.5h2' },
  travelled: [
    '2/tabriz-to-khoy',
    '2/khoy-to-maku',
  ],
  paragraphs: [
    'Their luggage went ahead of them by bus. A hundred kilometers short of Tabriz, outside a lone teahouse, they spotted the bus with their luggage, which had already been on the road for four days.[[p02-s11]]',
  ],
  items: [
    {
      label: 'The night bus to Khoy',
      paragraphs: ['Out of Tabriz they rode a bus themselves. It was due to leave at three, but by 4:15 they were still waiting, and another hour passed. A few kran had reserved them the best seats; the bus was stuffed full, with people squatting tightly packed even in the aisle.[[p02-s28]][[p02-s29]][[p02-s30]][[p02-s31]]'],
    },
    {
      label: 'The old box to Maku',
      paragraphs: ['From Khoy they took an ancient bus loaded mostly with junk, with only seven passengers.[[p03-s10]][[p03-s11]] Slower than a pedestrian, “the old box” wheezed uphill in first gear, stopping every 2 km to pour water into its boiling radiator.[[p03-s12]] In Maku they slept in the bus waiting room.[[p03-s25]]'],
    },
    {
      label: 'The bus that never came',
      paragraphs: ['Stranded in Karaköse, they asked at the bus office every day when the road would be clear.[[p07-s40]] At Delal they hoped to go on to Erzurum by bus, “if one happens to turn up here.” Of course none came, and they went on by sled.[[p10-s36]][[p10-s38]]'],
    },
  ],
} satisfies JournalEntry
