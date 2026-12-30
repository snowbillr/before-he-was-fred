import type { Line, Scene, Shot } from './scenes/model.ts'

export type Recordings = Record<string, { seconds: number; key: string }>
export interface TimedLine extends Line { at: number; seconds: number }
export interface TimedShot extends Shot { at: number; seconds: number; timed: TimedLine[] }

/** Lays the scene out in seconds: each shot is as long as its pauses and recorded lines. */
export function layOut(scene: Scene, recordings: Recordings): { shots: TimedShot[]; seconds: number } {
  let now = 0
  const shots = scene.shots.map((shot) => {
    let t = shot.lead ?? 0.6
    const timed = (shot.lines ?? []).map((line, i) => {
      if (i > 0) t += line.pause ?? 0.5
      const { seconds } = recordings[line.id] ?? { seconds: 3 }
      const placed = { ...line, at: t, seconds }
      t += seconds
      return placed
    })
    const seconds = t + (shot.tail ?? 0.8)
    const placed = { ...shot, at: now, seconds, timed }
    now += seconds
    return placed
  })
  return { shots, seconds: now }
}

/** When, in seconds into the shot, the revolver fires; the sound uses the same times. */
export const SHOTS = [0.5, 1.7]
