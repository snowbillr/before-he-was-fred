import { useSyncExternalStore } from 'react'
import { journalEntries } from './index'

/** Versioned so a future format can start fresh instead of misreading this one. */
export const PROGRESS_KEY = 'bhwf.journal.v1'

/**
 * Reads stored progress tolerantly: anything that isn't a JSON array of strings reads as nothing
 * collected, and ids the journal no longer has are dropped. Order is kept, repeats removed.
 */
export function parseProgress(raw: string | null | undefined, known: ReadonlySet<string>): string[] {
  if (!raw) return []
  let value: unknown
  try {
    value = JSON.parse(raw)
  } catch {
    return []
  }
  if (!Array.isArray(value)) return []
  return [...new Set(value.filter((id): id is string => typeof id === 'string' && known.has(id)))]
}

export function serializeProgress(ids: Iterable<string>): string {
  return JSON.stringify([...ids])
}

type StorageLike = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>

/**
 * Which collected entries the reader has opened. Kept beside the collected set rather than in it,
 * so the collected format is unchanged. When it has never been stored (a reader from before unread
 * markers existed), everything already collected counts as read.
 */
export const READ_KEY = 'bhwf.journal.read.v1'

/**
 * The collected and read sets, kept in `storage` when it works and in memory when it throws
 * (private browsing, blocked site data). Pure enough to test without a DOM: pass a fake storage.
 * An entry is unread from the moment it is collected until the journal shows it.
 */
export function createProgressStore(known: ReadonlySet<string>, storage: () => StorageLike | undefined) {
  const memory = new Map<string, string>()
  let collected: ReadonlySet<string> | undefined
  let read: ReadonlySet<string> | undefined
  let unread: ReadonlySet<string> | undefined
  const listeners = new Set<() => void>()
  const emit = () => listeners.forEach((listener) => listener())

  const load = (key: string): string | null => {
    try {
      const store = storage()
      if (store) return store.getItem(key)
    } catch { /* fall back to memory */ }
    return memory.get(key) ?? null
  }
  const save = (key: string, value: string | null) => {
    if (value === null) memory.delete(key)
    else memory.set(key, value)
    try {
      const store = storage()
      if (!store) return
      if (value === null) store.removeItem(key)
      else store.setItem(key, value)
    } catch { /* memory already holds it */ }
  }
  /** Reads both sets together, so the first-ever read set is taken before anything new is collected. */
  const ensure = () => {
    if (collected && read) return
    collected = new Set(parseProgress(load(PROGRESS_KEY), known))
    const storedRead = load(READ_KEY)
    if (storedRead === null) {
      // Nothing stored yet: what is already collected counts as read, and is stored as such.
      read = new Set(collected)
      save(READ_KEY, serializeProgress(read))
    } else {
      read = new Set(parseProgress(storedRead, known))
    }
    unread = undefined
  }
  const getCollected = () => {
    ensure()
    return collected!
  }
  /** Collected but not yet opened; the same set object until its contents change. */
  const getUnread = () => {
    ensure()
    return (unread ??= new Set([...collected!].filter((id) => !read!.has(id))))
  }

  return {
    getCollected,
    getUnread,
    subscribe(listener: () => void) {
      listeners.add(listener)
      return () => { listeners.delete(listener) }
    },
    /** Adds ids to the journal, unread. */
    collect(ids: Iterable<string> | undefined) {
      const current = getCollected()
      const fresh = [...new Set(ids ?? [])].filter((id) => known.has(id) && !current.has(id))
      if (!fresh.length) return
      collected = new Set([...current, ...fresh])
      unread = undefined
      save(PROGRESS_KEY, serializeProgress(collected))
      emit()
    },
    /** The reader has opened this entry. One opened before it's collected won't arrive unread. */
    markRead(id: string) {
      ensure()
      if (!known.has(id) || read!.has(id)) return
      read = new Set([...read!, id])
      save(READ_KEY, serializeProgress(read))
      if (!collected!.has(id)) return // what's unread hasn't changed
      unread = undefined
      emit()
    },
    /** Forgets everything collected. There's no control for it in the journal; tests start from it. */
    resetJournal() {
      collected = new Set()
      read = new Set()
      unread = undefined
      save(PROGRESS_KEY, null)
      save(READ_KEY, serializeProgress(read))
      emit()
    },
    /** Another tab changed the stored sets: re-read them. */
    reload() {
      collected = undefined
      read = undefined
      emit()
    },
  }
}

const browserStorage = () => (typeof window === 'undefined' ? undefined : window.localStorage)
const store = createProgressStore(new Set(journalEntries.map(({ id }) => id)), browserStorage)

if (typeof window !== 'undefined') {
  window.addEventListener('storage', (event) => {
    if (event.key === PROGRESS_KEY || event.key === READ_KEY || event.key === null) store.reload()
  })
}

export const { collect, markRead, resetJournal } = store

// There's no server rendering; the server snapshots only serve static renders in tests (in memory).

/** The ids the reader has collected, as a set that changes identity only when its contents do. */
export function useCollected() {
  return useSyncExternalStore(store.subscribe, store.getCollected, store.getCollected)
}

/** Collected entries the reader hasn't opened yet. */
export function useUnread() {
  return useSyncExternalStore(store.subscribe, store.getUnread, store.getUnread)
}
