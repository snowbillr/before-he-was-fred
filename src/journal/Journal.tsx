import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { RefObject } from 'react'
import { Paragraph } from '../story/Paragraph'
import { journalSpoilers, singlePageJournal } from '../story/preferences'
import { citedLetterView } from '../story/model'
import type { SentenceId } from '../story/model'
import type { JournalResume, JournalView, LetterView } from '../story/overlay'
import { Badge } from './Badge'
import type { BadgeState } from './Badge'
import { EntryBody } from './EntryBody'
import { getEntry, journalIndex } from './index'
import { markRead, useCollected, useUnread } from './progress'
import { track } from '../analytics'
import type { JournalEntry } from './model'
import { getSection, sections, SLOTS_PER_PAGE } from './sections'
import { SpoilerWarning } from './SpoilerWarning'
import { Stamp } from './Stamp'
import { journalPane, journalTurn, playTurn } from './turn'
import type { JournalPane } from './turn'

const { order, firstSeen } = journalIndex
const sectionOrder = sections.map(({ id }) => id)
const noCitation = () => {}

/** The unread marker on a contents row, badge or stamp: a dot, with words for screen readers. */
function UnreadDot() {
  return <span className="unread-dot"><span className="sr-only">, unread</span></span>
}

/** A grid slot's picture: the entry's stamp or badge, in the given state. */
function SlotArt({ entry, state }: { entry: JournalEntry; state: BadgeState }) {
  if (entry.stamp) return <Stamp art={entry.stamp} state={state} decorative />
  return entry.icon ? <Badge icon={entry.icon} state={state} /> : null
}

/**
 * Sets a scroll position, and sets it again as late images load: entry figures are lazy and
 * unsized, so a page can be too short to reach its old position on the first try.
 */
function restoreScroll(element: HTMLElement | null, top: number) {
  if (!element || top <= 0) return
  element.scrollTop = top
  if (element.scrollTop >= top - 1) return
  const retry = () => { if (element.scrollTop < top - 1) element.scrollTop = top }
  for (const image of element.querySelectorAll('img')) {
    if (!image.complete) image.addEventListener('load', retry, { once: true })
  }
}

/**
 * Marks a page that scrolls and isn't at its end with `data-more`, which fades its bottom edge,
 * so a grid row cut off by the fold reads as "more below" rather than as clipped.
 */
function useMoreBelow(first: RefObject<HTMLElement | null>, second: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const elements = [first, second].map((page) => page.current).filter((element): element is HTMLElement => element !== null)
    const update = () => {
      for (const element of elements) {
        element.toggleAttribute('data-more', element.scrollHeight - element.scrollTop - element.clientHeight > 2)
      }
    }
    update()
    const resize = new ResizeObserver(update)
    const mutations = new MutationObserver(update)
    for (const element of elements) {
      element.addEventListener('scroll', update, { passive: true })
      resize.observe(element)
      mutations.observe(element, { childList: true, subtree: true })
    }
    return () => {
      resize.disconnect()
      mutations.disconnect()
      for (const element of elements) element.removeEventListener('scroll', update)
    }
  }, [first, second])
}

/**
 * The reader's journal: an open booklet inside the shared overlay frame. Left page: the selected
 * entry, or the section intro. Right page: the section's contents in journey order, as a list
 * (Field Notes), a grid of badges or, styled as passport pages, a grid of stamps; at most 20 a
 * page. On phones (below 640px wide, or held sideways) one page shows at a time: the contents
 * (choosing) or a reading page (the intro or an entry), each with a way across to the other, and
 * the ribbons become a tab grid.
 */
