import type { BaseRecord } from '../types/common.types'
import { localStorageAdapter } from './storage/localStorageAdapter'

export type RecordService<T extends BaseRecord> = {
  getAll: () => T[]
  create: (record: Omit<T, 'id' | 'createdAt' | 'updatedAt'>) => T
  update: (id: string, changes: Partial<T>) => T
  remove: (id: string) => void
}

export function ensureSeedData<T extends BaseRecord>(key: string, seed: T[]): T[] {
  const markerKey = `northstar.seeded.${key}`
  const alreadySeeded = localStorageAdapter.get<boolean>(markerKey, false)
  const existing = localStorageAdapter.get<T[]>(key, seed)
  const merged = [...existing]
  seed.forEach((record) => {
    if (!merged.some((item) => item.id === record.id)) merged.push(record)
  })
  if (!alreadySeeded || merged.length !== existing.length) {
    localStorageAdapter.set(key, merged)
  }
  if (!alreadySeeded) localStorageAdapter.set(markerKey, true)
  return merged
}

// createRecordService
// Provides a consistent API-ready persistence contract for module records.
export function createRecordService<T extends BaseRecord>(key: string, seed: T[] = []): RecordService<T> {
  const read = () => ensureSeedData(key, seed)
  const write = (records: T[]) => localStorageAdapter.set(key, records)
  return {
    getAll: read,
    create(record) {
      const now = new Date().toISOString()
      const created = { ...record, id: crypto.randomUUID(), createdAt: now, updatedAt: now } as T
      write([...read(), created])
      return created
    },
    update(id, changes) {
      const records = read()
      const index = records.findIndex((record) => record.id === id)
      if (index < 0) throw new Error(`Record "${id}" was not found.`)
      const updated = { ...records[index], ...changes, id, updatedAt: new Date().toISOString() } as T
      records[index] = updated
      write(records)
      return updated
    },
    remove(id) {
      write(read().filter((record) => record.id !== id))
    },
  }
}
