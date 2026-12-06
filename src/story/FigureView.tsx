import type { Figure } from './model'

export function FigureView({ figure }: { figure: Figure }) {
  return (
    <figure className="story-figure">
      <div>{figure.modern && <span>Today</span>}<img src={figure.src} alt={figure.alt} loading="lazy" /></div>
      <figcaption>
        {figure.caption}
        <small>{figure.creator} · <a href={figure.source}>Source</a> · <a href={figure.licenseUrl}>{figure.license}</a></small>
      </figcaption>
    </figure>
  )
}
