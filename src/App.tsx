import { useState, useSyncExternalStore } from 'react'
import { chapters } from './chapters'
import { ChapterShell } from './story/ChapterShell'
import { CoverPage } from './story/CoverPage'
import { chapterHref, coverHref, isCoverHash, parseChapterHash } from './story/model'
import { launchHash, resumePlace } from './story/readerPlace'
import { ResumePrompt } from './story/ResumePrompt'

function subscribe(listener: () => void) {
  window.addEventListener('hashchange', listener)
  return () => window.removeEventListener('hashchange', listener)
}

function readHash() {
  return window.location.hash
}

export default function App() {
  const hash = useSyncExternalStore(subscribe, readHash)
  const [resumeDismissed, setResumeDismissed] = useState(false)
  // Offered on the page the site opened at; following any link there counts as declining it.
  const offer = resumePlace && !resumeDismissed && hash === launchHash
    ? <ResumePrompt place={resumePlace} chapters={chapters} onCover={isCoverHash(hash)} onDismiss={() => setResumeDismissed(true)} />
    : null
  return <>{offer}<Page hash={hash} /></>
}

function Page({ hash }: { hash: string }) {
  if (isCoverHash(hash)) return <CoverPage chapters={chapters} />

  const route = parseChapterHash(hash)
  const chapter = route && chapters.find(({ id }) => id === route.chapter)
  if (!chapter) return (
    <main className="missing-chapter">
      <h1>Chapter unavailable</h1>
      <p>Choose a chapter to continue the journey.</p>
      <ul>
        <li><a href={coverHref}>Cover page</a></li>
        {chapters.map((entry) => <li key={entry.id}><a href={chapterHref(entry.id)}>{entry.title}</a></li>)}
      </ul>
    </main>
  )
  return <ChapterShell key={chapter.id} chapter={chapter} chapters={chapters} target={route?.step} hash={hash} />
}
