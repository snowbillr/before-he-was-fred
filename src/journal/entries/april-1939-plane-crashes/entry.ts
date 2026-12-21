import type { JournalEntry } from '../../model'
import turkishVultee from './turkish-vultee-v11gb.webp'

export default {
  id: 'april-1939-plane-crashes',
  section: 'notes',
  title: 'The April 1939 Turkish Plane Crashes',
  paragraphs: [
    'On Saturday, April 29, 1939, two Turkish military planes came down on their way home from the wedding celebrations of Iran’s Crown Prince Mohammad Reza Pahlavi and Princess Fawzia of Egypt. The Izmir paper Yeni Asır reported that heavy fog closed in around the planes over Tabriz. Istanbul’s İkdam reported that two airmen died on Iranian territory.',
    'The two men killed were mechanics, Ali Fethi Sülker and Sıddık Uyar. They were buried with military honors at Ağrı (Karaköse), in eastern Turkey, which is not where they died.',
    'Eight months later, in December, Fritz’s chauffeur pointed out a mountainside on the approach to Tabriz where he said the planes had crashed.[[p02-s13]] At Bazargan, Fritz and Strauss walked among wreckage that Fritz identified as those same planes, waiting there for the Turks to collect it.[[p04-s21]]',
  ],
  figure: {
    src: turkishVultee,
    alt: 'A single-engine monoplane with a long glazed canopy, a star and crescent on its tail, parked on a concrete apron beside open fields.',
    caption: 'A Vultee V-11-GB attack bomber in Turkish Air Force markings, in a manufacturer’s photograph from the late 1930s. The V-11 was one of the types the Turkish Air Force flew at the time.',
    creator: 'General Dynamics Convair Division photo / San Diego Air & Space Museum Archives (Ray Wagner Collection)', source: 'https://commons.wikimedia.org/wiki/File:Turkish_V-11-GB.jpg',
    license: 'No known restrictions', licenseUrl: 'https://www.flickr.com/commons/usage/',
  },
  sources: [
    { label: 'Yeni Asır (Izmir), May 2, 1939, p. 3: fog over Tabriz (Gaste Arşivi)', url: 'https://www.gastearsivi.com/gazete/yeni_asir/1939-05-02/3' },
    { label: 'İkdam (Istanbul), May 7, 1939, p. 3: two airmen killed on Iranian territory; funeral at Ağrı (Gaste Arşivi)', url: 'https://www.gastearsivi.com/gazete/ikdam_sabah_postasi/1939-05-07/3' },
    { label: 'Ağrı Governor’s Office statement on the Aviation Martyrs’ Monument: date and names (Haberin Adresi)', url: 'https://www.haberinadresi.com/agri-valiliginden-hava-sehitleri-aniti-aciklamasi-h44685-153696h' },
    { label: 'Fethi Sülker family aviation archive (tayyareci.com)', url: 'https://www.tayyareci.com/v2/arsiv/fethisulker.asp.html' },
    { label: 'Vultee V-11, operators including Turkey (Wikipedia)', url: 'https://en.wikipedia.org/wiki/Vultee_V-11' },
  ],
} satisfies JournalEntry
