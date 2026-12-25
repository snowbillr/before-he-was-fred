import type { ReactNode } from 'react'

/** Small ink silhouettes. Each stands on y = 0, faces right, and is drawn in centimetres. */
const INK = '#26221f'

function Leg({ x, y, long, swing, bend, thick = 15 }: { x: number; y: number; long: number; swing: number; bend: number; thick?: number }) {
  const half = long / 2
  const kneeX = x + Math.sin(swing) * half, kneeY = y + Math.cos(swing) * half
  const footX = kneeX + Math.sin(swing - bend) * half, footY = kneeY + Math.cos(swing - bend) * half
  return (
    <g stroke={INK} strokeLinecap="round" fill="none">
      <path d={`M${x},${y}L${kneeX},${kneeY}`} strokeWidth={thick} />
      <path d={`M${kneeX},${kneeY}L${footX},${footY}`} strokeWidth={thick * 0.68} />
    </g>
  )
}

/** A small, thick-coated horse, head down into the wind. `step` runs one stride per 1. */
export function Horse({ step, sunk = 0 }: { step: number; sunk?: number }) {
  const s = step * Math.PI * 2
  const leg = (phase: number) => ({ swing: Math.sin(s + phase) * 0.36, bend: Math.max(0, Math.cos(s + phase)) * 0.75 })
  const nod = Math.sin(s * 2) * 1.8
  return (
    <g transform={`translate(0,${sunk + Math.abs(Math.sin(s)) * 2})`}>
      <Leg x={-66} y={-78} long={78} {...leg(3.4)} thick={17} />
      <Leg x={52} y={-76} long={76} {...leg(1.9)} />
      <path d="M-84,-112C-98,-104 -101,-74 -95,-48C-90,-60 -86,-84 -76,-98Z" fill={INK} />
      <path d="M-86,-104C-82,-124 -62,-130 -42,-127C-18,-123 8,-125 34,-131C52,-139 70,-153 86,-157L91,-168L97,-157C107,-150 118,-134 126,-118C129,-111 123,-105 116,-107C107,-113 98,-117 92,-120C88,-104 80,-88 70,-76C58,-66 34,-66 6,-65C-20,-62 -40,-66 -52,-68C-66,-64 -80,-70 -85,-82C-88,-90 -88,-97 -86,-104Z"
        fill={INK} transform={`rotate(${nod * 0.4} 30 -110)`} />
      <path d="M36,-132C52,-146 70,-158 88,-160L90,-150C76,-146 64,-134 58,-122Z" fill={INK} />
      <Leg x={-58} y={-78} long={78} {...leg(0.3)} thick={19} />
      <Leg x={60} y={-76} long={76} {...leg(5)} thick={16} />
    </g>
  )
}

/** A person in a long coat. `lean` in degrees, `sunk` in centimetres below the snow. */
export function Walker({ step, lean = 8, sunk = 0, scarf = 1, arms = 0 }: { step: number; lean?: number; sunk?: number; scarf?: number; arms?: number }) {
  const s = step * Math.PI * 2
  return (
    <g transform={`translate(0,${sunk})`}>
      <Leg x={-3} y={-84} long={84} swing={Math.sin(s) * 0.42 + 0.05} bend={Math.max(0, Math.cos(s)) * 0.7} thick={17} />
      <Leg x={3} y={-84} long={84} swing={-Math.sin(s) * 0.42 + 0.05} bend={Math.max(0, -Math.cos(s)) * 0.7} thick={17} />
      <g transform={`rotate(${lean} 0 -84)`}>
        <path d="M-20,-52C-22,-84 -21,-120 -15,-140C-8,-149 10,-149 16,-139C21,-120 21,-86 21,-52C8,-47 -8,-47 -20,-52Z" fill={INK} />
        <path d={`M8,-134C${20 + arms * 10},${-122 - arms * 10} ${22 + arms * 12},${-110 - arms * 14} ${24 + arms * 16},${-96 - arms * 26}`} stroke={INK} strokeWidth="11" strokeLinecap="round" fill="none" />
        <path d={`M-8,-143C-26,-147 -40,${-141 + Math.sin(s * 3) * 5} -58,${-149 + Math.sin(s * 3 + 1) * 8}L-56,-138C-40,-132 -24,-136 -8,-134Z`} fill={INK} opacity={scarf} />
        <circle cx="4" cy="-157" r="13.5" fill={INK} />
        <path d="M-11,-160C-11,-176 17,-178 19,-162L27,-158L-10,-155Z" fill={INK} />
      </g>
    </g>
  )
}

/** A low sled; `cover` is the hood the children lay under, `load` is luggage. */
export function Sled({ cover = false, load = false, children }: { cover?: boolean; load?: boolean; children?: ReactNode }) {
  return (
    <g>
      <path d="M-120,-6L92,-6C112,-6 122,-18 122,-34M-96,-6L-96,-32M-20,-6L-20,-32M56,-6L56,-32" stroke={INK} strokeWidth="8" strokeLinecap="round" fill="none" />
      <path d="M-114,-32L96,-32L104,-52L-118,-52Z" fill={INK} />
      {cover && <path d="M-116,-50L-114,-112C-108,-146 -26,-150 -8,-116L6,-50Z" fill={INK} />}
      {load && <path d="M-104,-50L-104,-88L-52,-88L-52,-104L6,-104L6,-80L52,-80L52,-50Z" fill={INK} />}
      {children}
    </g>
  )
}

/** Horse, traces, sled and a driver walking at the horse's head. */
export function Team({ step, cover, load, sunk = 0, driver = true }: { step: number; cover?: boolean; load?: boolean; sunk?: number; driver?: boolean }) {
  return (
    <g>
      <g transform={`translate(0,${sunk * 0.35})`}><Sled cover={cover} load={load} /></g>
      <path d={`M104,${-44 + sunk * 0.35}L300,${-96 + sunk}`} stroke={INK} strokeWidth="5" />
      <g transform="translate(262,0)"><Horse step={step} sunk={sunk} /></g>
      {driver && <g transform="translate(420,0)"><Walker step={step * 1.3 + 0.2} lean={14} sunk={sunk * 0.8} /></g>}
    </g>
  )
}
