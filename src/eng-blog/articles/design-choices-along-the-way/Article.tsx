import { ExternalLink } from '../../../story/ExternalLink'
import { chapterHref } from '../../../story/model'
import { articleHref } from '../../routes'
import { Versions } from './Versions'
import envelope from './icon-envelope.svg'
import face from './icon-face.webp'
import initials from './icon-initials.svg'
import stamp from './icon-stamp.svg'
import typewriter from './icon-typewriter.svg'
import journalEvidence from './journal-1-evidence.webp'
import journalFieldNotes from './journal-2-field-notes.webp'
import journalBooklet from './journal-3-booklet.webp'
import journalLeatherBook from './journal-4-leather-book.webp'
import journalPreview from './journal-5-preview.webp'
import letterDialog from './letter-dialog.webp'
import letterDialogPhone from './letter-dialog-phone.webp'
import letterPanel from './letter-panel.webp'
import letterPanelPhone from './letter-panel-phone.webp'
import letterScroll from './letter-scroll.webp'
import letterScrollPhone from './letter-scroll-phone.webp'
import map26 from './map-26.webp'
import map32 from './map-32.webp'
import map45 from './map-45.webp'
import passClear from './pass-clear.webp'
import passClearPhone from './pass-clear-phone.webp'
import passFrost from './pass-frost.webp'
import passFrostPhone from './pass-frost-phone.webp'
import quoteBar from './quote-bar.webp'
import quoteHandwriting from './quote-handwriting.webp'
import quoteItalics from './quote-italics.webp'
import quoteLine from './quote-line.webp'
import quoteMarked from './quote-marked.webp'
import quoteTypewriter from './quote-typewriter.webp'
import referenceBefore from './reference-before.webp'
import referenceHeavier from './reference-heavier.webp'
import referenceParagraph from './reference-paragraph.webp'
import referenceSpelled from './reference-spelled.webp'
import referenceTabs from './reference-tabs.webp'
import referenceUnderlined from './reference-underlined.webp'
import referencesMerged from './references-merged.webp'
import referencesRepeated from './references-repeated.webp'
import './choices.css'

const pull = (number: number) => `https://github.com/snowbillr/before-he-was-fred/pull/${number}`

const letters = [
  { id: 'panel', label: 'Side panel', src: letterPanel, phone: letterPanelPhone,
    note: 'On the site from November 28. One sentence at a time, close up, beside the story.',
    alt: 'A panel over the right half of the page: a close-up of the typed page with one sentence marked in yellow, and that sentence in German and English below' },
  { id: 'dialog', label: 'Centered window', src: letterDialog, phone: letterDialogPhone,
    note: 'As it was on December 15. The same close-up in a window over the story, now marking both cited sentences.',
    alt: 'A window in the middle of the dimmed page: the same close-up, with two sentences marked in the German and English below, and buttons for Prev, Next and Full page' },
  { id: 'scroll', label: 'One long scroll', src: letterScroll, phone: letterScrollPhone,
    note: 'On the site since December 19. The whole letter, opened at the cited sentence.',
    alt: 'A window headed “Fritz’s letter, page 8 of 20” with a row of page numbers, a photo of the page, and beside it the sentences one after another, German above English, with the cited ones marked' },
]

