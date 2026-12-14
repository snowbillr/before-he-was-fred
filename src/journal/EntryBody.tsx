import { FigureView } from '../story/FigureView'
import { Paragraph } from '../story/Paragraph'
import type { OpenCitation } from '../story/Paragraph'
import type { JournalEntry } from './model'
import { getSection } from './sections'

/** One journal entry: kicker, title, subtitle, paragraphs, widget, items and figures. */
export function EntryBody({ entry, openLetter, titleId = 'overlay-title' }: {
  entry: JournalEntry
  openLetter: OpenCitation
  titleId?: string
}) {
  const Widget = entry.widget
  return (
    <div className="entry-body">
      <p className="kicker">{getSection(entry.section).label}</p>
      <h2 id={titleId} tabIndex={-1}>{entry.title}</h2>
      {entry.subtitle && <p className="entry-subtitle">{entry.subtitle}</p>}
      <div className="entry-copy">
        {entry.paragraphs.map((paragraph, index) => <Paragraph key={index} text={paragraph} openLetter={openLetter} opensDialog={false} />)}
      </div>
      {Widget && <Widget entry={entry} />}
      {entry.items && entry.items.length > 0 && (
        <ol className="entry-items">
          {entry.items.map((item, index) => (
            <li key={index} className="entry-copy">
              <h3>{item.label}</h3>
              {item.paragraphs.map((paragraph, index) => <Paragraph key={index} text={paragraph} openLetter={openLetter} opensDialog={false} />)}
            </li>
          ))}
        </ol>
      )}
      {entry.figure && <FigureView figure={entry.figure} />}
      {entry.additionalFigures?.map((figure) => <FigureView key={figure.src} figure={figure} />)}
    </div>
  )
}
