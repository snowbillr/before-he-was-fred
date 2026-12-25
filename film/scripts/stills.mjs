// Renders a contact sheet to check the pictures: `npm run stills`, or `npm run stills -- shot-id ...` for full frames.
import { bundle } from '@remotion/bundler'
import { openBrowser, renderStill, selectComposition } from '@remotion/renderer'
import { existsSync, mkdirSync, readFileSync, rmSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { tahirPass } from '../src/scenes/tahir-pass.ts'
import { layOut } from '../src/timeline.ts'

const only = process.argv.slice(2)
const film = new URL('../', import.meta.url).pathname
const out = `${film}out/stills`
rmSync(out, { recursive: true, force: true })
mkdirSync(out, { recursive: true })
const { shots } = layOut(tahirPass, JSON.parse(readFileSync(`${film}public/voice/${tahirPass.id}/voice.json`)))
const local = '/opt/pw-browsers/chromium_headless_shell'
const browserExecutable = existsSync(local) ? local : undefined
const serveUrl = await bundle({ entryPoint: `${film}src/index.ts` })
const puppeteerInstance = await openBrowser('chrome', { browserExecutable })
const composition = await selectComposition({ serveUrl, id: tahirPass.id, puppeteerInstance, browserExecutable })
const jobs = shots.filter(({ id }) => !only.length || only.includes(id)).flatMap((shot) => [0.4, 0.88].map((share, i) => ({ name: `${String(shots.indexOf(shot)).padStart(2, '0')}-${shot.id}-${i}.jpg`, frame: Math.round((shot.at + shot.seconds * share) * composition.fps) })))
const work = async () => {
  for (let job; (job = jobs.shift());) {
    await renderStill({ composition, serveUrl, frame: job.frame, output: `${out}/${job.name}`, imageFormat: 'jpeg', puppeteerInstance, browserExecutable, scale: only.length ? 1 : 0.5, timeoutInMilliseconds: 60000 })
  }
}
await Promise.all([work(), work(), work(), work()])
await puppeteerInstance.close({ silent: true })
if (!only.length) execFileSync('ffmpeg', ['-v', 'error', '-y', '-pattern_type', 'glob', '-i', `${out}/*.jpg`, '-vf', 'scale=640:-1,tile=4x11:padding=8', '-frames:v', '1', `${film}out/contact-sheet.jpg`])
