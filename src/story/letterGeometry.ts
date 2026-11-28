export interface Position {
  line: number
  col: number
}

export interface Sentence {
  id: string
  de: string
  en: string
  start: Position
  end: Position
}

type LineBox = [left: number, top: number, right: number, bottom: number]
type RowAnchor = [line: number, left: number, centerY: number, charPitch: number, skewPerColumn: number]
export interface Calibration {
  width: number
  height: number
  left: number
  top: number
  linePitch: number
  charPitch: number
  rowAnchors?: RowAnchor[]
  rowBreaks?: Record<string, [column: number, left: number, centerY: number]>
  lineBoxes?: Record<string, LineBox>
}

export interface LetterPage {
  page: number
  image: string
  lines: string[]
  sentences: Sentence[]
  calibration?: Calibration
  lineBoxes?: Record<string, LineBox>
}

function ink(text: string) {
  return text.replace(/\[(\?|\.\.\.)\]/g, '').replace(/\[([^\]]+?)\?\]/g, '$1')
}

function rowMetrics(calibration: Calibration, line: number): RowAnchor {
  const anchors = calibration.rowAnchors
  if (!anchors?.length) return [line, calibration.left, calibration.top + line * calibration.linePitch + calibration.linePitch / 2, calibration.charPitch, 0]
  const nextIndex = anchors.findIndex(([row]) => row >= line)
  if (nextIndex === 0) return anchors[0]
  if (nextIndex < 0) return anchors[anchors.length - 1]
  const [from, left, y, pitch, slope] = anchors[nextIndex - 1]
  const [to, nextLeft, nextY, nextPitch, nextSlope] = anchors[nextIndex]
  const t = (line - from) / (to - from)
  return [line, left + (nextLeft - left) * t, y + (nextY - y) * t, pitch + (nextPitch - pitch) * t, slope + (nextSlope - slope) * t]
}

export function sentenceHighlights(page: LetterPage, sentence: Sentence, calibration = page.calibration) {
  if (!calibration) return []
  const height = calibration.linePitch * 0.88
  return page.lines.flatMap((text, line) => {
    if (line < sentence.start.line || line > sentence.end.line) return []
    const box = page.lineBoxes?.[line] ?? calibration.lineBoxes?.[line]
    const [, left, y, pitch, slope] = rowMetrics(calibration, line)
    const unknown = /\[(?:\?|\.\.\.)\]\s*\S/.test(text)
    const typed = ink(text)
    const maxColumn = typed.length
    const from = unknown ? 0 : ink(text.slice(0, line === sentence.start.line ? sentence.start.col : 0)).length
    const end = unknown || line !== sentence.end.line ? maxColumn : ink(text.slice(0, sentence.end.col)).length
    const start = unknown ? from : from + (typed.slice(from, end).match(/^ */)?.[0].length ?? 0)
    if (start >= end) return []
    const broken = calibration.rowBreaks?.[line]
    const polygon = (startCol: number, endCol: number, rowLeft: number, rowY: number, startOffset = 0) => {
      if (startCol >= endCol) return []
      const x1 = Math.max(0, box ? box[0] + (box[2] - box[0]) * startCol / maxColumn : rowLeft + pitch * (startCol - startOffset))
      const x2 = Math.min(calibration.width, box ? box[0] + (box[2] - box[0]) * endCol / maxColumn : rowLeft + pitch * (endCol - startOffset))
      const y1 = box ? (box[1] + box[3]) / 2 : rowY + (startCol - startOffset) * slope
      const y2 = box ? y1 : rowY + (endCol - startOffset) * slope
      const half = box ? (box[3] - box[1]) / 2 : height / 2
      if (x1 >= x2) return []
      return [{
        points: `${x1},${y1 - half} ${x2},${y2 - half} ${x2},${y2 + half} ${x1},${y1 + half}`,
        focus: [(x1 + x2) / 2, (y1 + y2) / 2],
        bounds: [x1, Math.min(y1, y2) - half, x2, Math.max(y1, y2) + half] as const,
      }]
    }
    if (!broken || box) return polygon(start, end, left, y)
    const [column, breakX, breakY] = broken
    return [...polygon(start, Math.min(end, column), left, y), ...polygon(Math.max(start, column), end, breakX, breakY, column)]
  })
}

export function scanCrop(width: number, height: number, highlights: ReturnType<typeof sentenceHighlights>) {
  const left = Math.min(...highlights.map(({ bounds }) => bounds[0]))
  const top = Math.min(...highlights.map(({ bounds }) => bounds[1]))
  const right = Math.max(...highlights.map(({ bounds }) => bounds[2]))
  const bottom = Math.max(...highlights.map(({ bounds }) => bounds[3]))
  const padding = 24
  const aspect = 0.55
  const cropWidth = Math.min(width, Math.max(width / 2.2, right - left + padding, (bottom - top + padding) / aspect))
  const cropHeight = Math.min(height, Math.max(cropWidth * aspect, bottom - top + padding))
  const center = (start: number, end: number, span: number, page: number) =>
    Math.max(0, Math.min((start + end - span) / 2, page - span))
  return {
    left: center(left, right, cropWidth, width),
    top: center(top, bottom, cropHeight, height),
    width: cropWidth,
    height: cropHeight,
  }
}
