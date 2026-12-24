import type { Chapter } from '../../story/model'
import conteDiSavoiaPhoto from './conte-di-savoia.jpg'
import gibraltarPhoto from './gibraltar.jpg'
import manhattanSkylinePhoto from './manhattan-skyline.jpg'
import ernestPayroll from './ernest-riesenfeld-payroll-1943.webp'
import fritzDeclaration from './fritz-declaration-of-intention-1940.webp'
import fredPetition from './fred-reed-naturalization-petition-1945.webp'
import birthNotice from './reed-birth-notice-1955.webp'
import stampArticle from './essay-proof-journal-fred-reed-1954.webp'
import stampSociety from './linns-fred-reed-election-1956.webp'
import quoteStrip1 from './quote-1.webp'
import quoteStrip2 from './quote-2.webp'
import quoteStrip3 from './quote-3.webp'
import quoteStrip4 from './quote-4.webp'
import quoteStrip5 from './quote-5.webp'
import quoteStrip6 from './quote-6.webp'

const naturalizationPapers = 'https://snowbillr.github.io/before-he-was-fred/documents/fritz-riesenfeld-naturalization-papers.pdf'

const armyJournal = 'https://archive.org/details/sim_armed-forces-journal_1955-04-16_92_33'
const essayProofJournal = 'https://archive.org/details/essayproofjourna11n1essa'
const linnsStampNews = 'https://archive.org/details/sim_linns-stamp-news-weekly-news-and-marketplace_1956-02-20_28_50'

const publicDomain = 'https://creativecommons.org/publicdomain/mark/1.0/'

