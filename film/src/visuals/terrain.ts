import { palettes, blend, mix } from '../design.ts'
import type { Camera, Palette } from '../scenes/model.ts'
import meta from '../assets/tahir-terrain.json'
import gridUrl from '../assets/tahir-terrain.png'

/** Real heights around the pass (scripts/build-terrain.py), drawn like the 1941 map: paper, contours and a red road. */
export interface Ground { size: number; height: Float32Array; route: Float32Array }

/** The site's approximate waypoints, in metres east and north of Türkali. */
const ROUTE = [[-600, -2600], [0, 0], [-300, 900], [-1198, 2338], [-1714, 3342], [-1027, 3787]]

let cached: Promise<Ground> | undefined
export const loadGround = () => cached ??= (async () => {
  const image = new Image()
  image.src = gridUrl
  await image.decode()
  const size = image.naturalWidth
  const context = new OffscreenCanvas(size, size).getContext('2d', { willReadFrequently: true })!
  context.drawImage(image, 0, 0)
  const rgba = context.getImageData(0, 0, size, size).data
  const height = new Float32Array(size * size)
  for (let i = 0; i < height.length; i++) height[i] = meta.base + (rgba[i * 4] * 256 + rgba[i * 4 + 1]) / 10
  // Distance to the route, near it: the road is drawn wherever this is small.
  const route = new Float32Array(size * size).fill(1e6)
  const points = smooth(ROUTE)
  for (const [east, north] of points) {
    const cx = meta.origin[0] + east / meta.metres
    const cy = meta.origin[1] - north / meta.metres
    for (let y = Math.floor(cy) - 4; y <= cy + 5; y++) for (let x = Math.floor(cx) - 4; x <= cx + 5; x++) {
      const d = Math.hypot(x - cx, y - cy) * meta.metres
      if (d < route[y * size + x]) route[y * size + x] = d
    }
  }
  return { size, height, route }
})()

function smooth(points: number[][]) {
  const out: number[][] = []
  for (let i = 0; i < points.length - 1; i++) {
    const [a, b, c, d] = [points[Math.max(0, i - 1)], points[i], points[i + 1], points[Math.min(points.length - 1, i + 2)]]
    for (let s = 0; s < 120; s++) {
      const t = s / 120
      out.push([0, 1].map((k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t ** 3)))
    }
  }
  return out
}

function sample(data: Float32Array, size: number, x: number, y: number) {
  if (x < 0 || y < 0 || x >= size - 1 || y >= size - 1) return NaN
  const x0 = x | 0, y0 = y | 0, fx = x - x0, fy = y - y0, i = y0 * size + x0
  return (data[i] * (1 - fx) + data[i + 1] * fx) * (1 - fy) + (data[i + size] * (1 - fx) + data[i + size + 1] * fx) * fy
}

export interface TerrainView { camera: Camera; light: [Palette, Palette]; mixed: number; fog: number; route: boolean }

const EXAGGERATION = 1.5
const FOCAL = 1.15 // of the picture's width: a moderately long lens

