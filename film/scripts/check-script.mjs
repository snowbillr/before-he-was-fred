// Checks every scene: Fritz's lines must be the letter's own words, and each line needs an up-to-date recording.
import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { lineKey } from './line-key.mjs'

const film = new URL('../', import.meta.url)
const letter = new Map()
for (const file of readdirSync(new URL('../src/letter/pages/', film))) {
  for (const s of JSON.parse(readFileSync(new URL(`../src/letter/pages/${file}`, film))).sentences) letter.set(s.id, s)
}
const plain = (text) => text.replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/[.,!?…]+$/, '').replace(/\s+/g, ' ').trim().toLowerCase()
const problems = []
let lines = 0
for (const file of readdirSync(new URL('src/scenes/', film))) {
  if (file === 'model.ts') continue
  for (const scene of Object.values(await import(new URL(`src/scenes/${file}`, film)))) {
    const manifest = new URL(`public/voice/${scene.id}/voice.json`, film)
    const recorded = existsSync(manifest) ? JSON.parse(readFileSync(manifest)) : {}
    const seen = new Set()
    const shots = new Set(scene.shots.map(({ id }) => id))
    for (const cue of scene.music) {
      if (!shots.has(cue.from) || !shots.has(cue.until)) problems.push(`music ${cue.file}: no such shot`)
      if (!existsSync(new URL(`public/sound/${cue.file}`, film))) problems.push(`music ${cue.file}: file missing from public/sound`)
    }
    for (const shot of scene.shots) for (const line of shot.lines ?? []) {
      lines++
      const at = `${scene.id}/${shot.id}/${line.id}`
      if (seen.has(line.id)) problems.push(`${at}: id used twice`)
      seen.add(line.id)
      if (line.voice !== 'narrator') {
        const cited = (line.cite ?? '').split(' ').map((id) => letter.get(id))
        if (cited.some((s) => !s)) problems.push(`${at}: needs a cite that is in the letter`)
        else {
          // Each spoken sentence must be a run of words from the cited sentences, in order.
          const source = cited.map((s) => plain(line.voice === 'german' ? s.de : s.en)).join(' | ')
          for (const part of line.text.split(/(?<=[.!?])\s+/)) if (!source.includes(plain(part))) problems.push(`${at}: not in the letter: “${part}”`)
        }
      }
      if (recorded[line.id]?.key !== lineKey(line)) problems.push(`${at}: run "npm run voice", the recording is missing or out of date`)
    }
  }
}
if (problems.length) { console.error(problems.join('\n')); process.exit(1) }
console.log(`${lines} lines checked: every quotation is in the letter, every recording is up to date.`)