export default function Journal({ view, navigate, openLetter }: {
  view: JournalView
  navigate: (view: JournalView) => void
  openLetter: (view: LetterView, returnTo: JournalView) => void
}) {
  const left = useRef<HTMLElement>(null)
  const right = useRef<HTMLElement>(null)
  const spread = useRef<HTMLDivElement>(null)
  const grid = useRef<HTMLOListElement>(null)
  useMoreBelow(left, right)
  const shown = useRef<{ section: JournalView['section']; page: number; pane: JournalPane; entryId?: string } | undefined>(undefined)
  const section = getSection(view.section)
  const entries = order.get(section.id) ?? []
  const selected = entries.find((entry) => entry.id === view.entryId)
  const collected = useCollected()
  const unread = useUnread()
  const found = (id: string) => collected.has(id)
  const progressOf = (id: typeof section.id) => {
    const list = order.get(id) ?? []
    return {
      found: list.filter((entry) => found(entry.id)).length,
      unread: list.filter((entry) => unread.has(entry.id)).length,
      total: list.length,
    }
  }
  const progress = progressOf(section.id)
  const SectionWidget = section.widget
  const { resume } = view
  const isGrid = section.layout !== 'contents'
  const pane = journalPane(view, Boolean(selected))
  const pageCount = isGrid ? Math.max(1, Math.ceil(entries.length / SLOTS_PER_PAGE)) : 1
  const selectedPage = selected ? Math.floor(entries.indexOf(selected) / SLOTS_PER_PAGE) : 0
  const page = Math.min(Math.max(view.page ?? selectedPage, 0), pageCount - 1)
  const slots = isGrid ? entries.slice(page * SLOTS_PER_PAGE, (page + 1) * SLOTS_PER_PAGE) : entries
  const pageView = isGrid ? { page } : {}
  const contentsName = section.layout === 'stamps' ? 'Passport' : isGrid ? 'Badges' : 'Contents'
  const introName = SectionWidget ? 'Introduction and converter' : 'Introduction'
  // Choosing the entry that's already open closes it, back to the section's intro.
  const open = (entryId: string) => {
    if (entryId === selected?.id) navigate({ section: section.id, ...pageView, pane: 'intro' })
    else show({ section: section.id, entryId, ...pageView })
  }
  // An entry the story hasn't reached opens too, after a spoiler warning the reader accepts only once.
  // It stays not found: reading its card is still what collects it.
  const [warning, setWarning] = useState<JournalView>()
  const show = (next: JournalView & { entryId: string }) => {
    if (found(next.entryId) || journalSpoilers.get() === 'shown') navigate(next)
    else setWarning(next)
  }
  const acceptSpoilers = () => {
    journalSpoilers.set('shown')
    track('journal_spoilers_accepted', { entry: warning?.entryId })
    setWarning(undefined)
    if (warning) navigate(warning)
  }
  const toContents = () => navigate({ section: section.id, ...pageView })
  const turnTo = (next: number) => {
    if (next < 0 || next >= pageCount) return
    navigate({ section: section.id, entryId: selected?.id, page: next, ...(pane === 'intro' ? { pane: 'intro' as const } : {}) })
  }

  // Showing an entry, whether chosen here or from a mention in the story, marks it read.
  const selectedId = selected?.id
  useEffect(() => {
    if (!selectedId) return
    markRead(selectedId)
    track('journal_entry_viewed', { entry: selectedId, section: section.id })
  }, [selectedId, section.id])

  useLayoutEffect(() => {
    const previous = shown.current
    const next = { section: section.id, page, pane, entryId: selected?.id }
    shown.current = next
    const onPhone = singlePageJournal.matches
    if (!previous) {
      if (resume) {
        // Back from the letter: the same pages, scrolled where they were, focus where it was.
        restoreScroll(left.current, resume.scroll.left)
        restoreScroll(right.current, resume.scroll.right)
        restoreScroll(spread.current, resume.scroll.spread)
        const citation = resume.citationIndex === undefined ? undefined
          : left.current?.querySelectorAll<HTMLButtonElement>('.citation')[resume.citationIndex]
        citation?.focus({ preventScroll: true })
      } else {
        right.current?.querySelector('[aria-current="true"]')?.scrollIntoView({ block: 'nearest' })
      }
      return
    }
    const turn = journalTurn(previous, next, onPhone, sectionOrder)
    if (!turn) return
    const target = { spread: spread.current, grid: grid.current, left: left.current, pane: pane === 'contents' ? right.current : left.current }[turn.target]
    playTurn(target, turn)
    const readingChanged = previous.entryId !== next.entryId || previous.pane !== next.pane || previous.section !== next.section
    if (readingChanged && left.current) left.current.scrollTop = 0
    // Phones scroll the whole spread rather than each page.
    if (onPhone && spread.current && (readingChanged || previous.page !== next.page)) spread.current.scrollTop = 0
    if (!onPhone || turn.target !== 'pane') return
    // One page at a time: follow the reader to the page they asked for.
    if (pane !== 'contents') left.current?.querySelector<HTMLElement>('#overlay-title')?.focus({ preventScroll: true })
    else (right.current?.querySelector<HTMLElement>(`[data-entry="${previous.entryId}"]`)
      ?? right.current?.querySelector<HTMLElement>('.journal-to-intro'))?.focus({ preventScroll: true })
  }, [section.id, page, pane, selected?.id, resume])

  /** Where the journal is now, to come back to from the letter. */
  const here = (citationIndex?: number): JournalView => {
    const resumeAt: JournalResume = {
      scroll: { left: left.current?.scrollTop ?? 0, right: right.current?.scrollTop ?? 0, spread: spread.current?.scrollTop ?? 0 },
      ...(citationIndex !== undefined && citationIndex >= 0 ? { citationIndex } : {}),
    }
    return { section: section.id, entryId: selected?.id, ...pageView, ...(pane === 'intro' ? { pane: 'intro' as const } : {}), resume: resumeAt }
  }
  const citeFromEntry = (sentenceIds: SentenceId[], trigger: HTMLButtonElement) => {
    // One button per run of citations, so this index finds the same button on the way back.
    const citationIndex = Array.from(left.current?.querySelectorAll('.citation') ?? []).indexOf(trigger)
    openLetter(citedLetterView(sentenceIds), here(citationIndex))
  }

  return (
    <div className="journal" data-pane={pane} data-layout={section.layout}>
      {/* The ribbons hang below the book. The nav's own box is the open space under the cover, so a
          click there (not on a ribbon) closes the journal like a backdrop click. */}
      <nav className="journal-ribbons" aria-label="Journal sections" data-overlay-backdrop="">
        {sections.map((item) => {
          const { found: count, unread: fresh, total } = progressOf(item.id)
          return (
            <button key={item.id} type="button" className="journal-ribbon" aria-current={item.id === section.id ? 'true' : undefined}
              onClick={() => navigate({ section: item.id })}>
              {/* Phones: an icon and a short word; the full name stays in the accessible name. */}
              <svg className="journal-ribbon-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6}
                strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                <path d={item.icon} />
              </svg>
              <span className="journal-ribbon-short" aria-hidden="true">{item.short}</span>
              <span className="journal-ribbon-label">{item.label}</span> <span className="journal-ribbon-count" aria-hidden="true">{count}/{total}</span>
              {fresh > 0 && <span className="unread-dot" aria-hidden="true" />}
              <span className="sr-only">, {count} of {total} found{fresh > 0 ? `, ${fresh} unread` : ''}</span>
            </button>
          )
        })}
      </nav>
      <div className="journal-spread" ref={spread}>
        <section className="journal-page journal-left" ref={left} aria-labelledby="overlay-title">
          {/* Phones only: the way back from a reading page to the contents, named for the section. */}
          <button type="button" className="journal-back" onClick={toContents}>
            ← {section.title}
          </button>
          {selected ? (
            <EntryBody key={selected.id} entry={selected} openLetter={citeFromEntry}
              openEntry={(entryId) => {
                // A mention can point into another section (a Money badge naming a Games one).
                const entry = getEntry(entryId)
                if (entry) show({ section: entry.section, entryId })
              }} />
          ) : (
            <div className="journal-intro">
              <h2 id="overlay-title" tabIndex={-1}>{section.title}</h2>
              <p className="journal-progress">{progress.found} of {progress.total} found</p>
              {section.intro.map((paragraph, index) => <Paragraph key={index} text={paragraph} openLetter={noCitation} inJournal />)}
            </div>
          )}
          {/* Keyed apart from the entry above: a shared key made React keep every old entry (#64). */}
          {SectionWidget && <SectionWidget key={`widget-${selected?.id ?? 'intro'}`} entry={selected} />}
        </section>
        <section className="journal-page journal-right" ref={right} aria-labelledby="journal-contents-title">
          <h2 id="journal-contents-title" className="journal-contents-title">
            {section.title !== contentsName && <span className="journal-contents-section">{section.title} · </span>}{contentsName}
          </h2>
          {/* Phones only: the section intro (and Money's converter) is its own page, always reachable. */}
          <button type="button" className="journal-to-intro" onClick={() => navigate({ section: section.id, ...pageView, pane: 'intro' })}>
            <span>{introName}</span>
            <span className="journal-to-intro-progress">{progress.found} of {progress.total} found</span>
            <span aria-hidden="true">→</span>
          </button>
          {isGrid ? (
            <>
              <ol ref={grid} className={`journal-grid journal-grid-${section.layout}`} start={page * SLOTS_PER_PAGE + 1}
                aria-label={pageCount > 1 ? `${contentsName}, page ${page + 1} of ${pageCount}` : contentsName}>
                {slots.map((entry) => {
                  const seen = firstSeen.get(entry.id)
                  const chapter = seen && <span className="journal-slot-chapter" aria-hidden="true">Ch. {seen.chapter}</span>
                  const current = entry.id === selected?.id
                  if (!found(entry.id) && !current) return (
                    // A silhouette until the reader passes the card where this badge or stamp first comes up.
                    <li key={entry.id} className="journal-slot journal-slot-blank">
                      <button type="button" data-entry={entry.id} onClick={() => open(entry.id)}>
                        <span className="sr-only">Not yet found{seen ? ` — chapter ${seen.chapter}` : ''}</span>
                        <SlotArt entry={entry} state="silhouette" />
                        {chapter}
                      </button>
                    </li>
                  )
                  return (
                    <li key={entry.id} className="journal-slot">
                      <button type="button" data-entry={entry.id} aria-current={current ? 'true' : undefined} onClick={() => open(entry.id)}
                        data-unread={unread.has(entry.id) || undefined}>
                        <SlotArt entry={entry} state={current ? 'selected' : 'collected'} />
                        <span className="journal-slot-label">{entry.title}</span>
                        {chapter}
                        {seen && <span className="sr-only">, chapter {seen.chapter}</span>}
                        {unread.has(entry.id) && <UnreadDot />}
                      </button>
                    </li>
                  )
                })}
              </ol>
              {pageCount > 1 && (
                <nav className="journal-pager" aria-label={`${section.label} pages`}>
                  <button type="button" aria-disabled={page === 0} onClick={() => turnTo(page - 1)}>
                    <span aria-hidden="true">‹</span><span className="sr-only">Previous page</span>
                  </button>
                  <span aria-live="polite">Page {page + 1} of {pageCount}</span>
                  <button type="button" aria-disabled={page === pageCount - 1} onClick={() => turnTo(page + 1)}>
                    <span aria-hidden="true">›</span><span className="sr-only">Next page</span>
                  </button>
                </nav>
              )}
            </>
          ) : (
          <ol className="journal-contents">
            {entries.map((entry) => {
              const seen = firstSeen.get(entry.id)
              if (!found(entry.id) && entry.id !== selected?.id) return (
                // A redacted line until the reader passes the card where this entry first comes up.
                <li key={entry.id} className="journal-contents-blank">
                  <button type="button" data-entry={entry.id} onClick={() => open(entry.id)}>
                    <span className="sr-only">Not yet found{seen ? ` — chapter ${seen.chapter}` : ''}</span>
                    <span className="journal-contents-entry" aria-hidden="true">
                      {entry.title.split(/\s+/).map((word, index) => (
                        <span key={index} className="journal-redacted" style={{ width: `${word.length * 0.5}em` }} />
                      ))}
                    </span>
                    {seen && <span className="journal-contents-chapter" aria-hidden="true">Ch. {seen.chapter}</span>}
                  </button>
                </li>
              )
              return (
                <li key={entry.id}>
                  <button type="button" data-entry={entry.id} aria-current={entry.id === selected?.id ? 'true' : undefined}
                    onClick={() => open(entry.id)} data-unread={unread.has(entry.id) || undefined}>
                    <span className="journal-contents-entry">{entry.title}{unread.has(entry.id) && <UnreadDot />}</span>
                    {seen && <span className="journal-contents-chapter">Ch. {seen.chapter}</span>}
                  </button>
                </li>
              )
            })}
          </ol>
          )}
        </section>
      </div>
      <SpoilerWarning open={warning !== undefined} onAccept={acceptSpoilers} onCancel={() => setWarning(undefined)} />
    </div>
  )
}
