import { useLayoutEffect, useRef } from 'react'
import { chapters } from '../chapters'
import { Paragraph } from '../story/Paragraph'
import type { SentenceId } from '../story/model'
import type { JournalView, LetterView } from '../story/overlay'
import { EntryBody } from './EntryBody'
import { journalEntries } from './index'
import { journalOrder } from './order'
import { getSection, sections } from './sections'

const slotsBySection = new Map(sections.map((section) => [section.id, journalOrder(chapters, journalEntries, section.id)]))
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
  const slots = slotsBySection.get(section.id) ?? []
  const selected = slots.find(({ entry }) => entry.id === view.entryId)?.entry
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
        {sections.map((item) => (
          <button key={item.id} type="button" className="journal-ribbon" aria-current={item.id === section.id ? 'true' : undefined}
            onClick={() => navigate({ section: item.id })}>{item.label}</button>
        ))}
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
              {section.intro.map((paragraph, index) => <Paragraph key={index} text={paragraph} openLetter={noCitation} opensDialog={false} />)}
            </div>
          )}
        </section>
        <section className="journal-page journal-right" ref={right} aria-labelledby="journal-contents-title">
          <h2 id="journal-contents-title" className="journal-contents-title">Contents</h2>
          <ol className="journal-contents">
            {slots.map(({ entry, firstSeen }) => (
              <li key={entry.id}>
                <button type="button" data-entry={entry.id} aria-current={entry.id === selected?.id ? 'true' : undefined}
                  onClick={() => navigate({ section: section.id, entryId: entry.id })}>
                  <span className="journal-contents-entry">{entry.title}</span>
                  {firstSeen && <span className="journal-contents-chapter">Ch. {firstSeen.chapter}</span>}
                </button>
              </li>
            ))}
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
