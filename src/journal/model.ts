import type { ComponentType } from 'react'
import type { Figure } from '../story/model'
import type { CurrencyCode } from './money/currency'

export const SECTION_IDS = ['notes', 'transport', 'food', 'languages', 'money', 'games', 'stamps'] as const
export type SectionId = (typeof SECTION_IDS)[number]

/** A 24×24 stroke-only icon, with optional text such as "oui" or "TL". Used by badge sections (later steps). */
export interface BadgeIcon { paths: string; label?: string }
export const STAMP_SHAPES = ['round', 'oval', 'rect'] as const
/**
 * A border stamp, drawn by `Stamp`: the words on it and its ink and outline, nothing else. The
 * renderer owns the layout, type, tilt and ink texture. `ink` is a dark `#rrggbb` colour so the
 * text stays legible on the page; `mark` is an optional word such as "EXIT" or "ENTRY".
 */
export interface StampArt { country: string; place: string; date: string; ink: string; shape: (typeof STAMP_SHAPES)[number]; mark?: string }

/**
 * Every item in the reader's journal, told apart by `section`. Each lives in its own folder,
 * `src/journal/entries/<id>/entry.ts`. A card points at it by that id: an inline `{{id|text}}`
 * mention in its text, or, for a Passport stamp, its `borderEvent.stamp`.
 */
export interface JournalEntry {
  id: string
  section: SectionId
  title: string
  subtitle?: string
  /** Same rich text as cards: plain text with inline `[[p08-s28]]` citations. */
  paragraphs: string[]
  /** Ordered items; `date` is shown on the timeline when the entry sets `timeline`. */
  items?: { label: string; date?: string; paragraphs: string[] }[]
  /** Draws `items` as a dated vertical timeline instead of numbered boxes. */
  timeline?: boolean
  /** Outside sources behind the entry's text (archives, articles, interviews), linked in a list. */
  sources?: { label: string; url: string }[]
  figure?: Figure
  additionalFigures?: Figure[]
  /** Which part of the figure its square thumbnail keeps (CSS `object-position`); the middle by default. */
  thumbPosition?: string
  /** An interactive piece the entry supplies itself, rendered after its paragraphs. */
  widget?: ComponentType<{ entry: JournalEntry }>
  /**
   * Getting There only: the legs this transport carried the travelers on, as `chapter/step` keys
   * (`'4/sivas-to-ankara'`). The entry then states the distance along them, measured from the map's
   * route like the journey counter, in the reader's miles or kilometres.
   */
  travelled?: string[]
  /** Badge sections only (transport, food, languages, money, games); notes have none. */
  icon?: BadgeIcon
  /**
   * Money badges only: what the section's currency converter shows while this entry is open. A
   * currency badge sets its currency (and the amount the card first gives, if any); the border swap
   * sets 14 toman, so the converter's Bazargan line shows the lira it bought.
   */
  converter?: { currency: CurrencyCode; amount?: number }
  /** Stamps only, and every stamp has one; collected through a card's `borderEvent.stamp`. */
  stamp?: StampArt
}
