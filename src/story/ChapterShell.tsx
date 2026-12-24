import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { CSSProperties, MouseEvent } from 'react'
import { track } from '../analytics'
import { cardJournal, getEntry, journalIndex } from '../journal'
import { ChapterRecap } from '../journal/ChapterRecap'
import { EntryPreview } from '../journal/EntryPreview'
import { JournalButton } from '../journal/JournalButton'
import { stepKey } from '../journal/order'
import { collect } from '../journal/progress'
import type { JournalEntry } from '../journal/model'
import { DateTicker, FinaleTotals } from './DateTicker'
import { FinaleBackdrop } from './FinaleBackdrop'
import { Globe } from './Globe'
import { letterStart } from './overlay'
import type { JournalVia } from './overlay'
import { OverlayHost } from './OverlayHost'
import { Paragraph } from './Paragraph'
import { savePlace } from './readerPlace'
import { useOverlay } from './useOverlay'
import { StoryCard } from './StoryCard'
import { chapterHref, chapterLetterView, citedLetterView, coverHref, finaleIndex as findFinale, resolveChapterEnd, stepActivationLine, stepScrollBlock } from './model'
import type { Chapter } from './model'
import { stackedLayout, useReducedMotion } from './preferences'

function jumpTo(root: HTMLElement | null, index: number) {
  const section = root?.querySelector<HTMLElement>(`[data-story-index="${index}"]`)
  if (!section) return
  const card = section.querySelector<HTMLElement>('.story-card')
  const topbarHeight = document.querySelector<HTMLElement>('.topbar')?.getBoundingClientRect().height ?? 44
  const block = stepScrollBlock({
    index,
    stacked: stackedLayout.matches,
    viewportHeight: window.innerHeight,
    cardHeight: card?.getBoundingClientRect().height ?? section.getBoundingClientRect().height,
    topClearance: Math.max(64, topbarHeight + 16),
  })
  section.scrollIntoView({ block, behavior: 'instant' })
}

/**
 * Jumps to a step and keeps it there while the page above it settles: web fonts rewrapping text
 * and images arriving can change the height of earlier cards after the jump. The browser's own
 * scroll anchoring doesn't cover it (Safari has none, and the finale card's animation turns it off
 * in Chrome). Stops as soon as the reader scrolls, taps or types, or after a few seconds.
 */
function holdJump(root: HTMLElement | null, index: number) {
  jumpTo(root, index)
  if (!root || typeof ResizeObserver === 'undefined') return () => {}
  let height = root.offsetHeight
  const observer = new ResizeObserver(() => {
    if (root.offsetHeight === height) return
    height = root.offsetHeight
    jumpTo(root, index)
  })
  observer.observe(root)
  const inputs = ['wheel', 'touchstart', 'pointerdown', 'keydown'] as const
  const release = () => {
    observer.disconnect()
    clearTimeout(timer)
    for (const type of inputs) window.removeEventListener(type, release, true)
  }
  const timer = setTimeout(release, 4000)
  for (const type of inputs) window.addEventListener(type, release, { capture: true, passive: true })
  return release
}

