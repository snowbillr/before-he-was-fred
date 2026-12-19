import { scanCrop, sentenceHighlights } from './letterGeometry'
import type { LetterPage, Sentence } from './letterGeometry'

/**
 * A page scan: whole, or cropped to fit every highlighted sentence. Passing `sentences` (even none)
 * draws it as an SVG that can carry highlights, so marking a sentence later doesn't swap the image.
 */
export function Scan({ page, scan, sentences, full }: {
  page: LetterPage
  scan: string | undefined
  sentences?: Sentence[]
  full: boolean
}) {
  const imageAlt = `Original typescript, page ${page.page}`
  if (!scan) return <p>Scan unavailable for this page.</p>
  if (!sentences) return (
    <figure className="scan full">
      <img src={scan} alt={imageAlt} />
    </figure>
  )
  const calibration = page.calibration
  const highlights = sentences.flatMap((sentence) => sentenceHighlights(page, sentence))
  if (!calibration || (sentences.length > 0 && !highlights.length)) return (
    <figure className={`scan uncalibrated ${full ? 'full' : ''}`}>
      <img src={scan} alt={imageAlt} />
      <figcaption>Scan highlights haven’t been calibrated for this selection.</figcaption>
    </figure>
  )
  const { width, height } = calibration
  const crop = full ? { left: 0, top: 0, width, height } : scanCrop(width, height, highlights)
  return (
    <div className={`scan ${full ? 'full' : 'zoomed'}`}>
      <svg viewBox={`0 0 ${crop.width} ${crop.height}`} role="img" aria-label={imageAlt}>
        <g key={page.page} className="scan-pan" style={{ transform: `translate(${-crop.left}px, ${-crop.top}px)` }}>
          <image href={scan} width={width} height={height} />
          {highlights.map(({ points }) => <polygon key={points} className="scan-highlight" points={points} />)}
        </g>
      </svg>
    </div>
  )
}
