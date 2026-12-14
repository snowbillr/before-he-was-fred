import { CurrencyConverter } from './CurrencyConverter'
import { FigureView } from './FigureView'
import { Paragraph } from './Paragraph'
import type { OpenCitation } from './Paragraph'
import type { FieldNoteEntry, FieldNoteWidget } from './model'

function FieldNoteWidgetView({ widget }: { widget: FieldNoteWidget }) {
  switch (widget) {
    case 'currency-converter':
      return <CurrencyConverter />
  }
}

export function FieldNoteBody({ entry, openLetter }: { entry: FieldNoteEntry; openLetter: OpenCitation }) {
  return (
    <div className="field-note-body">
      <p className="kicker">Field Notes</p>
      <h2 id="letter-title" tabIndex={-1}>{entry.title}</h2>
      <div className="field-note-copy">
        {entry.paragraphs.map((paragraph, index) => <Paragraph key={index} text={paragraph} openLetter={openLetter} opensDialog={false} />)}
      </div>
      {entry.widget && <FieldNoteWidgetView widget={entry.widget} />}
      {entry.items && entry.items.length > 0 && (
        <ol className="field-note-items">
          {entry.items.map((item, index) => (
            <li key={index} className="field-note-copy">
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
