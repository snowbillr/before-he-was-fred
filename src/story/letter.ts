import { createLetterBook } from './letterBook'
import type { LetterPage } from './letterGeometry'

const pages = import.meta.glob<LetterPage>('../../PLAN/letter/pages/page-*.json', { eager: true, import: 'default' })
const scanUrls = import.meta.glob<string>('../../PLAN/images/pages/page_*.jpeg', { eager: true, query: '?url', import: 'default' })

export const letterBook = createLetterBook(
  Object.values(pages),
  (image) => scanUrls[`../../${image}`],
)

export const getCitation = letterBook.getCitation
