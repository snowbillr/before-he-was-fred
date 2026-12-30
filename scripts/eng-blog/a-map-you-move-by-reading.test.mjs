import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { after, before, test } from 'node:test'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { feature, mesh } from 'topojson-client'
import { createServer } from 'vite'
import { around, cutOut, viewBounds } from '../../src/story/atlasRegion.ts'
import { easeInOut, flight } from '../../src/story/mapGeometry.ts'

const folder = '/src/eng-blog/articles/a-map-you-move-by-reading'
let server, camera
before(async () => {
  server = await createServer({ appType: 'custom', logLevel: 'error', server: { middlewareMode: true } })
  camera = await server.ssrLoadModule(`${folder}/camera.ts`)
})
after(() => server.close())

const laptop = [1440, 900, false]
const near = (actual, expected, tolerance) => assert.ok(Math.abs(actual - expected) <= tolerance, `${actual} is not about ${expected}`)

test('a flight eases, follows the great circle, zooms by equal ratios and lands on the target itself', () => {
  const from = { center: [0, 40], scale: 100, offset: [0, 0] }
  const target = { center: [-80, 40], scale: 10000, offset: [200, 100] }
  const viewAt = flight(from, target)
  near(viewAt(0).scale, 100, 1e-9)
  const half = viewAt(0.5)
  near(half.scale, 1000, 1e-6)
  near(half.center[0], -40, 1e-6)
  assert.ok(half.center[1] > 45, 'the path climbs north')
  assert.deepEqual(half.offset, [100, 50])
  assert.equal(viewAt(1), target)
  assert.deepEqual([0, 0.5, 1].map(easeInOut), [0, 0.5, 1])
  assert.ok(easeInOut(0.1) < 0.1 && easeInOut(0.9) > 0.9)
})

test('the figures in the article’s text still hold', () => {
  const { degreesAcross, storyView, greatCircleKm, flatLineKm, alongGreatCircle, flightByAdding } = camera
  const overview = storyView(6, undefined, ...laptop)
  const newYork = storyView(6, 'new-york', ...laptop)
  near(degreesAcross(overview, 1440), 123, 0.5)
  near(degreesAcross(newYork, 1440), 2.4, 0.01)
  near(degreesAcross(storyView(3, 'tahir-crossing', ...laptop), 1440) * 111, 100, 10)
  near(newYork.scale / overview.scale, 51, 0.6)
  near(newYork.scale * 2, 69000, 500)
  near(flight(overview, newYork)(0.5).scale / overview.scale, 7, 0.3)
  near(flightByAdding(overview, newYork)(0.5).scale / overview.scale, 26, 0.5)
  assert.equal(flightByAdding(overview, newYork)(1), newYork)
  near(greatCircleKm, 7080, 5)
  near(flatLineKm, 7440, 5)
  near(Math.max(...Array.from({ length: 101 }, (_, i) => alongGreatCircle(i / 100)[1])), 50, 0.5)
})

test('the atlas and its cut-outs hold about as many points as the article says', () => {
  const world = JSON.parse(readFileSync(createRequire(import.meta.url).resolve('world-atlas/countries-50m.json'), 'utf8'))
  const hydro = JSON.parse(readFileSync(new URL('../../src/assets/map/hydro.json', import.meta.url), 'utf8'))
  const atlas = [
    feature(world, world.objects.land), mesh(world, world.objects.countries, (a, b) => a !== b),
    feature(hydro, hydro.objects.rivers), feature(hydro, hydro.objects.lakes),
  ]
  const count = (layers) => layers.reduce((sum, layer) => sum + camera.layerPoints(layer).length, 0)
  near(count(atlas), 91000, 500)
  const counts = [1, 2, 3, 4, 5, 6].flatMap((id) => camera.chapterById(id).steps.filter(({ kind }) => kind === 'stop').map((step) => {
    const cut = around(viewBounds(camera.storyView(id, step.id, ...laptop), 1440, 900))
    return count(atlas.map((layer) => cutOut(layer, cut)))
  })).sort((a, b) => a - b)
  near(counts[counts.length >> 1], 1250, 50)
})

test('the demos’ stops are cards of the story, and the article’s links lead somewhere', async () => {
  for (const { chapter, step } of camera.cameraStops) camera.storyView(chapter, step, ...laptop)
  for (const { chapter, value } of camera.cutOutStops) {
    assert.ok(viewBounds(camera.storyView(chapter, value, ...laptop), 1440, 900), `${value} is close enough for a cut-out`)
  }
  const { default: Article } = await server.ssrLoadModule(`${folder}/Article.tsx`)
  const html = renderToStaticMarkup(createElement(Article))
  const links = [...html.matchAll(/href="#\/chapter\/(\d+)(?:\/([\w-]+))?"/g)]
  assert.ok(links.length > 3)
  for (const [, chapter, step] of links) camera.storyView(Number(chapter), step, ...laptop)
})
