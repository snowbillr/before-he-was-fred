import type { JournalEntry } from '../../model'

export default {
  id: 'bosphorus-ferry',
  section: 'transport',
  title: 'The Bosphorus ferry',
  subtitle: '“Fähre”',
  icon: { paths: 'M3 13.5h18l-2.5 4h-13ZM6 13.5V10h11v3.5M10 10V6.5h3V10M3 20.5c1.5 0 1.5-1 3-1s1.5 1 3 1 1.5-1 3-1 1.5 1 3 1 1.5-1 3-1 1.5 1 3 1' },
  travelled: [
    '5/haydarpasa-to-galata',
  ],
  paragraphs: [
    'At Haydarpaşa, the end of the line on Istanbul’s Asian shore, the ferry was barely 20 m from the station.[[p15-s19]] “Over there, in the rain, lay Europe.”[[p15-s20]]',
    'Fritz wrote of the crossing: “We took leave of the continent that had granted us asylum for almost 3 years, and after 20 minutes reached Europe at Galata on the Golden Horn.”[[p15-s21]]',
  ],
} satisfies JournalEntry