/** March every column of the picture outwards over the ground, front to back. */
export function drawTerrain(context: CanvasRenderingContext2D, ground: Ground, view: TerrainView, w: number, h: number) {
  const { size, height, route } = ground
  const from = palettes[view.light[0]], to = palettes[view.light[1]]
  const k = view.mixed
  const lit = blend(from.lit, to.lit, k), shade = blend(from.shade, to.shade, k), line = blend(from.line, to.line, k)
  const top = blend(from.top, to.top, k), horizon = blend(from.horizon, to.horizon, k)
  const ambient = mix(from.ambient, to.ambient, k)
  const image = context.createImageData(w, h)
  const px = image.data
  const { camera } = view
  const cx = meta.origin[0] + camera.east / meta.metres, cy = meta.origin[1] - camera.north / meta.metres
  const eye = (sample(height, size, cx, cy) + camera.up) * EXAGGERATION
  const f = FOCAL * w
  const middle = h / 2 + Math.tan(camera.tilt * Math.PI / 180) * f
  const heading = camera.heading * Math.PI / 180
  const sx = -0.62, sy = -0.35, sz = 0.7 // the sun, low in the west and a little north, so slopes model well
  const far = 24000

  for (let col = 0; col < w; col++) {
    const across = (col + 0.5 - w / 2) / f
    const dx = Math.sin(heading) + Math.cos(heading) * across, dy = -Math.cos(heading) + Math.sin(heading) * across
    let filled = h
    let r0 = 0, g0 = 0, b0 = 0, first = true, last = 60
    for (let d = 60; d < far && filled > 0; d *= 1.0022) {
      const x = cx + dx * d / meta.metres, y = cy + dy * d / meta.metres
      const z = sample(height, size, x, y)
      if (z !== z) break
      const row = middle - (z * EXAGGERATION - eye) / d * f
      if (row >= filled) { last = d; continue }
      // How much ground one pixel row covers here: lines must be at least that wide, or they break up.
      const foot = Math.min(d * 0.03, (d - last) / Math.max(0.4, filled - row))
      last = d
      const gx = (sample(height, size, x + 1, y) - sample(height, size, x - 1, y)) / (2 * meta.metres) * EXAGGERATION
      const gy = (sample(height, size, x, y + 1) - sample(height, size, x, y - 1)) / (2 * meta.metres) * EXAGGERATION
      const light = Math.max(0, (-gx * sx - gy * sy + sz) / Math.sqrt(gx * gx + gy * gy + 1))
      const bright = Math.min(1, ambient + (1 - ambient) * Math.pow(light, 1.6) * 1.25)
      let r = mix(shade[0], lit[0], bright), g = mix(shade[1], lit[1], bright), b = mix(shade[2], lit[2], bright)
      // Contours every 50 m, every fourth one heavier, about as wide on screen near and far.
      const slope = Math.hypot(gx, gy) / EXAGGERATION + 0.02
      for (const [step, weight] of [[50, 0.34], [200, 0.5]]) {
        const off = Math.abs(((z / step + 0.5) % 1) - 0.5) * step / slope
        const thin = d / f * 1.5 + 2, wide = Math.max(thin, foot * 0.8, d * 0.0015)
        if (off < wide * 1.6) { const a = weight * Math.min(1, 1.6 - off / wide) * Math.max(0.35, Math.sqrt(thin / wide)) * Math.min(1, 9000 / d); r = mix(r, line[0], a); g = mix(g, line[1], a); b = mix(b, line[2], a) }
      }
      if (view.route) {
        const near = sample(route, size, x, y), wide = Math.max(16, d / f * 4, foot * 0.7)
        if (near < wide * 1.4) { const a = Math.min(1, (1.4 - near / wide) * 2.5); r = mix(r, 153, a); g = mix(g, 27, a); b = mix(b, 27, a) }
      }
      const fog = 1 - Math.exp(-((d / view.fog) ** 1.6))
      r = mix(r, horizon[0], fog); g = mix(g, horizon[1], fog); b = mix(b, horizon[2], fog)
      if (first) { r0 = r; g0 = g; b0 = b; first = false }
      const start = Math.max(0, Math.ceil(row))
      const tall = Math.max(1, filled - start)
      for (let y1 = start; y1 < filled; y1++) {
        const s = tall < 3 ? 0 : (y1 - start) / tall
        const i = (y1 * w + col) * 4
        px[i] = mix(r, r0, s); px[i + 1] = mix(g, g0, s); px[i + 2] = mix(b, b0, s); px[i + 3] = 255
      }
      filled = start
      r0 = r; g0 = g; b0 = b
    }
    for (let y1 = 0; y1 < filled; y1++) {
      const s = Math.pow(Math.min(1, Math.max(0, y1 / Math.max(1, middle))), 1.5), i = (y1 * w + col) * 4
      px[i] = mix(top[0], horizon[0], s); px[i + 1] = mix(top[1], horizon[1], s); px[i + 2] = mix(top[2], horizon[2], s); px[i + 3] = 255
    }
  }
  context.putImageData(image, 0, 0)
}
