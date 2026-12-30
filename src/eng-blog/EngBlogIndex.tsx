import { coverHref } from '../story/model'
import type { ArticleEntry } from './model'
import { JournalHistory } from './JournalHistory'
import { articleHref } from './routes'
import './eng-index.css'

/** Every date and fact here is from the repository's history: `git log` and the pull requests. */
const history = [
  {
    date: 'September 15–17, 2026',
    text: 'The first commits hold photographs of the letter’s surviving pages, an English translation and a design document, then a skeleton React page.',
  },
  {
    date: 'November 27–28',
    text: 'After a ten-week gap, the plan is redrawn as six chapters of stops and travel legs. The German of all 18 surviving pages is transcribed, and each sentence gets an ID that citations can point to. The English is corrected against it.',
  },
  {
    date: 'November 28–30',
    text: 'Chapter 3, the blizzard on the Tahir Pass, is built first, along with the map, the story cards and a guide to adding chapters. The other five follow its pattern a day later. The site is published on the 30th.',
  },
  {
    date: 'December',
    text: 'The letter’s scans are measured so that a citation can highlight its sentence on every page. The map gains rivers and shaded mountains, then finer terrain for close views. Side notes grow into a journal that readers fill as they go.',
  },
]

export function EngBlogIndex({ articles }: { articles: ArticleEntry[] }) {
  return (
    <main className="eng-index">
      <div>
        <header className="eng-index-intro">
          <h1>How this site works</h1>
          <p>
            In December 1939, Fritz Riesenfeld left Tehran for New York. He described the journey in a long typed
            letter to his parents, begun on the road on Christmas Day and taken up again in Brooklyn that February.
          </p>
          <p>
            This site tells the story through that letter, beside a map that follows your reading. These articles
            explain how parts of it work, for programmers who are new to maps and image processing.
          </p>
          <a className="eng-index-story" href={coverHref}>Read Fritz’s story <span aria-hidden="true">→</span></a>
        </header>
      </div>
      <ul className="eng-index-articles">
        {articles.map(({ slug, title, dek, image }) => (
          <li key={slug}>
            {image && <img src={image.src} alt={image.alt} width={image.width} height={image.height} />}
            <h2><a href={articleHref(slug)}>{title}</a></h2>
            <p>{dek}</p>
          </li>
        ))}
      </ul>
      <section className="eng-index-history" aria-labelledby="eng-index-history">
        <h2 id="eng-index-history">How it was built</h2>
        <dl>
          {history.map(({ date, text }) => <div key={date}><dt>{date}</dt><dd>{text}</dd></div>)}
        </dl>
      </section>
      <JournalHistory />
    </main>
  )
}
