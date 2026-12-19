import { Stamp } from '../journal/Stamp'
import { ExternalLink } from './ExternalLink'
import { FigureView } from './FigureView'
import { FritzPortrait } from './FritzPortrait'
import { Paragraph } from './Paragraph'
import type { OpenCitation } from './Paragraph'
import type { OpenMention } from '../journal/Mention'
import type { JournalEntry } from '../journal/model'
import type { BorderEvent, Chapter, Step } from './model'

const borderEventLabels: Record<BorderEvent['kind'], string> = {
  exit: 'Exit formalities',
  crossing: 'Border crossing',
  'control-stop': 'Wartime control stop',
  arrival: 'International arrival',
}

export function StoryCard({ step, chapter, active, journalEntries, stamp, collectedStamps = [], finale = false, openLetter, openJournal, openMention }: {
  step: Step
  chapter: Chapter
  active: boolean
  /** The entries this step's `journalRefs` point at, in order. */
  journalEntries: JournalEntry[]
  /** The Stamps entry the border banner names (`borderEvent.stamp`); the banner links to it. */
  stamp?: JournalEntry
  /** The Passport stamps this card collects (its banner's, or a mention's): drawn pressed onto its corner. */
  collectedStamps?: JournalEntry[]
  /** The journey's last card: it rises centred over the dimmed map, with Fritz's portrait on top. */
  finale?: boolean
  openLetter: OpenCitation
  openJournal: (entry: JournalEntry, trigger: HTMLButtonElement) => void
  /** Opens the journal at an inline `{{id|text}}` mention's entry. */
  openMention?: OpenMention
}) {
  const approximate = (step.kind === 'stop' ? [step.at] : [...new Set(step.path)])
    .map((id) => chapter.waypoints[id]).filter((waypoint) => waypoint.approximate)

  return (
    <article className={['story-card', active && 'active', finale && 'finale'].filter(Boolean).join(' ')}
      data-stamped={collectedStamps.length > 0 || undefined} aria-labelledby={`title-${step.id}`} tabIndex={-1}>
      {finale && <FritzPortrait className="finale-portrait" />}
      <p className="kicker">{step.kind === 'stop' ? 'Stop' : 'On the road'} · {step.date}{step.kind === 'leg' && step.detail ? ` · ${step.detail}` : ''}</p>
      <h2 id={`title-${step.id}`}>{step.title}</h2>
      {step.kind === 'leg' && <p className="transport">{step.transport.label}</p>}
      {collectedStamps.length > 0 && (
        <div className="card-stamps">
          {collectedStamps.map((entry) => entry.stamp && (
            <button key={entry.id} type="button" className="card-stamp" aria-haspopup="dialog"
              aria-label={`Stamp: ${entry.title}. Open it in the journal`}
              onClick={(event) => openJournal(entry, event.currentTarget)}>
              <Stamp art={entry.stamp} decorative />
            </button>
          ))}
        </div>
      )}
      {step.borderEvent && (
        <aside className="border-event" data-kind={step.borderEvent.kind}>
          {stamp ? (
            // The whole banner is the stamp's link: it opens the journal at this stamp.
            <button type="button" className="border-event-link" aria-haspopup="dialog"
              onClick={(event) => openJournal(stamp, event.currentTarget)}>
              <BorderEventText event={step.borderEvent} />
              <span className="border-event-stamp">Stamp · <span className="border-event-stamp-title">{stamp.title}</span></span>
            </button>
          ) : <BorderEventText event={step.borderEvent} />}
        </aside>
      )}
      <div className="narrative">
        {step.paragraphs.map((paragraph, index) => <Paragraph key={index} text={paragraph} openLetter={openLetter} openMention={openMention} />)}
      </div>
      {step.figure && <FigureView figure={step.figure} />}
      {step.additionalFigures?.map((figure) => <FigureView key={figure.source} figure={figure} />)}
      {step.context && (
        <aside className="context">
          <h3>{step.context.title}</h3>
          {step.context.paragraphs.map((paragraph, index) => <Paragraph key={index} text={paragraph} openLetter={openLetter} openMention={openMention} />)}
          {step.context.sources && step.context.sources.length > 0 && (
            <p className="context-sources">Sources: {step.context.sources.map(({ label, url }, index) => (
              <span key={url}>{index > 0 && ' · '}<ExternalLink href={url}>{label}</ExternalLink></span>
            ))}</p>
          )}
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

function BorderEventText({ event }: { event: BorderEvent }) {
  return (
    <>
      <span className="border-event-label">{borderEventLabels[event.kind]}</span>
      <strong>{event.title}</strong>
      <span className="border-event-detail">{event.detail}</span>
    </>
  )
}
