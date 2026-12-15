import { useEffect, useState } from 'react'
import regions from '../assets/map/relief.json'
import detailUrl from '../assets/map/relief-detail.jpg'
import wideUrl from '../assets/map/relief-wide.jpg'
import { orthographicInvert } from './mapGeometry'
import type { MapView } from './mapGeometry'

/**
 * Hillshading for the chapter maps, from Natural Earth's 1:50m shaded relief (public domain;
 * see scripts/map-data/build-relief.py). Each texture is a greyscale equirectangular crop
 * where 128 is flat ground or water; the map blends it over the land with `soft-light`.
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
const radians = Math.PI / 180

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
 * Draws the relief for an orthographic view, matching d3's
 * `geoOrthographic().rotate([-center[0], -center[1]]).scale(scale).translate(offset)`.
 * `resolution` is canvas pixels per CSS pixel; the canvas is stretched to the map by CSS.
 * The inverse projection is exact on a grid every GRID pixels and interpolated in between,
 * which is invisible at this softness and keeps a frame of the fly-to animation cheap.
 */
export function drawRelief(canvas: HTMLCanvasElement, relief: Relief, view: MapView, width: number, height: number,
  resolution: number, land: string) {
  const w = Math.max(1, Math.round(width * resolution))
  const h = Math.max(1, Math.round(height * resolution))
  if (canvas.width !== w) canvas.width = w
  if (canvas.height !== h) canvas.height = h
  const context = canvas.getContext('2d')
  if (!context) return
  const image = context.createImageData(w, h)
  const pixels = new Uint32Array(image.data.buffer)
  const inverse = orthographicInvert(view)
  /** Longitude and latitude under a canvas pixel centre, or NaN off the globe. */
  const invert = (col: number, row: number, out: Float64Array, at: number) => {
    const point = inverse((col + 0.5) / resolution, (row + 0.5) / resolution)
    out[at] = point ? point[0] : NaN
    out[at + 1] = point ? point[1] : NaN
  }
  const [detail, wide] = relief
  const shade = (lon: number, lat: number) => {
    const v = (covers(detail, lon, lat) ? bilinear(detail, lon, lat)
      : covers(wide, lon, lat) ? bilinear(wide, lon, lat) : NEUTRAL) | 0
    return (255 << 24) | (v << 16) | (v << 8) | v
  }

  const columns = Math.ceil(w / GRID) + 1
  const rows = Math.ceil(h / GRID) + 1
  const grid = new Float64Array(columns * rows * 2)
  for (let gy = 0; gy < rows; gy++) {
    for (let gx = 0; gx < columns; gx++) invert(gx * GRID, gy * GRID, grid, (gy * columns + gx) * 2)
  }
  const point = new Float64Array(2)
  for (let gy = 0; gy < rows - 1; gy++) {
    for (let gx = 0; gx < columns - 1; gx++) {
      const a = (gy * columns + gx) * 2
      const b = a + 2
      const c = a + columns * 2
      const d = c + 2
      const lonA = grid[a], lonB = grid[b], lonC = grid[c], lonD = grid[d]
      const smooth = lonA === lonA && lonB === lonB && lonC === lonC && lonD === lonD &&
        Math.max(lonA, lonB, lonC, lonD) - Math.min(lonA, lonB, lonC, lonD) < 90
      const x0 = gx * GRID
      const y0 = gy * GRID
      const x1 = Math.min(w, x0 + GRID)
      const y1 = Math.min(h, y0 + GRID)
      for (let row = y0; row < y1; row++) {
        const fy = (row - y0) / GRID
        const lonL = lonA + (lonC - lonA) * fy
        const lonR = lonB + (lonD - lonB) * fy
        const latL = grid[a + 1] + (grid[c + 1] - grid[a + 1]) * fy
        const latR = grid[b + 1] + (grid[d + 1] - grid[b + 1]) * fy
        for (let col = x0; col < x1; col++) {
          if (smooth) {
            const fx = (col - x0) / GRID
            pixels[row * w + col] = shade(lonL + (lonR - lonL) * fx, latL + (latR - latL) * fx)
          } else {
            invert(col, row, point, 0)
            pixels[row * w + col] = point[0] === point[0] ? shade(point[0], point[1]) : 0
          }
        }
      }
    }
  }
  context.putImageData(image, 0, 0)
  // Keep it on the land: the raster's coastline is coarser than the vector one.
  context.save()
  context.globalCompositeOperation = 'destination-in'
  context.setTransform(resolution, 0, 0, resolution, 0, 0)
  context.fill(new Path2D(land))
  context.restore()
}

/**
 * How strongly to blend the relief, from the span of longitude the map shows. The source is
 * 1/30 degree per pixel, so zoomed in to a town it would stretch into blotches that read as
 * stained paper rather than terrain: full strength at regional views (12 degrees or more
 * across), fading out completely by 4 degrees, where the coast, rivers and lakes carry the map.
 */
export function reliefStrength(scale: number, width: number) {
  const span = width / (scale * radians)
  const t = Math.min(1, Math.max(0, Math.log(span / 4) / Math.log(12 / 4)))
  return 0.85 * t
}
