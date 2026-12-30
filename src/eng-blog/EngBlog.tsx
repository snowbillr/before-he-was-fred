import { useEffect, useLayoutEffect } from 'react'
import { coverHref } from '../story/model'
import { ArticlePage } from './ArticlePage'
import { articles } from './articles'
import { EngBlogIndex } from './EngBlogIndex'
import { engBlogHref } from './routes'
import './eng-blog.css'

/** The engineering blog: its index, or the article the address names. */
export default function EngBlog({ slug }: { slug?: string }) {
  const article = articles.find((entry) => entry.slug === slug)

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [slug])

  useEffect(() => {
    const title = document.title
    document.title = `${article?.title ?? 'Engineering blog'} · Before He Was Fred`
    return () => { document.title = title }
  }, [article])

  return (
    <div className="eng-blog">
      <header className="eng-topbar">
        <a href={coverHref}>Before He Was Fred</a>
        <a href={engBlogHref} aria-current={slug ? undefined : 'page'}>Engineering blog</a>
      </header>
      {article ? <ArticlePage key={article.slug} article={article} />
        : slug ? <main className="eng-page"><h1>Article not found</h1><p><a href={engBlogHref}>See all the articles</a></p></main>
          : <EngBlogIndex articles={articles} />}
    </div>
  )
}
