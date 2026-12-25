import type { ReactNode } from 'react'
import { AbsoluteFill, random } from 'remotion'
import { HEIGHT, WIDTH, color, ease, face, mix, ramp } from '../design.ts'
import { SHOTS } from '../timeline.ts'
import { Horse, Sled, Team, Walker } from './figures.tsx'
import { Snow } from './Snow.tsx'

/** The drawn shots: ink figures, always small, in a great deal of snow. Lengths inside a figure are centimetres. */

const hill = (x: number, base: number, rise: number, seed: number) =>
  base - rise * x / WIDTH + Math.sin(x / 260 + seed) * 16 + Math.sin(x / 97 + seed * 2.3) * 5

function Ridge({ base, rise, seed, fill, line }: { base: number; rise: number; seed: number; fill: string; line?: string }) {
  let d = `M-420,${hill(-420, base, rise, seed)}`
  for (let x = -400; x <= WIDTH + 400; x += 20) d += `L${x},${hill(x, base, rise, seed)}`
  return <><path d={`${d}L${WIDTH + 400},${HEIGHT + 400}L-420,${HEIGHT + 400}Z`} fill={fill} />{line && <path d={d} fill="none" stroke={line} strokeWidth="2.5" />}</>
}

function Place({ x, base, rise, seed, scale, flip = false, children }: { x: number; base: number; rise: number; seed: number; scale: number; flip?: boolean; children: ReactNode }) {
  const tilt = Math.atan2(hill(x + 60, base, rise, seed) - hill(x - 60, base, rise, seed), 120) * 180 / Math.PI
  return <g transform={`translate(${x},${hill(x, base, rise, seed)}) rotate(${tilt}) scale(${flip ? -scale : scale},${scale})`}>{children}</g>
}

function Stage({ sky, children, snow }: { sky: string; children: ReactNode; snow: number }) {
  return <AbsoluteFill style={{ background: sky }}>
    <svg width={WIDTH} height={HEIGHT} style={{ position: 'absolute' }}>{children}</svg>
    <Snow amount={snow} ink={0.35} />
  </AbsoluteFill>
}

const STORM = 'linear-gradient(#aeb7bc,#dfe3e3 70%)'

/** Climbing into the storm. With `fall`, the man in front is knocked flat; when `stuck`, nothing moves but the children's father. */
export function Climb({ t, seconds, snow, fall, stuck }: { t: number; seconds: number; snow: [number, number]; fall?: boolean; stuck?: boolean }) {
  const amount = mix(snow[0], snow[1], t)
  const veil = 0.18 + amount * 0.34
  const go = stuck ? 0.42 : fall ? 1.5 : seconds
  const front = { base: 880, rise: 330, seed: 2 }, back = { base: 800, rise: 390, seed: 5 }
  const down = fall ? ramp(seconds, 0.7, 1.25) : 0
  const x = fall ? 1180 : stuck ? 900 : 760 + seconds * 26
  const zoom = fall ? 1.55 : stuck ? mix(1, 1.25, ease(t)) : 1
  const out = ramp(seconds, 0.8, 3)
  return (
    <Stage sky={STORM} snow={amount}>
      <g transform={`translate(${WIDTH / 2},${HEIGHT / 2}) scale(${zoom}) translate(${fall ? -1160 : stuck ? -mix(WIDTH / 2, 700, ease(t)) : -WIDTH / 2},${fall ? -640 : stuck ? -mix(HEIGHT / 2, 700, ease(t)) : -HEIGHT / 2})`}>
        <Ridge base={560} rise={300} seed={1} fill="#cdd4d6" />
        <Ridge {...back} fill="#d8dddd" />
        {!fall && <><Place {...back} x={x - 480} scale={0.52}><Team step={go * 0.55 + 0.3} load sunk={26} /></Place>
          <Place {...back} x={x - 790} scale={0.48}><Team step={go * 0.5} load sunk={26} /></Place></>}
        <rect x={-600} y={-600} width={WIDTH + 1600} height={HEIGHT + 1200} fill="#dfe3e3" opacity={veil} />
        <Place {...front} x={x - 330} scale={0.92}><Team step={fall ? 0.1 : go * 0.6} cover sunk={36} /></Place>
        {stuck && <Place {...front} x={x - 330 - mix(100, 205, out)} scale={0.92}><Walker step={0.12 + out * 0.9} lean={mix(62, 8, out)} sunk={mix(70, 40, out)} scarf={0} /></Place>}
        <Place {...front} x={x + 250} scale={0.92}>
          <g transform={`rotate(${-down * 84} 0 -6)`}><Walker step={fall ? mix(0.2, 0.32, ramp(seconds, 0, 0.7)) : go * 0.75} lean={20} sunk={mix(40, 6, down)} arms={fall ? 1 : 0.3} /></g>
        </Place>
        <g transform="translate(0,14)"><Ridge {...front} fill="#eceeec" line="#b9bfc0" /></g>
        <Ridge base={1120} rise={150} seed={7} fill="#f5f5f2" />
        <rect x={-600} y={-600} width={WIDTH + 1600} height={HEIGHT + 1200} fill="#e4e7e7" opacity={Math.min(0.32, Math.max(0, amount - 0.45) * 0.5)} />
      </g>
    </Stage>
  )
}

