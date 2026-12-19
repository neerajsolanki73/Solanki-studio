import { useMemo, useSyncExternalStore } from 'react'
import { seeds } from '@/data/seeds'

/*
 * A small database in this browser's localStorage. Collections start from data/seeds.js
 * and are written to storage after the first change. To move to a real backend, replace
 * the functions in `db` with API calls; components only use `db` and `useCollection`.
 */
const PREFIX = 'solanki.v1.'
const cache = new Map()
const listeners = new Set()
const emit = () => listeners.forEach((fn) => fn())

function read(name) {
  if (!cache.has(name)) {
    let stored = null
    try {
      stored = JSON.parse(localStorage.getItem(PREFIX + name))
    } catch {
      // Unreadable or blocked storage: start from the seed.
    }
    cache.set(name, Array.isArray(stored) ? stored : seeds[name]())
  }
  return cache.get(name)
}

/** Throws when the browser refuses to save, so no screen can claim success by mistake. */
function write(name, items) {
  try {
    localStorage.setItem(PREFIX + name, JSON.stringify(items))
  } catch {
    throw new Error('This browser could not save your changes. Check that storage is allowed and not full.')
  }
  cache.set(name, items)
  emit()
}

// Keep other open tabs in step.
window.addEventListener('storage', (e) => {
  if (e.key === null) cache.clear()
  else if (e.key.startsWith(PREFIX)) cache.delete(e.key.slice(PREFIX.length))
  else return
  emit()
})

export const newId = () => `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`
export const newReference = (prefix) => `${prefix}-${newId().slice(-8).toUpperCase()}`

export const db = {
  list: read,
  create(name, item) {
    const record = { id: newId(), createdAt: new Date().toISOString(), ...item }
    write(name, [record, ...read(name)])
    return record
  },
  update(name, id, changes) {
    write(name, read(name).map((item) => (item.id === id ? { ...item, ...changes } : item)))
  },
  remove(name, id) {
    write(name, read(name).filter((item) => item.id !== id))
  },
  reset() {
    Object.keys(seeds).forEach((name) => localStorage.removeItem(PREFIX + name))
    cache.clear()
    emit()
  },
}

const subscribe = (fn) => {
  listeners.add(fn)
  return () => listeners.delete(fn)
}

export const useCollection = (name) => useSyncExternalStore(subscribe, () => read(name))

/** What visitors may see: records an admin has not unpublished. */
export function usePublished(name) {
  const items = useCollection(name)
  return useMemo(() => items.filter((item) => item.published !== false), [items])
}
