import { ExternalLink } from './ExternalLink'
import type { Figure } from './model'

export function FigureView({ figure }: { figure: Figure }) {
  return (
    <figure className={['story-figure', figure.diagram && 'diagram', figure.clipping && 'clipping'].filter(Boolean).join(' ')}>
      <div>{figure.modern && !figure.diagram && <span>Today</span>}<img src={figure.src} alt={figure.alt} width={figure.width} height={figure.height} loading="lazy"
        style={figure.width && figure.height ? { aspectRatio: `${figure.width} / ${figure.height}` } : undefined} /></div>
      <figcaption>
        {figure.caption}
        <small>{figure.creator} · <ExternalLink href={figure.source}>Source</ExternalLink> · <ExternalLink href={figure.licenseUrl}>{figure.license}</ExternalLink></small>
      </figcaption>
    </figure>
  )
}
