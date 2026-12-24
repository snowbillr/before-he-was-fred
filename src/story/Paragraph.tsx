import { Mention } from '../journal/Mention'
import type { MentionMouse, OpenEntry } from '../journal/Mention'
import { citationDescription, citationLabel, groupCitations, tokenize } from './model'
import type { SentenceId } from './model'

/** Opens the letter at one or more cited sentences (a run of adjacent citations). */
export type OpenCitation = (ids: SentenceId[], trigger: HTMLButtonElement) => void

/**
 * One paragraph of rich text: `[[p08-s28]]` citations become superscript letter links (a run of
 * adjacent ones, `[[p02-s11]][[p02-s18]]`, becomes a single link) and
 * `{{entry-id|text}}` mentions become inline journal links (plain text without `openEntry`).
 */
export function Paragraph({ text, openLetter, openEntry, mentionMouse, inJournal = false }: {
  text: string
  openLetter: OpenCitation
  openEntry?: OpenEntry
  mentionMouse?: MentionMouse
  /**
   * Inside the journal: a citation swaps the open dialog's content rather than opening one, and
   * mentions of entries the reader hasn't found stay unlinked.
   */
  inJournal?: boolean
}) {
  return (
    <p>{groupCitations(tokenize(text)).map((token, index) => {
      if (token.kind === 'text') return token.text
      if (token.kind === 'mention') {
        return <Mention key={index} entryId={token.entryId} text={token.text} onOpen={openEntry} mouse={mentionMouse} hideUncollected={inJournal} />
      }
      return (
        <sup key={index}>
          <button className="citation" type="button" aria-haspopup={inJournal ? undefined : 'dialog'}
            aria-label={citationDescription(token.ids)}
            onClick={(event) => openLetter(token.ids, event.currentTarget)}>{citationLabel(token.ids)}</button>
        </sup>
      )
    })}</p>
  )
}
