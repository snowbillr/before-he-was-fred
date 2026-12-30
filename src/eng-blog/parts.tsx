import { useId, useRef } from 'react'
import type { ReactNode, SyntheticEvent } from 'react'
import { track } from '../analytics'
import { ExternalLink } from '../story/ExternalLink'
import { parseEngBlogHash } from './routes'

/**
 * A working demo in an article, wider than the text, with a caption saying what to try. Its first
 * use is sent to analytics: any button or input counts, and so does anything pressed or dragged
 * that is marked `data-demo-surface`. Buttons that only move the reader are marked `data-demo-ignore`.
 */
export function Demo({ title, caption, controls, children }: {
  title: string
  caption: ReactNode
  controls?: ReactNode
  children: ReactNode
}) {
  const id = useId()
  const used = useRef(false)
  const use = () => {
    if (used.current) return
    used.current = true
    track('blog_demo_used', { article: parseEngBlogHash(window.location.hash)?.slug, demo: title })
  }
  const useIf = (selector: string) => (event: SyntheticEvent) => {
    if ((event.target as Element).closest(selector)) use()
  }
  return (
    // On a surface, a finger that only scrolls the page past it ends in pointercancel, not pointerup.
    <figure className="eng-demo" aria-labelledby={id} onChange={use}
      onClick={useIf('button:not([data-demo-ignore])')} onPointerUp={useIf('[data-demo-surface]')}>
      <h3 id={id} className="eng-demo-title">{title}</h3>
      <div className="eng-demo-stage">{children}</div>
      {controls && <div className="eng-demo-controls">{controls}</div>}
      <figcaption>{caption}</figcaption>
    </figure>
  )
}

/** A picture in an article, at the demos' width. */
export function Picture({ src, alt, width, height, caption }: {
  src: string
  alt: string
  width: number
  height: number
  caption: ReactNode
}) {
  return (
    <figure className="eng-picture">
      <img src={src} alt={alt} width={width} height={height} loading="lazy" />
      <figcaption>{caption}</figcaption>
    </figure>
  )
}

/** A short excerpt of the site's code; `file` is its path in the repo. */
export function Code({ file, children }: { file?: string; children: string }) {
  return (
    <figure className="eng-code">
      <pre tabIndex={0}><code>{children.trim()}</code></pre>
      {file && <figcaption><ExternalLink href={`https://github.com/snowbillr/before-he-was-fred/blob/main/${file}`}>{file}</ExternalLink></figcaption>}
    </figure>
  )
}

export function Slider({ label, value, min, max, step = 1, format = String, onChange }: {
  label: string
  value: number
  min: number
  max: number
  step?: number
  format?: (value: number) => string
  onChange: (value: number) => void
}) {
  const id = useId()
  return (
    <div className="eng-slider">
      <label htmlFor={id}>{label}</label>
      <output htmlFor={id}>{format(value)}</output>
      <input id={id} type="range" min={min} max={max} step={step} value={value} aria-valuetext={format(value)}
        onChange={(event) => onChange(Number(event.currentTarget.value))} />
    </div>
  )
}

/** One choice of a few, as a row of buttons. */
export function Choices<T extends string>({ label, value, options, onChange }: {
  label: string
  value: T
  options: readonly { value: T; label: string }[]
  onChange: (value: T) => void
}) {
  return (
    <div className="eng-choices" role="group" aria-label={label}>
      {options.map((option) => (
        <button key={option.value} type="button" aria-pressed={option.value === value} onClick={() => onChange(option.value)}>{option.label}</button>
      ))}
    </div>
  )
}

/** Live numbers beside a demo, e.g. `[['Points drawn', '1,204']]`. */
export function Readout({ items }: { items: readonly (readonly [label: string, value: string])[] }) {
  return (
    <dl className="eng-readout">
      {items.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
    </dl>
  )
}
