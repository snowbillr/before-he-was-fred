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

  function getBookIndex(key: string) {
    return items.findIndex((item) => item.key === key)
  }

  return {
    items,
    pages: sorted,
    totalPageNumber,
    firstKey: items[0]?.key ?? 'page-1',
    getCitation,
    getBookIndex,
  }
}
