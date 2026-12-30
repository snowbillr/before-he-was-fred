/**
 * The hillshading of scripts/map-data/build-terrain.py, redone in TypeScript for the "Move the sun"
 * demo, on a small area around the Tahir Pass. A test holds it to the script's own numbers.
 */
const PPD = 300
const METRES_PER_DEGREE = 111320
/** Pixels computed around the picture and cut off again, so the blurs have something to work with. */
const PAD = 18

/** The picture's size, and its north-west corner in degrees. */
export const WIDTH = 360
export const HEIGHT = 216
export const WEST = 41.84
export const NORTH = 40.22

/** The crop in tahir-elevation.bin, in the pixels of the whole world at zoom 9; see build-elevation.py. */
export const SOURCE_CROP = { left: 80747, top: 49488, width: 482, height: 398 }
const WORLD = 512 * 256

const radians = Math.PI / 180

/** Where a place falls in the crop, in source pixels. */
export function sourcePixel(lon: number, lat: number) {
  const mercator = Math.asinh(Math.tan(lat * radians)) / Math.PI
  return { x: Math.floor((lon + 180) / 360 * WORLD - SOURCE_CROP.left), y: Math.floor((1 - mercator) / 2 * WORLD - SOURCE_CROP.top) }
}

/** A source pixel's red, green and blue: steps of 256 m, 1 m and 1/256 m. */
export const channels = (value: number) => [value >> 16, value >> 8 & 255, value & 255] as const

/** Undoes build-elevation.py's packing: one 24-bit number per source pixel, 256 x (metres + 32768). */
export function unpack(planes: Uint8Array): Uint32Array<ArrayBuffer> {
  const { width, height } = SOURCE_CROP
  const size = width * height
  const values = new Uint32Array(size)
  for (let y = 0; y < height; y++) {
    let across = 0
    for (let x = 0; x < width; x++) {
      const i = y * width + x
      across += planes[i] << 16 | planes[i + size] << 8 | planes[i + size * 2]
      values[i] = (across + (y > 0 ? values[i - width] : 0)) & 0xffffff
    }
  }
  return values
}

export const metres = (value: number) => value / 256 - 32768

const columns = WIDTH + 2 * PAD
const rows = HEIGHT + 2 * PAD
const longitude = (column: number) => WEST + (column - PAD + 0.5) / PPD
const latitude = (row: number) => NORTH - (row - PAD + 0.5) / PPD

/** Calls `visit` with where in the crop, in source pixels, each pixel of the padded picture falls. */
function eachSourcePoint(visit: (i: number, x: number, y: number) => void) {
  for (let row = 0; row < rows; row++) {
    const mercator = Math.asinh(Math.tan(latitude(row) * radians)) / Math.PI
    const y = (1 - mercator) / 2 * WORLD - 0.5 - SOURCE_CROP.top
    for (let column = 0; column < columns; column++) {
      visit(row * columns + column, (longitude(column) + 180) / 360 * WORLD - 0.5 - SOURCE_CROP.left, y)
    }
  }
}

/** Heights in metres on the tiles' own grid of 300 pixels a degree, padding included. */
export function heights(values: Uint32Array): Float32Array {
  const { width } = SOURCE_CROP
  const out = new Float32Array(columns * rows)
  eachSourcePoint((i, x, y) => {
    const x0 = Math.floor(x)
    const y0 = Math.floor(y)
    const at = (dx: number, dy: number) => metres(values[(y0 + dy) * width + x0 + dx])
    const top = at(0, 0) + (at(1, 0) - at(0, 0)) * (x - x0)
    const bottom = at(0, 1) + (at(1, 1) - at(0, 1)) * (x - x0)
    out[i] = Math.max(0, top + (bottom - top) * (y - y0))
  })
  return out
}

