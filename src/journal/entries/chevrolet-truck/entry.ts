import type { JournalEntry } from '../../model'
// TODO(image): download https://upload.wikimedia.org/wikipedia/commons/e/e4/CH-NB_-_Persien-_Strassenszene_%28Lokalisierung_unsicher%29_-_Annemarie_Schwarzenbach_-_SLA-Schwarzenbach-A-5-07-183.jpg
// resize it to ~1280px wide, save it as ./persian-truck-1935.webp, then uncomment this import and the figure below.
// import persianTruck from './persian-truck-1935.webp'

export default {
  id: 'chevrolet-truck',
  section: 'transport',
  title: 'The Chevrolet',
  icon: { paths: 'M3 5.5h10v9H3ZM13 8.5h4l3 3v3h-7ZM14.5 8.5v3H20M5 14.5a1.6 1.6 0 1 0 3.2 0M14.8 14.5a1.6 1.6 0 1 0 3.2 0', label: 'Chev.' },
  paragraphs: [
    'In Tabriz, Fritz and Strauss settled the trip to Trabzon on the Black Sea for 130 toman. It was to be made in a 1.5-ton Chevrolet truck with room for three.[[p02-s22]][[p02-s23]] Their luggage was loaded at once, but the firm’s manager, Abdil, rode in it as far as Bazargan, so the two travelers followed by bus.[[p02-s24]] The Chevrolet kept turning up beside them: in Khoy, and again about 10 km before Maku.[[p03-s05]][[p03-s15]]',
    'They first rode in it on the morning they left Maku. With room for only three, the chauffeur, Ismael, had to sit on the mudguard.[[p03-s31]][[p03-s32]] At the Turkish border the customs men took two brand-new tires from the chauffeur and searched the truck down to the smallest detail.[[p04-s32]] Ismael had to go back to Gürbulak about the tires, and the travelers went on in a {{ford-truck|Ford}}.[[p05-s14]][[p05-s15]]',
    'A second Chevrolet followed the Ford, carrying Strauss’s large luggage.[[p05-s18]] Lighter, it squeezed past the stuck Ford in the night, then stuck fast itself when its gasoline ran out.[[p05-s49]][[p06-s02]][[p06-s03]] Two days later its fat chauffeur came running toward their sled: the truck had gone off the road and overturned, and its sacks of goods lay scattered in the snow with Strauss’s suitcases.[[p07-s19]][[p07-s22]][[p07-s23]]',
  ],
  // figure: {
  //   src: persianTruck, alt: 'A truck carrying passengers on a bare country road in Persia',
  //   caption: 'A truck carrying passengers on a bare country road in Persia, 1935, a few years before Fritz rode the Chevrolet out of Maku.',
  //   creator: 'Annemarie Schwarzenbach / Swiss National Library',
  //   source: 'https://commons.wikimedia.org/wiki/File:CH-NB_-_Persien-_Strassenszene_(Lokalisierung_unsicher)_-_Annemarie_Schwarzenbach_-_SLA-Schwarzenbach-A-5-07-183.jpg',
  //   license: 'Public domain', licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/',
  // },
} satisfies JournalEntry
