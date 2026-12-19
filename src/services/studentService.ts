import type { Student } from '../types/common.types'
import { localStorageAdapter } from './storage/localStorageAdapter'
import { ensureSeedData } from './recordService'
import { demoStudents } from './demoData'

const STUDENT_KEY = 'northstar.students'

function read(): Student[] {
  return ensureSeedData(STUDENT_KEY, demoStudents)
}

// StudentService
// Enforces admission-number uniqueness and supports safe archival deletion.
export const studentService = {
  getStudents: read,
  getStudentById(id: string) {
    return read().find((student) => student.id === id)
  },
  createStudent(record: Omit<Student, 'id' | 'createdAt' | 'updatedAt'>) {
    if (read().some((student) => student.admissionNumber.toLowerCase() === record.admissionNumber.toLowerCase())) {
      throw new Error('Admission number must be unique.')
    }
    const now = new Date().toISOString()
    const created = { ...record, id: crypto.randomUUID(), createdAt: now, updatedAt: now }
    localStorageAdapter.set(STUDENT_KEY, [...read(), created])
    return created
  },
  updateStudent(id: string, changes: Partial<Student>) {
    const students = read()
    const index = students.findIndex((student) => student.id === id)
    if (index < 0) throw new Error('Student was not found.')
    if (changes.admissionNumber && students.some((student) =>
      student.id !== id && student.admissionNumber.toLowerCase() === changes.admissionNumber?.toLowerCase()
    )) throw new Error('Admission number must be unique.')
    const updated = { ...students[index], ...changes, id, updatedAt: new Date().toISOString() }
    students[index] = updated
    localStorageAdapter.set(STUDENT_KEY, students)
    return updated
  },
  archiveStudent(id: string) {
    return this.updateStudent(id, { status: 'Archived', isArchived: true })
  },
}
