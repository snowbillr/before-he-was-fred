import type { JournalEntry } from '../../model'

export default {
  id: 'trains',
  section: 'transport',
  title: 'Trains',
  subtitle: '“D-Zug”',
  icon: { paths: 'M3 10.5h10.5v6H3ZM13.5 5.5H20v11h-6.5ZM15.5 7.5h2.5v3h-2.5ZM5.5 10.5V6.5H8v4M2 19.5h20M5.5 16.5a2 2 0 0 0 4 0M15 16.5a2 2 0 0 0 4 0' },
  travelled: [
    '4/erzurum-to-landslide',
    '4/landslide-to-erzincan',
    '4/erzincan-to-cetinkaya',
    '4/cetinkaya-to-sivas',
    '4/sivas-to-ankara',
    '4/ankara-to-eskisehir',
    '4/eskisehir-to-haydarpasa',
    '5/pythion-to-salonika',
    '5/salonika-to-piraeus',
    '5/brindisi-to-naples',
  ],
  paragraphs: [
    'At Horasan the sleds reached the narrow-gauge railway that ran from Erzurum to the Russian border, but its next train to Erzurum was five days off.[[p10-s43]][[p10-s44]] Their trains west began in Erzurum.',
  ],
  items: [
    {
      label: 'Erzurum to the landslide',
      paragraphs: ['For the first time in over two years Fritz enjoyed “the wonder of a moving, real express train,” a D-Zug.[[p13-s26]] The wonder melted 20 km out, when the train stuck in the snow; what had happened to them with the car and the sleds “was not spared us on the railway either.”[[p13-s27]][[p13-s28]] They sat 30 hours in the third-class compartment of a real express carriage. “The train can also run properly,” Fritz wrote, “but it does that only by way of exception.”[[p12-s19]][[p12-s20]]'],
    },
    {
      label: 'Changing trains',
      paragraphs: ['Beyond the landslide another train pushed out of a tunnel and they had to change. It was less comfortable: they had the last half compartment of an old express carriage.[[p14-s05]][[p14-s09]][[p14-s10]] In Sivas, waiting for the Ankara connection, they were put back in their old carriage, well heated and full of sleepers, and by morning it stood alone on a far siding with only the two of them in it.[[p14-s39]][[p14-s41]][[p14-s44]] On the last night to Istanbul the train went at high speed.[[p15-s13]]'],
    },
    {
      label: 'Greece and Italy',
      paragraphs: ['In Greece a diesel railcar carried them through Thrace, and from Alexandroupolis they had two window seats in an upholstered express compartment.[[p17-s27]][[p17-s29]] In Italy the trains nearly undid them: in Brindisi the Naples train left without Fritz, and the train he took to Foggia arrived hours late.[[p20-s16]][[p20-s18]]'],
    },
  ],
} satisfies JournalEntry