/** A cut through the snow. Under the first half runs the road; beyond its edge there is no bottom. */
export function Depth({ sunk, t, seconds }: { sunk: 'knee' | 'neck'; t: number; seconds: number }) {
  const S = 2.3, top = 432, road = top + 48 * S, edge = 1230
  const knee = sunk === 'knee'
  const x = knee ? 330 + seconds * 66 : 0
  const crawl = ramp(t, 0.52, 0.62)
  const drop = ramp(seconds, 0.2, 0.9)
  const note = ramp(seconds, knee ? 1.6 : 4, knee ? 2.4 : 4.8)
  return (
    <AbsoluteFill style={{ background: 'linear-gradient(#d3d8d8,#eceeec 46%)' }}>
      <svg width={WIDTH} height={HEIGHT} style={{ position: 'absolute' }}>
        <defs>
          <linearGradient id="snow" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#fbfaf6" /><stop offset="1" stopColor="#d9d6cd" /></linearGradient>
          <pattern id="rock" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><rect width="16" height="16" fill="#cdb897" /><path d="M0,0V16" stroke="#8a6f4d" strokeWidth="2.4" /></pattern>
        </defs>
        <rect y={top} width={WIDTH} height={HEIGHT - top} fill="url(#snow)" />
        <path d={`M-10,${road}H${edge}C${edge + 60},${road} ${edge + 70},${road + 330} ${edge + 190},${road + 370}S${WIDTH},${HEIGHT - 60} ${WIDTH + 10},${HEIGHT - 60}V${HEIGHT + 10}H-10Z`} fill="url(#rock)" stroke="#6d5638" strokeWidth="4" />
        <path d={`M-10,${road}H${edge}`} stroke={color.accent} strokeWidth="9" />
        {knee
          ? <g transform={`translate(${x},${top}) scale(${S})`}><Walker step={seconds * 0.62} lean={13} sunk={48} /></g>
          : <>
            <g opacity={1 - crawl} transform={`translate(1500,${top}) scale(${S})`}><Walker step={0.25 + Math.sin(seconds * 5) * 0.05} lean={-4} sunk={mix(48, 146, drop)} arms={1} /></g>
            <g opacity={crawl} transform={`translate(${1400 - Math.max(0, t - 0.55) * 700},${top - 22}) scale(${-S},${S}) rotate(84) translate(0,${84})`}><Walker step={seconds * 0.5} lean={0} arms={1} scarf={0} /></g>
          </>}
        {/* Seen through the snow it stands in. */}
        <rect y={top} width={WIDTH} height={HEIGHT - top} fill="#f3f1ea" opacity="0.42" />
        <path d={`M-10,${road}H${edge}`} stroke={color.accent} strokeWidth="9" />
        <path d={`M-10,${top}${Array.from({ length: 98 }, (_, i) => `L${i * 20},${top + Math.sin(i / 3) * 3}`).join('')}`} fill="none" stroke="#a9a598" strokeWidth="3" />
        <g fontFamily={face.typewriter} fontSize="34" fill={color.ink} opacity={note}>
          <text x="96" y={road + 58} fill={color.accent} stroke="#e6dac3" strokeWidth="9" paintOrder="stroke">the road</text>
          {!knee && <text x={edge + 370} y={top + 230}>off the road</text>}
        </g>
      </svg>
      <Snow amount={0.7} ink={0.35} />
    </AbsoluteFill>
  )
}