export function ChapterShell({ chapter, chapters, target, hash }: {
  chapter: Chapter
  chapters: Chapter[]
  target?: string
  hash: string
}) {
  const [scroll, setScroll] = useState({ hash, index: chapter.steps.findIndex((step) => step.id === target) })
  const overlay = useOverlay()
  const story = useRef<HTMLElement>(null)
  const menu = useRef<HTMLDetailsElement>(null)
  const reduced = useReducedMotion()
  const targetIndex = chapter.steps.findIndex((step) => step.id === target)
  const active = scroll.hash === hash ? scroll.index : targetIndex
  const step = chapter.steps[active]
  const previous = chapters.find((entry) => entry.id === chapter.id - 1)
  const next = chapters.find((entry) => entry.id === chapter.id + 1)
  const chapterEnd = resolveChapterEnd(chapter, chapters)
  const finaleIndex = findFinale(chapter)
  const followLink = (event: MouseEvent<HTMLAnchorElement>, index: number, focusCard = false) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    if (event.currentTarget.hash === hash) {
      event.preventDefault()
      jumpTo(story.current, index)
    }
    if (focusCard) {
      story.current?.querySelector<HTMLElement>(`[data-story-index="${index}"] .story-card`)?.focus({ preventScroll: true })
    }
  }

  // The preview open beside a mention; it belongs to the route it was opened on.
  const [preview, setPreview] = useState<{ entry: JournalEntry; trigger: HTMLElement; hash: string } | null>(null)
  const closePreview = useCallback(() => setPreview(null), [])
  const openPreview = preview?.hash === hash ? preview : null

  // Whatever leads to an entry from the story always shows it, collecting it if need be.
  const openEntry = (via: JournalVia) => (id: string, trigger: HTMLElement) => {
    const entry = getEntry(id)
    if (!entry) return
    collect([id])
    setPreview(null)
    overlay.openJournal({ section: entry.section, entryId: entry.id }, via, trigger)
  }
  const previewEntry = (id: string, trigger: HTMLElement) => {
    const entry = getEntry(id)
    if (!entry) return
    if (openPreview?.trigger === trigger) return setPreview(null)
    collect([id])
    setPreview({ entry, trigger, hash })
    track('journal_entry_previewed', { entry: id, section: entry.section })
  }

  useLayoutEffect(() => holdJump(story.current, targetIndex), [targetIndex, hash])

  // Collect what this step first mentions once it is the active card. Steps skipped by a deep
  // link or the chapter menu never become active, so they don't back-fill.
  const activeStepId = step?.id
  useEffect(() => {
    if (activeStepId) collect(journalIndex.collectsAt.get(stepKey(chapter.id, activeStepId)))
  }, [chapter.id, activeStepId])

  // Remember the reader's card, so a later visit can offer to bring them back to it.
  useEffect(() => {
    savePlace({ chapter: chapter.id, step: activeStepId })
  }, [chapter.id, activeStepId])

  // How far readers get: each card they reach, and the end of each chapter.
  useEffect(() => {
    if (!activeStepId) return
    const index = chapter.steps.findIndex(({ id }) => id === activeStepId)
    const properties = { chapter: chapter.id, step: activeStepId, step_number: index + 1, step_count: chapter.steps.length }
    track('step_viewed', properties)
    if (index === chapter.steps.length - 1) track('chapter_finished', { chapter: chapter.id, last_chapter: !next })
  }, [chapter, activeStepId, next])

  useEffect(() => {
    const sections = story.current?.querySelectorAll<HTMLElement>('[data-story-index]')
    if (!sections?.length) return
    // A scroll listener rather than an IntersectionObserver with rootMargin: browsers ignore
    // rootMargin when the page is framed by another origin, which moved the switch point.
    let frame = 0
    const update = () => {
      frame = 0
      const line = stepActivationLine({
        stacked: stackedLayout.matches,
        viewportHeight: window.innerHeight,
        mapBottom: document.querySelector('.map')?.getBoundingClientRect().bottom ?? 0,
        cardInset: parseFloat(getComputedStyle(sections[sections.length - 1]).paddingTop) || 0,
      })
      const activeSection = Array.from(sections).find((section) => {
        const { top, bottom } = section.getBoundingClientRect()
        return top <= line && bottom > line
      })
      if (!activeSection) return
      const index = Number(activeSection.dataset.storyIndex)
      setScroll((current) => current.hash === hash && current.index === index ? current : { hash, index })
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update) }
    schedule()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [chapter, hash])

  return (
    <>
      <Globe chapter={chapter} active={active} reduced={reduced} />
      {finaleIndex >= 0 && <FinaleBackdrop finaleIndex={finaleIndex} active={active} />}
      <header className="topbar">
        <div className="progress"><span style={{ width: `${((active + 1) / chapter.steps.length) * 100}%` }} /></div>
        <a className="site-name" href={coverHref} aria-label="Before He Was Fred — cover page">Before He Was Fred</a>
        <nav aria-label="Journey navigation">
          {previous && <a className="chapter-neighbor" href={chapterHref(previous.id)} aria-label={`Previous chapter: ${previous.title}`}>←</a>}
          <details ref={menu}>
            <summary><span className="topbar-long">Chapter</span><span className="topbar-short">Ch.</span> {chapter.id} of {chapters.length}</summary>
            <div className="chapter-menu" onClick={(event) => {
              if ((event.target as HTMLElement).closest('a') && menu.current) menu.current.open = false
            }}>
              {chapters.map((entry) => (
                <div key={entry.id} className={entry.id === chapter.id ? 'chapter-menu-chapter current' : 'chapter-menu-chapter'}>
                  <a className="chapter-menu-title" href={chapterHref(entry.id)} onClick={(event) => followLink(event, -1)}
                    aria-current={entry.id === chapter.id ? 'page' : undefined}>
                    <span className="chapter-menu-number">{entry.id}</span>{entry.title}
                  </a>
                  {entry.id === chapter.id && <ol>{entry.steps.map((item, index) => (
                    <li key={item.id}><a href={chapterHref(entry.id, item.id)} onClick={(event) => followLink(event, index, true)}
                      aria-current={active === index ? 'step' : undefined}>{item.title}</a></li>
                  ))}</ol>}
                </div>
              ))}
            </div>
          </details>
          {next && <a className="chapter-neighbor" href={chapterHref(next.id)} aria-label={`Next chapter: ${next.title}`}>→</a>}
          <JournalButton onOpen={(trigger) => overlay.openJournal({ section: 'notes' }, 'button', trigger)} />
        </nav>
      </header>
      <p className="sr-only" aria-live="polite" aria-atomic="true">{step ? `${step.title}, ${step.date}` : chapter.title}</p>
      {step && <DateTicker chapters={chapters} chapter={chapter} step={step} reduced={reduced} />}
      <main className="story" ref={story}>
        <section className="intro step-section" data-story-index="-1">
          <article className="intro-card">
            <p className="kicker">Chapter {chapter.id}</p>
            <h1>{chapter.title}</h1>
            <p className="intro-date">{chapter.date}</p>
            <blockquote className="intro-quote">
              <div className="quote-strips" role="img" lang="de" aria-label={chapter.quoteScan.german}>
                {chapter.quoteScan.strips.map(({ src, width, height }) => (
                  <img key={src} src={src} alt="" width={width} height={height} style={{ '--strip-width': width } as CSSProperties} />
                ))}
              </div>
              <Paragraph text={chapter.quote} openLetter={(sentenceIds, trigger) => overlay.openLetter(citedLetterView(sentenceIds), trigger)} />
            </blockquote>
            <p className="intro-dek">{chapter.dek}</p>
            <button type="button" className="intro-letter" aria-haspopup="dialog"
              onClick={(event) => overlay.openLetter(chapterLetterView(chapter), event.currentTarget)}>
              Read this chapter in Fritz’s letter
            </button>
            <a className="scroll-hint" href={chapterHref(chapter.id, chapter.steps[0].id)} onClick={(event) => followLink(event, 0)}>Scroll ↓</a>
          </article>
        </section>
        {chapter.steps.map((item, index) => (
          <section key={item.id} className={index === finaleIndex ? 'step-section finale-section' : 'step-section'} data-story-index={index} id={item.id}>
            <StoryCard step={item} chapter={chapter} active={active === index} {...cardJournal(item)}
              finale={index === finaleIndex}
              openLetter={(sentenceIds, trigger) => overlay.openLetter(citedLetterView(sentenceIds), trigger)}
              openEntry={openEntry('stamp')} previewEntry={previewEntry} openFeature={openEntry('feature')} />
            {index === finaleIndex && <FinaleTotals chapters={chapters} chapter={chapter} step={item} />}
          </section>
        ))}
        <footer className="chapter-end">
          <ChapterRecap chapters={chapter.finale ? chapters : [chapter]} journey={chapter.finale} openEntry={openEntry('recap')} />
          {chapterEnd.kind === 'next' ? (
            <a href={chapterHref(chapterEnd.chapter.id)}>Continue: {chapterEnd.chapter.title} →</a>
          ) : chapterEnd.kind === 'finale' ? (
            <div className="finale-actions">
              <a href={chapterHref(chapterEnd.restartChapter.id)} onClick={(event) => followLink(event, -1)}>Restart the Journey ↺</a>
              <button type="button" className="finale-letter" aria-haspopup="dialog"
                onClick={(event) => overlay.openLetter(letterStart, event.currentTarget)}>Read the Full Letter</button>
            </div>
          ) : (
            <a href={chapterHref(chapter.id)} onClick={(event) => followLink(event, -1)}>Return to the chapter start ↑</a>
          )}
        </footer>
        {openPreview && (
          <EntryPreview entry={openPreview.entry} trigger={openPreview.trigger} onClose={closePreview}
            onOpen={() => openEntry('preview')(openPreview.entry.id, openPreview.trigger)} />
        )}
      </main>
      <OverlayHost state={overlay} closeLabel="Back to the map" />
    </>
  )
}
