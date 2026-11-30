import { Fragment } from 'react'
import { citationPattern } from './model'

export type OpenCitation = (id: string, trigger: HTMLButtonElement) => void

export function Paragraph({ text, openLetter, opensDialog = true }: {
  text: string
  openLetter: OpenCitation
  opensDialog?: boolean
}) {
  return (
    <p>{text.split(citationPattern).map((part, index) => index % 2 === 0 ? <Fragment key={index}>{part}</Fragment> : (
      <sup key={index}>
        <button className="citation" type="button" aria-haspopup={opensDialog ? 'dialog' : undefined} aria-label={`Letter page ${Number(part.slice(1, 3))}, sentence ${Number(part.slice(5))}`}
          onClick={(event) => openLetter(part, event.currentTarget)}>p. {Number(part.slice(1, 3))}</button>
      </sup>
    ))}</p>
  )
}
