import { Mention } from '../journal/Mention'
import type { OpenMention } from '../journal/Mention'
import { tokenize } from './model'
import type { SentenceId } from './model'

export type OpenCitation = (id: SentenceId, trigger: HTMLButtonElement) => void

/**
 * One paragraph of rich text: `[[p08-s28]]` citations become superscript letter links and
 * `{{entry-id|text}}` mentions become inline journal links (plain text without `openMention`).
 */
export function Paragraph({ text, openLetter, opensDialog = true, openMention, hideUncollected = false }: {
  text: string
  openLetter: OpenCitation
  opensDialog?: boolean
  openMention?: OpenMention
  /** Inside the journal, mentions of entries the reader hasn't found stay unlinked. */
  hideUncollected?: boolean
}) {
  return (
    <p>{tokenize(text).map((token, index) => {
      if (token.kind === 'text') return token.text
      if (token.kind === 'mention') {
        return <Mention key={index} entryId={token.entryId} text={token.text} onOpen={openMention} hideUncollected={hideUncollected} />
      }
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
