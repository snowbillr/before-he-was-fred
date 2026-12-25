/** Who speaks a line. Fritz's and the German lines are always his own words, checked against the letter. */
export type Voice = 'narrator' | 'fritz' | 'german'

export interface Line {
  /** Names the recording in public/voice; keep it stable when you edit the text. */
  id: string
  voice: Voice
  text: string
  /** The letter sentences a Fritz or German line comes from, such as 'p08-s40 p08-s41'. */
  cite?: string
  /** Spelling for the synthetic voice only, where it would misread the text. */
  say?: string
  /** Seconds of quiet before the line. Default 0.5. */
  pause?: number
}

export type Palette = 'paper' | 'storm' | 'night' | 'dawn'

/** A camera over the real terrain: metres east and north of Türkali, height over the ground, degrees. */
export interface Camera { east: number; north: number; up: number; heading: number; tilt: number }

export type Visual =
  /** A page of the letter; `sentences` are marked, and the camera goes from one page point to another. */
  | { kind: 'letter'; page: number; sentences: string[]; zoom: [number, number] }
  | { kind: 'title'; title: string; subtitle: string }
  /** The site's map. `route` is how much of the journey is drawn, from 0 to 1 as far as `until`. */
  | { kind: 'map'; from: MapView; to: MapView; until: [chapter: number, step: string]; portrait?: boolean }
  | { kind: 'sheet' }
  | { kind: 'photo'; photo: 'sledge' }
  | { kind: 'terrain'; from: Camera; to: Camera; light: [Palette, Palette]; fog: [number, number]; snow: [number, number]; route?: boolean }
  | { kind: 'climb'; snow: [number, number]; fall?: boolean; stuck?: boolean }
  | { kind: 'depth'; sunk: 'knee' | 'neck' }
  | { kind: 'whiteout'; figure?: boolean }
  | { kind: 'shots' }
  | { kind: 'retreat' }
  | { kind: 'house' }
  | { kind: 'hole' }
  | { kind: 'end' }

export interface MapView { center: [number, number]; scale: number }

export interface Shot {
  id: string
  visual: Visual
  lines?: Line[]
  /** Seconds before the first line and after the last. Defaults 0.6 and 0.8. */
  lead?: number
  tail?: number
  /** How loud the wind is, 0 to 1. */
  wind?: number
  /** Seconds the picture takes to fade in over the previous shot; 0 is a cut. Default 0.7. */
  dissolve?: number
}

/** Music from the start of one shot until the start of another. */
export interface MusicCue {
  file: string
  from: string
  until: string
  /** Where in the recording to start, in seconds. */
  offset: number
  gain: number
  fadeIn: number
  fadeOut: number
}

export interface Scene { id: string; title: string; shots: Shot[]; music: MusicCue[] }
