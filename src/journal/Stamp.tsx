import { useId } from 'react'
import type { StampArt } from './model'

export type StampState = 'collected' | 'silhouette' | 'selected'

// Every stamp shares one 160×120 box, with room for its tilt; the shapes sit centred in it.
const W = 160
const H = 120
const CX = W / 2
const CY = H / 2
/** Special Elite's capitals run about this wide per em. */
const GLYPH = 0.64

/** The largest size, up to `max`, at which `text` fits `width` in the typewriter face. */
const fit = (text: string, width: number, max: number) => Math.min(max, width / (Math.max(text.length, 1) * GLYPH))

/** A small stable number from the stamp's words, so each stamp keeps its own tilt and grain. */
function hash(text: string) {
  let value = 7
  for (const char of text) value = (value * 31 + char.charCodeAt(0)) % 9973
  return value
}

/** The words on a stamp, as a screen reader hears it. */
function stampLabel(art: StampArt) {
  return `${[art.country, art.mark].filter(Boolean).join(' ')} stamp: ${art.place}, ${art.date}`
}

function Outline({ shape, dashed = false }: { shape: StampArt['shape']; dashed?: boolean }) {
  const dash = dashed ? { strokeDasharray: '5 4' } : {}
  if (shape === 'round') return (
    <>
      <circle cx={CX} cy={CY} r={55} strokeWidth={2.6} {...dash} />
      {!dashed && <circle cx={CX} cy={CY} r={37} strokeWidth={1.2} />}
    </>
  )
  if (shape === 'oval') return (
    <>
      <ellipse cx={CX} cy={CY} rx={73} ry={51} strokeWidth={2.6} {...dash} />
      {!dashed && <ellipse cx={CX} cy={CY} rx={66} ry={44} strokeWidth={1} />}
    </>
  )
  return (
    <>
      <rect x={9} y={15} width={142} height={90} rx={3} strokeWidth={2.6} {...dash} />
      {!dashed && <rect x={14} y={20} width={132} height={80} rx={1.5} strokeWidth={1} />}
    </>
  )
}

/** Round stamps: country over the top arc, place under the bottom one, date and mark in the middle. */
function RoundWords({ art, id }: { art: StampArt; id: string }) {
  const top = 43
  const bottom = 50
  const country = fit(art.country, Math.PI * top * 0.72, 11)
  const place = fit(art.place, Math.PI * bottom * 0.62, 10)
  return (
    <>
      <path id={`${id}-top`} d={`M${CX - top} ${CY}A${top} ${top} 0 0 1 ${CX + top} ${CY}`} fill="none" stroke="none" />
      <path id={`${id}-bottom`} d={`M${CX - bottom} ${CY}A${bottom} ${bottom} 0 0 0 ${CX + bottom} ${CY}`} fill="none" stroke="none" />
      <text fontSize={country} fontWeight="bold" letterSpacing=".06em"><textPath href={`#${id}-top`} startOffset="50%" textAnchor="middle">{art.country}</textPath></text>
      <text fontSize={place} letterSpacing=".05em"><textPath href={`#${id}-bottom`} startOffset="50%" textAnchor="middle">{art.place}</textPath></text>
      {art.mark && <text x={CX} y={CY - 10} fontSize={fit(art.mark, 56, 8)} textAnchor="middle" letterSpacing=".12em">{art.mark}</text>}
      <line x1={CX - 30} x2={CX + 30} y1={CY - 4} y2={CY - 4} stroke="currentColor" strokeWidth={0.9} />
      <text x={CX} y={CY + 11} fontSize={fit(art.date, 68, 11)} fontWeight="bold" textAnchor="middle">{art.date}</text>
    </>
  )
}

/** Oval and rectangular stamps: mark, country, a rule, date and place, in rows. */
function RowWords({ art }: { art: StampArt }) {
  const wide = art.shape === 'rect' ? 120 : 98
  const rows = art.mark ? { mark: 36, country: 52, rule: 59, date: 75, place: 91 } : { mark: 0, country: 46, rule: 54, date: 72, place: 89 }
  return (
    <>
      {art.mark && <text x={CX} y={rows.mark} fontSize={fit(art.mark, wide * 0.7, 8)} textAnchor="middle" letterSpacing=".14em">{art.mark}</text>}
      <text x={CX} y={rows.country} fontSize={fit(art.country, wide, 13)} fontWeight="bold" textAnchor="middle" letterSpacing=".05em">{art.country}</text>
      <line x1={CX - wide / 2 + 6} x2={CX + wide / 2 - 6} y1={rows.rule} y2={rows.rule} stroke="currentColor" strokeWidth={0.9} />
      <text x={CX} y={rows.date} fontSize={fit(art.date, wide * 0.92, 12)} fontWeight="bold" textAnchor="middle">{art.date}</text>
      <text x={CX} y={rows.place} fontSize={fit(art.place, wide * 0.9, 10)} textAnchor="middle" letterSpacing=".05em">{art.place}</text>
    </>
  )
}

/**
 * One border stamp. The data supplies only its words, ink and outline (`StampArt`); the box,
 * type, tilt and the uneven ink live here and in the `.stamp` styles, so every stamp draws alike.
 * A silhouette is the faint dashed outline alone, with no words. The words are real SVG text;
 * with `decorative` the stamp is hidden from screen readers (its slot already names it),
 * otherwise it is an image labelled with its words.
 */
export function Stamp({ art, state = 'collected', decorative = false, className = '' }: {
  art: StampArt
  state?: StampState
  decorative?: boolean
  className?: string
}) {
  const id = `stamp${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
  const seed = hash(`${art.country}|${art.place}|${art.date}`)
  // A stamp is never pressed quite straight: between about −7° and 7°.
  const tilt = ((seed % 15) - 7) * 0.9
  const silhouette = state === 'silhouette'
  const a11y = decorative || silhouette
    ? { 'aria-hidden': true as const }
    : { role: 'img', 'aria-label': stampLabel(art) }
  return (
    <svg className={`stamp ${className}`.trim()} data-state={state} data-shape={art.shape} viewBox={`0 0 ${W} ${H}`}
      focusable="false" {...a11y}>
      {!silhouette && (
        <defs>
          {/* Uneven ink: fine grain knocks back the coverage a little and roughens the edges. */}
          <filter id={`${id}-ink`} x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={seed % 97} result="grain" />
            <feDisplacementMap in="SourceGraphic" in2="grain" scale={1.6} xChannelSelector="R" yChannelSelector="G" result="rough" />
            <feColorMatrix in="grain" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.1 1.42" result="coverage" />
            <feComposite in="rough" in2="coverage" operator="in" />
          </filter>
        </defs>
      )}
      <g transform={`rotate(${tilt} ${CX} ${CY})`} fill="none" stroke="currentColor"
        style={silhouette ? undefined : { color: art.ink }} filter={silhouette ? undefined : `url(#${id}-ink)`}>
        <Outline shape={art.shape} dashed={silhouette} />
        {!silhouette && (
          <g fill="currentColor" stroke="none" fontFamily="var(--font-typewriter)">
            {art.shape === 'round' ? <RoundWords art={art} id={id} /> : <RowWords art={art} />}
          </g>
        )}
      </g>
    </svg>
  )
}
