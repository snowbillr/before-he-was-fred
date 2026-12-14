import { tokenize } from './model'
import type { SentenceId } from './model'

export type OpenCitation = (id: SentenceId, trigger: HTMLButtonElement) => void

export function Paragraph({ text, openLetter, opensDialog = true }: {
  text: string
  openLetter: OpenCitation
  opensDialog?: boolean
}) {
  return (
    <p>{tokenize(text).map((token, index) => {
      if (token.kind === 'text') return token.text
      const page = Number(token.id.slice(1, 3))
      return (
        <sup key={index}>
          <button className="citation" type="button" aria-haspopup={opensDialog ? 'dialog' : undefined}
            aria-label={`Letter page ${page}, sentence ${Number(token.id.slice(5))}`}
            onClick={(event) => openLetter(token.id, event.currentTarget)}>p. {page}</button>
        </sup>
      )
    })}</p>
  )
}
