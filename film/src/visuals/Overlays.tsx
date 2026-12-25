import type { ReactNode } from 'react'
import { color, face, ramp } from '../design.ts'

/** A small typed label that says what the viewer is looking at: a photograph, a map, a drawing. */
export function Tag({ seconds, children, left = 90, top = 76, dark = false }: { seconds: number; children: ReactNode; left?: number; top?: number; dark?: boolean }) {
  return <div style={{ position: 'absolute', left, top, opacity: ramp(seconds, 0.6, 1.4), fontFamily: face.typewriter, fontSize: 25, lineHeight: 1.35, letterSpacing: '0.04em',
    color: dark ? '#cfd4da' : color.ink, background: dark ? 'rgba(10,14,20,.45)' : 'rgba(253,251,247,.82)', padding: '9px 16px 6px', maxWidth: 640, textWrap: 'balance' }}>{children}</div>
}

/** Fritz's words, on a strip of paper, while he says them. Only he is ever quoted on screen this way. */
export function Quote({ text, german, page, seconds, length }: { text: string; german: boolean; page?: string; seconds: number; length: number }) {
  const shown = ramp(seconds, -0.1, 0.35) * (1 - ramp(seconds, length + 0.25, length + 0.6))
  // About two even lines for a long quotation, one for a short one.
  const width = text.length > 48 ? Math.max(780, (text.length + 12) / 2 * 24 + 190) : 1360
  return shown > 0 && (
    <div style={{ position: 'absolute', left: 0, right: 0, bottom: 84, display: 'flex', justifyContent: 'center', opacity: shown }}>
      <div style={{ maxWidth: width, background: color.card, color: color.ink, padding: '24px 40px 17px', transform: `rotate(${german ? 0.5 : -0.4}deg)`,
        boxShadow: '0 8px 26px rgba(20,14,8,.3)', fontFamily: face.typewriter, fontSize: 43, lineHeight: 1.32, textAlign: 'center', textWrap: 'balance' }}>
        {text}{page && <span style={{ color: color.accent, fontSize: 24, marginLeft: 18, whiteSpace: 'nowrap' }}>letter, p. {page}</span>}
      </div>
    </div>
  )
}
