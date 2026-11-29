export type Coordinate = [longitude: number, latitude: number]
export type SentenceId = `p${number}-s${number}`

export interface Waypoint {
  label: string
  coordinates: Coordinate
  approximate?: boolean
}

export interface Figure {
  src: string
  alt: string
  caption: string
  creator: string
  source: string
  license: 'Public domain' | 'CC0 1.0' | 'CC BY 2.0' | 'CC BY 3.0' | 'CC BY 4.0' | 'CC BY-SA 2.0' | 'CC BY-SA 3.0' | 'CC BY-SA 4.0'
  licenseUrl: string
  modern?: boolean
}

export type Transport = 'car' | 'bus' | 'truck' | 'sled' | 'foot' | 'train' | 'ferry' | 'steamer' | 'liner'

interface BaseStep {
  id: string
  title: string
  date: string
  paragraphs: string[]
  figure?: Figure
  context?: { title: string; paragraphs: string[] }
  atmosphere?: 'frost'
}

export type Step = BaseStep & (
  | { kind: 'stop'; at: string }
  | { kind: 'leg'; path: [string, string, ...string[]]; transport: { label: string; modes: [Transport, ...Transport[]] }; detail?: string }
)

export interface Chapter {
  id: number
  title: string
  date: string
  dek: string
  waypoints: Record<string, Waypoint>
  steps: Step[]
}

export const citationPattern = /\[\[(p\d{2}-s\d{2})\]\]/g

export function chapterHref(chapter: number, step?: string) {
  return `#/chapter/${chapter}${step ? `/${step}` : ''}`
}

export function parseChapterHash(hash: string) {
  const match = /^#\/chapter\/([1-9]\d*)(?:\/([a-z0-9]+(?:-[a-z0-9]+)*))?\/?$/.exec(hash)
  return match ? { chapter: Number(match[1]), step: match[2] } : null
}

export function stepScrollBlock({
  index,
  stacked,
  viewportHeight,
  cardHeight,
  topClearance = 64,
}: {
  index: number
  stacked: boolean
  viewportHeight: number
  cardHeight: number
  topClearance?: number
}): ScrollLogicalPosition {
  if (index < 0 || stacked) return 'start'
  return (viewportHeight - cardHeight) / 2 < topClearance ? 'start' : 'center'
}
