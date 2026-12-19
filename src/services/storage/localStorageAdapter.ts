import type { StorageAdapter } from './storageAdapter'

// LocalStorageAdapter
// Isolates browser persistence so components never access LocalStorage directly.
export const localStorageAdapter: StorageAdapter = {
  get<T>(key: string, fallback: T): T {
    const raw = window.localStorage.getItem(key)
    if (!raw) return fallback
    try {
      return JSON.parse(raw) as T
    } catch {
      throw new Error(`Stored data for "${key}" is invalid and could not be parsed.`)
    }
  },
  set<T>(key: string, value: T): void {
    window.localStorage.setItem(key, JSON.stringify(value))
  },
  remove(key: string): void {
    window.localStorage.removeItem(key)
  },
}
