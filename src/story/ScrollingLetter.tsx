import { memo, useEffect, useMemo, useRef, useState } from 'react'
import type { CSSProperties, RefObject } from 'react'
import { track } from '../analytics'
import { letterBook } from './letter'
import { formatMissingPages } from './letterBook'
import type { LetterBookItem } from './letterBook'
import { Scan } from './Scan'
import { phoneLayout, usePhoneLayout, useReducedMotion } from './preferences'

type PageItem = Extract<LetterBookItem, { kind: 'page' }>
type MissingItem = Extract<LetterBookItem, { kind: 'missing' }>

/** How far down the scroller the reading line sits: below the sticky scan strip on phones. */
const readingLine = (phone: boolean) => phone ? .62 : .3
/** How long a letter page must stay current to count as read rather than scrolled past. */
const pageReadDelay = 5000
const headingId = (key: string) => `letter-${key}`
const noSentences: readonly string[] = []
const chipLabel = (item: LetterBookItem) =>
  item.kind === 'page' ? `${item.page.page}` : item.from === item.to ? `${item.from}` : `${item.from}–${item.to}`

/**
 * The whole letter as one scroll: every surviving page with its scan beside (or, on phones, above)
 * its sentences in German and English, and a marker where pages are missing. The sentence crossing
 * the reading line is highlighted on its scan; hovering or tapping a sentence highlights it too.
 * Scans load only once their page comes near. Opened from a citation, the cited sentences stay
 * marked and the first of them starts on the reading line. Remount (key it) to open at another place.
 */
