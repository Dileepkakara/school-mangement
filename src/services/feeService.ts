import type { FeePayment } from '../types/common.types'
import { createRecordService } from './recordService'
import { demoPayments } from './demoData'

export const feeService = createRecordService<FeePayment>('northstar.payments', demoPayments)
