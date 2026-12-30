import { storedRow } from './pages'
import type { ScannedPage } from './pages'

/** A piece of one typed row cut from a page's picture and levelled, for use inside an SVG: a photo pixel is one unit. */
export function StraightRow({ page, line, image, from, width, top, height }: {
  page: ScannedPage
  line: number
  image: string
  from: number
  width: number
  top: number
  height: number
}) {
  const { left, y, slope } = storedRow(page, line)
  return (
    <svg x={from} y={top} width={width} height={height} viewBox={`${from} ${-height / 2} ${width} ${height}`}>
      <image href={image} width={750} height={1000} transform={`matrix(1 ${-slope} 0 1 0 ${slope * left - y})`} />
    </svg>
  )
}
