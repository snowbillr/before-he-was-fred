import type { JournalEntry } from '../../model'

export default {
  id: 'orient-express',
  section: 'transport',
  title: 'The Orient Express',
  icon: { paths: 'M3 5.5h18v9.5H3ZM5.5 8h3v3.5h-3ZM10.5 8h3v3.5h-3ZM15.5 8h3v3.5h-3ZM6.5 15v1.5M17.5 15v1.5', label: 'Orient' },
  travelled: [
    '5/istanbul-to-pythion',
  ],
  paragraphs: [
    'They left Turkey on the Orient Express, under guard. With an expulsion order in hand and after four hours held by the railway police, they were escorted aboard at about 10:30 p.m. and given a compartment of their own on the Orient Express, together with a policeman.[[p17-s08]][[p17-s13]][[p17-s17]][[p17-s20]]',
    'As it pulled out, a big, colorful poster read “Istanbul welcomes you!”[[p17-s21]] The policeman left them in the morning, one station before the Greek border at Pythion.[[p17-s23]] The express was late, and the connecting train to Athens had already gone.[[p17-s24]]',
  ],
} satisfies JournalEntry
