import type { Chapter } from '../../story/model'
import conteDiSavoiaPhoto from './conte-di-savoia.jpg'
import gibraltarPhoto from './gibraltar.jpg'
import manhattanSkylinePhoto from './manhattan-skyline.jpg'

const publicDomain = 'https://creativecommons.org/publicdomain/mark/1.0/'

export default {
  id: 6,
  title: 'The Atlantic Crossing',
  date: 'Jan 24 – ~Jan 31, 1940',
  dek: 'After two months of overland hardship, the last leg aboard the Italian liner SS Conte di Savoia brings an outside cabin battered by waves, Skat with fellow emigrants, a six-hour British stop at Gibraltar, seasickness, and Manhattan rising out of the haze.',
  finale: true,
  waypoints: {
    naples: { label: 'Naples', coordinates: [14.2681, 40.8518] },
    'mediterranean-sea': { label: 'Mediterranean Sea', coordinates: [9.5, 38.2], approximate: true },
    gibraltar: { label: 'Gibraltar', coordinates: [-5.3536, 36.1408] },
    'strait-of-gibraltar': { label: 'Strait of Gibraltar', coordinates: [-5.6, 35.85], approximate: true },
    'atlantic-ocean': { label: 'Atlantic Ocean', coordinates: [-10.0, 36.2], approximate: true },
    'new-york-bight': { label: 'New York Bight', coordinates: [-73.8, 40.4], approximate: true },
    'new-york': { label: 'New York City', coordinates: [-74.0060, 40.7128] },
  },
  steps: [
    {
      id: 'naples-to-gibraltar',
      kind: 'leg',
      title: 'Naples → Gibraltar',
      date: 'Jan 24–26, 1940',
      detail: 'SS Conte di Savoia',
      path: ['naples', 'mediterranean-sea', 'gibraltar'],
      transport: { label: 'SS Conte di Savoia (Italian Line)', modes: ['liner'] },
      paragraphs: [
        'At noon sharp on January 24, the Conte di Savoia sailed out of Naples with Fritz, Strauss, and their belongings.[[p20-s24]] They were assigned an “extremely poor outside cabin,” against which the water slammed with a thunderous crash.[[p20-s25]] Its only advantage was that they had it to themselves.[[p20-s26]]',
        'By far most of the passengers were emigrants coming out of Germany.[[p20-s27]] At meals they joined three Hungarians—two ladies and a gentleman—and also spent time with several older couples from southern Germany, finally putting together their long-awaited game of Skat.[[p20-s28]][[p20-s29]]',
      ],
      figure: {
        src: conteDiSavoiaPhoto,
        alt: 'Broadside view of the Italian ocean liner SS Conte di Savoia moored in port, with her two broad striped funnels visible against hillside buildings',
        caption: 'The SS Conte di Savoia in an undated 1932–1940 archival photograph. At 48,502 gross tons, she was one of the largest and fastest Italian Line express liners on the Genoa–Naples–Gibraltar–New York route.',
        creator: 'Unknown photographer / John Oxley Library, State Library of Queensland',
        source: 'https://commons.wikimedia.org/wiki/File:StateLibQld_1_125659_Conte_di_Savoia_(ship).jpg',
        license: 'Public domain',
        licenseUrl: publicDomain,
      },
      context: {
        title: 'A neutral liner carrying emigrants',
        paragraphs: [
          'When war broke out in September 1939, Italy remained non-belligerent, and the Italian Line kept the Conte di Savoia and her running mate Rex sailing to New York with neutrality markings on their hulls. For German and Austrian Jews holding U.S. visas, the Italian liners out of Genoa and Naples were among the last regular passages across the Atlantic until Italy entered the war in June 1940.',
          'After weeks of playing two-player Sixty-six on snowbound roads and trains, the crowded liner finally gave Fritz and Strauss enough partners for Skat, Germany’s classic three-player trick-taking game. The map draws an approximate direct sea line between ports rather than the ship’s logged course.',
        ],
      },
    },
    {
      id: 'gibraltar',
      kind: 'stop',
      at: 'gibraltar',
      title: 'Gibraltar',
      date: 'Jan 26, 1940',
      paragraphs: [
        'Two days out of Naples, they reached Gibraltar in the finest weather.[[p20-s30]] To Fritz the scene had a wonderful calm: Gibraltar lying “peacefully and so harmless-looking,” southern Spain across the bay, and on the opposite shore the long coast and blue mountains of Africa.[[p20-s31]]',
        'The liner lay at anchor for six hours while British authorities came aboard and left again.[[p20-s32]] Not a trace of unrest was to be felt, Fritz noted, “and rightly so.”[[p20-s33]]',
      ],
      figure: {
        src: gibraltarPhoto,
        alt: 'The Rock of Gibraltar rising steeply above calm water, with Europa Point lighthouse on the right and Spanish hills in the distance to the left',
        caption: 'The Rock of Gibraltar seen from the anchorage in August 1936, photographed from the USS Oklahoma—a period view of the harbor approach Fritz saw three and a half years later.',
        creator: 'CEM E.D. McKinney, U.S. Navy (NHHC NH 857)',
        source: 'https://commons.wikimedia.org/wiki/File:View_of_Gibraltar_on_18_August_1936.jpg',
        license: 'Public domain',
        licenseUrl: publicDomain,
      },
      context: {
        title: 'British contraband control in the Phoney War',
        paragraphs: [
          'Although Fritz writes only that “the British authorities came aboard and left again,” the six-hour halt reflects Britain’s wartime naval blockade of Germany. Neutral vessels passing Gibraltar were routinely stopped and searched for contraband cargo, mail, and German nationals of military age before being cleared to enter the Atlantic.',
        ],
      },
    },
    {
      id: 'the-atlantic',
      kind: 'leg',
      title: 'Gibraltar → New York City',
      date: '~Jan 27–31, 1940',
      detail: 'Atlantic Ocean · arrival date approximate',
      path: ['gibraltar', 'strait-of-gibraltar', 'atlantic-ocean', 'new-york-bight', 'new-york'],
      transport: { label: 'SS Conte di Savoia (Italian Line)', modes: ['liner'] },
      paragraphs: [
        'The next day out on the Atlantic, Fritz began to feel queasy.[[p20-s34]] He spent most of the ocean crossing in the cabin, “right on the edge of seasickness.”[[p20-s35]]',
        'On the day before arrival he was back on his feet and tried to make up for lost time by eating his way up and down the menus.[[p20-s36]] By the time they neared what he called “the holy land,” the sea was only lightly rippled.[[p20-s37]]',
      ],
      context: {
        title: '“The ship that doesn’t roll” & an approximate arrival date',
        paragraphs: [
          'The Italian Line advertised the Conte di Savoia as “the ship that doesn’t roll” because of her three giant Sperry gyroscopic stabilizers, used mainly on westbound crossings—an ironic promise for a passenger spending days on the edge of seasickness in a wave-pounded outside cabin.',
          'The letter never names the exact day they landed. On page 15, dated Brooklyn, February 21, 1940, Fritz writes that they had reached their goal safe and sound “3 weeks ago.”[[p15-s10]] With a January 24 sailing from Naples and a January 26 call at Gibraltar, that places arrival around January 31 to February 2, 1940, pending confirmation against the U.S. National Archives (T715) passenger manifest. The plotted Atlantic track is an approximate great-circle line.',
        ],
      },
    },
    {
      id: 'new-york',
      kind: 'stop',
      at: 'new-york',
      title: 'New York City',
      date: '~Jan 31, 1940',
      atmosphere: 'haze',
      paragraphs: [
        '“It was far more impressive than in all the cinemas put together,” Fritz wrote, as the skyscrapers of Manhattan rose out of the haze and the ship glided past the huge bridges, new towers appearing as the first ones faded away—“an impressive end to our remarkable journey!”[[p20-s38]]',
      ],
      figure: {
        src: manhattanSkylinePhoto,
        alt: 'Aerial harbor-side view of Lower Manhattan skyscrapers rising through haze above Battery Park and waterfront piers, with the East River bridges in the background',
        caption: 'Lower Manhattan, Battery Park, and the East River bridges photographed from the harbor side in 1929—representative of the skyline rising through winter haze that met westbound liners a decade later.',
        creator: 'Irving Underhill / Library of Congress (Lot 12482-6)',
        source: 'https://commons.wikimedia.org/wiki/File:Battery_Park_and_New_York_City_Skyline,_New_York_photographed_by_Irving_Underhill,_1929_(24901188354).jpg',
        license: 'Public domain',
        licenseUrl: publicDomain,
      },
      context: {
        title: 'Manhattan piers, the Brooklyn dateline & becoming Fred',
        paragraphs: [
          'The waypoint marks Manhattan, where westbound Italian Line vessels sailed up New York Harbor past the Lower Manhattan skyline to dock along the West Side “Luxury Liner Row” piers on the Hudson River (Pier 90)—not Brooklyn. The letter does not mention the Statue of Liberty.',
          'Three weeks after landing, Fritz finished the second half of his account from notes and memory under the dateline “Brooklyn, N.Y. 21.2.40.”[[p15-s09]][[p15-s10]] In the surviving typescript, pages 18–19 (from the Greek crossing in Chapter 5) are missing, and page 20 ends the story here in New York, where Fritz Riesenfeld began his new life as “Fred.”',
        ],
      },
    },
  ],
} satisfies Chapter
