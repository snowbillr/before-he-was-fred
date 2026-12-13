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
  license: 'Public domain' | 'PD-Turkey' | 'PD-Italy, PD-1996' | 'PD-Italia'
    | 'CC0 1.0' | 'CC BY 2.0' | 'CC BY 3.0' | 'CC BY 4.0' | 'CC BY-SA 2.0' | 'CC BY-SA 2.5' | 'CC BY-SA 3.0' | 'CC BY-SA 4.0'
  licenseUrl: string
  modern?: boolean
  diagram?: boolean
}

export interface FieldNoteRef {
  chapterId: number
  entryId: string
}

export interface FieldNoteEntry {
  id: string
  title: string
  paragraphs: string[]
  items?: { label: string; paragraphs: string[] }[]
  figure?: Figure
  additionalFigures?: Figure[]
}

export type Transport = 'car' | 'bus' | 'truck' | 'sled' | 'foot' | 'train' | 'ferry' | 'steamer' | 'liner'
export const ATMOSPHERES = ['frost', 'haze'] as const
export type Atmosphere = (typeof ATMOSPHERES)[number]
export const WATER_PALETTES = ['marmara'] as const
export type WaterPalette = (typeof WATER_PALETTES)[number]

export function isAtmosphere(value: unknown): value is Atmosphere {
  return typeof value === 'string' && (ATMOSPHERES as readonly string[]).includes(value)
}

export function isWaterPalette(value: unknown): value is WaterPalette {
  return typeof value === 'string' && (WATER_PALETTES as readonly string[]).includes(value)
}

interface BaseStep {
  id: string
  title: string
  date: string
  paragraphs: string[]
  figure?: Figure
  context?: { title: string; paragraphs: string[] }
  fieldNoteRefs?: FieldNoteRef[]
  borderEvent?: { kind: 'crossing' | 'control-stop' | 'arrival'; title: string; detail: string }
  atmosphere?: Atmosphere
  water?: WaterPalette
  steady?: boolean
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
  finale?: boolean
  waypoints: Record<string, Waypoint>
  steps: Step[]
  fieldNoteEntries?: FieldNoteEntry[]
}

export function resolveFieldNote(chapters: Chapter[], ref: FieldNoteRef) {
  return chapters.find(({ id }) => id === ref.chapterId)?.fieldNoteEntries?.find(({ id }) => id === ref.entryId)
}

export function stepFieldNotes(chapters: Chapter[], step: Step) {
  return (step.fieldNoteRefs ?? []).flatMap((ref) => {
    const entry = resolveFieldNote(chapters, ref)
    return entry ? [{ ref, entry }] : []
  })
}

export type ChapterEnd =
  | { kind: 'next'; chapter: Chapter }
  | { kind: 'finale'; restartChapter: Chapter }
  | { kind: 'return'; chapter: Chapter }

export function resolveChapterEnd(chapter: Chapter, chapters: Chapter[]): ChapterEnd {
  const next = chapters.find((entry) => entry.id === chapter.id + 1)
  if (next) return { kind: 'next', chapter: next }
  if (chapter.finale) return { kind: 'finale', restartChapter: chapters[0] ?? chapter }
  return { kind: 'return', chapter }
}

export const citationPattern = /\[\[(p\d{2}-s\d{2})\]\]/g

export const coverHref = '#/'

export function isCoverHash(hash: string) {
  return hash === '' || hash === coverHref
}

export function chapterHref(chapter: number, step?: string) {
  return `#/chapter/${chapter}${step ? `/${step}` : ''}`
}

export function parseChapterHash(hash: string) {
  const match = /^#\/chapter\/([1-9]\d*)(?:\/([a-z0-9]+(?:-[a-z0-9]+)*))?\/?$/.exec(hash)
  return match ? { chapter: Number(match[1]), step: match[2] } : null
}

/**
 * The viewport y at which a story section becomes the active step. Desktop uses the
 * middle of the screen; stacked layouts use a line just below the pinned map, so the
 * map switches as soon as the next card's top settles into the scrolling space.
 */
export function stepActivationLine({ stacked, viewportHeight, mapBottom }: {
  stacked: boolean
  viewportHeight: number
  mapBottom: number
}) {
  if (!stacked) return viewportHeight / 2
  return mapBottom + (viewportHeight - mapBottom) * 0.2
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
