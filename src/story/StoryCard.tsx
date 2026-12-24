import { Fragment, useEffect, useRef, useState } from 'react'
import { getEntry } from '../journal'
import { EntryThumb } from '../journal/EntryThumb'
import { Stamp } from '../journal/Stamp'
import { useCollected } from '../journal/progress'
import { ExternalLink } from './ExternalLink'
import { FigureView } from './FigureView'
import { FritzPortrait } from './FritzPortrait'
import { Paragraph } from './Paragraph'
import type { OpenCitation } from './Paragraph'
import type { MentionMouse, OpenEntry } from '../journal/Mention'
import type { JournalEntry } from '../journal/model'
import type { BorderEvent, Chapter, Step } from './model'

const borderEventLabels: Record<BorderEvent['kind'], string> = {
  exit: 'Exit formalities',
  crossing: 'Border crossing',
  'control-stop': 'Wartime control stop',
  arrival: 'International arrival',
}

export function StoryCard({ step, chapter, active, stamp, finale = false, openLetter, openEntry, previewEntry, mentionMouse, openFeature }: {
  step: Step
  chapter: Chapter
  active: boolean
  /** The Passport entry the border slip names (`borderEvent.stamp`): inked on the slip, which links to it. */
  stamp?: JournalEntry
  /** The journey's last card: it rises centred over the dimmed map, with Fritz's portrait on top. */
  finale?: boolean
  openLetter: OpenCitation
  /** Opens the journal at the border slip's stamp. */
  openEntry: OpenEntry
  /** Shows an inline `{{id|text}}` mention's preview beside it, on a tap or from the keyboard. */
  previewEntry: OpenEntry
  /** With a mouse, hovering a mention previews it and a click opens the journal. */
  mentionMouse: MentionMouse
  /** Opens the journal at the card's featured entry. */
  openFeature: OpenEntry
}) {
  const approximate = (step.kind === 'stop' ? [step.at] : [...new Set(step.path)])
    .map((id) => chapter.waypoints[id]).filter((waypoint) => waypoint.approximate)

  return (
    <article className={['story-card', active && 'active', finale && 'finale'].filter(Boolean).join(' ')}
      aria-labelledby={`title-${step.id}`} tabIndex={-1}>
      {finale && <FritzPortrait className="finale-portrait" />}
      <p className="kicker">{step.kind === 'stop' ? 'Stop' : 'On the road'} · {step.date}{step.kind === 'leg' && step.detail ? ` · ${step.detail}` : ''}</p>
      <h2 id={`title-${step.id}`}>{step.title}</h2>
      {step.kind === 'leg' && <p className="transport">{step.transport.label}</p>}
      {step.borderEvent && <VisaSlip event={step.borderEvent} stamp={stamp} openEntry={openEntry} />}
      <div className="narrative">
        {step.paragraphs.map((paragraph, index) => (
          <Fragment key={index}>
            <Paragraph text={paragraph} openLetter={openLetter} openEntry={previewEntry} mentionMouse={mentionMouse} />
            {step.additionalFigures?.filter(({ afterParagraph }) => afterParagraph === index + 1)
              .map((figure) => <FigureView key={figure.source} figure={figure} />)}
          </Fragment>
        ))}
      </div>
      {step.figure && <FigureView figure={step.figure} />}
      {step.additionalFigures?.filter(({ afterParagraph }) => afterParagraph === undefined).map((figure) => <FigureView key={figure.source} figure={figure} />)}
      {step.feature && <FeatureStrip feature={step.feature} openEntry={openFeature} />}
      {step.context && (
        <aside className="context">
          <h3>{step.context.title}</h3>
          {step.context.paragraphs.map((paragraph, index) => <Paragraph key={index} text={paragraph} openLetter={openLetter} openEntry={previewEntry} mentionMouse={mentionMouse} />)}
          {step.context.sources && step.context.sources.length > 0 && (
            <p className="context-sources">Sources: {step.context.sources.map(({ label, url }, index) => (
              <span key={url}>{index > 0 && ' · '}<ExternalLink href={url}>{label}</ExternalLink></span>
            ))}</p>
          )}
        </aside>
      )}
      {approximate.length > 0 && <p className="approximate">Approximate {approximate.length === 1 ? 'location' : 'locations'}: {approximate.map(({ label }) => label).join(', ')}.</p>}
    </article>
  )
}

/** The journal entry a card puts forward: its picture, a line to raise the question it answers, and the way in. */
function FeatureStrip({ feature, openEntry }: { feature: NonNullable<Step['feature']>; openEntry: OpenEntry }) {
  const entry = getEntry(feature.entry)
  if (!entry) return null
  return (
    <button type="button" className="feature-strip" aria-haspopup="dialog" onClick={(event) => openEntry(entry.id, event.currentTarget)}>
      <EntryThumb entry={entry} />
      <span className="feature-strip-body">
        <span className="feature-strip-label">From your journal</span>
        <span className="feature-strip-hook">{feature.hook}</span>
        <span className="feature-strip-title">{entry.title}<span aria-hidden="true">{'\u00a0'}→</span></span>
      </span>
    </button>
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

/**
 * The border banner, drawn as a visa slip: the formality on the left and its Passport stamp inked on
 * the right, pressed over the slip's edge. Until the reader collects the stamp its place is a faint
 * dashed outline; when it is collected while the card is on screen, the stamp lands with a short press.
 * A slip that names a stamp is that stamp's link: the whole slip opens it in the journal. Like the
 * rest of the story card it shows no unread dot; those live only in the journal.
 */
function VisaSlip({ event, stamp, openEntry }: { event: BorderEvent; stamp?: JournalEntry; openEntry: OpenEntry }) {
  const art = stamp?.stamp
  const collected = useCollected().has(stamp?.id ?? '')
  // Only a stamp collected while this slip is mounted lands; one collected earlier is simply there.
  const wasCollected = useRef(collected)
  const [landing, setLanding] = useState(false)
  useEffect(() => {
    if (collected && !wasCollected.current) setLanding(true)
    wasCollected.current = collected
  }, [collected])

  if (!stamp || !art) return (
    <aside className="border-event" data-kind={event.kind}>
      <div className="border-event-body"><BorderEventText event={event} /></div>
    </aside>
  )
  return (
    <aside className="border-event" data-kind={event.kind} data-collected={collected}>
      <button type="button" className="border-event-link" aria-haspopup="dialog"
        onClick={(click) => openEntry(stamp.id, click.currentTarget)}>
        <span className="border-event-body">
          <BorderEventText event={event} />
          <span className="border-event-stamp">Passport stamp · <span className="border-event-stamp-title">{stamp.title}</span><span aria-hidden="true">{'\u00a0'}→</span></span>
        </span>
        <span className="border-event-ink" data-landing={landing || undefined} onAnimationEnd={() => setLanding(false)}>
          <Stamp art={art} state={collected ? 'collected' : 'silhouette'} decorative />
        </span>
      </button>
    </aside>
  )
}
