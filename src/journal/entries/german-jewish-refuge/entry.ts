import type { JournalEntry } from '../../model'
import tehranMedicalFaculty from './tehran-medical-faculty.webp'

export default {
  id: 'german-jewish-refuge',
  section: 'notes',
  title: 'German-Jewish Refuge in 1930s Iran',
  paragraphs: [
    'After the Nazis took power in Germany, a considerable number of persecuted German-Jewish scholars and scientists began asking about asylum in Iran, according to Encyclopaedia Iranica’s “Germans in Persia.” A documentary study in the University of Tabriz’s history journal follows the Iranian government’s recruitment of German-Jewish physicians under Reza Shah, and shows how bureaucratic, political and legal obstacles held that effort back.',
    'Fritz’s letter gives one family’s account. He was grateful to have gotten his parents out of the “immediate danger zone,” and he hoped they would be comfortable in Tehran until they could make their own crossing.[[p01-s11]][[p01-s05]] On the road, Strauss described himself and Fritz as Jewish emigrants.[[p02-s21]] Iran provided refuge for some people, but that does not mean admission was open or that Fritz held any particular asylum status.',
  ],
  figure: {
    src: tehranMedicalFaculty,
    alt: 'Men in dark suits and white coats stand among dissecting tables in a hall hung with anatomical charts.',
    caption: 'Reza Shah and the physician Abol Ghassem Bakhtiar at the opening of the Faculty of Medicine of the new University of Tehran, about 1934, in the school’s anatomy hall. The government’s efforts to recruit German-Jewish physicians, described above, came in these same years of building modern medicine in Iran.',
    creator: 'Unknown photographer',
    source: 'https://commons.wikimedia.org/wiki/File:OpeningCeremony-TehranUMedicine.jpg',
    license: 'PD-Iran', licenseUrl: 'https://commons.wikimedia.org/wiki/Template:PD-Iran',
  },
  sources: [
    { label: 'Encyclopaedia Iranica, “Germany ix. Germans in Persia”', url: 'https://www.iranicaonline.org/articles/germany-ix/' },
    { label: '“German Jewish Physicians in Iran During Reza Shah Era: A Documentary Examination of Migration and Employment,” Iranian Islamic Period History (University of Tabriz)', url: 'https://tuhistory.tabrizu.ac.ir/article_20966.html?lang=en' },
  ],
} satisfies JournalEntry
