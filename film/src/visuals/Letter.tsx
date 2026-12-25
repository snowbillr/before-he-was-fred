import { AbsoluteFill, Img } from 'remotion'
import page6 from '../../../src/letter/scans/page_6.jpeg'
import page9 from '../../../src/letter/scans/page_9.jpeg'
import data6 from '../../../src/letter/pages/page-06.json'
import data9 from '../../../src/letter/pages/page-09.json'
import { HEIGHT, WIDTH, ease, mix, ramp } from '../design.ts'

const pages = { 6: { src: page6, data: data6 }, 9: { src: page9, data: data9 } } as unknown as Record<number, { src: string; data: PageData }>
interface PageData {
  calibration: { rowAnchors: [line: number, left: number, top: number, charPitch: number, slope: number][] }
  lines: unknown[]
  sentences: { id: string; start: { line: number; col: number }; end: { line: number; col: number } }[]
}

/** The scan itself, slowly approached, with a marker drawn along the typed sentences. */
export function Letter({ page, sentences, zoom, t, seconds }: { page: number; sentences: string[]; zoom: [number, number]; t: number; seconds: number }) {
  const { src, data } = pages[page]
  const rows = new Map(data.calibration.rowAnchors.map((row) => [row[0], row]))
  const marks: { x: number; y: number; w: number; slope: number }[] = []
  for (const id of sentences) {
    const { start, end } = data.sentences.find((s) => s.id === id)!
    for (let line = start.line; line <= end.line; line++) {
      const row = rows.get(line)
      if (!row) continue
      const [, left, top, pitch, drift] = row
      const slope = drift / pitch // the typed lines run slightly up or down
      const a = line === start.line ? start.col : 0
      const b = line === end.line ? end.col : 78
      marks.push({ x: left + a * pitch, y: top + a * pitch * slope, w: Math.min((b - a) * pitch, 700 - left - a * pitch), slope })
    }
  }
  const first = marks[0], last = marks.at(-1)!
  const focus = [390, (first.y + last.y) / 2 + 12]
  const k = ease(t)
  const scale = mix(zoom[0], zoom[1], k) * 1.35
  const total = marks.reduce((sum, m) => sum + m.w, 0)
  let before = 0
  return (
    <AbsoluteFill style={{ background: '#2a1d16', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', width: 750, height: 1000, transformOrigin: '0 0',
        transform: `translate(${WIDTH / 2}px,${HEIGHT * 0.43}px) rotate(${mix(-1.6, -0.5, k)}deg) scale(${scale}) translate(${-focus[0]}px,${-(focus[1] + mix(40, 0, k))}px)` }}>
        <Img src={src} style={{ position: 'absolute', width: 750, height: 1000 }} />
        <svg width="750" height="1000" style={{ position: 'absolute', mixBlendMode: 'multiply' }}>
          {marks.map((m, i) => {
            const from = before / total, to = (before + m.w) / total
            before += m.w
            const shown = m.w * ramp(seconds, 1.2 + from * 3.4, 1.2 + to * 3.4)
            return shown > 0 && <path key={i} d={`M${m.x - 2},${m.y}l${shown + 4},${shown * m.slope}`} stroke="#f7d774" strokeOpacity="0.62" strokeWidth="11" />
          })}
        </svg>
      </div>
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 45%, transparent 45%, rgba(20,12,8,.62))' }} />
    </AbsoluteFill>
  )
}
