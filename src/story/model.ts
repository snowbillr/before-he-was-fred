import type { ComponentType } from 'react'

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
  license: 'Public domain' | 'PD-Turkey' | 'PD-TR-currency' | 'PD-Italy, PD-1996' | 'PD-Italia' | 'PD-Iran'
    | 'CC0 1.0' | 'CC BY 2.0' | 'CC BY 3.0' | 'CC BY 4.0' | 'CC BY-SA 2.0' | 'CC BY-SA 2.5' | 'CC BY-SA 3.0' | 'CC BY-SA 4.0'
  licenseUrl: string
  modern?: boolean
  diagram?: boolean
}

/**
 * A step points either at a note its own chapter defines (`local`) or at a journey-wide
 * note in `src/fieldNotes/` (`shared`). Chapters never reach into each other's notes.
 */
export type FieldNoteRef = { local: string } | { shared: string }

export interface FieldNoteEntry {
  id: string
  title: string
  paragraphs: string[]
  items?: { label: string; paragraphs: string[] }[]
  /** An interactive piece the note supplies itself, rendered after its paragraphs. */
  widget?: ComponentType
  figure?: Figure
  additionalFigures?: Figure[]
}

export type Transport = 'car' | 'bus' | 'truck' | 'sled' | 'foot' | 'train' | 'ferry' | 'steamer' | 'liner'
export const WATER_PALETTES = ['marmara'] as const
export type WaterPalette = (typeof WATER_PALETTES)[number]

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

export function fieldNoteKey(ref: FieldNoteRef) {
  return 'shared' in ref ? `shared/${ref.shared}` : `local/${ref.local}`
}

export function resolveFieldNote(chapter: Chapter, sharedNotes: FieldNoteEntry[], ref: FieldNoteRef) {
  return 'shared' in ref
    ? sharedNotes.find(({ id }) => id === ref.shared)
    : chapter.fieldNoteEntries?.find(({ id }) => id === ref.local)
}

export function stepFieldNotes(chapter: Chapter, sharedNotes: FieldNoteEntry[], step: Step) {
  return (step.fieldNoteRefs ?? []).flatMap((ref) => {
    const entry = resolveFieldNote(chapter, sharedNotes, ref)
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
 * middle of the screen; stacked layouts switch the moment the next card touches the
 * pinned map. Sections are observed, so the line sits `cardInset` (the section's top
 * padding) above the map's edge, where the section top is when its card reaches it.
 */
export function stepActivationLine({ stacked, viewportHeight, mapBottom, cardInset = 0 }: {
  stacked: boolean
  viewportHeight: number
  mapBottom: number
  cardInset?: number
}) {
  if (!stacked) return viewportHeight / 2
  return mapBottom - cardInset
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
