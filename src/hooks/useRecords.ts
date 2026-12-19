import { useCallback, useState } from 'react'
import type { BaseRecord } from '../types/common.types'
import type { RecordService } from '../services/recordService'

export function useRecords<T extends BaseRecord>(service: RecordService<T>) {
  const [records, setRecords] = useState<T[]>(() => service.getAll())
  const refresh = useCallback(() => setRecords(service.getAll()), [service])
  const create = useCallback((record: Omit<T, 'id' | 'createdAt' | 'updatedAt'>) => {
    const created = service.create(record)
    setRecords((items) => [...items, created])
    return created
  }, [service])
  const update = useCallback((id: string, changes: Partial<T>) => {
    const updated = service.update(id, changes)
    setRecords((items) => items.map((item) => item.id === id ? updated : item))
    return updated
  }, [service])
  const remove = useCallback((id: string) => {
    service.remove(id)
    setRecords((items) => items.filter((item) => item.id !== id))
  }, [service])
  return { records, refresh, create, update, remove }
}
