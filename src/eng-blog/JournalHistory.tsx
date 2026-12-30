import evidence from './journal-history/1-evidence.webp'
import fieldNotes from './journal-history/2-field-notes.webp'
import booklet from './journal-history/3-booklet.webp'
import leatherBook from './journal-history/4-leather-book.webp'
import preview from './journal-history/5-preview.webp'

/** The pictures are screenshots of the site built from the commit that merged each pull request: #18, #34, #47, #90 and #107. */
const stages = [
  {
    date: 'December 6',
    title: 'A sidebar',
    text: 'The letter already opens in a panel at the side of the map. The panel gets a second use: explaining which of two trucks was where on the night of the blizzard. A button on the card reads “Evidence: The two trucks”.',
    src: evidence,
    alt: 'A white panel headed “Evidence: The two trucks” covers the right of the dimmed map, with a box of text for each truck',
  },
  {
    date: 'December 13–14',
    title: 'Field Notes',
    text: '“Evidence” becomes “Field Notes”, and by the end of the day there are 16 of them. Some try to cover the whole journey. The note on food is a single long page, with a button on 37 different cards.',
    src: fieldNotes,
    alt: 'The side panel, now headed “Field Notes: Food & Drink Along the Road”, filled from top to bottom with paragraphs',
  },
  {
    date: 'December 14–15',
    title: 'A booklet to fill',
    text: 'Six pull requests turn the panel into a journal. The food note is split into 36 badges, each collected as the reader reaches the card that mentions it, and border crossings leave stamps. Within a day, a “Reset journal” button and a pop-up for every find are gone again. Small dots mark what’s new.',
    src: booklet,
    alt: 'An open booklet with a dark red edge: an introduction to Food & Drink on the left, a grid of boxed food badges on the right, and section ribbons down the side',
  },
  {
    date: 'December 20–21',
    title: 'A leather book',
    text: 'The booklet still looks like web boxes on cream paper. Four rounds of prototypes lead to a leather cover, two equal pages and ribbons hanging below. The Field Notes buttons leave the cards, and the words in the story become the links.',
    src: leatherBook,
    alt: 'The same Food & Drink pages in a worn leather cover, the badges drawn in thin rings on the paper and the ribbons hanging from the bottom edge',
  },
  {
    date: 'December 24',
    title: 'Back beside the story',
    text: 'Few readers open the journal, so its entries come to them: pointing at a word, or tapping it on a phone, shows a short preview on the card. Each chapter but the last now ends with a few entries the reader hasn’t opened.',
    src: preview,
    alt: 'The Qazvin card beside the map, with a small preview of the Borscht entry open under the word “borscht”',
  },
]

export function JournalHistory() {
  return (
    <section className="eng-index-history" aria-labelledby="eng-index-journal">
      <div>
        <h2 id="eng-index-journal">From a sidebar to a journal</h2>
        <p>The story’s side notes took five shapes in under three weeks.</p>
      </div>
      <ol className="eng-index-stages">
        {stages.map(({ date, title, text, src, alt }) => (
          <li key={title}>
            <img src={src} alt={alt} width={1360} height={850} loading="lazy" />
            <p className="eng-index-date">{date}</p>
            <h3>{title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
