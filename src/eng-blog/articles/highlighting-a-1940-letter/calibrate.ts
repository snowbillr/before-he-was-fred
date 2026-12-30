/**
 * The parts of scripts/calibrate-letter.py the article runs in the browser, ported step for step.
 * scripts/eng-blog/highlighting-a-1940-letter.test.mjs compares them with the Python's own results.
 */

export interface InkMap {
  width: number
  height: number
  /** 0 to 50: how much darker a pixel is than the paper around it. */
  ink: Uint8Array
  /** 1 where the pixel is on the page, 0 on the table around it. */
  paper: Uint8Array
}

/** Greyscale from a canvas's RGBA pixels, weighted and rounded as Pillow does it. */
export function toGray(rgba: Uint8ClampedArray) {
  const gray = new Uint8Array(rgba.length / 4)
  for (let i = 0; i < gray.length; i++) gray[i] = (rgba[i * 4] * 19595 + rgba[i * 4 + 1] * 38470 + rgba[i * 4 + 2] * 7471 + 0x8000) >> 16
  return gray
}

/** Runs a filter along every row, turning the picture on its side; twice brings it upright again. */
function bothWays(source: Uint8Array, width: number, height: number, filter: (at: (i: number) => number, length: number, put: (i: number, value: number) => void) => void) {
  const pass = (from: Uint8Array, w: number, h: number) => {
    const to = new Uint8Array(from.length)
    for (let y = 0; y < h; y++) filter((i) => from[y * w + i], w, (i, value) => { to[i * h + y] = value })
    return to
  }
  return pass(pass(source, width, height), height, width)
}

/** Each pixel becomes the average of the square around it (Pillow's BoxBlur, rounding included). */
export function boxBlur(source: Uint8Array, width: number, height: number, radius: number) {
  const span = radius * 2 + 1
  const weight = Math.floor(2 ** 24 / span)
  const edge = Math.floor((2 ** 24 - span * weight) / 2)
  return bothWays(source, width, height, (at, length, put) => {
    const clamped = (i: number) => at(Math.max(0, Math.min(length - 1, i)))
    let sum = 0
    for (let i = -radius; i <= radius; i++) sum += clamped(i)
    for (let i = 0; i < length; i++) {
      put(i, Math.floor((sum * weight + (clamped(i - radius - 1) + clamped(i + radius + 1)) * edge + 2 ** 23) / 2 ** 24))
      sum += clamped(i + radius + 1) - clamped(i - radius)
    }
  })
}

/** The brightness that best splits the picture in two, here paper and table (Otsu's method). */
function splitLevel(values: Uint8Array) {
  const histogram = new Float64Array(256)
  for (const value of values) histogram[value]++
  let mass = 0
  for (let v = 0; v < 256; v++) mass += histogram[v] * v
  let below = 0, belowMass = 0, best = -1, level = 0
  for (let v = 0; v < 256; v++) {
    below += histogram[v]
    belowMass += histogram[v] * v
    const between = (mass * below / values.length - belowMass) ** 2 / Math.max(below * (values.length - below), 1)
    if (between > best) [best, level] = [between, v]
  }
  return level
}

export function inkMap(gray: Uint8Array, width: number, height: number): InkMap {
  const background = boxBlur(gray, width, height, 10)
  const broad = boxBlur(gray, width, height, 20)
  const level = Math.min(splitLevel(broad), 118)
  // Shrink the page by 7 px all round, so its dark edge doesn't count as ink.
  const paper = bothWays(broad.map((value) => value > level ? 1 : 0), width, height, (at, length, put) => {
    let lastOff = -Infinity
    const near = new Uint8Array(length)
    for (let i = 0; i < length; i++) {
      if (!at(i)) lastOff = i
      if (i - lastOff <= 7) near[i] = 1
    }
    lastOff = Infinity
    for (let i = length - 1; i >= 0; i--) {
      if (!at(i)) lastOff = i
      put(i, near[i] || lastOff - i <= 7 ? 0 : 1)
    }
  })
  const ink = gray.map((value, i) => paper[i] ? Math.max(0, Math.min(50, background[i] - value)) : 0)
  return { width, height, ink, paper }
}

function smooth(values: Float64Array, sigma: number) {
  const reach = Math.floor(3 * sigma) + 1
  const kernel = Array.from({ length: reach * 2 + 1 }, (_, i) => Math.exp(-0.5 * ((i - reach) / sigma) ** 2))
  const total = kernel.reduce((sum, value) => sum + value)
  return values.map((_, i) => kernel.reduce((sum, weight, k) => sum + weight * (values[i + k - reach] ?? 0), 0) / total)
}

function percentile(values: number[], p: number) {
  const sorted = values.toSorted((a, b) => a - b)
  const place = (sorted.length - 1) * p
  const low = Math.floor(place)
  return sorted[low] + ((sorted[low + 1] ?? sorted[low]) - sorted[low]) * (place - low)
}

export const STRIP_WIDTH = 24
const STRIP_STEP = 12

