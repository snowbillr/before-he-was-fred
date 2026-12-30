import { lazy } from 'react'
import type { ComponentType } from 'react'
import type { ArticleEntry, ArticleMeta } from './model'

/** Articles are found by folder: `articles/<slug>/meta.ts` and `articles/<slug>/Article.tsx`. */
const metas = import.meta.glob<ArticleMeta>('./articles/*/meta.ts', { eager: true, import: 'default' })
const bodies = import.meta.glob<{ default: ComponentType }>('./articles/*/Article.tsx')

export const articles: ArticleEntry[] = Object.entries(metas)
  .map(([path, meta]) => ({ ...meta, slug: path.split('/')[2] }))
  .sort((a, b) => a.order - b.order)

/** Each article's text and demos, in a chunk of their own. */
export const articleBodies = new Map(articles.map(({ slug }) => [slug, lazy(bodies[`./articles/${slug}/Article.tsx`])]))
