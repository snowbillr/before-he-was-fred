import { Fragment } from 'react'
import { citationPattern } from './model'
import type { Chapter, Step } from './model'

function Paragraph({ text, openLetter }: { text: string; openLetter: (id: string) => void }) {
  return (
    <p>{text.split(citationPattern).map((part, index) => index % 2 === 0 ? <Fragment key={index}>{part}</Fragment> : (
      <sup key={index}>
        <button className="citation" type="button" aria-haspopup="dialog" aria-label={`Letter page ${Number(part.slice(1, 3))}, sentence ${Number(part.slice(5))}`}
          onClick={() => openLetter(part)}>p. {Number(part.slice(1, 3))}</button>
      </sup>
    ))}</p>
  )
}

export function StoryCard({ step, chapter, active, openLetter }: { step: Step; chapter: Chapter; active: boolean; openLetter: (id: string) => void }) {
  const approximate = (step.kind === 'stop' ? [step.at] : [...new Set(step.path)])
    .map((id) => chapter.waypoints[id]).filter((waypoint) => waypoint.approximate)

  return (
    <article className={`story-card ${active ? 'active' : ''} ${step.atmosphere ? `atmosphere-${step.atmosphere}` : ''}`.trim()} aria-labelledby={`title-${step.id}`} tabIndex={-1}>
      <p className="kicker">{step.kind === 'stop' ? 'Stop' : 'On the road'} · {step.date}{step.kind === 'leg' && step.detail ? ` · ${step.detail}` : ''}</p>
      <h2 id={`title-${step.id}`}>{step.title}</h2>
      {step.kind === 'leg' && <p className="transport">{step.transport.label}</p>}
      <div className="narrative">
        {step.paragraphs.map((paragraph, index) => <Paragraph key={index} text={paragraph} openLetter={openLetter} />)}
      </div>
      {step.figure && (
        <figure className="story-figure">
          <div>{step.figure.modern && <span>Today</span>}<img src={step.figure.src} alt={step.figure.alt} loading="lazy" /></div>
          <figcaption>
            {step.figure.caption}
            <small>{step.figure.creator} · <a href={step.figure.source}>Source</a> · <a href={step.figure.licenseUrl}>{step.figure.license}</a></small>
          </figcaption>
        </figure>
      )}
      {step.context && (
        <aside className="context">
          <h3>{step.context.title}</h3>
          {step.context.paragraphs.map((paragraph, index) => <Paragraph key={index} text={paragraph} openLetter={openLetter} />)}
        </aside>
      )}
      {approximate.length > 0 && <p className="approximate">Approximate {approximate.length === 1 ? 'location' : 'locations'}: {approximate.map(({ label }) => label).join(', ')}.</p>}
    </article>
  )
}
