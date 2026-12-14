import { useLayoutEffect, useRef } from 'react'
import { Paragraph } from '../story/Paragraph'
import type { SentenceId } from '../story/model'
import type { JournalView, LetterView } from '../story/overlay'
import { EntryBody } from './EntryBody'
import { journalIndex } from './index'
import { useCollected } from './progress'
import { getSection, sections } from './sections'

const { order, firstSeen } = journalIndex
const phone = () => typeof window !== 'undefined' && window.matchMedia('(width <= 640px)').matches
const noCitation = () => {}

/**
 * The reader's journal: an open booklet inside the shared overlay frame. Left page: the selected
 * entry, or the section intro. Right page: the section's contents in journey order. Below 640px
 * one page shows at a time and the ribbons become a tab row.
 */
export default function Journal({ view, navigate, openLetter }: {
  view: JournalView
  navigate: (view: JournalView) => void
  openLetter: (view: LetterView, returnTo: JournalView) => void
}) {
  const left = useRef<HTMLElement>(null)
  const right = useRef<HTMLElement>(null)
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
  const { resume } = view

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
    if (!phone()) return
    // One page at a time: follow the reader to the page they asked for.
    if (selected) left.current?.querySelector<HTMLElement>('#overlay-title')?.focus({ preventScroll: true })
    else right.current?.querySelector<HTMLElement>(`[data-entry="${previous}"]`)?.focus({ preventScroll: true })
  }, [selected, resume])

  const citeFromEntry = (sentenceId: SentenceId, trigger: HTMLButtonElement) => {
    const scrollTop = left.current?.scrollTop ?? 0
    const citationIndex = Array.from(left.current?.querySelectorAll('.citation') ?? []).indexOf(trigger)
    openLetter({ mode: 'citation', sentenceId }, { section: section.id, entryId: selected?.id, resume: { scrollTop, citationIndex } })
  }

  return (
    <div className="journal" data-pane={selected ? 'entry' : 'contents'}>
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
      <div className="journal-spread">
        <section className="journal-page journal-left" ref={left} aria-labelledby="overlay-title">
          {selected ? (
            <>
              <button type="button" className="journal-back" onClick={() => navigate({ section: section.id })}>← Contents</button>
              <EntryBody key={selected.id} entry={selected} openLetter={citeFromEntry} />
            </>
          ) : (
            <div className="journal-intro">
              <p className="kicker">Journal</p>
              <h2 id="overlay-title" tabIndex={-1}>{section.title}</h2>
              <p className="journal-progress">{progress.found} of {progress.total} found</p>
              {section.intro.map((paragraph, index) => <Paragraph key={index} text={paragraph} openLetter={noCitation} opensDialog={false} />)}
            </div>
          )}
        </section>
        <section className="journal-page journal-right" ref={right} aria-labelledby="journal-contents-title">
          <h2 id="journal-contents-title" className="journal-contents-title">Contents</h2>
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
                    onClick={() => navigate({ section: section.id, entryId: entry.id })}>
                    <span className="journal-contents-entry">{entry.title}</span>
                    {seen && <span className="journal-contents-chapter">Ch. {seen.chapter}</span>}
                  </button>
                </li>
              )
            })}
          </ol>
          <p className="journal-letter-link">
            <button type="button" onClick={() => openLetter({ mode: 'full', key: 'page-1' }, { section: section.id, entryId: selected?.id })}>
              Fritz’s letter →
            </button>
          </p>
        </section>
      </div>
    </div>
  )
}
