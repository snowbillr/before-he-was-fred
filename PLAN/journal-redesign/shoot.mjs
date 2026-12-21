// Screenshots the journal for PLAN/journal-redesign. Run `npx vite --port 5199` first, then:
//   NODE_PATH=$(npm root -g) node PLAN/journal-redesign/shoot.mjs <before|a|b|c|after> <outDir> [desktop|phone]
// Every entry is marked collected; skat, poker, tahir-mountains and cocoa are left unread. Shots are PNG; the README uses webp copies.
import { createRequire } from 'node:module'
const { chromium } = createRequire(import.meta.url)('playwright')
import fs from 'node:fs'
const [,, variant = 'before', outDir = 'shots', only = ''] = process.argv
const ids = fs.readdirSync(new URL('../../src/journal/entries', import.meta.url))
const base = 'http://localhost:5199/before-he-was-fred/'
const q = variant === 'before' || variant === 'after' ? '' : `?jd=${variant}`
const browser = await chromium.launch()
const sizes = { desktop: { viewport: { width: 1440, height: 900 } }, phone: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true } }
for (const [size, opts] of Object.entries(sizes)) {
  if (only && only !== size) continue
  const ctx = await browser.newContext({ ...opts, deviceScaleFactor: size === 'phone' ? 2 : 1, reducedMotion: 'reduce' })
  await ctx.addInitScript((ids) => {
    localStorage.setItem('bhwf.journal.v1', JSON.stringify(ids))
    // a few unread to show dots
    localStorage.setItem('bhwf.journal.read.v1', JSON.stringify(ids.filter((id) => !['skat', 'poker', 'tahir-mountains', 'cocoa'].includes(id))))
  }, ids)
  const page = await ctx.newPage()
  await page.goto(base + q + '#/chapter/2/tabriz')
  await page.waitForTimeout(1500)
  const shot = async (name) => { await page.waitForTimeout(450); await page.screenshot({ path: `${outDir}/${variant}-${size}-${name}.png` }) }
  const openJournal = async () => {
    if (await page.locator('dialog.overlay[open]').count()) await page.keyboard.press('Escape')
    await page.waitForTimeout(300)
    await page.locator('.journal-button').first().click()
    await page.waitForTimeout(400)
  }
  const ribbon = (label) => page.locator('.journal-ribbon', { hasText: label }).first().click()
  const entry = async (id) => { await page.locator(`[data-entry="${id}"]`).first().click() }
  const phone = size === 'phone'
  await openJournal()
  await ribbon('Field Notes')
  await shot('1-notes-contents')
  if (phone) { await page.locator('.journal-to-intro').click(); await shot('1b-notes-intro'); await page.locator('.journal-back').click() }
  await entry('erzincan-relief'); await shot('2-fieldnote')
  if (phone) await page.locator('.journal-back').click()
  await ribbon('Getting There'); await shot('3-transport-grid')
  await entry('buses'); await shot('4-buses')
  if (phone) { await page.locator('.journal-spread').evaluate((e) => e.scrollTop = 500); await shot('4b-buses-scrolled') }
  else { await page.locator('.journal-left').evaluate((e) => e.scrollTop = 400); await shot('4b-buses-scrolled') }
  if (phone) await page.locator('.journal-back').click()
  await ribbon('Money')
  if (phone) { await shot('5-money-grid'); await page.locator('.journal-to-intro').click() }
  await shot(phone ? '5b-money-intro' : '5-money')
  if (phone) await page.locator('.journal-back').click()
  await ribbon('Games'); await entry('skat'); await shot('6-games-skat')
  if (phone) await page.locator('.journal-back').click()
  await ribbon('Passport'); await shot('7-passport')
  await entry('iran-exit'); await shot('8-passport-entry')
  await ctx.close()
}
await browser.close()
