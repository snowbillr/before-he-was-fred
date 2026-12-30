import assert from 'node:assert/strict'
import { after, before, test } from 'node:test'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createServer } from 'vite'
import { coverHref } from '../../src/story/model.ts'

let server
let render
before(async () => {
  server = await createServer({ appType: 'custom', logLevel: 'error', server: { middlewareMode: true } })
  const { EngBlogIndex } = await server.ssrLoadModule('/src/eng-blog/EngBlogIndex.tsx')
  render = (articles) => renderToStaticMarkup(createElement(EngBlogIndex, { articles }))
})
after(() => server.close())

const plain = { slug: 'plain', order: 1, title: 'A plain article', dek: 'No picture yet.' }
const pictured = { slug: 'pictured', order: 2, title: 'A pictured article', dek: 'With one.', image: { src: '/p.webp', alt: 'A mountain', width: 1200, height: 750 } }

test('the eng blog index shows each article’s title, dek and picture, and copes without one', () => {
  const html = render([plain, pictured])
  for (const { title, dek } of [plain, pictured]) assert.ok(html.includes(title) && html.includes(dek))
  assert.deepEqual(html.match(/<ul class="eng-index-articles">.*?<\/ul>/s)[0].match(/<img [^>]*>/g), ['<img src="/p.webp" alt="A mountain" width="1200" height="750"/>'])
})

test('the eng blog index links to the story', () => {
  assert.ok(render([plain]).includes(`href="${coverHref}"`))
})

test('the eng blog index’s introduction and histories stay short: 400–600 words', () => {
  const words = render([]).replace(/<[^>]+>/g, ' ').trim().split(/\s+/).length
  assert.ok(words >= 400 && words <= 600, `${words} words`)
})
