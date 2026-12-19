import { useEffect, useMemo, useState } from 'react'
import { CheckCheck, Save } from 'lucide-react'
import { PageHeader } from '../../components/layout/PageHeader'
import { Button } from '../../components/common/Button'
import { DataTable } from '../../components/common/DataTable'
import { AttendanceStatusBadge, type AttendanceStatus } from '../../components/common/AttendanceStatusBadge'
import { useToast } from '../../components/common/Toast'
import { useStudents } from '../../hooks/useStudents'
import { useRecords } from '../../hooks/useRecords'
import { attendanceService } from '../../services/attendanceService'

export function AttendancePage() {
  const { students } = useStudents()
  const { records, create, update } = useRecords(attendanceService)
  const { showToast } = useToast()
  const classNames = [...new Set(students.map((student) => student.className))]
  const [className, setClassName] = useState(classNames[0] ?? '')
  const [section, setSection] = useState('A')
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10))
  const [statuses, setStatuses] = useState<Record<string, AttendanceStatus>>({})
  const selectedStudents = useMemo(() => students.filter((student) => student.className === className && student.section === section && !student.isArchived), [students, className, section])

  useEffect(() => {
    const next: Record<string, AttendanceStatus> = {}
    selectedStudents.forEach((student) => {
      const existing = records.find((record) => record.studentId === student.id && record.date === date)
      next[student.id] = existing?.status ?? 'Present'
    })
    setStatuses(next)
  }, [selectedStudents, records, date])

  const save = () => {
    selectedStudents.forEach((student) => {
      const status = statuses[student.id] ?? 'Present'
      const existing = records.find((record) => record.studentId === student.id && record.date === date)
      const values = { studentId: student.id, studentName: student.fullName, className, section, date, status }
      if (existing) update(existing.id, values)
      else create(values)
    })
    showToast(`Attendance saved for ${selectedStudents.length} students.`)
  }

  const summary = useMemo(() => {
    const values = Object.values(statuses)
    return {
      present: values.filter((status) => status === 'Present').length,
      absent: values.filter((status) => status === 'Absent').length,
      late: values.filter((status) => status === 'Late').length,
      leave: values.filter((status) => status === 'Leave').length,
      halfDay: values.filter((status) => status === 'Half Day').length,
    }
  }, [statuses])

  return (
    <>
      <PageHeader title="Attendance" description="Mark, edit and review daily attendance with duplicate-safe records." actions={<Button onClick={save}><Save size={16} />Save attendance</Button>} />
      <section className="attendance-controls card" style={{ padding: 16 }}>
        <label className="field"><span className="field-label">Class</span><select className="field-control" value={className} onChange={(event) => setClassName(event.target.value)}>{classNames.map((item) => <option key={item}>{item}</option>)}</select></label>
        <label className="field"><span className="field-label">Section</span><select className="field-control" value={section} onChange={(event) => setSection(event.target.value)}><option>A</option><option>B</option><option>C</option></select></label>
        <label className="field"><span className="field-label">Date</span><input className="field-control" type="date" value={date} onChange={(event) => setDate(event.target.value)} /></label>
        <Button variant="secondary" onClick={() => setStatuses(Object.fromEntries(selectedStudents.map((student) => [student.id, 'Present'])))}><CheckCheck size={16} />Mark all present</Button>
      </section>
      <section className="attendance-summary-grid" aria-label="Attendance summary">
        {[
          ['Present', summary.present, 'attendance-present'],
          ['Absent', summary.absent, 'attendance-absent'],
          ['Late', summary.late, 'attendance-late'],
          ['Leave', summary.leave, 'attendance-leave'],
          ['Half Day', summary.halfDay, 'attendance-half-day'],
        ].map(([label, value, className]) => (
          <article className={`attendance-summary-card ${className}`} key={String(label)}>
            <AttendanceStatusBadge status={label as AttendanceStatus} />
            <strong>{value}</strong>
            <span>{label} students</span>
          </article>
        ))}
      </section>
      <section className="attendance-grid">
        <article className="card table-card">
          <div className="card-header"><div><h2>Student attendance</h2><p>{selectedStudents.length} students in the selected class</p></div></div>
          <div className="card-body">
            <DataTable
              rows={selectedStudents}
              keyField="id"
              emptyMessage="No students are enrolled in this class and section."
              columns={[
                { key: 'name', header: 'Student', render: (student) => <div><strong>{student.fullName}</strong><small>{student.admissionNumber}</small></div> },
                { key: 'roll', header: 'Roll', render: (student) => student.rollNumber },
                { key: 'status', header: 'Attendance', render: (student) => (
                  <div className="attendance-status">
                    {(['Present','Absent','Late','Leave','Half Day'] as AttendanceStatus[]).map((status) => (
                      <button
                        key={status}
                        className={`attendance-option attendance-${status.toLowerCase().replace(' ', '-')} ${statuses[student.id] === status ? 'selected' : ''}`}
                        onClick={() => setStatuses((values) => ({ ...values, [student.id]: status }))}
                        aria-label={`Mark ${student.fullName} ${status}`}
                        title={status}
                      >
                        <AttendanceStatusBadge status={status} compact />
                      </button>
                    ))}
                  </div>
                ) },
                { key: 'current', header: 'Current', render: (student) => <AttendanceStatusBadge status={statuses[student.id] ?? 'Present'} /> },
              ]}
            />
          </div>
        </article>
        <aside className="card summary-card">
          <h3>Attendance summary</h3>
          <div className="summary-line"><span>Present</span><strong>{summary.present}</strong></div>
          <div className="summary-line"><span>Absent</span><strong>{summary.absent}</strong></div>
          <div className="summary-line"><span>Late</span><strong>{summary.late}</strong></div>
          <div className="summary-line"><span>Leave</span><strong>{summary.leave}</strong></div>
          <div className="summary-line"><span>Half Day</span><strong>{summary.halfDay}</strong></div>
          <div className="summary-line"><span>Total</span><strong>{selectedStudents.length}</strong></div>
        </aside>
      </section>
    </>
  )
}
