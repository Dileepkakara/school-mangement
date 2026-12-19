import { useCallback, useState } from 'react'
import { studentService } from '../services/studentService'
import type { Student } from '../types/common.types'

export function useStudents() {
  const [students, setStudents] = useState<Student[]>(() => studentService.getStudents())
  const refresh = useCallback(() => setStudents(studentService.getStudents()), [])
  const create = useCallback((record: Omit<Student, 'id' | 'createdAt' | 'updatedAt'>) => {
    const created = studentService.createStudent(record)
    setStudents((items) => [...items, created])
    return created
  }, [])
  const update = useCallback((id: string, changes: Partial<Student>) => {
    const updated = studentService.updateStudent(id, changes)
    setStudents((items) => items.map((item) => item.id === id ? updated : item))
    return updated
  }, [])
  const archive = useCallback((id: string) => {
    const updated = studentService.archiveStudent(id)
    setStudents((items) => items.map((item) => item.id === id ? updated : item))
  }, [])
  return { students, refresh, create, update, archive }
}