/** Nothing to see. With `figure`, two men walk into it and one comes back. */
export function Whiteout({ figure, seconds, t }: { figure?: boolean; seconds: number; t: number }) {
  const away = ramp(seconds, 0, 4.4), back = ramp(seconds, 4, 6.2)
  const man = (x: number, scale: number, opacity: number, step: number, flip = false) =>
    <g opacity={opacity} transform={`translate(${x},690) scale(${flip ? -scale : scale},${scale})`}><Walker step={step} lean={16} sunk={42} /></g>
  return (
    <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 60%,#eef0ef,#cfd5d7)' }}>
      {figure && <svg width={WIDTH} height={HEIGHT} style={{ position: 'absolute' }}>
        {man(mix(700, 1080, away), mix(2.1, 1, away), (1 - ramp(away, 0.35, 0.95)) * 0.85, seconds * 0.8)}
        {man(mix(860, 1190, away), mix(2, 0.95, away), (1 - ramp(away, 0.3, 0.9)) * 0.85, seconds * 0.8 + 0.4)}
        {back > 0 && man(mix(1080, 640, back), mix(1, 2.1, back), ramp(back, 0.1, 0.8) * 0.85 * (1 - ramp(seconds, 7.4, 8.6)), seconds * 0.8, true)}
        <defs><linearGradient id="drift" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#e6e9e9" stopOpacity="0" /><stop offset=".5" stopColor="#e6e9e9" /></linearGradient></defs>
        <rect y="600" width={WIDTH} height="180" fill="url(#drift)" /><rect y="779" width={WIDTH} height="400" fill="#e6e9e9" />
      </svg>}
      <Snow amount={figure ? mix(1.3, 0.9, t) : 1.5} ink={0.4} />
      <AbsoluteFill style={{ background: '#eceeed', opacity: figure ? 0.12 + 0.3 * ramp(t, 0.5, 0.9) : 0.3 }} />
    </AbsoluteFill>
  )
}

export function Shots({ seconds }: { seconds: number }) {
  const flash = Math.max(...SHOTS.map((at) => seconds < at ? 0 : Math.exp(-(seconds - at) * 9)))
  return (
    <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 70%,#b9c1c5,#8f9aa1)' }}>
      <svg width={WIDTH} height={HEIGHT} style={{ position: 'absolute' }}>
        <defs><radialGradient id="flash"><stop offset="0" stopColor="#fff3cf" /><stop offset=".25" stopColor="#fbd58a" stopOpacity=".8" /><stop offset="1" stopColor="#fbd58a" stopOpacity="0" /></radialGradient></defs>
        <g opacity=".9" transform="translate(900,900) scale(2.2)">
          <g transform="translate(-190,14)" opacity=".75"><Sled cover /></g>
          <Walker step={0.04} lean={-3} sunk={40} scarf={0} />
          <path d="M10,-90L30,-118L31,-146" stroke="#26221f" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M31,-150L33,-172M28,-155L36,-156" stroke="#26221f" strokeWidth="5" />
        </g>
        <Ridge base={878} rise={-20} seed={3} fill="#c9d0d2" line="#a4aeb3" />
        <circle cx={900 + 34 * 2.2} cy={900 - 178 * 2.2} r="620" fill="url(#flash)" opacity={flash} />
      </svg>
      <Snow amount={1.3} ink={0.2} />
    </AbsoluteFill>
  )
}