export function ScrollingLetter({ scroller, startKey, cited }: {
  scroller: RefObject<HTMLDivElement | null>
  startKey: string
  cited?: readonly string[]
}) {
  // The cited sentences by page, in letter order, whatever order the citation listed them in.
  const citedByPage = useMemo(() => {
    const ids = new Set(cited)
    const byPage = new Map<string, string[]>()
    for (const item of letterBook.items) {
      if (item.kind !== 'page') continue
      const onPage = item.page.sentences.filter(({ id }) => ids.has(id)).map(({ id }) => id)
      if (onPage.length) byPage.set(item.key, onPage)
    }
    return byPage
  }, [cited])
  const startSentenceId = citedByPage.values().next().value?.[0]
  // Phones stack the scan above the text and zoom it to the sentence being read.
  const phone = usePhoneLayout()
  const reducedMotion = useReducedMotion()
  const head = useRef<HTMLDivElement>(null)
  const [current, setCurrent] = useState(startKey)
  const [reading, setReading] = useState<string | null>(startSentenceId ?? null)
  const [hovered, setHovered] = useState<string | null>(null)
  const [near, setNear] = useState<ReadonlySet<string>>(() => new Set([startKey]))

  // The sticky header's height and the scroller's, for the sticky scans' size and position.
  useEffect(() => {
    const root = scroller.current
    const header = head.current
    if (!root || !header) return
    const observer = new ResizeObserver(() => {
      root.style.setProperty('--letter-head', `${header.offsetHeight}px`)
      root.style.setProperty('--letter-view', `${root.clientHeight}px`)
    })
    observer.observe(root)
    observer.observe(header)
    return () => observer.disconnect()
  }, [scroller])

  // Open at the requested page, or with the requested sentence on the reading line (after the
  // dialog has opened, so there is layout). Arriving from a citation, focus moves to that page.
  useEffect(() => {
    const root = scroller.current
    if (!root) return
    if (!startSentenceId) {
      root.querySelector<HTMLElement>(`[data-page-key="${startKey}"]`)?.scrollIntoView({ block: 'start' })
      return
    }
    const sentence = root.querySelector<HTMLElement>(`[data-sentence="${startSentenceId}"]`)
    if (!sentence) return
    // Measured while the dialog may still be scaling in, so undo its scale. The sentence's top sits
    // a little above the line, keeping the sentence before it clear of the band.
    const view = root.getBoundingClientRect()
    const scale = view.height ? root.offsetHeight / view.height : 1
    const offset = (sentence.getBoundingClientRect().top - view.top) * scale
    root.scrollBy({ top: offset - root.clientHeight * readingLine(phoneLayout.matches) + 8 })
    document.getElementById(headingId(startKey))?.focus({ preventScroll: true })
  }, [scroller, startKey, startSentenceId])

  // The reading line, a thin band a third of the way down (below the sticky scan strip on phones):
  // the sentence crossing it is the one being read. Only crossings fire, so scrolling costs nothing.
  // The current page is the last one whose top has passed the line, settled again when a scroll ends.
  useEffect(() => {
    const root = scroller.current
    if (!root) return
    const line = readingLine(phone)
    const sections = [...root.querySelectorAll<HTMLElement>('[data-page-key]')]
    const settlePage = () => {
      const { top, height } = root.getBoundingClientRect()
      const passed = sections.filter((section) => section.getBoundingClientRect().top <= top + height * line)
      const key = (passed.at(-1) ?? sections[0])?.dataset.pageKey
      if (key) setCurrent(key)
    }
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const id = (entry.target as HTMLElement).dataset.sentence
        if (entry.isIntersecting && id) setReading(id)
      }
      settlePage()
    }, { root, rootMargin: `-${line * 100}% 0px -${(1 - line) * 100 - 4}% 0px` })
    root.querySelectorAll('[data-sentence]').forEach((element) => observer.observe(element))
    sections.forEach((element) => observer.observe(element))
    root.addEventListener('scrollend', settlePage)
    return () => {
      observer.disconnect()
      root.removeEventListener('scrollend', settlePage)
    }
  }, [scroller, phone])

  // Lazy scans: a page's scan loads once the page has stayed within about a screen and a half for
  // a moment (so a smooth jump doesn't load every page it passes), and then stays loaded.
  useEffect(() => {
    const root = scroller.current
    if (!root) return
    const pending = new Map<string, number>()
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const key = (entry.target as HTMLElement).dataset.pageKey!
        window.clearTimeout(pending.get(key))
        pending.delete(key)
        if (!entry.isIntersecting) continue
        pending.set(key, window.setTimeout(() => {
          pending.delete(key)
          setNear((previous) => previous.has(key) ? previous : new Set([...previous, key]))
        }, 180))
      }
    }, { root, rootMargin: '150% 0px' })
    root.querySelectorAll('[data-page-key]').forEach((element) => observer.observe(element))
    return () => {
      observer.disconnect()
      pending.forEach((timer) => window.clearTimeout(timer))
    }
  }, [scroller])

  // A page counts as read once it has stayed the current page for a few seconds, once per opening.
  const counted = useRef(new Set<string>())
  useEffect(() => {
    const item = letterBook.items[letterBook.getBookIndex(current)]
    if (item?.kind !== 'page' || counted.current.has(current)) return
    const timer = window.setTimeout(() => {
      counted.current.add(current)
      track('letter_page_viewed', { page: item.page.page })
    }, pageReadDelay)
    return () => window.clearTimeout(timer)
  }, [current])

  const jumpTo = (key: string) => {
    const section = scroller.current?.querySelector<HTMLElement>(`[data-page-key="${key}"]`)
    if (!section) return
    setNear((previous) => previous.has(key) ? previous : new Set([...previous, key]))
    section.scrollIntoView({ block: 'start', behavior: reducedMotion ? 'auto' : 'smooth' })
    document.getElementById(headingId(key))?.focus({ preventScroll: true })
    setCurrent(key)
  }

  const active = hovered ?? reading
  const currentItem = letterBook.items[letterBook.getBookIndex(current)]
  return (
    <>
      <div className="letter-sticky" ref={head}>
        <div className="letter-header">
          <h2 id="overlay-title" tabIndex={-1}>Fritz’s letter</h2>
          <p className="letter-current">
            {currentItem?.kind === 'missing'
              ? `${formatMissingPages(currentItem.from, currentItem.to)} (missing)`
              : `Page ${currentItem?.kind === 'page' ? currentItem.page.page : 1} of ${letterBook.totalPageNumber}`}
          </p>
        </div>
        <nav className="letter-pages" aria-label="Jump to page">
          {letterBook.items.map((item) => (
            <button key={item.key} type="button" className={item.kind === 'missing' ? 'letter-page-missing' : undefined}
              aria-label={item.kind === 'page' ? `Page ${item.page.page}` : `${formatMissingPages(item.from, item.to)}, missing`}
              aria-current={item.key === current ? 'page' : undefined} onClick={() => jumpTo(item.key)}>
              {chipLabel(item)}
            </button>
          ))}
        </nav>
      </div>
      <p className="scroll-letter-hint">
        Each sentence in Fritz’s German typescript, with its English translation. The one you are reading
        is marked on the scan; hover over or tap a sentence to find it there.
      </p>
      {letterBook.items.map((item, index) => item.kind === 'page'
        ? <ScrollPage key={item.key} item={item} near={near.has(item.key)} phone={phone}
          active={active && item.page.sentences.some(({ id }) => id === active) ? active : null}
          cited={citedByPage.get(item.key) ?? noSentences} hover={setHovered} select={setReading} />
        : <MissingPages key={item.key} item={item} next={letterBook.items[index + 1]} jumpTo={jumpTo} />)}
    </>
  )
}

