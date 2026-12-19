import type { AttendanceRecord } from '../types/common.types'
import { createRecordService } from './recordService'
import { demoAttendance } from './demoData'

export const attendanceService = createRecordService<AttendanceRecord>('northstar.attendance', demoAttendance)
