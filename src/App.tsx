import { useSyncExternalStore } from 'react'
import { chapters } from './chapters'
import { ChapterShell } from './story/ChapterShell'
import { chapterHref, parseChapterHash } from './story/model'

function subscribe(listener: () => void) {
  window.addEventListener('hashchange', listener)
  return () => window.removeEventListener('hashchange', listener)
}

function readHash() {
  return window.location.hash
}

export default function App() {
  const hash = useSyncExternalStore(subscribe, readHash)
  const route = parseChapterHash(hash)
  const chapter = route ? chapters.find(({ id }) => id === route.chapter) : chapters[0]
  if (!chapter || (hash && !route)) return (
    <main className="missing-chapter">
      <h1>Chapter unavailable</h1>
      <p>Choose a chapter to continue the journey.</p>
      <ul>{chapters.map((entry) => <li key={entry.id}><a href={chapterHref(entry.id)}>{entry.title}</a></li>)}</ul>
    </main>
  )
  return <ChapterShell key={chapter.id} chapter={chapter} chapters={chapters} target={route?.step} hash={hash} />
}