/** One page: its scan, sticky beside its sentences, with the active sentence marked on both. */
const ScrollPage = memo(function ScrollPage({ item, near, phone, active, cited, hover, select }: {
  item: PageItem
  near: boolean
  phone: boolean
  active: string | null
  /** The sentences on this page that the citation it was opened from cites. */
  cited: readonly string[]
  hover: (id: string | null) => void
  select: (id: string) => void
}) {
  const { page, scan } = item
  const activeSentence = active ? page.sentences.find(({ id }) => id === active) : undefined
  // Phones show a strip zoomed to the sentence; until one is active there, the page's first.
  const shown = activeSentence ?? (phone ? page.sentences[0] : undefined)
  // Marked on the scan: the cited sentences, and the active one. A phone's strip zooms to the active one.
  const marked = page.sentences.filter(({ id }) => id === shown?.id || (!phone && cited.includes(id)))
  const calibration = page.calibration
  return (
    <section className="scroll-page" data-page-key={item.key} aria-labelledby={headingId(item.key)}>
      <h3 id={headingId(item.key)} tabIndex={-1}>Page {page.page}</h3>
      <div className="scroll-page-body">
        <div className="scroll-page-scan"
          style={calibration ? { '--scan-aspect': calibration.width / calibration.height } as CSSProperties : undefined}>
          {near
            ? <Scan page={page} scan={scan} sentences={marked} full={!phone || !shown} />
            : <div className="scan-placeholder" role="img" aria-label={`Original typescript, page ${page.page} (loading)`} />}
        </div>
        <div className="scroll-sentences">
          {page.sentences.map((sentence) => (
            // Hover and tap are a pointer convenience; keyboard and screen-reader users follow the reading line.
            <p key={sentence.id} data-sentence={sentence.id}
              className={[sentence.id === active && 'active', cited.includes(sentence.id) && 'cited'].filter(Boolean).join(' ') || undefined}
              onMouseEnter={() => hover(sentence.id)} onMouseLeave={() => hover(null)} onClick={() => select(sentence.id)}>
              {cited.includes(sentence.id) && <span className="sr-only">Cited: </span>}
              <span lang="de" className="sentence-de">{sentence.de}</span>
              <span lang="en" className="sentence-en">{sentence.en}</span>
            </p>
          ))}
        </div>
      </div>
    </section>
  )
})

function MissingPages({ item, next, jumpTo }: { item: MissingItem; next?: LetterBookItem; jumpTo: (key: string) => void }) {
  const pages = formatMissingPages(item.from, item.to)
  return (
    <section className="scroll-page missing-pages-card" data-page-key={item.key} aria-labelledby={headingId(item.key)}>
      <p className="kicker">Missing from archive</p>
      <h3 id={headingId(item.key)} tabIndex={-1}>{pages} are missing</h3>
      <p>
        {pages} of Fritz Riesenfeld’s original typescript are lost.
        {next?.kind === 'page' && ` The surviving letter resumes on page ${next.page.page}.`}
      </p>
      {next?.kind === 'page' && (
        <div className="missing-pages-nav">
          <button type="button" onClick={() => jumpTo(next.key)}>Continue to page {next.page.page} ↓</button>
        </div>
      )}
    </section>
  )
}
