import type { LetterView } from './overlay'

export type Coordinate = [longitude: number, latitude: number]
export type SentenceId = `p${number}-s${number}`

export interface Waypoint {
  label: string
  coordinates: Coordinate
  approximate?: boolean
}

/** The rights statements a figure may carry; the validator reads the same list. */
export const LICENSES = [
  'Public domain', 'PD-Turkey', 'PD-TR-currency', 'PD-Italy, PD-1996', 'PD-Italia', 'PD-Iran', 'Rights status unknown', 'No known restrictions',
  'CC0 1.0', 'CC BY 2.0', 'CC BY 3.0', 'CC BY 4.0', 'CC BY-SA 2.0', 'CC BY-SA 2.5', 'CC BY-SA 3.0', 'CC BY-SA 4.0',
] as const

export interface Figure {
  src: string
  alt: string
  caption: string
  creator: string
  source: string
  license: (typeof LICENSES)[number]
  licenseUrl: string
  modern?: boolean
  diagram?: boolean
  /** A narrow newspaper cutting: shown smaller than the card, so its print isn't blown up. */
  clipping?: boolean
  /**
   * The image's size in pixels. Required for a diagram, which is shown whole rather than cropped to
   * 4:3, so the page can hold its space before it loads instead of jumping when it arrives.
   */
  width?: number
  height?: number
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

/** A further picture on a card. `afterParagraph` sets it in the text, after that paragraph (1 is the first). */
export type StepFigure = Figure & { afterParagraph?: number }

interface BaseStep {
  id: string
  title: string
  date: string
  /**
   * When the step begins, as local wall-clock time `YYYY-MM-DDTHH:MM`: a stop's arrival, a leg's
   * departure. It drives the journey clock in the date ticker; `date` stays the reader-facing text.
   */
  time: string
  /** The letter gives only the day or the part of the day; `time` is an estimate. */
  timeApprox?: boolean
  paragraphs: string[]
  figure?: Figure
  /**
   * Further pictures, each with its own caption and credit. They follow the main figure, or sit in
   * the text where `afterParagraph` says.
   */
  additionalFigures?: StepFigure[]
  context?: { title: string; paragraphs: string[]; sources?: { label: string; url: string }[] }
  borderEvent?: BorderEvent
  /**
   * One journal entry this card puts forward, as a picture strip below its text. `entry` must be
   * mentioned on the same card and have a figure; `hook` is a plain line that makes a reader curious.
   */
  feature?: { entry: string; hook: string }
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
  /**
   * A line of Fritz's own, set in the typewriter face on the intro card: his exact words in quotation marks
   * (a leading or trailing … marks a cut sentence), then the citation: `[[p01-s08]]`.
   */
  quote: string
  /**
   * The same line as Fritz typed it, shown above the quote: strips cut from the letter scan by
   * `scripts/cut-quotes.py`, one per short phrase, with their pixel sizes. `german` is what they
   * say, for screen readers (… marks a cut sentence, as in `quote`).
   */
  quoteScan: { german: string; strips: { src: string; width: number; height: number }[] }
  dek: string
  finale?: boolean
  waypoints: Record<string, Waypoint>
  steps: Step[]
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

/** The journey's last card (Fred) closes the story and takes the centre of the screen; -1 in other chapters. */
export const finaleIndex = (chapter: Chapter) => chapter.finale ? chapter.steps.length - 1 : -1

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

/** A run of citations with no text between them, rendered as one letter link. */
export type CitationGroupToken = { kind: 'cites'; ids: SentenceId[] }
export type GroupedToken = Exclude<Token, { kind: 'cite' }> | CitationGroupToken

/** Merges adjacent `cite` tokens (`[[a]][[b]]`, nothing between them) into one `cites` token. */
export function groupCitations(tokens: Token[]): GroupedToken[] {
  const grouped: GroupedToken[] = []
  for (const token of tokens) {
    const last = grouped.at(-1)
    if (token.kind !== 'cite') grouped.push(token)
    else if (last?.kind === 'cites') last.ids.push(token.id)
    else grouped.push({ kind: 'cites', ids: [token.id] })
  }
  return grouped
}

export const citationPage = (id: SentenceId) => Number(id.slice(1, 3))
const citationSentence = (id: SentenceId) => Number(id.slice(5))

/** The scrolling letter opened at a citation: on the page of its earliest cited sentence. */
export const citedLetterView = (cited: SentenceId[]): LetterView =>
  ({ key: `page-${Math.min(...cited.map(citationPage))}`, cited })

/**
 * Where a chapter starts in the letter: the first sentence its first card cites, marked so the
 * letter opens with it on the reading line.
 */
export function chapterLetterView(chapter: Chapter): LetterView {
  const first = chapter.steps[0].paragraphs.flatMap(tokenize).find((token) => token.kind === 'cite')
  if (!first) throw new Error(`Chapter ${chapter.id}: its first card cites no letter sentence`)
  return { ...citedLetterView([first.id]), via: 'chapter start' }
}

/** The distinct letter pages a citation group cites, in ascending order. */
export function citationPages(ids: SentenceId[]) {
  return [...new Set(ids.map(citationPage))].sort((a, b) => a - b)
}

/** "1–3" for consecutive numbers, else "4, 9"; a range needs at least two. */
function formatNumbers(numbers: number[]) {
  const consecutive = numbers.every((number, index) => index === 0 || number === numbers[index - 1] + 1)
  return consecutive && numbers.length > 1 ? `${numbers[0]}–${numbers.at(-1)}` : numbers.join(', ')
}

/** The link text for a citation group: "p. 2", "pp. 14–15" or "pp. 4, 9". */
export function citationLabel(ids: SentenceId[]) {
  const pages = citationPages(ids)
  return pages.length === 1 ? `p. ${pages[0]}` : `pp. ${formatNumbers(pages)}`
}

/** The accessible name: "Letter page 2, sentences 11 and 18" or "Letter pages 14–15: page 14, sentences 48–49; page 15, sentence 1". */
export function citationDescription(ids: SentenceId[]) {
  const pages = citationPages(ids)
  const sentences = (page: number) => {
    const numbers = [...new Set(ids.filter((id) => citationPage(id) === page).map(citationSentence))].sort((a, b) => a - b)
    if (numbers.length === 1) return `sentence ${numbers[0]}`
    const list = numbers.length === 2 && numbers[1] !== numbers[0] + 1 ? `${numbers[0]} and ${numbers[1]}` : formatNumbers(numbers)
    return `sentences ${list}`
  }
  if (pages.length === 1) return `Letter page ${pages[0]}, ${sentences(pages[0])}`
  return `Letter pages ${formatNumbers(pages)}: ${pages.map((page) => `page ${page}, ${sentences(page)}`).join('; ')}`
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
