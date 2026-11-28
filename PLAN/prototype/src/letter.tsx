import { useEffect, useState } from 'react'
import { useSize } from './hooks'

type Pos = { line: number; col: number }
export type Sentence = { id: string; de: string; en: string; start: Pos; end: Pos }
export type Page = { page: number; lines: string[]; sentences: Sentence[] }

const cache = new Map<number, Promise<Page>>()
export const pageOf = (id: string) => Number(id.slice(1, 3))
export function loadPage(n: number) {
  if (!cache.has(n)) cache.set(n, fetch(`/letter/page-${String(n).padStart(2, '0')}.json`).then((r) => r.json()))
  return cache.get(n)!
}
export function usePage(n: number) {
  const [p, set] = useState<Page | null>(null)
  useEffect(() => { let ok = true; loadPage(n).then((d) => ok && set(d)); return () => { ok = false } }, [n])
  return p?.page === n ? p : null
}

// Hand-guessed calibration (no real calibration exists yet): 750×1000 scans.
// Rough per-page values read off the photos: [left x of col 0, center y of line 0, center y of last line, char pitch].
const CAL: Record<number, [number, number, number, number]> = {
  5: [75, 208, 955, 8.3], 6: [58, 130, 965, 8.5], 7: [100, 158, 952, 8.0],
  8: [62, 70, 936, 8.6], 9: [103, 170, 880, 7.8], 10: [55, 158, 990, 8.3],
}
const cal = (p: Page) => {
  const [left, top, bottom, charPitch] = CAL[p.page] ?? [62, 90, 940, 8.4]
  return { left, top, linePitch: (bottom - top) / (p.lines.length - 1), charPitch }
}

export function rectsFor(p: Page, s: Sentence) {
  const c = cal(p)
  const out: { x: number; y: number; w: number; h: number }[] = []
  for (let i = s.start.line; i <= s.end.line; i++) {
    const c0 = i === s.start.line ? s.start.col : 0
    const c1 = i === s.end.line ? s.end.col + 1 : (p.lines[i] ?? '').length
    out.push({ x: c.left + c0 * c.charPitch - 2, y: c.top + i * c.linePitch - c.linePitch * 0.55, w: (c1 - c0) * c.charPitch + 4, h: c.linePitch })
  }
  return out
}

export function Scan({ page, sentence, zoom = 1, height, className = '' }: { page: Page; sentence?: Sentence; zoom?: number; height?: number; className?: string }) {
  const [ref, { w }] = useSize<HTMLDivElement>()
  const rects = sentence ? rectsFor(page, sentence) : []
  const sf = (w * zoom) / 750
  const H = height ?? w * (1000 / 750)
  let tx = 0, ty = 0
  if (zoom > 1 && rects.length) {
    const ys = rects.map((r) => r.y), cy = (Math.min(...ys) + Math.max(...ys) + rects[0].h) / 2
    const xs = rects.map((r) => r.x), cx = (Math.min(...xs) + Math.max(...rects.map((r) => r.x + r.w))) / 2
    ty = Math.min(0, Math.max(H - 1000 * sf, H / 2 - cy * sf))
    tx = Math.min(0, Math.max(w - w * zoom, w / 2 - cx * sf))
  } else if (height && rects.length) {
    ty = Math.min(0, Math.max(H - 1000 * sf, H / 2 - rects[0].y * sf))
  }
  return (
    <div ref={ref} className={`relative overflow-hidden bg-black/80 ${className}`} style={{ height: H }}>
      {w > 0 && (
        <div className="absolute left-0 top-0 transition-transform duration-700 ease-out" style={{ width: w * zoom, transform: `translate(${tx}px, ${ty}px)` }}>
          <img src={`/pages/page_${page.page}.jpeg`} className="block w-full select-none" draggable={false} />
          <svg viewBox="0 0 750 1000" className="absolute inset-0 h-full w-full">
            {rects.map((r, i) => (
              <rect key={i} {...{ x: r.x, y: r.y, width: r.w, height: r.h }} rx={2} style={{ fill: 'var(--t-hl)', mixBlendMode: 'multiply', opacity: 0.85 }} />
            ))}
          </svg>
        </div>
      )}
    </div>
  )
}

