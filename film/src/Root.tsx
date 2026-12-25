import { Composition } from 'remotion'
import tahirVoices from '../public/voice/tahir-pass/voice.json'
import { Film } from './Film.tsx'
import { FPS, HEIGHT, WIDTH } from './design.ts'
import { tahirPass } from './scenes/tahir-pass.ts'
import { layOut } from './timeline.ts'

/** One composition per scene. */
export function Root() {
  return <Composition id={tahirPass.id} component={Film} defaultProps={{ scene: tahirPass, recordings: tahirVoices }}
    fps={FPS} width={WIDTH} height={HEIGHT} durationInFrames={Math.floor(layOut(tahirPass, tahirVoices).seconds * FPS)} />
}
