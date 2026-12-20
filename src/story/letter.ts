import { createLetterBook } from './letterBook'
import type { LetterPage } from './letterGeometry'

const pages = import.meta.glob<LetterPage>('/src/letter/pages/page-*.json', { eager: true, import: 'default' })
// Keys are root-relative ("/src/letter/scans/page_1.jpeg"), matching each page's repo-relative `image` field.
const scanUrls = import.meta.glob<string>('/src/letter/scans/page_*.jpeg', { eager: true, query: '?url', import: 'default' })

export const letterBook = createLetterBook(
  Object.values(pages),
  (image) => scanUrls[`/${image}`],
)

export const getCitation = letterBook.getCitation
