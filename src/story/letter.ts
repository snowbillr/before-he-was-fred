import type { LetterPage } from './letterGeometry'

const pages = import.meta.glob<LetterPage>('../../PLAN/letter/pages/page-*.json', { eager: true, import: 'default' })
const scanUrls = import.meta.glob<string>('../../PLAN/images/pages/page_*.jpeg', { eager: true, query: '?url', import: 'default' })

const letters = Object.values(pages).sort((a, b) => a.page - b.page)
const ordered = letters.flatMap((page) => page.sentences.map((sentence, index) => ({
  page,
  sentence,
  index,
  scan: scanUrls[`../../${page.image}`],
})))
const byId = new Map(ordered.map((entry, index) => [entry.sentence.id, index]))

export function getCitation(id: string) {
  const i = byId.get(id)
  if (i === undefined) return undefined
  return { ...ordered[i], previous: ordered[i - 1], next: ordered[i + 1] }
}
