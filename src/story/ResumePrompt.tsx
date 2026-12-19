import { chapterHref } from './model'
import type { Chapter } from './model'
import type { Place } from './place'

/**
 * A welcome-back offer to return to the card the reader was on last visit. It's not modal: the
 * reader can carry on wherever they landed, and moving away dismisses it.
 */
export function ResumePrompt({ place, chapters, onCover, onDismiss }: {
  place: Place
  chapters: Chapter[]
  onCover: boolean
  onDismiss: () => void
}) {
  const chapter = chapters.find(({ id }) => id === place.chapter)
  if (!chapter) return null
  const step = place.step ? chapter.steps.find(({ id }) => id === place.step) : undefined

  const resume = () => {
    window.location.hash = chapterHref(chapter.id, step?.id)
    // The button leaves with the prompt, so keyboard focus goes to the card it returned to.
    // From the cover the chapter renders a frame or two later, so wait for the card.
    if (!step) return
    let frames = 10
    const focusCard = () => {
      const card = document.getElementById(step.id)?.querySelector<HTMLElement>('.story-card')
      if (card) card.focus({ preventScroll: true })
      else if (--frames > 0) requestAnimationFrame(focusCard)
    }
    requestAnimationFrame(focusCard)
  }

  return (
    <aside className={onCover ? 'resume-prompt on-cover' : 'resume-prompt'} aria-labelledby="resume-title">
      <p className="resume-kicker" id="resume-title">Welcome back</p>
      <p className="resume-place">
        You were reading Chapter {chapter.id}, <cite>{chapter.title}</cite>
        {step && <>: <span className="resume-step">{step.title}</span></>}.
      </p>
      <div className="resume-actions">
        <button type="button" className="resume-go" onClick={resume}>Pick up where you left off <span aria-hidden="true">→</span></button>
        <button type="button" className="resume-dismiss" onClick={onDismiss}>Not now</button>
      </div>
    </aside>
  )
}
