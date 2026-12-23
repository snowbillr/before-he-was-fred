import type { Chapter } from './model'
import { stepKm } from './routeDistances.ts'

/** A step's `time`: local wall-clock time, minutes precision, no zone. */
export const stepTimePattern = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/

/**
 * A step time in milliseconds on a zone-less clock, or NaN if it is malformed. The letter's
 * times are local, and the day count readers follow is the local calendar, so the clock ignores
 * time zones (Tehran to New York shifts it by 8½ hours over six weeks).
 */
export function parseStepTime(time: string) {
  const match = stepTimePattern.exec(time)
  if (!match) return NaN
  const [year, month, day, hour, minute] = match.slice(1).map(Number)
  const ms = Date.UTC(year, month - 1, day, hour, minute)
  const check = new Date(ms)
  return check.getUTCDate() === day && check.getUTCMonth() === month - 1 && hour < 24 && minute < 60 ? ms : NaN
}

export interface JourneyPoint {
  /** Route km so far: up to a stop, or to the end of a leg. */
  km: number
  /** Hours since the departure from Tehran: to a stop's arrival, or to a leg's end (the next step's time); held at the arrival once the journey is over. */
  hours: number
  approximate: boolean
  /** The step comes after the arrival in New York: the counters show the whole journey. */
  ended: boolean
}

export const journeyKey = (chapter: number, step: string) => `${chapter}/${step}`

/**
 * The running journey counters for every step, across all chapters in order. The journey ends
 * at the first stop after the last leg (New York); later cards keep its totals.
 */
export function journeyProgress(chapters: Chapter[]) {
  const steps = chapters.flatMap((chapter) => chapter.steps.map((step) => ({ chapter, step })))
  const lastLeg = steps.findLastIndex(({ step }) => step.kind === 'leg')
  const endIndex = lastLeg + 1 < steps.length ? lastLeg + 1 : lastLeg
  // The clock starts at the departure; the cards in Tehran before it read zero.
  const departure = steps.find(({ step }) => step.kind === 'leg') ?? steps[0]
  const start = departure ? parseStepTime(departure.step.time) : 0
  const points = new Map<string, JourneyPoint>()
  let km = 0
  let final: JourneyPoint | undefined
  for (const [index, { chapter, step }] of steps.entries()) {
    km += stepKm(step, chapter.waypoints)
    // A leg reads "as of its end": its distance and its time are the next step's arrival.
    const asOf = step.kind === 'leg' && steps[index + 1] ? steps[index + 1].step : step
    const hours = Math.max(0, (parseStepTime(asOf.time) - start) / 3_600_000)
    const point = final
      ? { ...final, ended: true }
      : { km, hours, approximate: hours > 0 && Boolean(asOf.timeApprox), ended: false }
    if (index === endIndex) final = point
    points.set(journeyKey(chapter.id, step.id), point)
  }
  return points
}

export type DistanceUnit = 'mi' | 'km'
export const kmPerMile = 1.609344

const plural = (count: number, word: string) => `${count} ${word}${count === 1 ? '' : 's'}`

/**
 * Elapsed time in the ticker: hours (to the half) on the first day, days and hours for the first
 * week, then whole days. "~" marks a count that rests on an estimated time.
 */
export function formatElapsed(hours: number, approximate = false) {
  const prefix = approximate ? '~' : ''
  if (hours < 24) {
    const halves = Math.round(hours * 2)
    const whole = Math.floor(halves / 2)
    const text = halves % 2 ? `${whole === 0 ? '' : whole}½ hrs` : plural(whole, 'hr')
    return prefix + text
  }
  const days = Math.floor(hours / 24)
  if (days >= 7) return prefix + plural(days, 'day')
  const rest = Math.floor(hours - days * 24)
  return prefix + (rest ? `${plural(days, 'day')}, ${plural(rest, 'hr')}` : plural(days, 'day'))
}

export function formatDistance(km: number, unit: DistanceUnit) {
  return Math.round(unit === 'mi' ? km / kmPerMile : km).toLocaleString('en-US')
}

/** The unit toggle's accessible name. */
export function distanceLabel(km: number, unit: DistanceUnit) {
  const value = formatDistance(km, unit)
  return unit === 'mi'
    ? `${value} ${value === '1' ? 'mile' : 'miles'} traveled. Switch to kilometres`
    : `${value} ${value === '1' ? 'kilometre' : 'kilometres'} traveled. Switch to miles`
}
