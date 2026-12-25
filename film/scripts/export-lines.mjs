// Prints a scene's lines as JSON for voice.py.
import { readdirSync } from 'node:fs'
import { lineKey } from './line-key.mjs'

const folder = new URL('../src/scenes/', import.meta.url)
const scenes = []
for (const file of readdirSync(folder)) {
  if (file === 'model.ts') continue
  for (const scene of Object.values(await import(new URL(file, folder)))) {
    scenes.push({ id: scene.id, lines: scene.shots.flatMap((shot) => shot.lines ?? []).map((line) => ({ id: line.id, voice: line.voice, say: line.say ?? line.text, key: lineKey(line) })) })
  }
}
console.log(JSON.stringify(scenes))
