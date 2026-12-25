import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from 'remotion'
import { FPS, ramp } from './design.ts'
import type { Scene } from './scenes/model.ts'
import { SHOTS, layOut } from './timeline.ts'
import type { Recordings, TimedShot } from './timeline.ts'
import { Climb, Depth, Hole, House, Retreat, Shots, Whiteout } from './visuals/drawn.tsx'
import { Letter } from './visuals/Letter.tsx'
import { MapShot } from './visuals/MapShot.tsx'
import { Quote } from './visuals/Overlays.tsx'
import { End, Photo, Sheet, Terrain, Title } from './visuals/stills.tsx'

const frames = (seconds: number) => Math.round(seconds * FPS)

function Picture({ shot }: { shot: TimedShot }) {
  const seconds = useCurrentFrame() / FPS
  const t = Math.min(1, seconds / shot.seconds)
  const { visual } = shot
  const props = { t, seconds }
  switch (visual.kind) {
    case 'letter': return <Letter {...visual} {...props} />
    case 'title': return <Title {...visual} {...props} />
    case 'map': return <MapShot {...visual} {...props} />
    case 'sheet': return <Sheet {...props} />
    case 'photo': return <Photo {...props} />
    case 'terrain': return <Terrain visual={visual} {...props} />
    case 'climb': return <Climb {...visual} {...props} />
    case 'depth': return <Depth {...visual} {...props} />
    case 'whiteout': return <Whiteout {...visual} {...props} />
    case 'shots': return <Shots {...props} />
    case 'retreat': return <Retreat {...props} />
    case 'house': return <House {...props} />
    case 'hole': return <Hole {...props} />
    case 'end': return <End {...props} />
  }
}

function FadeIn({ seconds, children }: { seconds: number; children: React.ReactNode }) {
  const now = useCurrentFrame() / FPS
  return <AbsoluteFill style={{ opacity: seconds ? ramp(now, 0, seconds) : 1 }}>{children}</AbsoluteFill>
}

const TAIL = 1.5 // a shot stays under the next one while that fades in

export function Film({ scene, recordings }: { scene: Scene; recordings: Recordings }) {
  const { shots, seconds: total } = layOut(scene, recordings)
  const start = (id: string) => shots.find((shot) => shot.id === id)!.at
  const lines = shots.flatMap((shot) => shot.timed.map((line) => ({ ...line, at: shot.at + line.at })))
  /** 1 while nobody speaks, lower under a voice. */
  const duck = (now: number, low: number) => 1 - (1 - low) * Math.max(0, ...lines.map((line) => ramp(now, line.at - 0.5, line.at) * (1 - ramp(now, line.at + line.seconds, line.at + line.seconds + 0.9))))
  const wind = (now: number) => {
    const i = Math.max(0, shots.findLastIndex((shot) => shot.at <= now))
    const before = shots[i - 1]?.wind ?? 0, here = shots[i].wind ?? 0
    return before + (here - before) * ramp(now - shots[i].at, 0, 1)
  }
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      {shots.map((shot, i) => (
        <Sequence key={shot.id} name={shot.id} from={frames(shot.at)} durationInFrames={frames(shot.seconds + (i < shots.length - 1 ? TAIL : 0))}>
          <FadeIn seconds={shot.dissolve ?? 0.7}><Picture shot={shot} /></FadeIn>
          {shot.visual.kind === 'shots' && SHOTS.map((at) => <Sequence key={at} name="shot" from={frames(at)}><Audio src={staticFile('sound/shot.mp3')} volume={0.75} /></Sequence>)}
        </Sequence>
      ))}
      {lines.map((line) => (
        <Sequence key={line.id} name={`${line.voice}: ${line.id}`} from={frames(line.at - 0.2)} durationInFrames={frames(line.seconds + 0.9)}>
          <Sequence from={frames(0.2)} layout="none"><Audio src={staticFile(`voice/${scene.id}/${line.id}.mp3`)} /></Sequence>
          {line.voice !== 'narrator' && <Words line={line} />}
        </Sequence>
      ))}
      <Audio name="wind" loop loopVolumeCurveBehavior="extend" src={staticFile('sound/wind.mp3')} volume={(f) => 0.5 * wind(f / FPS) * duck(f / FPS, 0.28)} />
      {scene.music.map((cue) => {
        const from = start(cue.from), length = start(cue.until) + cue.fadeOut - from
        return (
          <Sequence key={cue.from} name={`music: ${cue.file}`} from={frames(from)} durationInFrames={frames(Math.min(length, total - from))} layout="none">
            <Audio src={staticFile(`sound/${cue.file}`)} trimBefore={frames(cue.offset)}
              volume={(f) => cue.gain * ramp(f / FPS, 0, cue.fadeIn) * (1 - ramp(f / FPS, length - cue.fadeOut, length)) * duck(from + f / FPS, 0.42)} />
          </Sequence>
        )
      })}
      <Curtain total={total} />
    </AbsoluteFill>
  )
}

function Words({ line }: { line: { text: string; voice: string; cite?: string; seconds: number } }) {
  const seconds = useCurrentFrame() / FPS - 0.2
  return <Quote text={line.text} german={line.voice === 'german'} page={line.cite && String(+line.cite.slice(1, 3))} seconds={seconds} length={line.seconds} />
}

function Curtain({ total }: { total: number }) {
  const now = useCurrentFrame() / FPS
  const dark = Math.max(1 - ramp(now, 0, 1.4), ramp(now, total - 1.2, total - 0.1))
  return dark > 0 && <AbsoluteFill style={{ background: '#000', opacity: dark }} />
}
