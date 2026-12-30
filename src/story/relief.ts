import { useEffect, useState, useSyncExternalStore } from 'react'
import regions from '../assets/map/relief.json'
import detailUrl from '../assets/map/relief-detail.jpg'
import wideUrl from '../assets/map/relief-wide.jpg'
import { orthographicInvert } from './mapGeometry'
import type { MapView } from './mapGeometry'
import { TILE_DEGREES, fineReliefWeight, tileCorner, tileKey, tileLevel } from './terrain'

/**
 * Hillshading for the chapter maps, from Natural Earth's 1:50m shaded relief (public domain;
 * see scripts/map-data/build-relief.py). Each texture is a greyscale equirectangular crop
 * where 128 is flat ground or water; the map blends it over the land with `soft-light`.
 * Close-up views use finer tiles instead, loaded as the story needs them (see terrain.ts).
 */
interface Texture {
  data: Uint8Array
  width: number
  height: number
  west: number
  north: number
  /** Pixels per degree. */
  ppd: number
  east: number
  south: number
}

/** The detailed texture first, then the wide one it falls back to. */
export type Relief = [Texture, Texture]

async function loadTexture(url: string, bounds: { west: number; south: number; east: number; north: number }): Promise<Texture> {
  const image = new Image()
  image.src = url
  await image.decode()
  const { naturalWidth: width, naturalHeight: height } = image
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const context = canvas.getContext('2d', { willReadFrequently: true })
  if (!context) throw new Error('No 2D canvas for the relief')
  context.drawImage(image, 0, 0)
  const rgba = context.getImageData(0, 0, width, height).data
  const data = new Uint8Array(width * height)
  for (let i = 0; i < data.length; i++) data[i] = rgba[i * 4]
  return { data, width, height, ppd: width / (bounds.east - bounds.west), ...bounds }
}

/** A fine tile at full, half and quarter size, so a view it is too detailed for doesn't sparkle. */
type FineTile = Texture[]

function halve(texture: Texture): Texture {
  const width = texture.width >> 1
  const height = texture.height >> 1
  const data = new Uint8Array(width * height)
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = (y * texture.width + x) * 2
      data[y * width + x] = (texture.data[i] + texture.data[i + 1] + texture.data[i + texture.width] + texture.data[i + texture.width + 1] + 2) >> 2
    }
  }
  return { ...texture, data, width, height, ppd: texture.ppd / 2 }
}

// Not inlined: Vite would put every small tile into the main script.
const tileUrls = import.meta.glob<string>('../assets/map/terrain/*.webp', { eager: true, query: '?url&no-inline', import: 'default' })

async function loadFineTile(key: string): Promise<FineTile> {
  const [west, south] = tileCorner(key)
  // The image has a margin of one pixel all round, for joining its neighbours without a seam.
  const margin = 1 / 300
  const full = await loadTexture(tileUrls[`../assets/map/terrain/${key}.webp`], {
    west: west - margin, south: south - margin, east: west + TILE_DEGREES + margin, north: south + TILE_DEGREES + margin,
  })
  const half = halve(full)
  return [full, half, halve(half)]
}

/**
 * Loads tiles once each and hands out those that have arrived, as a new map each time. The map
 * redraws for every hand-out, so tiles that arrive close together are handed out together: once
 * nothing is left to wait for, or every 200 ms on a slow connection.
 */
function fineReliefStore() {
  const requested = new Set<string>()
  const listeners = new Set<() => void>()
  let tiles: ReadonlyMap<string, FineTile> = new Map()
  let arrived: [string, FineTile][] = []
  let loading = 0
  let timer: ReturnType<typeof setTimeout> | undefined
  const handOut = () => {
    clearTimeout(timer)
    timer = undefined
    if (arrived.length === 0) return
    tiles = new Map([...tiles, ...arrived])
    arrived = []
    for (const listener of listeners) listener()
  }
  const request = (key: string) => {
    if (requested.has(key) || !tileUrls[`../assets/map/terrain/${key}.webp`]) return
    requested.add(key)
    loading++
    loadFineTile(key).then((tile) => {
      arrived.push([key, tile])
    }).catch((error: Error) => {
      requested.delete(key)
      console.warn(`Could not load the relief ${key}: ${error.message}`)
    }).finally(() => {
      loading--
      if (loading === 0) handOut()
      else timer ??= setTimeout(handOut, 200)
    })
  }
  const subscribe = (listener: () => void) => {
    listeners.add(listener)
    return () => listeners.delete(listener)
  }
  return function useTiles(keys: string[]) {
    useEffect(() => keys.forEach(request), [keys])
    return useSyncExternalStore(subscribe, () => tiles, () => tiles)
  }
}

