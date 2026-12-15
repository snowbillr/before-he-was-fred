import type { JournalEntry } from '../../model'
import vulteeV11 from './vultee-v11.png'

export default {
  id: 'april-1939-plane-crashes',
  section: 'notes',
  title: 'The April 1939 Turkish Plane Crashes',
  paragraphs: [
    'On Saturday, April 29, 1939, two Turkish military planes came down on their way home from the wedding celebrations of Iran’s Crown Prince Mohammad Reza Pahlavi and Princess Fawzia of Egypt. The Izmir paper Yeni Asır reported that heavy fog closed in around the planes over Tabriz. Istanbul’s İkdam reported that two airmen died on Iranian territory. Exactly where each plane came down is not known.',
    'The two men killed were mechanics, Ali Fethi Sülker and Sıddık Uyar. They were buried with military honors at Ağrı (Karaköse), in eastern Turkey, which is not where they died.',
    'Eight months later, in December, Fritz’s chauffeur pointed out a mountainside on the approach to Tabriz where he said the planes had crashed.[[p02-s13]] At Bazargan, Fritz and Strauss walked among wreckage that Fritz identified as those same planes, waiting there for the Turks to collect it.[[p04-s21]] Neither the chauffeur’s story nor the wreckage at the border shows where the planes actually came down.',
  ],
  figure: {
    src: vulteeV11,
    alt: 'Technical line drawing of an aircraft from above, from the side, and from the front.',
    caption: 'A 1943 U.S. naval intelligence drawing of the Vultee V-11, an attack bomber the Turkish Air Force bought in the late 1930s. The 1939 newspaper reports do not name the type of the two planes that crashed, so this is not a picture of either one.',
    creator: 'U.S. Office of Naval Intelligence',
    source: 'https://commons.wikimedia.org/wiki/File:Vultee_V-11_3-view_line_drawing.png',
    license: 'Public domain', licenseUrl: 'https://commons.wikimedia.org/wiki/Template:PD-USGov-Military',
    diagram: true,
  },
  sources: [
    { label: 'Yeni Asır (Izmir), May 2, 1939, p. 3: fog over Tabriz (Gaste Arşivi)', url: 'https://www.gastearsivi.com/gazete/yeni_asir/1939-05-02/3' },
    { label: 'İkdam (Istanbul), May 7, 1939, p. 3: two airmen killed on Iranian territory; funeral at Ağrı (Gaste Arşivi)', url: 'https://www.gastearsivi.com/gazete/ikdam_sabah_postasi/1939-05-07/3' },
    { label: 'Ağrı Governor’s Office statement on the Aviation Martyrs’ Monument: date and names (Haberin Adresi)', url: 'https://www.haberinadresi.com/agri-valiliginden-hava-sehitleri-aniti-aciklamasi-h44685-153696h' },
    { label: 'Fethi Sülker family aviation archive (tayyareci.com)', url: 'https://www.tayyareci.com/v2/arsiv/fethisulker.asp.html' },
    { label: 'Vultee V-11, operators including Turkey (Wikipedia)', url: 'https://en.wikipedia.org/wiki/Vultee_V-11' },
  ],
} satisfies JournalEntry
