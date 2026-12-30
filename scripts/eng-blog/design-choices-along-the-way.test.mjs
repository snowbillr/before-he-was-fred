import assert from 'node:assert/strict'
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { after, before, test } from 'node:test'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createServer } from 'vite'

const folder = '/src/eng-blog/articles/design-choices-along-the-way'
const files = new URL(`../..${folder}/`, import.meta.url)
let server
let html
before(async () => {
  server = await createServer({ appType: 'custom', logLevel: 'error', server: { middlewareMode: true } })
  const { default: Article } = await server.ssrLoadModule(`${folder}/Article.tsx`)
  html = renderToStaticMarkup(createElement(Article))
})
after(() => server.close())

test('the design article keeps to the brief’s length, and its pictures stay modest', () => {
  const prose = html.replace(/<figure[\s\S]*?<\/figure>/g, ' ').replace(/<[^>]+>/g, ' ')
  const words = prose.split(/\s+/).filter(Boolean).length
  assert.ok(words >= 1200 && words <= 1800, `${words} words`)
  const bytes = readdirSync(files).filter((name) => /\.(webp|svg)$/.test(name)).reduce((sum, name) => sum + statSync(new URL(name, files)).size, 0)
  assert.ok(bytes < 1_700_000, `${bytes} bytes of pictures`)
})

test('every picture in the design article is used, lazy and has its real size', () => {
  const source = readFileSync(new URL('Article.tsx', files), 'utf8') + readFileSync(new URL('meta.ts', files), 'utf8')
  for (const name of readdirSync(files).filter((file) => /\.(webp|svg)$/.test(file))) assert.ok(source.includes(`'./${name}'`), `${name} is unused`)
  const pictures = [...html.matchAll(/<(?:img|source)[^>]*(?:src|srcSet)="[^"]*\/([^/"]+\.webp)"[^>]*>/g)]
  assert.ok(pictures.length > 20)
  for (const [tag, name] of pictures) {
    if (tag.startsWith('<img')) assert.match(tag, /loading="lazy"/, name)
    if (name.startsWith('icon-')) continue
    const [width, height] = webpSize(readFileSync(new URL(name, files)))
    assert.match(tag, new RegExp(`width="${width}" height="${height}"`), `${name} is ${width} × ${height}`)
  }
})

/** Lossy webp: the size follows the frame's start code. */
function webpSize(data) {
  assert.equal(data.toString('latin1', 12, 16), 'VP8 ')
  return [data.readUInt16LE(26) & 0x3fff, data.readUInt16LE(28) & 0x3fff]
}