export interface Peak { x: number; y: number; strength: number }
export interface Strip {
  /** The strip's left edge. */
  x: number
  /** Ink in the strip at each height, smoothed; 1 is a well-inked row. */
  profile: Float64Array
  peaks: Peak[]
}

/** Smooths the ink added up at each height and finds where it peaks, or null where there is no ink. */
export function profilePeaks(sums: Float64Array, onPaper: (y: number) => boolean = () => true) {
  const smoothed = smooth(sums, 1.6)
  const counted = [...smoothed].filter((_, y) => onPaper(y))
  const strongest = Math.max(...smoothed)
  if (strongest <= 0) return null
  const full = (counted.length && percentile(counted, 0.97)) || strongest
  const peaks: { y: number; strength: number }[] = []
  for (let y = 1; y < sums.length - 1; y++) {
    const [above, here, below] = [smoothed[y - 1], smoothed[y], smoothed[y + 1]]
    if (!(here > above && here >= below && here > 0.22 * full)) continue
    const bend = above - 2 * here + below
    peaks.push({ y: y + (bend ? 0.5 * (above - below) / bend : 0), strength: here / full })
  }
  return { full, profile: smoothed.map((value) => value / full), peaks }
}

/** Cuts the page into overlapping vertical strips and finds the heights where each one's ink peaks. */
export function findStrips({ width, height, ink, paper }: InkMap): Strip[] {
  let first = width, last = 0
  for (let i = 0; i < paper.length; i++) if (paper[i]) {
    first = Math.min(first, i % width)
    last = Math.max(last, i % width)
  }
  const strips: Strip[] = []
  for (let x = first; x < last - STRIP_WIDTH; x += STRIP_STEP) {
    const sums = new Float64Array(height)
    for (let y = 0; y < height; y++) for (let i = 0; i < STRIP_WIDTH; i++) sums[y] += ink[y * width + x + i]
    const found = profilePeaks(sums, (y) => Boolean(paper[y * width + x + STRIP_WIDTH / 2]))
    if (!found) continue
    strips.push({ x, profile: found.profile, peaks: found.peaks.map((peak) => ({ x: x + STRIP_WIDTH / 2, ...peak })) })
  }
  return strips
}

function slopeOf(points: Peak[]) {
  const mx = points.reduce((sum, { x }) => sum + x, 0) / points.length
  const my = points.reduce((sum, { y }) => sum + y, 0) / points.length
  return points.reduce((sum, { x, y }) => sum + (x - mx) * (y - my), 0) / points.reduce((sum, { x }) => sum + (x - mx) ** 2, 0)
}

/** Links peaks in neighbouring strips into tracks, each heading on at the slope of its last six peaks. */
export function linkPeaks(strips: Strip[]) {
  const tolerance = 2.6
  const reach = 3.5 * STRIP_STEP
  const tracks: Peak[][] = []
  for (const { peaks } of strips) {
    if (!peaks.length) continue
    const x = peaks[0].x
    const pairs: [distance: number, track: number, peak: number][] = []
    tracks.forEach((track, t) => {
      const end = track[track.length - 1]
      if (x - end.x > reach) return
      const slope = track.length >= 3 ? Math.max(-0.12, Math.min(0.12, slopeOf(track.slice(-6)))) : 0
      const expected = end.y + slope * (x - end.x)
      peaks.forEach(({ y }, p) => {
        const distance = Math.abs(y - expected)
        if (distance <= tolerance) pairs.push([distance, t, p])
      })
    })
    pairs.sort((a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2])
    const grown = new Set<number>()
    const used = new Set<number>()
    for (const [, t, p] of pairs) {
      if (grown.has(t) || used.has(p)) continue
      tracks[t].push(peaks[p])
      grown.add(t)
      used.add(p)
    }
    peaks.forEach((peak, p) => { if (!used.has(p)) tracks.push([peak]) })
  }
  return tracks
}

/** Ink in each pixel column along a typed row whose centre is at `centre(x)`. */
export function rowProfile({ width, height, ink }: InkMap, centre: (x: number) => number) {
  const half = 3.5
  return Float64Array.from({ length: width }, (_, x) => {
    const from = Math.max(0, Math.floor(centre(x) - half))
    const to = Math.min(height, Math.ceil(centre(x) + half) + 1)
    let sum = 0
    for (let y = from; y < to; y++) sum += ink[y * width + x]
    return sum
  })
}

/** Rounds halves to the even number, as numpy does. */
function round(value: number) {
  const nearest = Math.round(value)
  return nearest - value === 0.5 && nearest % 2 ? nearest - 1 : nearest
}

/** Average ink over the middle of each character cell from column `from` to `to`. */
export function cellInk(sums: Float64Array, left: number, pitch: number, from: number, to: number) {
  const last = sums.length - 1
  return Array.from({ length: to - from }, (_, k) => {
    const centre = left + pitch * (from + k + 0.5)
    const start = Math.max(0, Math.min(last, round(centre - 0.32 * pitch)))
    const end = Math.max(0, Math.min(last, round(centre + 0.32 * pitch) + 1))
    return (sums[end] - sums[start]) / Math.max(1, end - start)
  })
}

