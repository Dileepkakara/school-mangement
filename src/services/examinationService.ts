import type { Exam, ExamMark } from '../types/common.types'
import { createRecordService } from './recordService'
import { demoExams, demoMarks } from './demoData'

export const examService = createRecordService<Exam>('northstar.exams', demoExams)
export const markService = createRecordService<ExamMark>('northstar.marks', demoMarks)
