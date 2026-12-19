import type { LetterPage, Sentence } from './letterGeometry'

export interface LetterEntry {
  page: LetterPage
  sentence: Sentence
  index: number
  scan: string | undefined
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
  const byId = new Map(ordered.map((entry) => [entry.sentence.id, entry]))
  const totalPageNumber = sorted.at(-1)?.page ?? 0

  /** A cited sentence with its page and scan; the validator checks every citation resolves. */
  function getCitation(id: string): LetterEntry | undefined {
    return byId.get(id)
  }

  function getBookIndex(key: string) {
    return items.findIndex((item) => item.key === key)
  }

  return {
    items,
    pages: sorted,
    totalPageNumber,
    getCitation,
    getBookIndex,
  }
}
