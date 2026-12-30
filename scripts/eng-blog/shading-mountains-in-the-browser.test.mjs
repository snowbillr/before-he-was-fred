import assert from 'node:assert/strict'
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { after, before, test } from 'node:test'
import { gunzipSync } from 'node:zlib'
import { geoOrthographic } from 'd3-geo'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createServer } from 'vite'

const folder = '/src/eng-blog/articles/shading-mountains-in-the-browser'
let server
const load = (path) => server.ssrLoadModule(path)
before(async () => { server = await createServer({ appType: 'custom', logLevel: 'error', server: { middlewareMode: true } }) })
after(() => server.close())

test('the sun demo shades the Tahir Pass exactly as build-terrain.py does', async () => {
  const { WIDTH, SITE_SUN, crop, heights, shading, smoothedSlopes, unpack } = await load(`${folder}/shading.ts`)
  const padded = heights(unpack(gunzipSync(readFileSync(new URL(`../..${folder}/tahir-elevation.bin`, import.meta.url)))))
  const ground = crop(padded)
  const layers = smoothedSlopes(padded)
  const shades = shading(layers, SITE_SUN)
  // Column, row, metres and shade, from the script's own elevation() and shading() on this area.
  for (const [x, y, metres, shade] of [
    [0, 0, 2063.51, 167], [359, 0, 1371.95, 105], [0, 215, 2865.77, 130], [359, 215, 1869.57, 128], [177, 108, 2146.65, 132],
    [245, 99, 2548.26, 20], [60, 150, 2374.06, 106], [300, 40, 1789.41, 55], [120, 60, 1649.85, 137], [330, 180, 1797.99, 116],
  ]) {
    const i = y * WIDTH + x
    assert.ok(Math.abs(ground[i] - metres) < 0.02, `height at ${x}, ${y}: ${ground[i]}`)
    assert.equal(shades[i], shade, `shade at ${x}, ${y}`)
  }
  // And all 77,760 shades together.
  assert.equal(shades.reduce((a, b) => a + b, 0), 9445305)
  assert.ok(shading(layers, { azimuth: 90, altitude: 20 }, 0).every((shade) => shade === 128), 'flat ground is 128 under any sun')
})

test('a source pixel’s red, green and blue add up to its height, as the article explains', async () => {
  const { SOURCE_CROP, channels, metres, sourcePixel, unpack } = await load(`${folder}/shading.ts`)
  const values = unpack(gunzipSync(readFileSync(new URL(`../..${folder}/tahir-elevation.bin`, import.meta.url))))
  const { x, y } = sourcePixel(42.43, 39.86)
  const value = values[y * SOURCE_CROP.width + x]
  const [red, green, blue] = channels(value)
  assert.equal(red * 256 + green + blue / 256 - 32768, metres(value))
  assert.ok(metres(value) > 2000 && metres(value) < 2700, `the pass at ${metres(value)} m`)
})

test('positions between exact ones stay as close as the article says', async () => {
  const [{ paintPositions }, { frameMap, stepPoints }, { chapters }, { forward }] = await Promise.all([
    load('/src/story/relief.ts'), load('/src/story/mapGeometry.ts'), load('/src/chapters/index.ts'), load(`${folder}/stage.ts`),
  ])
  const [width, height] = [1440, 900]
  const pixels = new Uint32Array(width * height)
  const worst = (view, cell) => {
    const project = forward(view)
    let error = 0
    const exact = paintPositions(pixels, view, width, height, 1, cell, (lon, lat, pixel) => {
      const [x, y] = project(lon, lat)
      error = Math.max(error, Math.hypot(x - pixel % width - 0.5, y - Math.floor(pixel / width) - 0.5))
      return 1
    })
    return { error, exact }
  }
  const views = chapters.flatMap((chapter) => [undefined, ...chapter.steps].map((step) => frameMap(
    step ? stepPoints(chapter, step) : Object.values(chapter.waypoints).map(({ coordinates }) => coordinates), width, height, !step, false)))
  const errors = views.map((view) => worst(view, 8).error).sort((a, b) => b - a)
  assert.equal(errors[0].toFixed(1), '1.8')
  assert.equal(errors.filter((error) => error > 0.01).length, 2, 'only the two maps that show the globe\'s edge')

  const close = views.find((view) => view.scale > 100000)
  assert.equal(worst(close, 8).exact, (width / 8 + 1) * (Math.ceil(height / 8) + 1))
  const wide = views.reduce((a, b) => a.scale < b.scale ? a : b)
  assert.ok(worst(wide, 1).error < 1e-6 && worst(wide, 64).error > 5)
  const d3 = geoOrthographic().rotate([-wide.center[0], -wide.center[1]]).scale(wide.scale).translate(wide.offset)
  for (const point of [[-74, 40.7], [-9, 38.7], [10, 60]]) {
    forward(wide)(...point).forEach((value, axis) => assert.ok(Math.abs(value - d3(point)[axis]) < 1e-6))
  }
})

test('the article\'s counts match the tiles and the cards, and its links lead somewhere', async () => {
  const [{ default: Article }, { chapters }, { frameMap, stepPoints }, { pixelsPerDegree }] = await Promise.all([
    load(`${folder}/Article.tsx`), load('/src/chapters/index.ts'), load('/src/story/mapGeometry.ts'), load('/src/story/terrain.ts'),
  ])
  const html = renderToStaticMarkup(createElement(Article))
  const terrain = new URL('../../src/assets/map/terrain/', import.meta.url)
  const tiles = readdirSync(terrain).filter((name) => name.endsWith('.webp'))
  assert.match(html, new RegExp(`${tiles.filter((name) => !name.startsWith('W7')).length} of the ${tiles.length} tiles`))
  const megabytes = tiles.reduce((sum, name) => sum + statSync(new URL(name, terrain)).size, 0) / 1e6
  assert.match(html, new RegExp(`${megabytes.toFixed(1)} MB`))

  const spans = chapters.flatMap((chapter) => chapter.steps.map((step) =>
    [`#/chapter/${chapter.id}/${step.id}`, 1440 / pixelsPerDegree(frameMap(stepPoints(chapter, step), 1440, 900, false, false))]))
    .sort((a, b) => a[1] - b[1])
  assert.equal(spans[0][1].toFixed(2), '0.14')
  assert.match(html, new RegExp(`about ${Math.round(spans[0][1] * 300)} pixels of relief`))
  assert.equal(spans.filter(([, span]) => span < 0.3).length, 3)
  assert.deepEqual([...html.matchAll(/href="(#[^"]+)"/g)].map(([, href]) => href), [spans[0][0]])
})
