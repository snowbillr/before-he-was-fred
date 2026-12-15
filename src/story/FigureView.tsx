import { ExternalLink } from './ExternalLink'
import type { Figure } from './model'

export function FigureView({ figure }: { figure: Figure }) {
  return (
    <figure className={figure.diagram ? 'story-figure diagram' : 'story-figure'}>
      <div>{figure.modern && !figure.diagram && <span>Today</span>}<img src={figure.src} alt={figure.alt} loading="lazy" /></div>
      <figcaption>
        {figure.caption}
        <small>{figure.creator} · <ExternalLink href={figure.source}>Source</ExternalLink> · <ExternalLink href={figure.licenseUrl}>{figure.license}</ExternalLink></small>
      </figcaption>
    </figure>
  )
}
