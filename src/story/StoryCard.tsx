import { FigureView } from './FigureView'
import { Paragraph } from './Paragraph'
import type { OpenCitation } from './Paragraph'
import type { OpenMention } from '../journal/Mention'
import type { JournalEntry } from '../journal/model'
import type { Chapter, Step } from './model'

const borderEventLabels = {
  crossing: 'Border crossing',
  'control-stop': 'Wartime control stop',
  arrival: 'International arrival',
}

export function StoryCard({ step, chapter, active, journalEntries, openLetter, openJournal, openMention }: {
  step: Step
  chapter: Chapter
  active: boolean
  /** The entries this step's `journalRefs` point at, in order. */
  journalEntries: JournalEntry[]
  openLetter: OpenCitation
  openJournal: (entry: JournalEntry, trigger: HTMLButtonElement) => void
  /** Opens the journal at an inline `{{id|text}}` mention's entry. */
  openMention?: OpenMention
}) {
  const approximate = (step.kind === 'stop' ? [step.at] : [...new Set(step.path)])
    .map((id) => chapter.waypoints[id]).filter((waypoint) => waypoint.approximate)

  return (
    <article className={`story-card ${active ? 'active' : ''}`.trim()} aria-labelledby={`title-${step.id}`} tabIndex={-1}>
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
        {step.paragraphs.map((paragraph, index) => <Paragraph key={index} text={paragraph} openLetter={openLetter} openMention={openMention} />)}
      </div>
      {step.figure && <FigureView figure={step.figure} />}
      {step.context && (
        <aside className="context">
          <h3>{step.context.title}</h3>
          {step.context.paragraphs.map((paragraph, index) => <Paragraph key={index} text={paragraph} openLetter={openLetter} openMention={openMention} />)}
        </aside>
      )}
      {journalEntries.length > 0 && (
        <div className="story-field-notes">
          {journalEntries.map((entry) => (
            <button key={entry.id} type="button" aria-haspopup="dialog"
              onClick={(event) => openJournal(entry, event.currentTarget)}><span className="story-field-note-kind">Field Note · </span>{entry.title}</button>
          ))}
        </div>
      )}
      {approximate.length > 0 && <p className="approximate">Approximate {approximate.length === 1 ? 'location' : 'locations'}: {approximate.map(({ label }) => label).join(', ')}.</p>}
    </article>
  )
}
