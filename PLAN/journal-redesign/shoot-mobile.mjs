// Round 3 phone navigation mock-ups. Run `npx vite --port 5199` first, then:
//   NODE_PATH=$(npm root -g) node PLAN/journal-redesign/shoot-mobile.mjs <outDir>
import { createRequire } from 'node:module'
import fs from 'node:fs'
const { chromium } = createRequire(import.meta.url)('playwright')
const outDir = process.argv[2] ?? 'shots-mobile'
fs.mkdirSync(outDir, { recursive: true })
const ids = fs.readdirSync(new URL('../../src/journal/entries', import.meta.url))
const browser = await chromium.launch()
for (const m of ['1', '2', '3', '4', '5']) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2, reducedMotion: 'reduce' })
  await ctx.addInitScript((ids) => {
    localStorage.setItem('bhwf.journal.v1', JSON.stringify(ids))
    localStorage.setItem('bhwf.journal.read.v1', JSON.stringify(ids.filter((id) => !['skat', 'poker', 'tahir-mountains', 'cocoa'].includes(id))))
  }, ids)
  const page = await ctx.newPage()
  await page.goto(`http://localhost:5199/before-he-was-fred/?jd=c&rib=6&cover=leather&m=${m}#/chapter/2/tabriz`)
  await page.waitForTimeout(1200)
  await page.locator('.journal-button').first().click()
  await page.waitForTimeout(300)
  if (m === '4') { await page.locator('.journal-fan-toggle').click(); await page.waitForTimeout(200) }
  await page.locator('.journal-ribbon', { hasText: 'Getting There' }).first().click()
  await page.locator('[data-entry="buses"]').first().click()
  await page.waitForTimeout(500)
  await page.screenshot({ path: `${outDir}/m${m}-buses.png` })
  if (m === '4') {
    await page.locator('.journal-fan-toggle').click(); await page.waitForTimeout(300)
    await page.screenshot({ path: `${outDir}/m4-buses-open.png` })
  }
  await ctx.close()
}
await browser.close()
