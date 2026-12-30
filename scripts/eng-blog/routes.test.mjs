import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createServer } from 'vite'
import { articleHref, engBlogHref, parseEngBlogHash } from '../../src/eng-blog/routes.ts'

test('eng blog addresses name the index or an article', () => {
  assert.deepEqual(parseEngBlogHash(engBlogHref), { slug: undefined })
  assert.deepEqual(parseEngBlogHash(`${engBlogHref}/`), { slug: undefined })
  assert.deepEqual(parseEngBlogHash(articleHref('a-map')), { slug: 'a-map' })
  for (const hash of ['', '#/', '#/chapter/4', '#/engineering-blogs', '#/engineering-blog/a/b']) assert.equal(parseEngBlogHash(hash), null)
})

test('the eng blog index links every article, in order', async () => {
  const server = await createServer({ appType: 'custom', logLevel: 'error', server: { middlewareMode: true } })
  try {
    const { articles } = await server.ssrLoadModule('/src/eng-blog/articles.ts')
    const { EngBlogIndex } = await server.ssrLoadModule('/src/eng-blog/EngBlogIndex.tsx')
    assert.deepEqual(articles.map(({ order }) => order), articles.map((_, i) => i + 1))
    const html = renderToStaticMarkup(createElement(EngBlogIndex, { articles }))
    const links = [...html.matchAll(/href="(#\/engineering-blog\/[^"]+)"/g)].map(([, href]) => href)
    assert.deepEqual([...new Set(links)], articles.map(({ slug }) => articleHref(slug)))
  } finally {
    await server.close()
  }
})
