import { Mention } from '../journal/Mention'
import type { OpenMention } from '../journal/Mention'
import { citationDescription, citationLabel, groupCitations, tokenize } from './model'
import type { SentenceId } from './model'

/** Opens the letter at one or more cited sentences (a run of adjacent citations). */
export type OpenCitation = (ids: SentenceId[], trigger: HTMLButtonElement) => void

/**
 * One paragraph of rich text: `[[p08-s28]]` citations become superscript letter links (a run of
 * adjacent ones, `[[p02-s11]][[p02-s18]]`, becomes a single link) and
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
    <p>{groupCitations(tokenize(text)).map((token, index) => {
      if (token.kind === 'text') return token.text
      if (token.kind === 'mention') {
        return <Mention key={index} entryId={token.entryId} text={token.text} onOpen={openMention} hideUncollected={hideUncollected} />
      }
      return (
        <sup key={index}>
          <button className="citation" type="button" aria-haspopup={opensDialog ? 'dialog' : undefined}
            aria-label={citationDescription(token.ids)}
            onClick={(event) => openLetter(token.ids, event.currentTarget)}>{citationLabel(token.ids)}</button>
        </sup>
      )
    })}</p>
  )
}
