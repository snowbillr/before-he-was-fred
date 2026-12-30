import { useState } from 'react'
import type { ReactNode } from 'react'
import { Choices, Demo } from '../../parts'

export interface Version {
  id: string
  label: string
  /** When it was on the site, or that it never was, and what to look at. */
  note: string
  alt: string
  src: string
  /** The same view on a phone, for narrow screens. */
  phone?: string
}

interface Size { width: number; height: number }

/** Versions of one view in the same place, one at a time. All of them load together, so switching never flashes. */
export function Versions({ title, caption, versions, start = 0, size, phoneSize }: {
  title: string
  caption: ReactNode
  versions: readonly Version[]
  start?: number
  size: Size
  phoneSize?: Size
}) {
  const [id, setId] = useState(versions[start].id)
  const shown = versions.find((version) => version.id === id)!
  return (
    <Demo title={title} caption={caption} controls={
      <>
        <Choices label="Version" value={id} onChange={setId} options={versions.map(({ id, label }) => ({ value: id, label }))} />
        <p className="choices-note" aria-live="polite">{shown.note}</p>
      </>
    }>
      <div className={`choices-versions${size.width > size.height ? '' : ' choices-card'}`}>
        {versions.map(({ id, src, phone, alt }) => (
          <picture key={id} className={id === shown.id ? undefined : 'choices-hidden'}>
            {phone && phoneSize && <source media="(max-width: 40rem)" srcSet={phone} {...phoneSize} />}
            <img src={src} alt={alt} {...size} loading="lazy" />
          </picture>
        ))}
      </div>
    </Demo>
  )
}