export const useFineRelief = fineReliefStore()

let cached: Promise<Relief> | undefined

export function useRelief() {
  const [relief, setRelief] = useState<Relief>()
  useEffect(() => {
    let mounted = true
    const request = cached ??= Promise.all([
      loadTexture(detailUrl, regions.detail),
      loadTexture(wideUrl, regions.wide),
    ])
    request.then((value) => { if (mounted) setRelief(value) }).catch((error: Error) => {
      if (cached === request) {
        cached = undefined
        console.warn(`Could not load the relief: ${error.message}`)
      }
    })
    return () => { mounted = false }
  }, [])
  return relief
}

const NEUTRAL = 128

/** Bilinear sample of a texture at a point it covers. */
function bilinear(texture: Texture, lon: number, lat: number) {
  const { data, width, height, ppd } = texture
  let x = (lon - texture.west) * ppd - 0.5
  let y = (texture.north - lat) * ppd - 0.5
  if (x < 0) x = 0
  else if (x > width - 1.001) x = width - 1.001
  if (y < 0) y = 0
  else if (y > height - 1.001) y = height - 1.001
  const x0 = x | 0
  const y0 = y | 0
  const fx = x - x0
  const i = y0 * width + x0
  const top = data[i] + (data[i + 1] - data[i]) * fx
  const bottom = data[i + width] + (data[i + width + 1] - data[i + width]) * fx
  return top + (bottom - top) * (y - y0)
}

function covers(texture: Texture, lon: number, lat: number) {
  return lon >= texture.west && lon < texture.east && lat <= texture.north && lat > texture.south
}

const GRID = 8

/**
 * Fills a `w` x `h` canvas's pixels with the colour `shade` gives for the longitude and latitude
 * under each one's centre, leaving those off the globe clear. `resolution` is canvas pixels per CSS
 * pixel. The inverse projection is exact on a grid every `cell` pixels and interpolated in between,
 * except around the edge of the globe and the 180th meridian, where every pixel is exact. Returns
 * how many exact positions that took.
 */
export function paintPositions(pixels: Uint32Array, view: MapView, w: number, h: number, resolution: number, cell: number,
  shade: (lon: number, lat: number, pixel: number) => number) {
  const inverse = orthographicInvert(view)
  /** Longitude and latitude under a canvas pixel centre, or NaN off the globe. */
  const invert = (col: number, row: number, out: Float64Array, at: number) => {
    const point = inverse((col + 0.5) / resolution, (row + 0.5) / resolution)
    out[at] = point ? point[0] : NaN
    out[at + 1] = point ? point[1] : NaN
  }
  const columns = Math.ceil(w / cell) + 1
  const rows = Math.ceil(h / cell) + 1
  const grid = new Float64Array(columns * rows * 2)
  for (let gy = 0; gy < rows; gy++) {
    for (let gx = 0; gx < columns; gx++) invert(gx * cell, gy * cell, grid, (gy * columns + gx) * 2)
  }
  const point = new Float64Array(2)
  const step = 1 / cell
  let exact = columns * rows
  for (let gy = 0; gy < rows - 1; gy++) {
    for (let gx = 0; gx < columns - 1; gx++) {
      const a = (gy * columns + gx) * 2
      const b = a + 2
      const c = a + columns * 2
      const d = c + 2
      const lonA = grid[a], lonB = grid[b], lonC = grid[c], lonD = grid[d]
      const smooth = lonA === lonA && lonB === lonB && lonC === lonC && lonD === lonD &&
        Math.max(lonA, lonB, lonC, lonD) - Math.min(lonA, lonB, lonC, lonD) < 90
      const x0 = gx * cell
      const y0 = gy * cell
      const x1 = Math.min(w, x0 + cell)
      const y1 = Math.min(h, y0 + cell)
      for (let row = y0; row < y1; row++) {
        const fy = (row - y0) * step
        const lonL = lonA + (lonC - lonA) * fy
        const lonR = lonB + (lonD - lonB) * fy
        const latL = grid[a + 1] + (grid[c + 1] - grid[a + 1]) * fy
        const latR = grid[b + 1] + (grid[d + 1] - grid[b + 1]) * fy
        for (let col = x0; col < x1; col++) {
          if (smooth) {
            const fx = (col - x0) * step
            const pixel = row * w + col
            pixels[pixel] = shade(lonL + (lonR - lonL) * fx, latL + (latR - latL) * fx, pixel)
          } else {
            invert(col, row, point, 0)
            exact++
            const pixel = row * w + col
            pixels[pixel] = point[0] === point[0] ? shade(point[0], point[1], pixel) : 0
          }
        }
      }
    }
  }
  return exact
}

