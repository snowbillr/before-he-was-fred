import type { JournalEntry } from '../journal/model'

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

export type Transport = 'car' | 'bus' | 'truck' | 'sled' | 'foot' | 'train' | 'ferry' | 'steamer' | 'liner'
export const WATER_PALETTES = ['marmara'] as const
export type WaterPalette = (typeof WATER_PALETTES)[number]

export function isWaterPalette(value: unknown): value is WaterPalette {
  return typeof value === 'string' && (WATER_PALETTES as readonly string[]).includes(value)
}

export const BORDER_EVENT_KINDS = ['exit', 'crossing', 'control-stop', 'arrival'] as const

/**
 * The banner on a card where the travelers meet a frontier formality. `stamp` is the id of a
 * Stamps entry: the banner links to it, and the card collects it.
 */
export interface BorderEvent {
  kind: (typeof BORDER_EVENT_KINDS)[number]
  title: string
  detail: string
  stamp?: string
}

interface BaseStep {
  id: string
  title: string
  date: string
  paragraphs: string[]
  figure?: Figure
  context?: { title: string; paragraphs: string[]; sources?: { label: string; url: string }[] }
  /** Journal entry ids, in reading order; they render as the card's Field Note buttons. */
  journalRefs?: string[]
  borderEvent?: BorderEvent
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
  /** Journal entries only this chapter uses. IDs are unique across the whole journal. */
  journalEntries?: JournalEntry[]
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

/** `{{entry-id|visible text}}`: an inline link to a journal entry. The text may not contain braces or `|`. */
export const mentionPattern = /\{\{([a-z0-9]+(?:-[a-z0-9]+)*)\|([^{}|]*)\}\}/g

const tokenPattern = new RegExp(`${citationPattern.source}|${mentionPattern.source}`, 'g')

/**
 * Rich card text, split into what `Paragraph` renders: plain text, `[[p08-s28]]` letter citations
 * and `{{entry-id|text}}` journal mentions. The validator and the journal index read the same
 * tokens, so they can't disagree about what a paragraph cites or mentions. Anything malformed
 * stays in a text token, where the validator finds it.
 */
export type Token =
  | { kind: 'text'; text: string }
  | { kind: 'cite'; id: SentenceId }
  | { kind: 'mention'; entryId: string; text: string }

export function tokenize(text: string): Token[] {
  const tokens: Token[] = []
  let last = 0
  for (const match of text.matchAll(tokenPattern)) {
    if (match.index > last) tokens.push({ kind: 'text', text: text.slice(last, match.index) })
    if (match[1]) tokens.push({ kind: 'cite', id: match[1] as SentenceId })
    else tokens.push({ kind: 'mention', entryId: match[2], text: match[3] })
    last = match.index + match[0].length
  }
  if (last < text.length) tokens.push({ kind: 'text', text: text.slice(last) })
  return tokens
}

/** The journal entry ids a piece of text mentions, in order (repeats kept). */
export function mentionedIds(text: string): string[] {
  return tokenize(text).flatMap((token) => token.kind === 'mention' ? [token.entryId] : [])
}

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
