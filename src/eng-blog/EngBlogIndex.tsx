import type { ArticleEntry } from './model'
import { articleHref } from './routes'

export function EngBlogIndex({ articles }: { articles: ArticleEntry[] }) {
  return (
    <main className="eng-page eng-index">
      <h1>How this site works</h1>
      <ul>
        {articles.map(({ slug, title, dek }) => (
          <li key={slug}><a href={articleHref(slug)}>{title}</a><p>{dek}</p></li>
        ))}
      </ul>
    </main>
  )
}
