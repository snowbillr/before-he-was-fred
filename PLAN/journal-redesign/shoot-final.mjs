// Final journal screenshots. Run `npx vite --port 5199` first, then:
//   NODE_PATH=$(npm root -g) node PLAN/journal-redesign/shoot-final.mjs <outDir>
// Every entry is collected; skat, poker, tahir-mountains, cocoa and german are left unread so the dots show.
import { createRequire } from 'node:module'
import fs from 'node:fs'
const { chromium } = createRequire(import.meta.url)('playwright')
const outDir = process.argv[2] ?? 'shots-final'
fs.mkdirSync(outDir, { recursive: true })
const ids = fs.readdirSync(new URL('../../src/journal/entries', import.meta.url))
const unread = ['skat', 'poker', 'tahir-mountains', 'cocoa', 'german']
const browser = await chromium.launch()
const runs = [
  ['desktop', { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 }, [
    ['field-notes', 'Field Notes', null], ['buses', 'Getting There', 'buses'], ['money', 'Money', null], ['skat', 'Games', 'skat'], ['passport', 'Passport', null],
  ]],
  ...[390, 360].map((width) => [`phone-${width}`, { viewport: { width, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }, [
    ['buses', 'Getting There', 'buses'], ['money', 'Money', 'intro'], ['passport', 'Passport', null],
  ]]),
]
for (const [size, options, pages] of runs) {
  for (const [name, section, entry] of pages) {
    const ctx = await browser.newContext({ ...options, reducedMotion: 'reduce' })
    await ctx.addInitScript(([ids, unread]) => {
      localStorage.setItem('bhwf.journal.v1', JSON.stringify(ids))
      localStorage.setItem('bhwf.journal.read.v1', JSON.stringify(ids.filter((id) => !unread.includes(id))))
    }, [ids, unread])
    const page = await ctx.newPage()
    await page.goto('http://localhost:5199/before-he-was-fred/#/chapter/2/tabriz')
    await page.waitForTimeout(1200)
    await page.locator('.journal-button').first().click()
    await page.waitForTimeout(300)
    await page.locator('.journal-ribbon', { hasText: section }).first().click()
    await page.waitForTimeout(400)
    if (entry === 'intro') await page.locator('.journal-to-intro').click()
    else if (entry) await page.locator(`[data-entry="${entry}"]`).first().click()
    await page.mouse.move(0, 0)
    await page.waitForTimeout(500)
    await page.screenshot({ path: `${outDir}/${size}-${name}.png` })
    await ctx.close()
  }
}
await browser.close()
