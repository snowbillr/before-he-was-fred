import { FigureView } from './FigureView'
import { Paragraph } from './Paragraph'
import type { OpenCitation } from './Paragraph'
import type { EvidenceEntry } from './model'

export function EvidenceBody({ entry, openLetter }: { entry: EvidenceEntry; openLetter: OpenCitation }) {
  return (
    <div className="evidence-body">
      <p className="kicker">Evidence</p>
      <h2 id="letter-title" tabIndex={-1}>{entry.title}</h2>
      <div className="evidence-copy">
        {entry.paragraphs.map((paragraph, index) => <Paragraph key={index} text={paragraph} openLetter={openLetter} opensDialog={false} />)}
      </div>
      {entry.items && entry.items.length > 0 && (
        <ol className="evidence-items">
          {entry.items.map((item, index) => (
            <li key={index} className="evidence-copy">
              <h3>{item.label}</h3>
              {item.paragraphs.map((paragraph, index) => <Paragraph key={index} text={paragraph} openLetter={openLetter} opensDialog={false} />)}
            </li>
          ))}
        </ol>
      )}
      {entry.figure && <FigureView figure={entry.figure} />}
    </div>
  )
}
