import type { SchoolProfile, StaffMember } from '../types/common.types'
import { createRecordService } from './recordService'
import { localStorageAdapter } from './storage/localStorageAdapter'
import { demoStaff } from './demoData'

export const staffService = createRecordService<StaffMember>('northstar.staff', demoStaff)

const profileFallback: SchoolProfile = {
  schoolName: 'School',
  address: '21 Knowledge Avenue, Pune',
  phone: '020-555-0100',
  email: 'office@school.edu',
  affiliation: 'CBSE · Affiliation 123456',
}

export const schoolProfileService = {
  getProfile: () => {
    const profile = localStorageAdapter.get<SchoolProfile>('northstar.profile', profileFallback)
    const sanitized = {
      ...profile,
      schoolName: profile.schoolName.toLowerCase().includes('northstar') ? 'School' : profile.schoolName,
      email: profile.email.toLowerCase().includes('northstar') ? 'office@school.edu' : profile.email,
    }
    if (sanitized.schoolName !== profile.schoolName || sanitized.email !== profile.email) {
      localStorageAdapter.set('northstar.profile', sanitized)
    }
    return sanitized
  },
  saveProfile: (profile: SchoolProfile) => localStorageAdapter.set('northstar.profile', profile),
}
