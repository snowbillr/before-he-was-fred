import { FigureView } from './FigureView'
import { Paragraph } from './Paragraph'
import type { OpenCitation } from './Paragraph'
import type { Chapter, FieldNoteEntry, FieldNoteRef, Step } from './model'

const borderEventLabels = {
  crossing: 'Border crossing',
  'control-stop': 'Wartime control stop',
  arrival: 'International arrival',
}

export function StoryCard({ step, chapter, active, fieldNotes, openLetter, openFieldNote }: {
  step: Step
  chapter: Chapter
  active: boolean
  fieldNotes: { ref: FieldNoteRef; entry: FieldNoteEntry }[]
  openLetter: OpenCitation
  openFieldNote: (ref: FieldNoteRef, entry: FieldNoteEntry, trigger: HTMLButtonElement) => void
}) {
  const approximate = (step.kind === 'stop' ? [step.at] : [...new Set(step.path)])
    .map((id) => chapter.waypoints[id]).filter((waypoint) => waypoint.approximate)

  return (
    <article className={`story-card ${active ? 'active' : ''} ${step.atmosphere ? `atmosphere-${step.atmosphere}` : ''}`.trim()} aria-labelledby={`title-${step.id}`} tabIndex={-1}>
      <p className="kicker">{step.kind === 'stop' ? 'Stop' : 'On the road'} · {step.date}{step.kind === 'leg' && step.detail ? ` · ${step.detail}` : ''}</p>
      <h2 id={`title-${step.id}`}>{step.title}</h2>
      {step.kind === 'leg' && <p className="transport">{step.transport.label}</p>}
      {step.borderEvent && (
        <aside className="border-event">
          <p className="border-event-label">{borderEventLabels[step.borderEvent.kind]}</p>
          <strong>{step.borderEvent.title}</strong>
          <p className="border-event-detail">{step.borderEvent.detail}</p>
        </aside>
      )}
      <div className="narrative">
        {step.paragraphs.map((paragraph, index) => <Paragraph key={index} text={paragraph} openLetter={openLetter} />)}
      </div>
      {step.figure && <FigureView figure={step.figure} />}
      {step.context && (
        <aside className="context">
          <h3>{step.context.title}</h3>
          {step.context.paragraphs.map((paragraph, index) => <Paragraph key={index} text={paragraph} openLetter={openLetter} />)}
        </aside>
      )}
      {fieldNotes.length > 0 && (
        <div className="story-field-notes">
          {fieldNotes.map(({ ref, entry }) => (
            <button key={`${ref.chapterId}/${ref.entryId}`} type="button" aria-haspopup="dialog"
              onClick={(event) => openFieldNote(ref, entry, event.currentTarget)}>{entry.title}</button>
          ))}
        </div>
      )}
      {approximate.length > 0 && <p className="approximate">Approximate {approximate.length === 1 ? 'location' : 'locations'}: {approximate.map(({ label }) => label).join(', ')}.</p>}
    </article>
  )
}