/** The source's own colours on the picture's grid: each pixel's nearest source pixel. */
export function sourceColors(values: Uint32Array): Uint8ClampedArray<ArrayBuffer> {
  const out = new Uint8ClampedArray(WIDTH * HEIGHT * 4)
  eachSourcePoint((i, x, y) => {
    const column = i % columns - PAD
    const row = Math.floor(i / columns) - PAD
    if (column < 0 || column >= WIDTH || row < 0 || row >= HEIGHT) return
    const value = values[Math.round(y) * SOURCE_CROP.width + Math.round(x)]
    out.set([...channels(value), 255], (row * WIDTH + column) * 4)
  })
  return out
}

/** The picture's part of a padded grid. */
export function crop(padded: Float32Array): Float32Array {
  const out = new Float32Array(WIDTH * HEIGHT)
  for (let row = 0; row < HEIGHT; row++) {
    const start = (row + PAD) * columns + PAD
    out.set(padded.subarray(start, start + WIDTH), row * WIDTH)
  }
  return out
}

/** A Gaussian blur, cut off at four sigmas like SciPy's. */
function blur(values: Float32Array, sigma: number) {
  const radius = Math.floor(4 * sigma + 0.5)
  const kernel = Array.from({ length: radius * 2 + 1 }, (_, i) => Math.exp(-((i - radius) ** 2) / (2 * sigma * sigma)))
  const sum = kernel.reduce((a, b) => a + b)
  const pass = (input: Float32Array, step: number, length: number) => {
    const out = new Float32Array(input.length)
    for (let i = 0; i < input.length; i++) {
      const at = Math.floor(i / step) % length
      let total = 0
      for (let k = -radius; k <= radius; k++) {
        total += input[i + (Math.max(0, Math.min(length - 1, at + k)) - at) * step] * kernel[k + radius]
      }
      out[i] = total / sum
    }
    return out
  }
  return pass(pass(values, columns, rows), 1, columns)
}

/** How many metres the ground rises per metre east, and per metre north, across the picture. */
export interface Slopes { east: Float32Array; north: Float32Array }

function slopes(ground: Float32Array): Slopes {
  const east = new Float32Array(WIDTH * HEIGHT)
  const north = new Float32Array(WIDTH * HEIGHT)
  const dy = METRES_PER_DEGREE / PPD
  for (let row = 0; row < HEIGHT; row++) {
    const dx = dy * Math.cos(latitude(row + PAD) * radians)
    for (let column = 0; column < WIDTH; column++) {
      const i = (row + PAD) * columns + column + PAD
      east[row * WIDTH + column] = (ground[i + 1] - ground[i - 1]) / 2 / dx
      north[row * WIDTH + column] = (ground[i - columns] - ground[i + columns]) / 2 / dy
    }
  }
  return { east, north }
}

/** The two halves of the picture: how much each is smoothed, and how much its slopes are exaggerated. */
export const LAYERS = [{ sigma: 1.2, exaggeration: 3 }, { sigma: 4, exaggeration: 5 }]

export const smoothedSlopes = (padded: Float32Array) => LAYERS.map(({ sigma }) => slopes(blur(padded, sigma)))

/** The site's sun, in degrees: clockwise from north, and up from the horizon. */
export const SITE_SUN = { azimuth: 315, altitude: 45 }

/** Shades from 20 to 235, where 128 is flat ground. `boost` multiplies both exaggerations. */
export function shading(layers: Slopes[], { azimuth, altitude }: typeof SITE_SUN, boost = 1): Uint8Array {
  const up = Math.sin(altitude * radians)
  const across = Math.cos(altitude * radians)
  const toEast = Math.sin(azimuth * radians)
  const toNorth = Math.cos(azimuth * radians)
  const out = new Uint8Array(WIDTH * HEIGHT)
  for (let i = 0; i < out.length; i++) {
    let total = 0
    for (let layer = 0; layer < layers.length; layer++) {
      const exaggeration = LAYERS[layer].exaggeration * boost
      const x = layers[layer].east[i] * exaggeration
      const y = layers[layer].north[i] * exaggeration
      const light = (up - across * (x * toEast + y * toNorth)) / Math.sqrt(1 + x * x + y * y)
      total += (light - up) / 2
    }
    out[i] = Math.max(20, Math.min(235, Math.round(128 + total * 165)))
  }
  return out
}
