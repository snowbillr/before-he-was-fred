import { useLayoutEffect, useRef } from 'react'
import { Paragraph } from '../story/Paragraph'
import type { SentenceId } from '../story/model'
import type { JournalView, LetterView } from '../story/overlay'
import { Badge } from './Badge'
import type { BadgeState } from './Badge'
import { EntryBody } from './EntryBody'
import { journalEntries, journalIndex } from './index'
import { useCollected } from './progress'
import type { JournalEntry } from './model'
import { getSection, sections, SLOTS_PER_PAGE } from './sections'
import { Stamp } from './Stamp'

const { order, firstSeen } = journalIndex
const phone = () => typeof window !== 'undefined' && window.matchMedia('(width <= 640px)').matches
const noCitation = () => {}

/** A grid slot's picture: the entry's stamp or badge, in the given state. */
function SlotArt({ entry, state }: { entry: JournalEntry; state: BadgeState }) {
  if (entry.stamp) return <Stamp art={entry.stamp} state={state} decorative />
  return entry.icon ? <Badge icon={entry.icon} state={state} /> : null
}

/**
 * The reader's journal: an open booklet inside the shared overlay frame. Left page: the selected
 * entry, or the section intro. Right page: the section's contents in journey order, as a list
 * (Field Notes), a grid of badges or, styled as passport pages, a grid of stamps; at most 20 a
 * page. Below 640px one page shows at a time and the ribbons become a tab row.
 */
