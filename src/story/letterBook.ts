import type { LetterPage, Sentence } from './letterGeometry'

export interface LetterEntry {
  page: LetterPage
  sentence: Sentence
  index: number
  scan: string | undefined
}

export interface MissingPageRange {
  from: number
  to: number
}

export interface CitationSelection extends LetterEntry {
  previous?: LetterEntry
  next?: LetterEntry
  missingGap?: MissingPageRange
}

/** One page of a citation group: its cited sentences in letter order, with the sentences around them. */
export interface CitedPage {
  page: LetterPage
  scan: string | undefined
  sentences: Sentence[]
  /** Each cited sentence's position on the page (0-based), matching `sentences`. */
  indexes: number[]
  previous?: LetterEntry
  next?: LetterEntry
  missingGap?: MissingPageRange
}

export type LetterBookItem =
  | { kind: 'page'; key: string; page: LetterPage; scan: string | undefined }
  | { kind: 'missing'; key: string; from: number; to: number }

export function formatMissingPages(from: number, to: number) {
  return from === to ? `Page ${from}` : `Pages ${from}–${to}`
}

export function createLetterBook(pages: LetterPage[], resolveScan: (image: string) => string | undefined) {
  const sorted = [...pages].sort((a, b) => a.page - b.page)
  const items: LetterBookItem[] = []
  for (let i = 0; i < sorted.length; i++) {
    const current = sorted[i]
    const previous = sorted[i - 1]
    if (previous && current.page > previous.page + 1) {
      const from = previous.page + 1
      const to = current.page - 1
      items.push({ kind: 'missing', key: `missing-${from}-${to}`, from, to })
    }
    items.push({ kind: 'page', key: `page-${current.page}`, page: current, scan: resolveScan(current.image) })
  }

  const ordered: LetterEntry[] = sorted.flatMap((page) =>
    page.sentences.map((sentence, index) => ({
      page,
      sentence,
      index,
      scan: resolveScan(page.image),
    })),
  )
  const byId = new Map(ordered.map((entry, index) => [entry.sentence.id, index]))
  const totalPageNumber = sorted.at(-1)?.page ?? 0

  function getCitation(id: string): CitationSelection | undefined {
    const i = byId.get(id)
    if (i === undefined) return undefined
    const current = ordered[i]
    const previous = ordered[i - 1]
    const next = ordered[i + 1]
    const missingGap = previous && previous.page.page < current.page.page - 1
      ? { from: previous.page.page + 1, to: current.page.page - 1 }
      : next && next.page.page > current.page.page + 1
        ? { from: current.page.page + 1, to: next.page.page - 1 }
        : undefined
    return { ...current, previous, next, missingGap }
  }

  /**
   * A run of adjacent citations, highlighted together: the cited sentences grouped by page, pages
   * and sentences in letter order (whatever order the source listed them in). Unknown ids are
   * skipped; undefined when none resolve.
   */
  function getCitationGroup(ids: readonly string[]): CitedPage[] | undefined {
    const positions = [...new Set(ids)].flatMap((id) => byId.get(id) ?? []).sort((a, b) => a - b)
    if (!positions.length) return undefined
    const pages: CitedPage[] = []
    for (const position of positions) {
      const entry = ordered[position]
      const last = pages.at(-1)
      if (last?.page === entry.page) {
        last.sentences.push(entry.sentence)
        last.indexes.push(entry.index)
        last.next = ordered[position + 1]
      } else {
        pages.push({ page: entry.page, scan: entry.scan, sentences: [entry.sentence], indexes: [entry.index], previous: ordered[position - 1], next: ordered[position + 1] })
      }
    }
    for (const cited of pages) {
      const number = cited.page.page
      if (cited.previous && cited.previous.page.page < number - 1) cited.missingGap = { from: cited.previous.page.page + 1, to: number - 1 }
      else if (cited.next && cited.next.page.page > number + 1) cited.missingGap = { from: number + 1, to: cited.next.page.page - 1 }
    }
    return pages
  }

  function getBookIndex(key: string) {
    return items.findIndex((item) => item.key === key)
  }

  return {
    items,
    pages: sorted,
    totalPageNumber,
    firstKey: items[0]?.key ?? 'page-1',
    getCitation,
    getCitationGroup,
    getBookIndex,
  }
}
