import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { MouseEvent } from 'react'
import { journalEntries, journalIndex } from '../journal'
import { JournalButton } from '../journal/JournalButton'
import { JournalNotice } from '../journal/JournalNotice'
import { stepJournalEntries, stepKey } from '../journal/order'
import type { JournalEntry } from '../journal/model'
import { collect } from '../journal/progress'
import { Globe } from './Globe'
import { OverlayHost } from './OverlayHost'
import { useOverlay } from './useOverlay'
import { StoryCard } from './StoryCard'
import { chapterHref, coverHref, resolveChapterEnd, stepActivationLine, stepScrollBlock } from './model'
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
  const journalButton = useRef<HTMLButtonElement>(null)
  const reduced = useReducedMotion()
  const targetIndex = chapter.steps.findIndex((step) => step.id === target)
  const active = scroll.hash === hash ? scroll.index : targetIndex
  const step = chapter.steps[active]
  const previous = chapters.find((entry) => entry.id === chapter.id - 1)
  const next = chapters.find((entry) => entry.id === chapter.id + 1)
  const chapterEnd = resolveChapterEnd(chapter, chapters)
  // The journey's last card (Fred) closes the story: it takes the centre of the screen.
  const finaleIndex = chapter.finale ? chapter.steps.length - 1 : -1
  const finaleActive = finaleIndex >= 0 && active === finaleIndex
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

  // A card's Field Note button or inline mention always opens its entry, and collects it quietly.
  const openEntry = (entry: JournalEntry, trigger: HTMLElement) => {
    collect([entry.id], { announce: false })
    overlay.openJournal({ section: entry.section, entryId: entry.id }, trigger)
  }

  useLayoutEffect(() => {
    jumpTo(story.current, targetIndex)
  }, [targetIndex, hash])

  // Collect what this step first mentions once it is the active card. Steps skipped by a deep
  // link or the chapter menu never become active, so they don't back-fill.
  const activeStepId = step?.id
  useEffect(() => {
    if (activeStepId) collect(journalIndex.collectsAt.get(stepKey(chapter.id, activeStepId)))
  }, [chapter.id, activeStepId])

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
      {finaleIndex >= 0 && <div className="finale-veil" data-visible={finaleActive} aria-hidden="true" />}
      <header className="topbar">
        <div className="progress"><span style={{ width: `${((active + 1) / chapter.steps.length) * 100}%` }} /></div>
        <a className="site-name" href={coverHref} aria-label="Before He Was Fred — cover page">Before He Was Fred</a>
        <nav aria-label="Journey navigation">
          {previous && <a className="chapter-neighbor" href={chapterHref(previous.id)} aria-label={`Previous chapter: ${previous.title}`}>←</a>}
          <details ref={menu}>
            <summary><span className="topbar-long">Chapter</span><span className="topbar-short">Ch.</span> {chapter.id} of 6</summary>
            <div className="chapter-menu" onClick={(event) => {
              if ((event.target as HTMLElement).closest('a') && menu.current) menu.current.open = false
            }}>
              {chapters.map((entry) => (
                <div key={entry.id}>
                  <a href={chapterHref(entry.id)} onClick={(event) => followLink(event, -1)}>{entry.id}. {entry.title}</a>
                  {entry.id === chapter.id && <ol>{entry.steps.map((item, index) => (
                    <li key={item.id}><a href={chapterHref(entry.id, item.id)} onClick={(event) => followLink(event, index, true)}
                      aria-current={active === index ? 'step' : undefined}>{item.title}</a></li>
                  ))}</ol>}
                </div>
              ))}
            </div>
          </details>
          {next && <a className="chapter-neighbor" href={chapterHref(next.id)} aria-label={`Next chapter: ${next.title}`}>→</a>}
          <JournalButton ref={journalButton} onOpen={(trigger) => overlay.openJournal({ section: 'notes' }, trigger)} />
        </nav>
      </header>
      <p className="sr-only" aria-live="polite" aria-atomic="true">{step ? `${step.title}, ${step.date}` : chapter.title}</p>
      {step && <div className="date-ticker" aria-hidden="true"><strong>{step.date}</strong><span>{step.kind === 'leg' ? step.transport.label : step.title}</span></div>}
      <main className="story" ref={story}>
        <section className="intro step-section" data-story-index="-1">
          <article className="intro-card">
            <p className="kicker">Chapter {chapter.id}</p>
            <h1>{chapter.title}</h1>
            <p className="intro-date">{chapter.date}</p>
            <p className="intro-dek">{chapter.dek}</p>
            <a className="scroll-hint" href={chapterHref(chapter.id, chapter.steps[0].id)} onClick={(event) => followLink(event, 0)}>Scroll ↓</a>
          </article>
        </section>
        {chapter.steps.map((item, index) => (
          <section key={item.id} className={index === finaleIndex ? 'step-section finale-section' : 'step-section'} data-story-index={index} id={item.id}>
            <StoryCard step={item} chapter={chapter} active={active === index} journalEntries={stepJournalEntries(item, journalEntries)}
              stamp={journalEntries.find(({ id }) => id === item.borderEvent?.stamp)}
              collectedStamps={(journalIndex.collectsAt.get(stepKey(chapter.id, item.id)) ?? []).flatMap((id) =>
                journalEntries.filter((entry) => entry.id === id && entry.section === 'stamps' && entry.stamp))}
              finale={index === finaleIndex}
              openLetter={(sentenceId, trigger) => overlay.openLetter({ mode: 'citation', sentenceId }, trigger)}
              openJournal={openEntry}
              openMention={(entryId, trigger) => {
                const entry = journalEntries.find(({ id }) => id === entryId)
                if (entry) openEntry(entry, trigger)
              }} />
          </section>
        ))}
        <footer className="chapter-end">
          {chapterEnd.kind === 'next' ? (
            <a href={chapterHref(chapterEnd.chapter.id)}>Continue: {chapterEnd.chapter.title} →</a>
          ) : chapterEnd.kind === 'finale' ? (
            <div className="finale-actions">
              <a href={chapterHref(chapterEnd.restartChapter.id)} onClick={(event) => followLink(event, -1)}>Restart the Journey ↺</a>
              <button type="button" className="finale-letter" aria-haspopup="dialog"
                onClick={(event) => overlay.openLetter({ mode: 'full', key: 'page-1' }, event.currentTarget)}>Read the Full Letter</button>
            </div>
          ) : (
            <a href={chapterHref(chapter.id)} onClick={(event) => followLink(event, -1)}>Return to the chapter start ↑</a>
          )}
        </footer>
      </main>
      <JournalNotice onView={(entryId) => {
        // The notice is gone once the journal opens, so focus comes back to the Journal button.
        const entry = journalEntries.find(({ id }) => id === entryId)
        if (entry && journalButton.current) overlay.openJournal({ section: entry.section, entryId }, journalButton.current)
      }} />
      <OverlayHost state={overlay} closeLabel="Back to the map" />
    </>
  )
}
