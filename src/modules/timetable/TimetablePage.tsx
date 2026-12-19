import { useMemo, useState } from 'react'
import { Pencil, Plus, Trash2 } from 'lucide-react'
import { PageHeader } from '../../components/layout/PageHeader'
import { Button } from '../../components/common/Button'
import { Modal } from '../../components/common/Modal'
import { ConfirmDialog } from '../../components/common/ConfirmDialog'
import { useToast } from '../../components/common/Toast'
import { useRecords } from '../../hooks/useRecords'
import { timetableService } from '../../services/timetableService'
import type { TimetablePeriod } from '../../types/common.types'

const days = ['Monday','Tuesday','Wednesday','Thursday','Friday']
const periodTimes: Record<number, [string, string]> = {
  1: ['08:00', '08:45'],
  2: ['08:45', '09:30'],
  3: ['09:30', '10:15'],
  4: ['11:15', '12:00'],
  5: ['12:00', '12:45'],
}
const subjectColors: Record<string, string> = {
  Mathematics: 'subject-mathematics',
  Science: 'subject-science',
  English: 'subject-english',
  Telugu: 'subject-telugu',
  'Social Studies': 'subject-social-studies',
  'Computer Science': 'subject-computer-science',
  'Physical Education': 'subject-physical-education',
}

function TimetableCell({ item, onEdit, onDelete }: {
  item?: TimetablePeriod
  onEdit: (item: TimetablePeriod) => void
  onDelete: (item: TimetablePeriod) => void
}) {
  if (!item) return <div className="timetable-period timetable-free"><strong>Free period</strong><span>Available</span></div>
  return (
    <div className={`timetable-period ${subjectColors[item.subject] ?? 'subject-default'}`}>
      <strong>{item.subject}</strong>
      <span>{item.teacher}</span>
      <small>{item.startTime}–{item.endTime}{item.roomNumber ? ` · Room ${item.roomNumber}` : ''}</small>
      <div className="row-actions">
        <button className="row-action" onClick={() => onEdit(item)} aria-label={`Edit ${item.subject}`}><Pencil size={13} /></button>
        <button className="row-action danger" onClick={() => onDelete(item)} aria-label={`Delete ${item.subject}`}><Trash2 size={13} /></button>
      </div>
    </div>
  )
}

