import type { JournalEntry } from '../../model'
import samovar from './samovar.webp'
import lavash from './lavash.webp'
import doogh from './doogh.webp'

export default {
  id: 'food-and-drink',
  section: 'notes',
  title: 'Food & Drink Along the Road',
  paragraphs: [
    'At the Grand Hotel in Qazvin, borscht and tea let Fritz and Strauss save their bread for later. At Taserkand a “tea break” meant hot milk instead. Over tea in Tabriz, Hamid-Aga told them about a truck bound for Trabzon.[[p01-s23]][[p01-s24]][[p02-s08]][[p02-s14]]',
    'In Iran, the samovar supplies hot water for brewing and diluting strong tea, often served in small glasses. Fritz noticed a samovar in Abdil’s two-room mud house in Bazargan; he describes pilaf, roast chicken, potatoes, flatbread and grapes at lunch, but doesn’t say tea was served there.[[p04-s23]][[p04-s25]][[p04-s26]]',
    'The “hand towels” Fritz ate with sheep’s cheese between Tabriz and Khoy may have been lavash, a thin flatbread. He doesn’t give the bread’s name. Near Maku they tore off pieces, added cheese, yogurt or porridge with their fingers, and rolled the bread up “like a giant cigarette.” Their porridge was made with flour, sugar and mutton fat.[[p02-s36]][[p02-s37]][[p03-s16]][[p03-s17]] At Khoy he had kabab and “Dukh”: doogh is a yogurt-and-water drink often served with kebabs.[[p03-s10]]',
    'In snowbound Türkali, their host cut meat from a lightly roasted calf’s head with a pocketknife and served it with flatbread and cheese. When nobody went down to the river in the storm, they melted snow to drink.[[p09-s20]][[p09-s21]][[p09-s22]][[p09-s25]][[p09-s26]][[p09-s27]][[p09-s28]]',
    'In January 1940, after snow stopped their train in Turkey, Fritz found bread, spicy sausages and a hot red drink he called Dar-tschy. It tasted of cinnamon. The name sounds like Persian dārčīn (cinnamon), and hot cinnamon tea—a cinnamon infusion—is the most likely match. The letter doesn’t establish how his cup was made, what made it red, or whether it contained tea leaves.[[p06-s14]][[p13-s32]][[p13-s35]][[p13-s36]][[p14-s03]]',
    'Later, a railway junction offered bread, smoked meat, biscuits, peanuts, figs and tea. In Ankara they had their first hot meal in four days, with a bottle of Ankara beer. Aboard the Egitto they ordered coffee and rolls; on the Atlantic Fritz finally felt well enough to eat his way through the liner’s menus.[[p14-s25]][[p14-s26]][[p15-s01]][[p15-s02]][[p20-s07]][[p20-s08]][[p20-s36]]',
  ],
  figure: {
    src: samovar, alt: 'A large copper-colored samovar with a painted teapot on top',
    caption: 'A samovar in Borujerd, Iran. Modern example, not Abdil’s samovar. Resized.',
    creator: 'Asadi s',
    source: 'https://commons.wikimedia.org/wiki/File:Samovar_in_Borujerd_Iran.jpg',
    license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', modern: true,
  },
  additionalFigures: [
    {
      src: lavash, alt: 'Large sheets of thin flatbread stacked together',
      caption: 'Armenian lavash. Its thin sheets illustrate the kind of bread Fritz might have meant. Modern photograph, resized.',
      creator: 'Combrian', source: 'https://commons.wikimedia.org/wiki/File:Lavash_arm%C3%A9nien.jpg',
      license: 'CC0 1.0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/', modern: true,
    },
    {
      src: doogh, alt: 'A serving of the yogurt drink doogh',
      caption: 'Doogh served at an Iranian Azeri restaurant in Ankara. Modern photograph, resized.',
      creator: 'E4024', source: 'https://commons.wikimedia.org/wiki/File:Doogh_in_Ankara.jpg',
      license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', modern: true,
    },
  ],
} satisfies JournalEntry
