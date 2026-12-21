// Round 4 phone shots (option 1, Languages label variants). Run `npx vite --port 5199` first, then:
//   NODE_PATH=$(npm root -g) node PLAN/journal-redesign/shoot-round4.mjs <outDir>
import { createRequire } from 'node:module'
import fs from 'node:fs'
const { chromium } = createRequire(import.meta.url)('playwright')
const outDir = process.argv[2] ?? 'shots-r4'
fs.mkdirSync(outDir, { recursive: true })
const ids = fs.readdirSync(new URL('../../src/journal/entries', import.meta.url))
const browser = await chromium.launch()
for (const width of [390, 360]) {
  for (const lab of ['a', 'b', 'c', 'd', 'e']) {
    const ctx = await browser.newContext({ viewport: { width, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2, reducedMotion: 'reduce' })
    await ctx.addInitScript((ids) => {
      localStorage.setItem('bhwf.journal.v1', JSON.stringify(ids))
      localStorage.setItem('bhwf.journal.read.v1', JSON.stringify(ids.filter((id) => !['skat', 'poker', 'tahir-mountains', 'cocoa', 'german'].includes(id))))
    }, ids)
    const page = await ctx.newPage()
    await page.goto(`http://localhost:5199/before-he-was-fred/?jd=c&rib=6&cover=leather&m=1&lab=${lab}#/chapter/2/tabriz`)
    await page.waitForTimeout(1200)
    await page.locator('.journal-button').first().click()
    await page.waitForTimeout(300)
    await page.locator('.journal-ribbon', { hasText: 'Getting There' }).first().click()
    await page.locator('[data-entry="buses"]').first().click()
    await page.waitForTimeout(500)
    await page.screenshot({ path: `${outDir}/lab-${lab}-${width}.png` })
    // Does any short label overflow its ribbon?
    const overflow = await page.evaluate(() => [...document.querySelectorAll('.journal-ribbon')].map((ribbon) => {
      const label = ribbon.querySelector('.journal-ribbon-short')
      const r = ribbon.getBoundingClientRect(), l = label.getBoundingClientRect()
      return `${label.textContent}:${Math.round(l.width)}/${Math.round(r.width - 10)}${l.width > r.width - 10 ? ' OVER' : ''}`
    }).join(' '))
    console.log(width, lab, overflow)
    await ctx.close()
  }
}
await browser.close()