/**
 * Draws the relief for an orthographic view, matching d3's
 * `geoOrthographic().rotate([-center[0], -center[1]]).scale(scale).translate(offset)`.
 * `resolution` is canvas pixels per CSS pixel; the canvas is stretched to the map by CSS.
 * Positions between the points of a grid every `cell` pixels are interpolated, which is invisible
 * at this softness and keeps a frame of the fly-to animation cheap.
 */
export function drawRelief(canvas: HTMLCanvasElement, relief: Relief, fine: ReadonlyMap<string, FineTile>, view: MapView,
  width: number, height: number, resolution: number, land: string, cell = GRID) {
  const w = Math.max(1, Math.round(width * resolution))
  const h = Math.max(1, Math.round(height * resolution))
  if (canvas.width !== w) canvas.width = w
  if (canvas.height !== h) canvas.height = h
  const context = canvas.getContext('2d')
  if (!context) return
  const image = context.createImageData(w, h)
  const pixels = new Uint32Array(image.data.buffer)
  const [detail, wide] = relief
  const fineWeight = fineReliefWeight(view, width)
  const level = tileLevel(view, resolution)
  // Neighbouring pixels are nearly always in the same tile, so look it up only on leaving one.
  let tile: Texture | undefined
  let tileWest = NaN
  let tileSouth = NaN
  const coarseShade = (lon: number, lat: number) => covers(detail, lon, lat) ? bilinear(detail, lon, lat)
    : covers(wide, lon, lat) ? bilinear(wide, lon, lat) : NEUTRAL
  /** The fine tile, or the coarse relief where there is none or it hasn't arrived. */
  const fineShade = (lon: number, lat: number) => {
    if (!(lon >= tileWest && lon < tileWest + TILE_DEGREES && lat >= tileSouth && lat < tileSouth + TILE_DEGREES)) {
      tileWest = Math.floor(lon / TILE_DEGREES) * TILE_DEGREES
      tileSouth = Math.floor(lat / TILE_DEGREES) * TILE_DEGREES
      tile = fine.get(tileKey(lon, lat))?.[level]
    }
    return tile ? bilinear(tile, lon, lat) : coarseShade(lon, lat)
  }
  const shade = (lon: number, lat: number) => {
    let v = fineWeight < 1 ? coarseShade(lon, lat) * (1 - fineWeight) : 0
    if (fineWeight > 0) v += fineShade(lon, lat) * fineWeight
    v |= 0
    return (255 << 24) | (v << 16) | (v << 8) | v
  }

  paintPositions(pixels, view, w, h, resolution, cell, shade)
  context.putImageData(image, 0, 0)
  // Keep it on the land: the raster's coastline is coarser than the vector one.
  context.save()
  context.globalCompositeOperation = 'destination-in'
  context.setTransform(resolution, 0, 0, resolution, 0, 0)
  context.fill(new Path2D(land))
  context.restore()
}
