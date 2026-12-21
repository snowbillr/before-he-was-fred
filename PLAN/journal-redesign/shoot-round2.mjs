// Round 2 screenshots (direction C: ribbon palettes and covers). Run `npx vite --port 5199` first, then:
//   NODE_PATH=$(npm root -g) node PLAN/journal-redesign/shoot-round2.mjs <outDir> [2|3]
import { createRequire } from 'node:module'
import fs from 'node:fs'
const { chromium } = createRequire(import.meta.url)('playwright')
const outDir = process.argv[2] ?? 'shots-r2'
const round = process.argv[3] ?? '2'
fs.mkdirSync(outDir, { recursive: true })
const ids = fs.readdirSync(new URL('../../src/journal/entries', import.meta.url))
const base = 'http://localhost:5199/before-he-was-fred/'
const shots = round === '3' ? [
  ...[['buses', 'Getting There', 'buses'], ['money', 'Money', null], ['passport', 'Passport', null]].map(([name, section, entry]) =>
    [`leather-rib6-desktop-${name}`, '?jd=c&rib=6&cover=leather', 'desktop', section, entry]),
  ['leather-rib6-phone-buses', '?jd=c&rib=6&cover=leather', 'phone', 'Getting There', 'buses'],
] : [
  // [name, query, size, section, entry]
  ...['1', '2', '5'].flatMap((rib) => [
    [`rib${rib}-cloth-desktop-buses`, `?jd=c&rib=${rib}&cover=cloth`, 'desktop', 'Getting There', 'buses'],
    [`rib${rib}-cloth-phone-buses`, `?jd=c&rib=${rib}&cover=cloth`, 'phone', 'Getting There', 'buses'],
  ]),
  ...['cloth', 'leather'].flatMap((cover) => [
    [`cover-${cover}-desktop-buses`, `?jd=c&rib=5&cover=${cover}`, 'desktop', 'Getting There', 'buses'],
    [`cover-${cover}-desktop-money`, `?jd=c&rib=5&cover=${cover}`, 'desktop', 'Money', null],
    [`cover-${cover}-desktop-passport`, `?jd=c&rib=5&cover=${cover}`, 'desktop', 'Passport', null],
    [`cover-${cover}-phone-buses`, `?jd=c&rib=5&cover=${cover}`, 'phone', 'Getting There', 'buses'],
  ]),
]
const sizes = { desktop: { viewport: { width: 1440, height: 900 } }, phone: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } }
const browser = await chromium.launch()
for (const [name, query, size, section, entry] of shots) {
  const ctx = await browser.newContext({ ...sizes[size], deviceScaleFactor: 1, reducedMotion: 'reduce' })
  await ctx.addInitScript((ids) => {
    localStorage.setItem('bhwf.journal.v1', JSON.stringify(ids))
    localStorage.setItem('bhwf.journal.read.v1', JSON.stringify(ids.filter((id) => !['skat', 'poker', 'tahir-mountains', 'cocoa'].includes(id))))
  }, ids)
  const page = await ctx.newPage()
  await page.goto(base + query + '#/chapter/2/tabriz')
  await page.waitForTimeout(1200)
  await page.locator('.journal-button').first().click()
  await page.waitForTimeout(300)
  await page.locator('.journal-ribbon', { hasText: section }).first().click()
  if (entry) await page.locator(`[data-entry="${entry}"]`).first().click()
  await page.waitForTimeout(500)
  await page.screenshot({ path: `${outDir}/${name}.png` })
  await ctx.close()
}
await browser.close()