export function TimetablePage() {
  const { records, create, update, remove } = useRecords(timetableService)
  const { showToast } = useToast()
  const [className, setClassName] = useState('Grade 6')
  const [section, setSection] = useState('A')
  const [viewMode, setViewMode] = useState<'Class' | 'Teacher'>('Class')
  const [teacher, setTeacher] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<TimetablePeriod | undefined>()
  const [deleteTarget, setDeleteTarget] = useState<TimetablePeriod | undefined>()
  const [form, setForm] = useState({ day: 'Monday', period: 1, subject: '', teacher: '', startTime: '08:00', endTime: '08:45', roomNumber: '' })
  const teachers = useMemo(() => [...new Set(records.map((record) => record.teacher))], [records])
  const activeTeacher = teacher || teachers[0] || ''
  const visible = useMemo(() => records.filter((record) =>
    viewMode === 'Class'
      ? record.className === className && record.section === section
      : record.teacher === activeTeacher
  ), [records, className, section, viewMode, activeTeacher])

  const openCreate = () => {
    setEditing(undefined)
    setForm({ day: 'Monday', period: 1, subject: '', teacher: '', startTime: '08:00', endTime: '08:45', roomNumber: '' })
    setModalOpen(true)
  }
  const openEdit = (record: TimetablePeriod) => {
    setEditing(record)
    setForm({ day: record.day, period: record.period, subject: record.subject, teacher: record.teacher, startTime: record.startTime, endTime: record.endTime, roomNumber: record.roomNumber ?? '' })
    setModalOpen(true)
  }
  const save = () => {
    if (!form.subject.trim() || !form.teacher.trim()) return showToast('Subject and teacher are required.', 'error')
    const conflict = records.find((record) =>
      record.id !== editing?.id && record.day === form.day && record.teacher.toLowerCase() === form.teacher.toLowerCase()
      && record.startTime < form.endTime && record.endTime > form.startTime
    )
    if (conflict) return showToast(`Teacher conflict with ${conflict.className} ${conflict.section}.`, 'error')
    const values = { ...form, className, section }
    if (editing) update(editing.id, values)
    else create(values)
    setModalOpen(false)
    showToast(editing ? 'Period updated.' : 'Period added.')
  }

  return (
    <>
      <PageHeader title="Weekly timetable" description="Create class schedules and prevent teacher scheduling conflicts." actions={<Button onClick={openCreate}><Plus size={16} />Add period</Button>} />
      <section className="attendance-controls card" style={{ padding: 16 }}>
        <label className="field"><span className="field-label">View</span><select className="field-control" value={viewMode} onChange={(event) => setViewMode(event.target.value as 'Class' | 'Teacher')}><option>Class</option><option>Teacher</option></select></label>
        {viewMode === 'Class' ? (
          <>
            <label className="field"><span className="field-label">Class</span><select className="field-control" value={className} onChange={(event) => setClassName(event.target.value)}>{['Grade 6','Grade 7','Grade 8','Grade 9','Grade 10'].map((item) => <option key={item}>{item}</option>)}</select></label>
            <label className="field"><span className="field-label">Section</span><select className="field-control" value={section} onChange={(event) => setSection(event.target.value)}><option>A</option><option>B</option><option>C</option></select></label>
          </>
        ) : (
          <label className="field"><span className="field-label">Teacher</span><select className="field-control" value={activeTeacher} onChange={(event) => setTeacher(event.target.value)}>{teachers.map((item) => <option key={item}>{item}</option>)}</select></label>
        )}
      </section>
      <section className="card timetable-card">
        <div className="timetable-legend" aria-label="Timetable color legend">
          {Object.entries(subjectColors).map(([subject, className]) => <span className={className} key={subject}>{subject}</span>)}
          <span className="timetable-free">Free period</span>
          <span className="timetable-break">Break</span>
          <span className="timetable-cancelled">Cancelled</span>
        </div>
        <div className="timetable-table" role="table" aria-label="Weekly timetable">
          <div className="timetable-row timetable-head" role="row">
            <div role="columnheader">Day</div>
            {[1,2,3].map((period) => <div role="columnheader" key={period}>Period {period}<small>{periodTimes[period][0]}–{periodTimes[period][1]}</small></div>)}
            <div role="columnheader">Break<small>10:15–11:15</small></div>
            {[4,5].map((period) => <div role="columnheader" key={period}>Period {period}<small>{periodTimes[period][0]}–{periodTimes[period][1]}</small></div>)}
          </div>
          {days.map((day) => (
            <div className="timetable-row" role="row" key={day}>
              <div className="timetable-day" role="rowheader">{day}</div>
              {[1,2,3].map((period) => {
                const item = visible.find((record) => record.day === day && record.period === period)
                return <TimetableCell key={period} item={item} onEdit={openEdit} onDelete={setDeleteTarget} />
              })}
              <div className="timetable-period timetable-break" role="cell"><strong>Break</strong><span>10:15–11:15</span></div>
              {[4,5].map((period) => {
                const item = visible.find((record) => record.day === day && record.period === period)
                return <TimetableCell key={period} item={item} onEdit={openEdit} onDelete={setDeleteTarget} />
              })}
            </div>
          ))}
        </div>
        <div className="timetable-mobile">
          {days.map((day) => (
            <article className="timetable-day-card" key={day}>
              <h3>{day}</h3>
              {[1,2,3].map((period) => {
                const item = visible.find((record) => record.day === day && record.period === period)
                return <div className="timetable-mobile-period" key={period}><span>Period {period}</span><TimetableCell item={item} onEdit={openEdit} onDelete={setDeleteTarget} /></div>
              })}
              <div className="timetable-mobile-period"><span>Break</span><div className="timetable-period timetable-break"><strong>Break</strong><span>10:15–11:15</span></div></div>
              {[4,5].map((period) => {
                const item = visible.find((record) => record.day === day && record.period === period)
                return <div className="timetable-mobile-period" key={period}><span>Period {period}</span><TimetableCell item={item} onEdit={openEdit} onDelete={setDeleteTarget} /></div>
              })}
            </article>
          ))}
        </div>
      </section>
      <Modal open={modalOpen} title={editing ? 'Edit period' : 'Add timetable period'} onClose={() => setModalOpen(false)}>
        <div className="form-grid">
          <label className="field"><span className="field-label">Day</span><select className="field-control" value={form.day} onChange={(event) => setForm({ ...form, day: event.target.value })}>{days.map((day) => <option key={day}>{day}</option>)}</select></label>
          <label className="field"><span className="field-label">Period</span><input className="field-control" type="number" min="1" max="8" value={form.period} onChange={(event) => setForm({ ...form, period: Number(event.target.value) })} /></label>
          <label className="field"><span className="field-label">Subject</span><input className="field-control" value={form.subject} onChange={(event) => setForm({ ...form, subject: event.target.value })} /></label>
          <label className="field"><span className="field-label">Teacher</span><input className="field-control" value={form.teacher} onChange={(event) => setForm({ ...form, teacher: event.target.value })} /></label>
          <label className="field"><span className="field-label">Start time</span><input className="field-control" type="time" value={form.startTime} onChange={(event) => setForm({ ...form, startTime: event.target.value })} /></label>
          <label className="field"><span className="field-label">End time</span><input className="field-control" type="time" value={form.endTime} onChange={(event) => setForm({ ...form, endTime: event.target.value })} /></label>
          <label className="field span-2"><span className="field-label">Room number</span><input className="field-control" value={form.roomNumber} onChange={(event) => setForm({ ...form, roomNumber: event.target.value })} /></label>
        </div>
        <div className="form-actions"><Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button><Button onClick={save}>Save period</Button></div>
      </Modal>
      <ConfirmDialog open={Boolean(deleteTarget)} title="Delete period?" description="This removes the selected timetable period." onCancel={() => setDeleteTarget(undefined)} onConfirm={() => { if (deleteTarget) remove(deleteTarget.id); setDeleteTarget(undefined); showToast('Period deleted.') }} />
    </>
  )
}
