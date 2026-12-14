import { FigureView } from '../story/FigureView'
import { Paragraph } from '../story/Paragraph'
import type { OpenCitation } from '../story/Paragraph'
import { Badge } from './Badge'
import type { OpenMention } from './Mention'
import type { JournalEntry } from './model'
import { getSection } from './sections'
import { Stamp } from './Stamp'

/** One journal entry: kicker, badge or stamp, title, subtitle, paragraphs, widget, items and figures. */
export function EntryBody({ entry, openLetter, openMention, titleId = 'overlay-title' }: {
  entry: JournalEntry
  openLetter: OpenCitation
  /** Moves the journal to another entry mentioned in this one's text. */
  openMention?: OpenMention
  titleId?: string
}) {
  const Widget = entry.widget
  const paragraph = (text: string, index: number) => (
    <Paragraph key={index} text={text} openLetter={openLetter} opensDialog={false} openMention={openMention} hideUncollected />
  )
  return (
    <div className="entry-body">
      <p className="kicker">{getSection(entry.section).label}</p>
      {entry.stamp && <Stamp art={entry.stamp} className="entry-stamp" />}
      <div className={entry.icon ? 'entry-heading entry-heading-badge' : 'entry-heading'}>
        {entry.icon && <Badge icon={entry.icon} className="entry-badge" />}
        <h2 id={titleId} tabIndex={-1}>{entry.title}</h2>
      </div>
      {entry.subtitle && <p className="entry-subtitle">{entry.subtitle}</p>}
      <div className="entry-copy">{entry.paragraphs.map(paragraph)}</div>
      {Widget && <Widget entry={entry} />}
      {entry.items && entry.items.length > 0 && (
        <ol className="entry-items">
          {entry.items.map((item, index) => (
            <li key={index} className="entry-copy">
              <h3>{item.label}</h3>
              {item.paragraphs.map(paragraph)}
            </li>
          ))}
        </ol>
      )}
      {entry.figure && <FigureView figure={entry.figure} />}
      {entry.additionalFigures?.map((figure) => <FigureView key={figure.src} figure={figure} />)}
    </div>
  )
}
