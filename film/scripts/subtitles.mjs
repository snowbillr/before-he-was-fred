// Prints a scene's subtitles (SRT). The German lines are left out: the English follows at once.
import { readFileSync } from 'node:fs'
import { tahirPass } from '../src/scenes/tahir-pass.ts'
import { layOut } from '../src/timeline.ts'

const scene = [tahirPass].find(({ id }) => id === process.argv[2])
const recordings = JSON.parse(readFileSync(new URL(`../public/voice/${scene.id}/voice.json`, import.meta.url)))
const stamp = (s) => new Date(s * 1000).toISOString().slice(11, 23).replace('.', ',')
const cues = []
for (const shot of layOut(scene, recordings).shots) for (const line of shot.timed) {
  if (line.voice === 'german') continue
  // A cue holds at most two short lines, so long narration is split by length.
  const words = line.text.split(' ')
  const parts = Math.ceil(line.text.length / 84)
  let used = 0
  for (let i = 0; i < parts; i++) {
    const text = words.slice(Math.round(i * words.length / parts), Math.round((i + 1) * words.length / parts)).join(' ')
    const at = shot.at + line.at
    cues.push([at + line.seconds * used / line.text.length, at + line.seconds * Math.min(1, (used + text.length + 1) / line.text.length), text])
    used += text.length + 1
  }
}
console.log(cues.map(([from, to, text], i) => `${i + 1}\n${stamp(from)} --> ${stamp(to)}\n${text}\n`).join('\n'))
