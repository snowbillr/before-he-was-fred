import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { AbsoluteFill, Img, continueRender, delayRender, random } from 'remotion'
import sledge from '../../../src/journal/entries/winter-horse-sleds/siberian-posting-sledge-1885.webp'
import sheet from '../assets/pasinler-tahir-1941.jpg'
import { HEIGHT, WIDTH, blend, color, css, ease, face, mix, palettes, ramp } from '../design.ts'
import type { Visual } from '../scenes/model.ts'
import { Tag } from './Overlays.tsx'
import { Snow } from './Snow.tsx'
import { drawTerrain, loadGround } from './terrain.ts'
import type { Ground } from './terrain.ts'

export function Title({ title, subtitle, seconds }: { title: string; subtitle: string; seconds: number }) {
  return (
    <AbsoluteFill style={{ background: color.paper, alignItems: 'center', justifyContent: 'center', color: color.ink }}>
      <div style={{ fontFamily: face.typewriter, fontSize: 30, letterSpacing: '0.3em', color: color.accent, opacity: ramp(seconds, 0.5, 1.2) }}>BEFORE HE WAS FRED</div>
      <div style={{ fontFamily: face.typewriter, fontSize: 132, marginTop: 34, opacity: ramp(seconds, 0.9, 1.8) }}>{title}</div>
      <div style={{ width: ramp(seconds, 1.2, 2.6, 0, 520), height: 5, background: color.accent, margin: '18px 0 30px' }} />
      <div style={{ fontFamily: face.story, fontSize: 46, color: color.muted, opacity: ramp(seconds, 1.7, 2.5) }}>{subtitle}</div>
    </AbsoluteFill>
  )
}

/** A photograph lies on paper with its caption, and is never retouched. */
export function Photo({ t, seconds }: { t: number; seconds: number }) {
  const scale = mix(1.02, 1.14, ease(t))
  return (
    <AbsoluteFill style={{ background: '#e9e1d2' }}>
      <div style={{ position: 'absolute', left: 390, top: 50, width: 1140, height: 858, overflow: 'hidden', boxShadow: '0 18px 60px rgba(60,40,20,.35)' }}>
        <Img src={sledge} style={{ width: '100%', transformOrigin: '60% 46%', transform: `scale(${scale})` }} />
      </div>
      <Tag seconds={seconds} left={390} top={938}>Photograph · a horse sledge in Siberia, 1885</Tag>
    </AbsoluteFill>
  )
}

/** The 1941 sheet: from the edge, where the road from Eleşkirt comes in, along the red road to Tahir. */
export function Sheet({ t, seconds }: { t: number; seconds: number }) {
  const k = ease(t)
  const scale = mix(1.25, 1.75, k), focus = [mix(1060, 1230, k), mix(570, 590, k)]
  const tahir = [1566, 540] // on the crop
  return (
    <AbsoluteFill style={{ background: '#f3ead9', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', transformOrigin: '0 0', transform: `translate(${WIDTH / 2}px,${HEIGHT * 0.45}px) scale(${scale}) translate(${-focus[0]}px,${-focus[1]}px)` }}>
        <Img src={sheet} style={{ position: 'absolute', width: 1950, height: 1100, maxWidth: 'none' }} />
        <svg width="1950" height="1100" style={{ position: 'absolute' }}>
          <ellipse cx={tahir[0] + 42} cy={tahir[1] + 5} rx="98" ry="42" fill="none" stroke={color.accent} strokeWidth="5" pathLength={1} strokeDasharray={`${ramp(seconds, 4.4, 5.4)} 2`} transform={`rotate(-4 ${tahir[0]} ${tahir[1]})`} />
        </svg>
      </div>
      <Tag seconds={seconds}>Map · British War Office, 1941</Tag>
    </AbsoluteFill>
  )
}

const stars = Array.from({ length: 420 }, (_, i) => [0, 1, 2, 3].map((k) => random(`star-${i}-${k}`)))

export function Terrain({ visual, t, seconds }: { visual: Extract<Visual, { kind: 'terrain' }>; t: number; seconds: number }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [ground, setGround] = useState<Ground>()
  const [handle] = useState(() => delayRender('terrain'))
  useEffect(() => { loadGround().then(setGround) }, [])
  const k = ease(t)
  const { from, to, light, fog, snow, route } = visual
  const mixed = light[0] === 'night' ? ramp(t, 0.25, 0.8) : k
  useLayoutEffect(() => {
    if (!ground) return
    const camera = { east: mix(from.east, to.east, k), north: mix(from.north, to.north, k), up: mix(from.up, to.up, k), heading: mix(from.heading, to.heading, k), tilt: mix(from.tilt, to.tilt, k) }
    drawTerrain(canvas.current!.getContext('2d')!, ground, { camera, light, mixed, fog: fog[0] * (fog[1] / fog[0]) ** k, route: !!route }, WIDTH, HEIGHT)
    continueRender(handle)
  })
  const bright = mix(palettes[light[0]].stars, palettes[light[1]].stars, ramp(mixed, 0, 0.6))
  const sky = blend(palettes[light[0]].top, palettes[light[1]].top, mixed)
  return (
    <AbsoluteFill style={{ background: css(sky) }}>
      <canvas ref={canvas} width={WIDTH} height={HEIGHT} />
      {bright > 0 && <svg width={WIDTH} height={HEIGHT} style={{ position: 'absolute' }}>
        {stars.map(([x, y, r, p], i) => <circle key={i} cx={x * WIDTH} cy={y * 390} r={0.7 + r * r * 2} fill="#f4f1e6" opacity={bright * (0.35 + 0.65 * p) * (1 - y * 0.75) * (0.85 + 0.15 * Math.sin(seconds * 3 + i))} />)}
      </svg>}
      {snow[1] > 0 && <Snow amount={mix(snow[0], snow[1], k)} />}
      <Tag seconds={seconds} dark={light[0] === 'night'}>{route ? 'The Tahir Mountains · route approximate' : 'The Tahir Mountains'}</Tag>
    </AbsoluteFill>
  )
}

const credits = [
  ['Words', 'Fritz Riesenfeld’s letter, 1939–40'],
  ['Voices', 'synthetic: Kokoro (narrator, Fritz) and Thorsten (German)'],
  ['Music', 'Schubert, Sonatas D. 959 and D. 664 · Paul Pitman, piano · Musopen, public domain'],
  ['Photographs', 'family papers; George A. Frost, Library of Congress'],
  ['Drawings, wind', 'made for this film'],
  ['Maps', 'War Office and U.S. Army Map Service, University of Texas Libraries; Natural Earth; heights from Terrain Tiles (SRTM)'],
]
export function End({ seconds }: { seconds: number }) {
  return (
    <AbsoluteFill style={{ background: color.paper, color: color.ink, alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ fontFamily: face.typewriter, fontSize: 84, opacity: ramp(seconds, 0.3, 1.1) }}>Before He Was Fred</div>
      <div style={{ width: ramp(seconds, 0.6, 2, 0, 420), height: 5, background: color.accent, margin: '14px 0 54px' }} />
      <div style={{ opacity: ramp(seconds, 1.4, 2.2), display: 'grid', gridTemplateColumns: '240px 1060px', gap: '14px 34px', fontFamily: face.story, fontSize: 31, lineHeight: 1.3 }}>
        {credits.map(([role, name]) => [<div key={role} style={{ textAlign: 'right', color: color.accent }}>{role}</div>, <div key={name}>{name}</div>])}
      </div>
    </AbsoluteFill>
  )
}