/** Going down again: one sled, the horses led, and the two left behind on the slope. */
export function Retreat({ seconds, t }: { seconds: number; t: number }) {
  const slope = { base: 520, rise: -330, seed: 3 }
  const x = 560 + seconds * 40
  return (
    <Stage sky="linear-gradient(#8f9ba3,#c9d0d2 75%)" snow={0.9}>
      <Ridge base={330} rise={-240} seed={6} fill="#b7c0c4" />
      <Place {...slope} x={170} scale={0.55}><Sleds /></Place>
      <rect width={WIDTH} height={HEIGHT} fill="#c9d0d2" opacity="0.35" />
      <Place {...slope} x={x} scale={0.72}><Team step={seconds * 0.55} cover sunk={34} /></Place>
      <Place {...slope} x={x - 200} scale={0.72}><Walker step={seconds * 0.7} lean={15} sunk={38} /></Place>
      <Place {...slope} x={x - 262} scale={0.72}><Walker step={seconds * 0.7 + 0.35} lean={18} sunk={38} /></Place>
      <Place {...slope} x={x - 420} scale={0.68}><Horse step={seconds * 0.5} sunk={34} /></Place>
      <g transform="translate(0,12)"><Ridge {...slope} fill="#dde1e1" line="#a7b0b4" /></g>
      <rect width={WIDTH} height={HEIGHT} fill="#6f7c86" opacity={0.12 + 0.3 * t} />
    </Stage>
  )
}
const Sleds = () => <><g transform="translate(0,14) rotate(-3)"><path d="M-114,-32L96,-32L104,-52L-118,-52ZM-104,-50L-104,-88L6,-88L6,-70L52,-70L52,-50Z" fill="#26221f" /></g>
  <g transform="translate(-290,20) rotate(4)"><path d="M-114,-32L96,-32L104,-52L-118,-52ZM-90,-50L-90,-96L-20,-96L-20,-74L60,-74L60,-50Z" fill="#26221f" /></g></>

/** The gendarmerie: a lit window in the storm. It was the middle of the day; they stayed “the whole afternoon”. */
export function House({ seconds, t }: { seconds: number; t: number }) {
  const k = ease(t), ground = { base: 800, rise: 0, seed: 4 }
  const glow = 0.92 + 0.05 * Math.sin(seconds * 7) + 0.03 * Math.sin(seconds * 17)
  const x = 330 + seconds * 34
  return (
    <Stage sky="linear-gradient(#77848e,#b3bcc1 75%)" snow={0.75}>
      <defs><radialGradient id="glow"><stop offset="0" stopColor="#ffc873" stopOpacity=".75" /><stop offset=".35" stopColor="#f2a24a" stopOpacity=".25" /><stop offset="1" stopColor="#f2a24a" stopOpacity="0" /></radialGradient></defs>
      <g transform={`translate(1300,680) scale(${mix(1, 1.28, k)}) translate(-1300,-680)`}>
        <Ridge base={620} rise={90} seed={9} fill="#9da8ae" />
        <path d="M1090,830V590L1110,572H1560L1582,592V830Z" fill="#3a342f" />
        <path d="M1074,592C1100,552 1180,560 1250,550S1480,552 1540,560S1592,576 1600,598L1580,590H1092Z" fill="#e6eaeb" />
        <rect x="1190" y="640" width="92" height="84" fill="#ffd48a" opacity={glow} /><path d="M1236,640V724M1190,682H1282" stroke="#1d1c1d" strokeWidth="6" />
        <rect x="1390" y="650" width="78" height="180" fill="#ffc266" opacity={glow * ramp(seconds, 1.6, 2.6)} />
        <circle cx="1236" cy="682" r="330" fill="url(#glow)" opacity={glow} />
        <circle cx="1429" cy="740" r="380" fill="url(#glow)" opacity={glow * ramp(seconds, 1.6, 2.6)} />
        <Place {...ground} x={x} scale={0.95}><Walker step={seconds * 0.6} lean={20} sunk={26} /></Place>
        <Place {...ground} x={x + 92} scale={0.95}><Walker step={seconds * 0.6 + 0.4} lean={16} sunk={26} /></Place>
        <Ridge {...ground} fill="#d3d9da" line="#a7b0b4" />
      </g>
    </Stage>
  )
}

