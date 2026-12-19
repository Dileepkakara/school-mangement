import { CalendarOff, CheckCircle2, CircleDotDashed, Clock3, XCircle } from 'lucide-react'
import type { AttendanceRecord } from '../../types/common.types'

export type AttendanceStatus = AttendanceRecord['status']

const statusConfig = {
  Present: { icon: CheckCircle2, label: 'Present' },
  Late: { icon: Clock3, label: 'Late' },
  Absent: { icon: XCircle, label: 'Absent' },
  Leave: { icon: CalendarOff, label: 'Leave' },
  'Half Day': { icon: CircleDotDashed, label: 'Half Day' },
} satisfies Record<AttendanceStatus, { icon: typeof CheckCircle2; label: string }>

export function AttendanceStatusBadge({ status, compact = false }: {
  status: AttendanceStatus
  compact?: boolean
}) {
  const { icon: Icon, label } = statusConfig[status]
  return (
    <span className={`attendance-status-badge attendance-${status.toLowerCase().replace(' ', '-')}`}>
      <Icon size={compact ? 14 : 15} aria-hidden="true" />
      {!compact && <span>{label}</span>}
    </span>
  )
}
