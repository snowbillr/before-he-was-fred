/** What the index and the page header say about an article; its folder name is its slug. */
export interface ArticleMeta {
  /** Position in the series, from 1. */
  order: number
  title: string
  /** One or two sentences under the title, on the article and on the index. */
  dek: string
  /** The article's picture on the index, imported from its own folder. */
  image?: { src: string; alt: string; width: number; height: number }
}

export interface ArticleEntry extends ArticleMeta {
  slug: string
}