/** Three things in the dark: a hole in the ceiling 20 cm square, a little stove, and time. */
export function Hole({ seconds, t }: { seconds: number; t: number }) {
  const day = 0.5 - 0.5 * Math.cos(t * 10 * Math.PI) // five nights pass
  const s = 190
  const cover = mix(0.25, 0.8, t)
  return (
    <AbsoluteFill style={{ background: '#0c0a09' }}>
      <svg width={WIDTH} height={HEIGHT} style={{ position: 'absolute' }}>
        <defs>
          <linearGradient id="beam" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#aebccb" stopOpacity=".34" /><stop offset="1" stopColor="#aebccb" stopOpacity="0" /></linearGradient>
          <radialGradient id="stove"><stop offset="0" stopColor="#e9772e" stopOpacity=".5" /><stop offset="1" stopColor="#e9772e" stopOpacity="0" /></radialGradient>
          <clipPath id="pane"><rect x={960 - s / 2} y="150" width={s} height={s} /></clipPath>
        </defs>
        {/* Walls of stones and mud, barely lit. */}
        {Array.from({ length: 420 }, (_, i) => {
          const x = random(`sx${i}`) * WIDTH, y = 90 + random(`sy${i}`) * 940, w = 70 + random(`sw${i}`) * 100, h = w * (0.4 + 0.25 * random(`sh${i}`))
          const near = Math.max(0, 1 - Math.hypot(x - 960, y - 260) / 900)
          return <ellipse key={i} cx={x} cy={y} rx={w / 2} ry={h / 2} fill={`rgb(${[27, 23, 20].map((c) => c * (0.5 + near * (0.6 + 0.6 * day))).join()})`} stroke="#0e0b0a" strokeWidth="7" transform={`rotate(${random(`sr${i}`) * 16 - 8} ${x} ${y})`} />
        })}
        <g opacity={0.25 + 0.75 * day}>
          <path d={`M${960 - s / 2},${150 + s}H${960 + s / 2}L1330,1080H590Z`} fill="url(#beam)" />
          <rect x={960 - s / 2} y="150" width={s} height={s} fill="#b9c6d2" />
          <g clipPath="url(#pane)"><path d={`M850,${340 - s * cover}Q910,${315 - s * cover} 960,${345 - s * cover}T1070,${330 - s * cover}V350H850Z`} fill="#eef1f3" /></g>
        </g>
        <rect x={960 - s / 2} y="150" width={s} height={s} fill="none" stroke="#2c2621" strokeWidth="12" />
        <circle cx="1740" cy="900" r="340" fill="url(#stove)" opacity={0.8 + 0.14 * Math.sin(seconds * 9) + 0.06 * Math.sin(seconds * 23)} />
        <path d="M1680,985V860H1800V985M1728,860V600" stroke="#050404" strokeWidth="20" fill="#120d0a" />
        <rect x="1708" y="905" width="64" height="34" fill="#f08a3c" opacity={0.75 + 0.2 * Math.sin(seconds * 11)} />
        <text x={960 + s / 2 + 34} y="252" fontFamily={face.typewriter} fontSize="30" fill="#98a2ab" opacity={ramp(seconds, 1, 2)}>the window: 20 cm square</text>
      </svg>
    </AbsoluteFill>
  )
}
