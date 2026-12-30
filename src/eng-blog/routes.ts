export const engBlogHref = '#/engineering-blog'

export function articleHref(slug: string) {
  return `${engBlogHref}/${slug}`
}

/** `{}` is the blog's index, `{ slug }` an article; null is not a blog address. */
export function parseEngBlogHash(hash: string): { slug?: string } | null {
  const match = /^#\/engineering-blog(?:\/([a-z0-9]+(?:-[a-z0-9]+)*))?\/?$/.exec(hash)
  return match ? { slug: match[1] } : null
}