/** Running totals, so the ink between any two columns is one subtraction. */
export function runningTotal(profile: ArrayLike<number>) {
  const sums = new Float64Array(profile.length + 1)
  for (let i = 0; i < profile.length; i++) sums[i + 1] = sums[i] + profile[i]
  return sums
}

/** A line as typed, without the brackets of uncertain letters; it stops at a gap nobody could read. */
export function reliableText(line: string) {
  return line.split(/\[(?:\?|\.\.\.)\]/)[0].replace(/\[([^\]]+?)\?\]/g, '$1').trimEnd()
}

/** How much ink each column should hold: 1 for a letter, 0.35 for a small mark, 0 for a space, less the average. */
export function linePattern(text: string) {
  const lead = text.length - text.trimStart().length
  const from = Math.max(0, lead - 4)
  const weights = Array.from({ length: text.length + 4 - from }, (_, k): number => {
    const character = text[from + k] ?? ' '
    return character === ' ' ? 0 : '.,:;\'"-'.includes(character) ? 0.35 : 1
  })
  const mean = weights.reduce((sum, weight) => sum + weight, 0) / weights.length
  return { from, weights: weights.map((weight) => weight - mean) }
}

/** How well the ink fits the line's pattern of letters and spaces, laid down from `left` at `pitch` px a character. */
export function matchScore(sums: Float64Array, { from, weights }: ReturnType<typeof linePattern>, left: number, pitch: number) {
  const cells = cellInk(sums, left, pitch, from, from + weights.length)
  return cells.reduce((sum, ink, k) => sum + ink * weights[k], 0) / weights.length
}

export interface FoundRow {
  /** Height at the middle of the page. */
  y: number
  x0: number
  x1: number
  /** How many strips found it. */
  n: number
}

/** Pairs rows with lines in order, at the lowest total cost, letting either side skip. Gives each row's line, or null. */
export function pairInOrder(rows: FoundRow[], lines: string[], pitch: number): (number | null)[] {
  const SKIP_ROW = 6
  const SKIP_LINE = 2
  const long = rows.filter(({ n }) => n >= 12)
  const strong = long.length ? long : rows
  const left = percentile(strong.map(({ x0 }) => x0), 0.15)
  const right = percentile(strong.map(({ x1 }) => x1), 0.85)
  const lengths = lines.map((line) => line.trimEnd().length)
  const longLines = lengths.filter((length) => length > 20)
  const charPitch = (right - left) / Math.max(1, percentile(longLines.length ? longLines : [70], 0.85))
  let typed = 0
  const place = lines.map((line) => line.trim() ? ++typed : typed)
  const ramp = (value: number) => Math.max(0, Math.min(1, value))

  /** A row should start and stop where the line does. */
  const extentCost = (row: FoundRow, j: number) => {
    const start = left + charPitch * (lines[j].length - lines[j].trimStart().length)
    const end = left + charPitch * lengths[j]
    return 2 * (ramp((Math.abs(row.x0 - start) - 3 * charPitch) / (8 * charPitch))
      + ramp((row.x1 - end - 3 * charPitch) / (8 * charPitch))
      + 0.5 * ramp((end - row.x1 - 12 * charPitch) / (20 * charPitch)))
  }

  const cost = rows.map(() => lines.map(() => Infinity))
  const back = rows.map(() => lines.map((): [number, number] | null => null))
  let best = Infinity
  let end: [number, number] | null = null
  rows.forEach((row, k) => lines.forEach((line, j) => {
    if (!line.trim()) return
    let lowest = k * SKIP_ROW + j * SKIP_LINE + (j < 3 ? 0 : 5)
    for (let kp = Math.max(0, k - 4); kp < k; kp++) for (let jp = Math.max(0, j - 6); jp < j; jp++) {
      const drop = (row.y - rows[kp].y) / pitch
      let gap = Infinity
      for (let blank = 0; blank <= 3; blank += 0.5) gap = Math.min(gap, 8 * (drop - (place[j] - place[jp]) - blank) ** 2 + 1.5 * blank)
      const total = cost[kp][jp] + gap + (k - kp - 1) * SKIP_ROW + (j - jp - 1) * SKIP_LINE
      if (total < lowest) [lowest, back[k][j]] = [total, [kp, jp]]
    }
    cost[k][j] = lowest + extentCost(row, j)
    const total = cost[k][j] + (rows.length - 1 - k) * SKIP_ROW + (lines.length - 1 - j) * SKIP_LINE
    if (total < best) [best, end] = [total, [k, j]]
  }))
  const paired: (number | null)[] = rows.map(() => null)
  for (let at = end as [number, number] | null; at; at = back[at[0]][at[1]]) paired[at[0]] = at[1]
  return paired
}
