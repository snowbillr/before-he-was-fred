// Measures the journal pages: NODE_PATH=$(npm root -g) node PLAN/journal-redesign/measure-pages.cjs (dev server on :5199).
const { chromium } = require('playwright')
;(async () => {
  const b = await chromium.launch()
  for (const [q, label] of [['', 'current site (no flag)'], ['?jd=c&rib=6&cover=leather', 'round 3']]) {
    for (const width of [1440, 1180, 1024]) {
      const ctx = await b.newContext({ viewport: { width, height: 900 }, reducedMotion: 'reduce' })
      const p = await ctx.newPage(); await p.goto('http://localhost:5199/before-he-was-fred/' + q + '#/chapter/2/tabriz'); await p.waitForTimeout(1000)
      await p.locator('.journal-button').first().click(); await p.waitForTimeout(300)
      for (const section of ['Getting There', 'Money', 'Passport']) {
        await p.locator('.journal-ribbon', { hasText: section }).first().click(); await p.waitForTimeout(250)
        const r = await p.evaluate(() => {
          const box = (s) => document.querySelector(s).getBoundingClientRect()
          const l = box('.journal-left'), rt = box('.journal-right'), sp = box('.journal-spread'), inner = document.querySelector('.overlay-inner')
          const ib = inner.getBoundingClientRect(), side = parseFloat(getComputedStyle(inner.closest('dialog')).getPropertyValue('--cover-side')) || 0
          const coverL = ib.left + side, coverR = ib.right - side
          return `left ${l.width.toFixed(2)} | right ${rt.width.toFixed(2)} | gutter x ${l.right.toFixed(2)} | spread centre ${((sp.left + sp.right) / 2).toFixed(2)} | cover centre ${((coverL + coverR) / 2).toFixed(2)}`
        })
        console.log(`${label} @${width} ${section}: ${r}`)
      }
      await ctx.close()
    }
  }
  await b.close()
})()