export default {
  id: 6,
  title: 'The Atlantic Crossing',
  date: 'Jan 24–Feb 1, 1940',
  quote: '“The sea was only lightly rippled as we approached the holy land.”[[p20-s37]]',
  quoteScan: {
    german: 'Die See war nur leicht gekräuselt, als wir uns dem heiligen Lande näherten.',
    strips: [
      { src: quoteStrip1, width: 610, height: 56 },
      { src: quoteStrip2, width: 763, height: 56 },
      { src: quoteStrip3, width: 457, height: 56 },
      { src: quoteStrip4, width: 343, height: 56 },
      { src: quoteStrip5, width: 353, height: 56 },
      { src: quoteStrip6, width: 374, height: 56 },
    ],
  },
  dek: 'Fritz sails from Naples aboard the Conte di Savoia, bound for New York. Three weeks after they land, in Brooklyn, he finishes the letter he began in the snow.',
  finale: true,
  waypoints: {
    naples: { label: 'Naples', coordinates: [14.2681, 40.8518] },
    'mediterranean-sea': { label: 'Mediterranean Sea', coordinates: [9.5, 38.2], approximate: true },
    gibraltar: { label: 'Gibraltar', coordinates: [-5.3536, 36.1408] },
    'strait-of-gibraltar': { label: 'Strait of Gibraltar', coordinates: [-5.6, 35.85], approximate: true },
    'atlantic-ocean': { label: 'Atlantic Ocean', coordinates: [-10.0, 36.2], approximate: true },
    'new-york-bight': { label: 'New York Bight', coordinates: [-73.8, 40.4], approximate: true },
    'new-york': { label: 'New York Harbor', coordinates: [-74.0280, 40.6750], approximate: true },
  },
  features: [
    { entry: 'skat', hook: 'How is Skat played, and why did Fritz have to wait so long for a game?' },
  ],
  steps: [
    {
      id: 'naples-to-gibraltar',
      kind: 'leg',
      title: 'Naples → Gibraltar',
      date: 'Jan 24–26, 1940', time: '1940-01-24T12:00',
      detail: 'SS Conte di Savoia',
      path: ['naples', 'mediterranean-sea', 'gibraltar'],
      transport: { label: 'SS Conte di Savoia (Italian Line)', modes: ['liner'] },
      paragraphs: [
        'At noon sharp on January 24, the {{conte-di-savoia|Conte di Savoia}} sailed out of Naples with Fritz, Strauss, and their belongings.[[p20-s13]][[p20-s24]] They had made the connection. The water slammed against their “extremely poor outside cabin,” but at least they had it to themselves.[[p20-s25]][[p20-s26]]',
        'The days settled into meals and cards. Most passengers were emigrants coming out of Germany.[[p20-s27]] Fritz and Strauss shared a table with three Hungarians and spent time with older couples from southern Germany. At last they had enough players for the game of {{skat|Skat}} they’d been waiting for.[[p20-s28]][[p20-s29]]',
      ],
      figure: {
        src: conteDiSavoiaPhoto,
        alt: 'Broadside view of the Italian ocean liner SS Conte di Savoia moored in port, with her two broad striped funnels visible against hillside buildings',
        caption: 'The SS Conte di Savoia, the liner that carried Fritz and Strauss to New York, in an undated 1932–1940 archival photograph. At 48,502 gross tons, she was one of the largest and fastest Italian Line express liners on the Genoa–Naples–Gibraltar–New York route.',
        creator: 'Unknown photographer / John Oxley Library, State Library of Queensland',
        source: 'https://commons.wikimedia.org/wiki/File:StateLibQld_1_125659_Conte_di_Savoia_(ship).jpg',
        license: 'Public domain',
        licenseUrl: publicDomain,
      },
      context: {
        title: 'An approximate sea route',
        paragraphs: ['The map draws an approximate direct sea line between ports rather than the ship’s logged course.'],
      },
    },
    {
      id: 'gibraltar',
      kind: 'stop',
      at: 'gibraltar',
      title: 'Gibraltar',
      date: 'Jan 26, 1940', time: '1940-01-26T12:00', timeApprox: true,
      borderEvent: { kind: 'control-stop', title: 'British authorities boarded', detail: 'Six-hour stop at Gibraltar', stamp: 'gibraltar-control' },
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
          'Britain used Gibraltar to control wartime contraband on neutral ships. Fritz writes only that the British authorities came aboard and left again; his account does not say what they checked.[[p20-s32]]',
        ],
      },
    },
    {
      id: 'the-atlantic',
      kind: 'leg',
      title: 'Gibraltar → New York Harbor',
      date: 'Jan 27–Feb 1, 1940', time: '1940-01-27T12:00', timeApprox: true,
      detail: 'Atlantic Ocean',
      path: ['gibraltar', 'strait-of-gibraltar', 'atlantic-ocean', 'new-york-bight', 'new-york'],
      transport: { label: 'SS Conte di Savoia (Italian Line)', modes: ['liner'] },
      paragraphs: [
        'The next day out on the Atlantic, Fritz began to feel queasy.[[p20-s34]] He spent most of the ocean crossing in the cabin, “right on the edge of seasickness.”[[p20-s35]]',
        'On the day before arrival he was back on his feet and tried to make up for lost time by eating his way up and down the {{liners-menus|menus}}.[[p20-s36]] By the time they neared what he called “the holy land,” the sea was only lightly rippled.[[p20-s37]]',
      ],
      context: {
        title: 'An approximate Atlantic track',
        paragraphs: ['The plotted Atlantic track is an approximate great-circle line.'],
      },
    },
    {
      id: 'new-york',
      kind: 'stop',
      at: 'new-york',
      title: 'New York Harbor',
      date: 'Feb 1, 1940', time: '1940-02-01T12:00', timeApprox: true,
      borderEvent: { kind: 'arrival', title: 'Arrival in the United States', detail: 'New York Harbor aboard the Conte di Savoia', stamp: 'us-arrival' },
      paragraphs: [
        '“It was far more impressive than in all the cinemas put together,” Fritz wrote. The skyscrapers of Manhattan rose out of the haze. As the ship passed the great bridges, the first towers disappeared and others came into view: “an impressive end to our remarkable journey!”[[p20-s38]]',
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
        title: 'The Brooklyn dateline',
        paragraphs: [
          'The pin marks the approximate approach to Manhattan described on the last page.[[p20-s38]] The passenger manifest records their arrival on February 1; Fritz, writing on February 21, put it “3 weeks ago.”[[p15-s10]]',
        ],
      },
    },
    {
      id: 'brooklyn',
      kind: 'stop',
      at: 'new-york',
      title: 'Brooklyn, three weeks later',
      date: 'Feb–Apr 1940', time: '1940-02-21T12:00', timeApprox: true,
      steady: true,
      paragraphs: [
        'Three weeks after the Conte di Savoia docked, Fritz sat down in Brooklyn to finish the letter he had begun, snowbound, on Christmas Day in Taşlıçay. He called what remained “the second part of the comedy” and wrote it up from his notes and from memory.[[p15-s09]][[p15-s10]]',
        'He had opened that letter with a wish: that next Christmas they might all be together again, and that his parents would soon make the crossing themselves.[[p01-s05]] In the end, the wish came true.',
        'Fritz was already building a new life. On April 29, 1940, living at 1386 Willoughby Avenue in Brooklyn, he went to the federal court and declared his intention to become an American citizen. He signed it Fritz L. Riesenfeld, dental surgeon, age 27.',
      ],
      figure: {
        src: fritzDeclaration,
        alt: 'A typed Declaration of Intention form with a small photograph of a young man in a jacket and tie, signed Fritz L. Riesenfeld',
        caption: 'Fritz’s Declaration of Intention, filed in Brooklyn on April 29, 1940, three months after he landed. The photograph is the one he attached to it.',
        creator: 'U.S. Department of Labor, Immigration and Naturalization Service; family papers',
        source: naturalizationPapers,
        license: 'Public domain',
        licenseUrl: publicDomain,
        diagram: true,
        width: 1400,
        height: 1817,
      },
      context: {
        title: 'From his naturalization papers',
        paragraphs: ['Declaration of Intention No. 294750, U.S. District Court, Eastern District of New York, April 29, 1940. It gives his full name as Fritz Liebman Riesenfeld, born in Berlin on October 19, 1912, and his last foreign residence as Tehran. A Certificate of Arrival issued on March 12, 1940, records his lawful admission at New York on February 1, 1940, aboard the Conte di Savoia.'],
      },
    },
    {
      id: 'together-again',
      kind: 'stop',
      at: 'new-york',
      title: 'The family, together again',
      date: 'The 1940s', time: '1941-04-24T12:00', timeApprox: true,
      steady: true,
      paragraphs: [
        'Fritz’s parents were Wilhelm Riesenfeld and Anna Riesenfeld, born Anna Plaut. The Plauts were her family, and with their help the whole family made it to America, though not together. His parents came by way of Shanghai. His brother Kurt, who would later go by Curt Reed, came through Cuba. The letter does not record how his brother Ernst got there. In the end all three brothers were reunited in New York. The tie to the Plauts lasted: when Fritz applied for citizenship, Julius Plaut of St. Nicholas Avenue, Brooklyn, swore as his witness that he had known him since March 1, 1940.',
        'Kurt and Ernst both joined the US Army, and both trained at Camp Ritchie, Maryland. Ernst enlisted in New York on April 24, 1941, months before Pearl Harbor. In November 1943 he was transferred from a field artillery battalion to Camp Ritchie to train in military intelligence. Kurt enlisted in New York on June 22, 1943, and trained there in Class 14, from December 2, 1943, to January 31, 1944. That made both brothers Ritchie Boys: German-speaking soldiers, many of them Jewish refugees, most of whom were sent to Europe to interrogate prisoners and gather intelligence. Family memory says both brothers went back to Germany as interrogators. Curt was discharged on November 11, 1945.',
        'Lottie Altmeyer, the woman who would become his wife and the mother of his sons, had escaped Germany too. She worked as an au pair in London through the bombing before she reached New York, and the two met there, a world away from Tehran.',
      ],
      context: {
        title: 'From the family',
        paragraphs: [
          'The letter ends with the arrival in New York. Everything after it on these last cards comes from family memory, not from the letter, except the brothers’ army service and their parents’ names.',
          'Fritz’s parents, Wilhelm Riesenfeld and Anna Plaut, are named on a family genealogy page, Mühsam II, on thekesters.net. That is where her maiden name, and so the family tie to the Plauts, comes from.',
          'Ernst’s service is documented under his Army serial number, 32088054: the National Archives’ World War II Army enlistment records, a March 1943 payroll of Service Battery, 953rd Field Artillery Battalion, and a November 1943 muster roll recording his transfer to the Military Intelligence Training Center at Camp Ritchie (NARA Muster Rolls and Rosters, NAID 85713803). The enlistment record lists him under the name Reed, the surname Fritz also took.',
          'Kurt’s service is recorded under his Army serial number, 32972895, in the Ritchie Boys Wiki, which lists him as Private Curt Reed, born Kurt Riesenfeld in Germany (1918–2011): enlisted at New York City on June 22, 1943; Camp Ritchie Class 14 (December 2, 1943 – January 31, 1944), Section 5B; discharged November 11, 1945.',
        ],
        sources: [
          { label: 'Genealogy: Mühsam II (thekesters.net)', url: 'https://www.thekesters.net/Genealogy/Muhsam_II.html' },
          { label: 'Ritchie Boys Wiki: Ernest D. Riesenfeld', url: 'https://ritchieboys.wiki/wiki/Riesenfeld,_Ernest_D._(32088054)' },
          { label: 'Ritchie Boys Wiki: Curt Reed', url: 'https://ritchieboys.wiki/index.php?title=Reed,_Curt_(32972895)' },
        ],
      },
      figure: {
        src: ernestPayroll,
        alt: 'A typed Army payroll page listing privates by name, serial number and enlistment date',
        caption: 'The March 1943 payroll of Service Battery, 953rd Field Artillery Battalion. Line 18: Pvt. Ernest D. Riesenfeld, serial number 32088054, enlisted April 24, 1941.',
        creator: 'U.S. War Department, via the Ritchie Boys Wiki',
        source: 'https://ritchieboys.wiki/wiki/Riesenfeld,_Ernest_D._(32088054)',
        license: 'Public domain',
        licenseUrl: publicDomain,
        diagram: true,
        width: 1534,
        height: 2000,
      },
    },
    {
      id: 'fred',
      kind: 'stop',
      at: 'new-york',
      title: 'Fred',
      date: 'Afterward', time: '1945-03-15T12:00', timeApprox: true,
      steady: true,
      paragraphs: [
        'In March 1945, Fritz petitioned for citizenship as “Fritz Liebman Riesenfeld, also known as Fred Liebman Reed,” and asked the court to make the new name his own. He listed himself as stateless, once of Germany. The dental surgeon of 1940 was by then a dental student, starting over. That August he took the oath of allegiance.',
        'Fritz Riesenfeld had become Fred Reed. During the Korean War he enlisted in the US Army, as his brothers had before him. He served as a dentist in Korea and Japan and reached the rank of captain. In April 1955 the Army, Navy, Air Force Journal announced a son born in Tokyo on March 26 to “Capt and Mrs Fred L Reed.”',
        'He went on to be a successful dentist in New York and a renowned philatelist. In June 1952 The American Philatelist published his article “The Netherlands—The First Issue,” about that country’s first stamps.',
        'In February 1956 Linn’s Weekly Stamp News reported that “Dr. Fred L. Reed was elected president of the New York chapter of the Netherlands and Colonies Philatelists.” Strauss would have laughed: on the road out of Tehran he had urged Fritz, at every difficult spot, to check whether he could still gather up a few of his stamps.[[p02-s12]]',
        'Fred and Lottie had two sons and four grandchildren, and today there are great-grandchildren too. All of them are here because, in the winter of 1939, a 27-year-old dentist from Berlin made it through the snow, past the ruins, and onto his ship with a few hours to spare.',
      ],
      figure: {
        src: fredPetition,
        alt: 'A typed Petition for Naturalization form naming Fritz Liebman Riesenfeld, also known as Fred Liebman Reed',
        caption: 'Fritz’s Petition for Naturalization, filed in Manhattan on March 14, 1945. Item 21 asks that his name be changed to Fred Liebman Reed.',
        creator: 'U.S. Department of Justice, Immigration and Naturalization Service; family papers',
        source: naturalizationPapers,
        license: 'Public domain',
        licenseUrl: publicDomain,
        diagram: true,
        width: 1400,
        height: 1817,
      },
      additionalFigures: [
        {
          src: birthNotice,
          afterParagraph: 2,
          alt: 'A printed birth notice headed Reed: born at Tokyo, Japan, 26 March, to Capt and Mrs Fred L Reed, a son.',
          caption: 'The birth notice for Fred and Lottie’s son in the Army, Navy, Air Force Journal of April 16, 1955. It gives Fred’s rank as captain.',
          creator: 'Army, Navy, Air Force Journal',
          source: armyJournal,
          license: 'Rights status unknown',
          licenseUrl: armyJournal,
          diagram: true,
          clipping: true,
          width: 820,
          height: 118,
        },
        {
          src: stampArticle,
          afterParagraph: 3,
          alt: 'A printed paragraph that begins: In the June 1952 issue of The American Philatelist, Fred L. Reed writing under the title The Netherlands, The First Issue, states in part. It goes on to quote him on color proofs of the 5, 10 and 15 cents stamps.',
          caption: 'Fred’s article on the first Dutch stamps, quoted in The Essay-Proof Journal in January 1954. He describes trial printings of the stamps in different shades of blue and brick red.',
          creator: 'The Essay-Proof Society',
          source: essayProofJournal,
          license: 'Rights status unknown',
          licenseUrl: essayProofJournal,
          diagram: true,
          width: 1600,
          height: 428,
        },
        {
          src: stampSociety,
          afterParagraph: 4,
          alt: 'The start of a newspaper item headlined Dr. Fred Reed Heads Netherlands Group',
          caption: 'The report of Fred’s election, on the front page of Linn’s Weekly Stamp News, February 20, 1956.',
          creator: 'Linn’s Weekly Stamp News',
          source: linnsStampNews,
          license: 'Rights status unknown',
          licenseUrl: linnsStampNews,
          diagram: true,
          clipping: true,
          width: 688,
          height: 430,
        },
      ],
      context: {
        title: 'Becoming Fred Reed',
        paragraphs: [
          'Petition for Naturalization No. 510944, U.S. District Court, Southern District of New York, filed March 14, 1945, with the affidavits of witnesses Josef P. Mendl and Julius Plaut. The oath of allegiance is dated in August 1945. He arrived in 1940 as Fritz Riesenfeld; the name Fred Reed became his with citizenship.',
          'That Fred enlisted, and served as an Army dentist in Korea and Japan, comes from family memory. The birth notice, in the Army, Navy, Air Force Journal of April 16, 1955 (Vol. 92, No. 33), records his rank and places the family in Tokyo. The family has confirmed that the notice is theirs.',
          'The stamp society’s election was reported on the front page of Linn’s Weekly Stamp News on February 20, 1956 (Vol. 28, No. 50). The article is known here from The Essay-Proof Journal, No. 41 (January 1954), which quotes from it on page 59. Neither says more about Fred L. Reed, but the family believes he is Fred.',
        ],
        sources: [
          { label: 'Army, Navy, Air Force Journal, April 16, 1955 (archive.org)', url: armyJournal },
          { label: 'Linn’s Weekly Stamp News, February 20, 1956 (archive.org)', url: linnsStampNews },
          { label: 'The Essay-Proof Journal, January 1954 (archive.org)', url: essayProofJournal },
        ],
      },
    },
  ],
} satisfies Chapter