export function SentenceText({ page, id, lang, onPick }: { page: Page; id: string; lang: 'de' | 'en'; onPick?: (id: string) => void }) {
  const i = page.sentences.findIndex((s) => s.id === id)
  const near = page.sentences.slice(Math.max(0, i - 1), i + 2)
  return (
    <p className={lang === 'de' ? 'font-type text-[15px] leading-relaxed' : 'text-[15px] leading-relaxed'}>
      {near.map((s) => (
        <span key={s.id} onClick={() => onPick?.(s.id)}
          className={s.id === id ? 'rounded-sm px-0.5 text-ink' : 'cursor-pointer text-muted opacity-60 hover:opacity-100'}
          style={s.id === id ? { background: 'color-mix(in srgb, var(--t-hl) 55%, transparent)' } : undefined}>
          {s[lang]}{' '}
        </span>
      ))}
    </p>
  )
}

export function LetterViewer({ id, onChange }: { id: string; onChange: (id: string) => void }) {
  const page = usePage(pageOf(id))
  const [full, setFull] = useState(false)
  if (!page) return <div className="p-6 font-ui text-sm text-muted">Loading letter…</div>
  const i = page.sentences.findIndex((s) => s.id === id)
  const s = page.sentences[i]
  const go = (d: number) => { const n = page.sentences[i + d]; if (n) onChange(n.id) }
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between font-ui text-xs uppercase tracking-wider text-muted">
        <span>Letter · page {page.page} · sentence {i + 1}/{page.sentences.length}</span>
        <span className="flex gap-1">
          <button className="rounded border border-line px-2 py-1 hover:bg-card" onClick={() => go(-1)}>‹ Prev</button>
          <button className="rounded border border-line px-2 py-1 hover:bg-card" onClick={() => go(1)}>Next ›</button>
          <button className="rounded border border-line px-2 py-1 hover:bg-card" onClick={() => setFull(!full)}>{full ? 'Zoom' : 'Full page'}</button>
        </span>
      </div>
      <Scan page={page} sentence={s} zoom={full ? 1 : 2.2} height={full ? undefined : 260} className="rounded shadow-lg" />
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <div className="mb-1 font-ui text-[11px] uppercase tracking-wider text-muted">German (typescript)</div>
          <SentenceText page={page} id={id} lang="de" onPick={onChange} />
        </div>
        <div>
          <div className="mb-1 font-ui text-[11px] uppercase tracking-wider text-muted">English</div>
          <SentenceText page={page} id={id} lang="en" onPick={onChange} />
        </div>
      </div>
      <p className="font-ui text-[11px] text-muted">Prototype: highlight boxes use a guessed calibration, so they can be a line or two off.</p>
    </div>
  )
}

export function Cited({ text, onCite }: { text: string; onCite: (id: string) => void }) {
  const parts = text.split(/\{(p\d\d-s\d\d)\}/)
  return parts.map((p, i) =>
    i % 2 ? (
      <button key={i} onClick={() => onCite(p)} title="Open in the letter"
        className="ml-0.5 align-super font-ui text-[10px] font-semibold text-accent hover:underline">
        p.&nbsp;{Number(p.slice(1, 3))}
      </button>
    ) : (
      <span key={i}>{p}</span>
    ),
  )
}

export function MediaFigure({ m, className = '' }: { m: { src: string; caption: string; credit: string; modern?: boolean }; className?: string }) {
  return (
    <figure className={className}>
      <div className="relative overflow-hidden rounded-sm bg-card">
        <img src={m.src} loading="lazy" className="block max-h-[360px] w-full object-cover" />
        {m.modern && <span className="absolute left-2 top-2 rounded-sm bg-black/60 px-1.5 py-0.5 font-ui text-[10px] uppercase tracking-wider text-white">Today</span>}
      </div>
      <figcaption className="mt-1.5 text-[13px] leading-snug text-ink2">{m.caption}</figcaption>
      <div className="font-ui text-[10px] uppercase tracking-wider text-muted">{m.credit}</div>
    </figure>
  )
}