export default function Journal({ view, navigate, openLetter }: {
  view: JournalView
  navigate: (view: JournalView) => void
  openLetter: (view: LetterView, returnTo: JournalView) => void
}) {
  const left = useRef<HTMLElement>(null)
  const right = useRef<HTMLElement>(null)
  const spread = useRef<HTMLDivElement>(null)
  const shownEntry = useRef<string | undefined>(undefined)
  const mounted = useRef(false)
  const section = getSection(view.section)
  const entries = order.get(section.id) ?? []
  const selected = entries.find((entry) => entry.id === view.entryId)
  const collected = useCollected()
  const found = (id: string) => collected.has(id)
  const progressOf = (id: typeof section.id) => {
    const list = order.get(id) ?? []
    return { found: list.filter((entry) => found(entry.id)).length, total: list.length }
  }
  const progress = progressOf(section.id)
  const SectionWidget = section.widget
  const { resume } = view
  const grid = section.layout !== 'contents'
  const pageCount = grid ? Math.max(1, Math.ceil(entries.length / SLOTS_PER_PAGE)) : 1
  const selectedPage = selected ? Math.floor(entries.indexOf(selected) / SLOTS_PER_PAGE) : 0
  const page = Math.min(Math.max(view.page ?? selectedPage, 0), pageCount - 1)
  const slots = grid ? entries.slice(page * SLOTS_PER_PAGE, (page + 1) * SLOTS_PER_PAGE) : entries
  const open = (entryId: string) => navigate({ section: section.id, entryId, ...(grid ? { page } : {}) })
  const turnTo = (next: number) => {
    if (next < 0 || next >= pageCount) return
    navigate({ section: section.id, entryId: selected?.id, page: next })
  }

  useLayoutEffect(() => {
    const previous = shownEntry.current
    const firstRender = !mounted.current
    mounted.current = true
    shownEntry.current = selected?.id
    if (firstRender) {
      if (resume && left.current) {
        // Back from the letter: the same entry, scrolled where it was, focus on the citation used.
        left.current.scrollTop = resume.scrollTop
        left.current.querySelectorAll<HTMLButtonElement>('.citation')[resume.citationIndex]?.focus({ preventScroll: true })
      }
      right.current?.querySelector('[aria-current="true"]')?.scrollIntoView({ block: 'nearest' })
      return
    }
    if (previous === selected?.id) return
    if (left.current) left.current.scrollTop = 0
    // Phones scroll the whole spread rather than each page.
    if (spread.current) spread.current.scrollTop = 0
    if (!phone()) return
    // One page at a time: follow the reader to the page they asked for.
    if (selected) left.current?.querySelector<HTMLElement>('#overlay-title')?.focus({ preventScroll: true })
    else right.current?.querySelector<HTMLElement>(`[data-entry="${previous}"]`)?.focus({ preventScroll: true })
  }, [selected, resume])

  const citeFromEntry = (sentenceId: SentenceId, trigger: HTMLButtonElement) => {
    const scrollTop = left.current?.scrollTop ?? 0
    const citationIndex = Array.from(left.current?.querySelectorAll('.citation') ?? []).indexOf(trigger)
    openLetter({ mode: 'citation', sentenceId }, { section: section.id, entryId: selected?.id, page: grid ? page : undefined, resume: { scrollTop, citationIndex } })
  }

  return (
    <div className="journal" data-pane={selected ? 'entry' : 'contents'} data-layout={section.layout}>
      <nav className="journal-ribbons" aria-label="Journal sections">
        {sections.map((item) => {
          const { found: count, total } = progressOf(item.id)
          return (
            <button key={item.id} type="button" className="journal-ribbon" aria-current={item.id === section.id ? 'true' : undefined}
              onClick={() => navigate({ section: item.id })}>
              {item.label} <span className="journal-ribbon-count" aria-hidden="true">{count}/{total}</span>
              <span className="sr-only">, {count} of {total} found</span>
            </button>
          )
        })}
      </nav>
      <div className="journal-spread" ref={spread}>
        <section className="journal-page journal-left" ref={left} aria-labelledby="overlay-title">
          {selected ? (
            <>
              <button type="button" className="journal-back" onClick={() => navigate({ section: section.id, ...(grid ? { page } : {}) })}>
                ← {grid ? section.label : 'Contents'}
              </button>
              <EntryBody key={selected.id} entry={selected} openLetter={citeFromEntry}
                openMention={(entryId) => {
                  // A mention can point into another section (a Money badge naming a Kit one).
                  const entry = journalEntries.find(({ id }) => id === entryId)
                  if (entry) navigate({ section: entry.section, entryId })
                }} />
            </>
          ) : (
            <div className="journal-intro">
              <p className="kicker">Journal</p>
              <h2 id="overlay-title" tabIndex={-1}>{section.title}</h2>
              <p className="journal-progress">{progress.found} of {progress.total} found</p>
              {section.intro.map((paragraph, index) => <Paragraph key={index} text={paragraph} openLetter={noCitation} opensDialog={false} />)}
            </div>
          )}
          {SectionWidget && <SectionWidget key={selected?.id ?? 'intro'} entry={selected} />}
        </section>
        <section className="journal-page journal-right" ref={right} aria-labelledby="journal-contents-title">
          <h2 id="journal-contents-title" className="journal-contents-title">{section.layout === 'stamps' ? 'Stamps' : grid ? 'Badges' : 'Contents'}</h2>
          {grid ? (
            <>
              <ol className={`journal-grid journal-grid-${section.layout}`} start={page * SLOTS_PER_PAGE + 1}>
                {slots.map((entry) => {
                  const seen = firstSeen.get(entry.id)
                  const chapter = seen && <span className="journal-slot-chapter" aria-hidden="true">Ch. {seen.chapter}</span>
                  if (!found(entry.id) || !(entry.icon || entry.stamp)) return (
                    // A silhouette until the reader passes the card where this badge or stamp first comes up.
                    <li key={entry.id} className="journal-slot journal-slot-blank">
                      <span className="sr-only">Not yet found{seen ? ` — chapter ${seen.chapter}` : ''}</span>
                      <SlotArt entry={entry} state="silhouette" />
                      {chapter}
                    </li>
                  )
                  const current = entry.id === selected?.id
                  return (
                    <li key={entry.id} className="journal-slot">
                      <button type="button" data-entry={entry.id} aria-current={current ? 'true' : undefined} onClick={() => open(entry.id)}>
                        <SlotArt entry={entry} state={current ? 'selected' : 'collected'} />
                        <span className="journal-slot-label">{entry.title}</span>
                        {chapter}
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
                  <span>Page {page + 1} of {pageCount}</span>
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
              if (!found(entry.id)) return (
                // A blank line until the reader passes the card where this entry first comes up.
                <li key={entry.id} className="journal-contents-blank">
                  <span className="sr-only">Not yet found{seen ? ` — chapter ${seen.chapter}` : ''}</span>
                  <span className="journal-contents-entry" aria-hidden="true" />
                  {seen && <span className="journal-contents-chapter" aria-hidden="true">Ch. {seen.chapter}</span>}
                </li>
              )
              return (
                <li key={entry.id}>
                  <button type="button" data-entry={entry.id} aria-current={entry.id === selected?.id ? 'true' : undefined}
                    onClick={() => open(entry.id)}>
                    <span className="journal-contents-entry">{entry.title}</span>
                    {seen && <span className="journal-contents-chapter">Ch. {seen.chapter}</span>}
                  </button>
                </li>
              )
            })}
          </ol>
          )}
          <p className="journal-letter-link">
            <button type="button" onClick={() => openLetter({ mode: 'full', key: 'page-1' }, { section: section.id, entryId: selected?.id, page: grid ? page : undefined })}>
              Fritz’s letter →
            </button>
          </p>
        </section>
      </div>
    </div>
  )
}
