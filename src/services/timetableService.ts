import type { TimetablePeriod } from '../types/common.types'
import { createRecordService } from './recordService'
import { demoTimetable } from './demoData'

export const timetableService = createRecordService<TimetablePeriod>('northstar.timetable', demoTimetable)