const journals = [
  { id: 'sidebar', label: 'Sidebar', src: journalEvidence,
    note: 'December 6. The letter’s side panel gets a second use: explaining which of two trucks was where on the night of the blizzard. A button on the card reads “Evidence: The two trucks”.',
    alt: 'A white panel headed “Evidence: The two trucks” covers the right of the dimmed map, with a box of text for each truck' },
  { id: 'notes', label: 'Field Notes', src: journalFieldNotes,
    note: 'December 13–14. “Evidence” becomes “Field Notes”, and by the end of the day there are 16 of them.',
    alt: 'The side panel, now headed “Field Notes: Food & Drink Along the Road”, filled from top to bottom with paragraphs' },
  { id: 'booklet', label: 'Booklet', src: journalBooklet,
    note: 'December 14–15. The panel becomes a journal that fills up as you read, with badges, border stamps and small dots for what’s new.',
    alt: 'An open booklet with a dark red edge: an introduction to Food & Drink on the left, a grid of boxed food badges on the right, and section ribbons down the side' },
  { id: 'leather', label: 'Leather book', src: journalLeatherBook,
    note: 'December 20–21. A leather cover, two equal pages and ribbons hanging below.',
    alt: 'The same Food & Drink pages in a worn leather cover, the badges drawn in thin rings on the paper and the ribbons hanging from the bottom edge' },
  { id: 'preview', label: 'In the story', src: journalPreview,
    note: 'December 24. Pointing at a word, or tapping it on a phone, shows a short preview on the card.',
    alt: 'The Qazvin card beside the map, with a small preview of the Borscht entry open under the word “borscht”' },
]

const quotes = [
  { id: 'italics', label: 'Italics', src: quoteItalics, note: 'On the site from December 23.',
    alt: 'The quote “Far and wide only mountains and vast amounts of snow” in large italics between the date and the summary' },
  { id: 'marked', label: 'Marked passage', src: quoteMarked, note: 'A prototype. The letter reader’s yellow marker, used on the English.',
    alt: 'The same quote in upright type, marked in yellow' },
  { id: 'line', label: 'Whole lines', src: quoteLine, note: 'A prototype. The German cut from the scan as whole pieces, too small to read on a phone.',
    alt: 'Two very small strips of typed German above the quote in italics' },
  { id: 'typewriter', label: 'Cut into phrases', src: quoteTypewriter, note: 'On the site from December 24, with the English in the typewriter face.',
    alt: 'Four larger strips of typed German on three rows, with the English below in typewriter lettering' },
  { id: 'handwriting', label: 'Handwriting', src: quoteHandwriting, note: 'A prototype. This handwriting is a font, not Fritz’s.',
    alt: 'The same strips with the English below in blue handwriting' },
  { id: 'bar', label: 'Red bar', src: quoteBar, note: 'On the site since December 26.',
    alt: 'The strips and an italic English translation, joined by a red bar down the left side' },
]

const references = [
  { id: 'before', label: 'Before', src: referenceBefore, note: 'As it was on the site until December 24.',
    alt: 'The Karaköse card, with a small raised red “p. 7” after some sentences' },
  { id: 'underlined', label: 'Underlined', src: referenceUnderlined, note: 'A prototype. Larger, on the line, with an underline.',
    alt: 'The same card with each “p. 7” larger and underlined' },
  { id: 'tabs', label: 'Paper tabs', src: referenceTabs, note: 'A prototype. Clear, but large in a paragraph that has several.',
    alt: 'The same card with each “p. 7” on a small tan tab beside an envelope icon' },
  { id: 'spelled', label: 'Spelled out', src: referenceSpelled, note: 'A prototype. It says what the link opens.',
    alt: 'The same card with each reference written “(letter, p. 7)”' },
  { id: 'paragraph', label: 'One a paragraph', src: referenceParagraph, note: 'A prototype. It no longer shows which sentence the page supports.',
    alt: 'The same card with one wide button after the first paragraph, “Read in Fritz’s letter, p. 7”' },
  { id: 'heavier', label: 'Heavier', src: referenceHeavier, note: 'The version we chose, on the site since December 24.',
    alt: 'The same card with the small raised “p. 7” in thicker strokes' },
]

const passes = [
  { id: 'frost', label: 'With frost', src: passFrost, phone: passFrostPhone, note: 'On the site until December 13.',
    alt: 'The blizzard card and map with a pale blue glow around the edges of the screen, fading the title bar, the date and part of the text' },
  { id: 'clear', label: 'Without', src: passClear, phone: passClearPhone, note: 'The same card after the frost was removed.',
    alt: 'The same card and map with no glow, and all the text dark' },
]

