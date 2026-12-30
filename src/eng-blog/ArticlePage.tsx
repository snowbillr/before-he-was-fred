import { createElement, Suspense } from 'react'
import { coverHref } from '../story/model'
import { articleBodies, articles } from './articles'
import type { ArticleEntry } from './model'
import { articleHref, engBlogHref } from './routes'

/** The frame around every article: its title above, the next one below. */
export function ArticlePage({ article }: { article: ArticleEntry }) {
  const next = articles[articles.indexOf(article) + 1]
  return (
    <main className="eng-page eng-article">
      <header className="eng-article-header">
        <h1>{article.title}</h1>
        <p className="eng-dek">{article.dek}</p>
      </header>
      <Suspense fallback={<p className="eng-loading">Loading the article…</p>}>
        {createElement(articleBodies.get(article.slug)!)}
      </Suspense>
      <footer className="eng-article-footer">
        {next && (
          <p className="eng-next">
            Next: <a href={articleHref(next.slug)}>{next.title} <span aria-hidden="true">→</span></a>
          </p>
        )}
        <p><a href={engBlogHref}>All articles</a></p>
        <p><a href={coverHref}>Read Fritz’s story</a></p>
      </footer>
    </main>
  )
}
