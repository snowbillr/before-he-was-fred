// The terrain tiles the chapter maps need, from the steps' own framing on a range of screens.
// Run directly, it prints them for build-terrain.py; the tests check they have all been built.
import { pathToFileURL } from 'node:url'
import { createServer } from 'vite'
import { frameMap, stepPoints } from '../../src/story/mapGeometry.ts'
import { tilesInView } from '../../src/story/terrain.ts'

const SCREENS = [
  // The map's width and height, and whether it is the strip above the story (see stackedLayout in
  // preferences.ts, and --map-height in index.css).
  [360, 280, true], [430, 280, true], [768, 280, true], [1000, 280, true],
  [844, 390, false], [1024, 768, false], [1024, 1366, false], [1280, 720, false], [1440, 900, false],
  [1920, 1200, false], [2560, 1440, false], [3440, 1440, false],
]

/** Each needed tile, with the first step that needs it. */
export function terrainTiles(chapters) {
  const tiles = new Map()
  for (const chapter of chapters) {
    for (const step of [undefined, ...chapter.steps]) {
      const points = step ? stepPoints(chapter, step) : Object.values(chapter.waypoints).map(({ coordinates }) => coordinates)
      for (const [width, height, stacked] of SCREENS) {
        for (const key of tilesInView(frameMap(points, width, height, !step, stacked), width, height)) {
          if (!tiles.has(key)) tiles.set(key, `chapter ${chapter.id}/${step?.id ?? 'overview'} at ${width}x${height}`)
        }
      }
    }
  }
  return tiles
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const server = await createServer({ appType: 'custom', logLevel: 'error', server: { middlewareMode: true } })
  const { chapters } = await server.ssrLoadModule('/src/chapters/index.ts')
  console.log([...terrainTiles(chapters).keys()].sort().join('\n'))
  await server.close()
}
