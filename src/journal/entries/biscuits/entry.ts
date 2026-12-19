import type { JournalEntry } from '../../model'
// TODO(image): download https://upload.wikimedia.org/wikipedia/commons/2/2b/Huntley_%26_Palmers_Biscuits_tin%2C_pic3.JPG
// resize it to ~1280px wide, save it as ./huntley-palmers-tin.webp, then uncomment this import and the figure below.
// import biscuitTin from './huntley-palmers-tin.webp'

export default {
  id: 'biscuits',
  section: 'food',
  title: 'Biscuits',
  icon: { paths: 'M12 4a8 8 0 1 0 0 16 8 8 0 1 0 0-16ZM12 6.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 1 0 0-11M10 10.5h.01M14 10.5h.01M12 12.5h.01M10 14.5h.01M14 14.5h.01' },
  paragraphs: [
    'Biscuits were part of the haul at the Çetinkaya junction, bought with bread, smoked meat, peanuts and figs.[[p14-s25]] They drank plenty of tea there too, before boarding the train to Sivas.[[p14-s26]]',
  ],
  // figure: {
  //   src: biscuitTin, alt: 'An old Huntley & Palmers biscuit tin',
  //   caption: 'An old Huntley & Palmers biscuit tin. The British firm’s biscuits were sold far beyond Britain in the period; biscuits were among the provisions bought at Çetinkaya. Modern photograph.',
  //   creator: 'Alf van Beem', source: 'https://commons.wikimedia.org/wiki/File:Huntley_%26_Palmers_Biscuits_tin,_pic3.JPG',
  //   license: 'CC0 1.0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/', modern: true,
  // },
} satisfies JournalEntry
