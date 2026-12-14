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

/** Entries collected since the notice last closed; `seq` changes with every new batch. */
export type RecentlyCollected = { ids: string[]; seq: number } | null

type StorageLike = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>

/**
 * The collected set, kept in `storage` when it works and in memory when it throws (private
 * browsing, blocked site data). Pure enough to test without a DOM: pass a fake storage.
 */
export function createProgressStore(known: ReadonlySet<string>, storage: () => StorageLike | undefined) {
  let memory: string | null = null
  let collected: ReadonlySet<string> | undefined
  let recent: RecentlyCollected = null
  let seq = 0
  const listeners = new Set<() => void>()
  const emit = () => listeners.forEach((listener) => listener())

  const read = (): string | null => {
    try {
      const store = storage()
      if (store) return store.getItem(PROGRESS_KEY)
    } catch { /* fall back to memory */ }
    return memory
  }
  const write = (ids: ReadonlySet<string>) => {
    const value = ids.size ? serializeProgress(ids) : null
    memory = value
    try {
      const store = storage()
      if (!store) return
      if (value === null) store.removeItem(PROGRESS_KEY)
      else store.setItem(PROGRESS_KEY, value)
    } catch { /* memory already holds it */ }
  }
  const getCollected = () => (collected ??= new Set(parseProgress(read(), known)))

  return {
    getCollected,
    getRecent: () => recent,
    subscribe(listener: () => void) {
      listeners.add(listener)
      return () => { listeners.delete(listener) }
    },
    /** Adds ids to the journal. Announced batches show in the notice; opening a note directly is quiet. */
    collect(ids: Iterable<string> | undefined, { announce = true } = {}) {
      const current = getCollected()
      const fresh = [...new Set(ids ?? [])].filter((id) => known.has(id) && !current.has(id))
      if (!fresh.length) return
      collected = new Set([...current, ...fresh])
      write(collected)
      if (announce) recent = { ids: [...(recent?.ids ?? []), ...fresh], seq: ++seq }
      emit()
    },
    dismissRecent() {
      if (!recent) return
      recent = null
      emit()
    },
    resetJournal() {
      collected = new Set()
      recent = null
      write(collected)
      emit()
    },
    /** Another tab changed the stored set: re-read it, without announcing anything. */
    reload() {
      collected = undefined
      emit()
    },
  }
}

const browserStorage = () => (typeof window === 'undefined' ? undefined : window.localStorage)
const store = createProgressStore(new Set(journalEntries.map(({ id }) => id)), browserStorage)

if (typeof window !== 'undefined') {
  window.addEventListener('storage', (event) => {
    if (event.key === PROGRESS_KEY || event.key === null) store.reload()
  })
}

export const { collect, dismissRecent, resetJournal } = store

// There's no server rendering; the server snapshots only serve static renders in tests (in memory).

/** The ids the reader has collected, as a set that changes identity only when its contents do. */
export function useCollected() {
  return useSyncExternalStore(store.subscribe, store.getCollected, store.getCollected)
}

/** The batch the "Added to your journal" notice shows, or null when there's nothing new. */
export function useRecentlyCollected() {
  return useSyncExternalStore(store.subscribe, store.getRecent, store.getRecent)
}