const maps = [
  { share: '45%', src: map45, alt: 'A phone screen with the map across nearly half of it and the Hasankale card lying over the map’s lower edge' },
  { share: '32%', src: map32, alt: 'The same card below a map about a third of the screen tall' },
  { share: '26%', src: map26, alt: 'The same card below a map about a quarter of the screen tall, with more of the card’s photo in view' },
]

const icons = [
  { name: 'Plain F', src: initials },
  { name: 'Stamp, used December 19–21', src: stamp },
  { name: 'Envelope', src: envelope },
  { name: 'Typed F', src: typewriter },
  { name: 'Fritz, used since December 21', src: face },
]

export default function Article() {
  return (
    <>
      <p>In mid-December, a paragraph in <a href={chapterHref(3, 'tahir-whiteout')}>the blizzard chapter</a> ended like this: “p. 8 p. 8 p. 8 p. 8 p. 8 p. 8”. Each was a separate link, and all six opened the same page of the letter.</p>
      <p>There was a reason for it. The story is told from a letter typed in 1940, and every claim cites the exact sentences it rests on. That paragraph rested on six sentences, so it got six links. It was correct, and it was unpleasant to read.</p>
      <figure className="eng-picture">
        <div className="choices-row choices-pair">
          <div><p>One link a sentence</p><img src={referencesRepeated} alt="A card whose first paragraph ends with six small red links in a row, each reading “p. 8”" width={700} height={994} loading="lazy" /></div>
          <div><p>One link a claim</p><img src={referencesMerged} alt="The same card, with a single “p. 8” at the end of the paragraph" width={700} height={994} loading="lazy" /></div>
        </div>
        <figcaption>The same card before and after December 15. Its 21 links became 6.</figcaption>
      </figure>
      <p>Now neighboring citations become <ExternalLink href={pull(59)}>one link</ExternalLink>, and opening it marks all the sentences together. In the six chapters’ text, 574 links became 282, and no citation was lost.</p>
      <p>Much of the site was made this way: we built something reasonable, used it, and found out what was wrong. Here are seven more choices we changed, with pictures of what came before.</p>

      <h2>Reading the letter</h2>
      <p>In our planning documents, a citation was a link to the page’s data file on GitHub. On the site it had to open the letter itself, photo and translation together.</p>
      <p>The <ExternalLink href={pull(4)}>first version on the site</ExternalLink> opened a panel at the side of the map. It showed a close-up of the cited sentence on the photographed page, with the German and English below. “Prev” and “Next” moved one sentence at a time. Only one of the 18 surviving pages could show its highlight then. <a href={articleHref('highlighting-a-1940-letter')}>Another article</a> explains how the rest got theirs.</p>
      <p>A day later came a <ExternalLink href={pull(7)}>second reader</ExternalLink>, for the whole letter, which turned one page at a time. In December both moved from the side to a <ExternalLink href={pull(42)}>window in the middle</ExternalLink> of the screen, shared with the new journal. How they read didn’t change.</p>
      <p>Both had the same trouble: you had to keep clicking. Some sentences are very short: “So we drove on.” took one click to reach and another to leave.</p>
      <Versions title="The same citation in three versions of the reader" versions={letters} start={0}
        size={{ width: 1500, height: 962 }} phoneSize={{ width: 700, height: 1515 }}
        caption="This link is on the Eleşkirt → Türkali card in Chapter 3, after a telephone call to ask about the road ahead. Switch between the versions and compare how large the typed page is with how much of the letter you can read around it." />
      <p>On December 19 the whole letter became <ExternalLink href={pull(64)}>one continuous scroll</ExternalLink>. The sentence about a third of the way down the window is highlighted, both in the text and on the photo beside it, so scrolling does what “Next” used to do. On a phone the photo is a strip above the text that follows along.</p>
      <p>For a few hours, citations still opened the old close-up, with a “Keep reading” button that led to the scroll. That left two ways to read one letter. Later the same day <ExternalLink href={pull(71)}>citations opened the scroll too</ExternalLink>, at the cited sentence, and the close-up was removed.</p>
      <p>Making it land on the right sentence took one more fix. The window opens with a small animation, growing from 98.5% of its size. We measured where to scroll while it was still growing, so the cited sentence could stop a pixel short and the one above it lit up instead. The jump now allows for the animation.</p>
      <p>We did lose something. In a window 1,200 pixels wide, the old close-up drew the scan at 70% of its size. The scroll fits the whole page in, at 51%. You can see where a sentence sits on the page, but the typing is hard to read there, and nothing enlarges it.</p>
      <p>Two smaller problems remain. Someone using a keyboard can scroll the letter or jump between pages, but can’t step from sentence to sentence. We left that out to avoid hundreds of stops for the Tab key. And on a phone, jumping to the note about the lost pages 18 and 19 can show “Page 20 of 20” at the top, because the note is so short that page 20 is already on the reading line.</p>

      <h2>From a sidebar to a journal</h2>
      <p>The story’s side notes took five shapes in under three weeks. They began in the same side panel as the letter, as a single explanation of the two trucks in the blizzard. A week later there were 16. Some tried to cover the whole journey, and the note on food was one long page with a button on 37 different cards.</p>
      <Versions title="Five shapes for the side notes" versions={journals} start={0} size={{ width: 1360, height: 850 }}
        caption="The site after each of five changes. The second, third and fourth all show Food & Drink, so compare how the same notes are laid out." />
      <p>So the panel <ExternalLink href={pull(47)}>became a journal</ExternalLink>. The food note was split into 36 badges, each collected when you reach the card that mentions it, and border crossings left stamps. Within a day, a “Reset journal” button and a pop-up for every find were gone again.</p>
      <p>The booklet still looked like web boxes on cream paper. Four rounds of prototypes led to the <ExternalLink href={pull(90)}>leather book</ExternalLink>. The buttons left the cards, and words in the story became the links.</p>
      <p>Few readers opened it, though. So <ExternalLink href={pull(107)}>the entries now come to them</ExternalLink>, as previews on the cards, and each chapter but the last ends with a few you haven’t opened.</p>

      <h2>Quotes that looked like the text around them</h2>
      <p>On December 23 each chapter’s opening card gained <ExternalLink href={pull(103)}>a line from the letter</ExternalLink>, in large italics. It looked too much like the summary below it.</p>
      <p>We tried six other treatments in a prototype we didn’t publish. The one we liked cut the German sentence out of the scan, like a strip of paper. The scans are only 750 pixels wide, though, and a whole typed line shrunk to fit a phone was too small to read.</p>
      <p>A second round cut each line into phrases. Short strips can wrap onto new rows as words do, so they stay large. <ExternalLink href={pull(106)}>Those went onto the site</ExternalLink>.</p>
      <Versions title="One quote, six ways" versions={quotes} start={3} size={{ width: 670, height: 804 }}
        caption="The opening card of Chapter 3. Three of these were on the site and three were prototypes. Try “Whole lines” and then “Cut into phrases” to see what the shorter strips gain on a phone." />
      <p>The English under the strips was harder. Italics still blended in. Red looked like a link. Handwriting could be taken for Fritz’s own, and this is a typed letter. We chose the typewriter face.</p>
      <p>It lasted two days. On December 26 the translation <ExternalLink href={pull(112)}>went back to italics</ExternalLink>, close to where it began, with a red bar down the side of both languages. The bar now does the job we had been asking the lettering to do: it separates the quote from the rest and ties the translation to the German.</p>
      <p>The strips are still a little soft, because they are enlarged from small photos. Sharper ones would need better photos of the letter.</p>

      <h2>Links that were easy to miss</h2>
      <p>Even merged, the page references were easy to miss, especially for older readers. They are set at only 11 pixels. They were already set in bold, but the typewriter font has no bold version, and the browser’s imitation barely shows at that size.</p>
      <Versions title="Making “p. 7” easier to see" versions={references} start={2} size={{ width: 700, height: 910 }}
        caption="Prototypes made with the Karaköse card from Chapter 3. Compare “Before” with “Heavier”, then try the others and see how much they interrupt the sentences." />
      <p>The paper tabs were the clearest, and we tried them in five sizes. But this card has eight references, and eight tabs take over the text. One button a paragraph is calmer, but you can no longer tell which sentence the page supports.</p>
      <p>So we <ExternalLink href={pull(110)}>kept the size and position</ExternalLink>, and added a thin stroke around each letter to give it real weight. The area that responds to a finger also grew, from 17 pixels tall to 30.</p>
      <p>We’d still question this one. It is the smallest change of the set, and “p. 7” still doesn’t say what it opens.</p>

      <h2>Frost on the screen</h2>
      <p>The first design gave the winter part of the journey some weather. On many of the winter cards, a pale blue frost crept in from the edges of the screen. At the Iranian border and in New York there was a cream-colored haze instead, and the photo started out blurred and cleared as you reached it.</p>
      <Versions title="The Tahir Pass, with and without frost" versions={passes} start={0}
        size={{ width: 1300, height: 834 }} phoneSize={{ width: 640, height: 1385 }}
        caption="The same card on either side of the change. As you switch, watch the edges of the screen, where text runs under the frost." />
      <p>Both effects <ExternalLink href={pull(31)}>came off on December 13</ExternalLink>, along with the setting that controlled them. They just looked bad. The frost also lay over the text as well as the map, and faded whatever was near the edge.</p>

      <h2>How much of a phone the map gets</h2>
      <p>On a wide screen the map sits beside the cards. On a phone it is pinned to the top and the cards scroll below it, so every row of pixels the map takes is lost to the story.</p>
      <figure className="eng-picture">
        <div className="choices-row choices-maps">
          {maps.map(({ share, src, alt }) => <div key={share}><p>{share}</p><img src={src} alt={alt} width={600} height={1298} loading="lazy" /></div>)}
        </div>
        <figcaption>The Hasankale card at first, after December 13 and after December 21, on a screen 390 pixels wide and 844 tall. The percentage is the map’s share of the height.</figcaption>
      </figure>
      <p>The map first took 45% of the height, and cards slid up over it, covering part of it. On December 13 we <ExternalLink href={pull(32)}>put the map on top</ExternalLink>, so that cards pass under its edge, and cut it to 32%. The space between cards shrank too, from nearly a whole screen to a small gap.</p>
      <p>A week later we compared 32%, 26% and 22%. At 22% the place names crowded each other on some legs of the journey, so <ExternalLink href={pull(93)}>it is now 26%</ExternalLink>, with limits for very short and very tall screens. On this phone that takes the map from 270 pixels to 219, enough for one or two more lines of the story.</p>
      <p>A smaller map also has less room for labels, and <a href={articleHref('a-map-you-move-by-reading')}>the camera</a> has to fit each leg into it.</p>

      <h2>An icon 16 pixels wide</h2>
      <p>The icon in a browser tab is often drawn 16 pixels wide. We drew four: a plain F, a rubber stamp, an envelope and a typed F.</p>
      <figure className="eng-picture">
        <ul className="choices-icons">
          {icons.map(({ name, src }) => (
            <li key={name}>
              <div className="choices-icon-sizes">{[64, 32, 16].map((size) => <img key={size} src={src} alt="" width={size} height={size} style={{ width: size }} loading="lazy" />)}</div>
              {name}
            </li>
          ))}
        </ul>
        <figcaption>Each icon at 64, 32 and 16 pixels. Compare the smallest ones, which are the size of a browser tab’s.</figcaption>
      </figure>
      <p>We <ExternalLink href={pull(67)}>chose the stamp</ExternalLink>, which matches the passport stamps in the journal, although its worn edge was the least clear of the four when small. Two days later <ExternalLink href={pull(100)}>Fritz’s face replaced it</ExternalLink>, cropped from the photo on his 1940 Declaration of Intention. It was far more interesting, and more personal.</p>
      <p>It is also harder still to make out at 16 pixels. We raised the contrast and cropped closely, stopping at the collar so that his chin isn’t cut off. In a row of tabs, his dark hair is most of what you see. On a phone’s home screen, where the icon is far larger, you can see who it is.</p>
    </>
  )
}
