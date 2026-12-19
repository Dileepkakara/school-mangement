import { useMemo, useState } from 'react'
import { Download, Eye, Pencil, Plus, Search, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHeader } from '../../components/layout/PageHeader'
import { Button } from '../../components/common/Button'
import { ConfirmDialog } from '../../components/common/ConfirmDialog'
import { DataTable } from '../../components/common/DataTable'
import { Modal } from '../../components/common/Modal'
import { StatusBadge } from '../../components/common/StatusBadge'
import { useToast } from '../../components/common/Toast'
import { useStudents } from '../../hooks/useStudents'
import type { Student } from '../../types/common.types'
import { StudentForm } from './StudentForm'

export function StudentsPage() {
  const { students, create, update, archive } = useStudents()
  const { showToast } = useToast()
  const [search, setSearch] = useState('')
  const [classFilter, setClassFilter] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [page, setPage] = useState(1)
  const [editing, setEditing] = useState<Student | undefined>()
  const [modalOpen, setModalOpen] = useState(false)
  const [archiveTarget, setArchiveTarget] = useState<Student | undefined>()

  const filtered = useMemo(() => students.filter((student) => {
    const query = search.toLowerCase()
    return (!query || `${student.fullName} ${student.admissionNumber} ${student.contactNumber}`.toLowerCase().includes(query))
      && (!classFilter || student.className === classFilter)
      && (!statusFilter || student.status === statusFilter)
  }), [students, search, classFilter, statusFilter])
  const pageSize = 8
  const pages = Math.max(1, Math.ceil(filtered.length / pageSize))
  const visible = filtered.slice((page - 1) * pageSize, page * pageSize)

  const save = (values: Omit<Student, 'id' | 'createdAt' | 'updatedAt'>) => {
    try {
      if (editing) update(editing.id, values)
      else create(values)
      setModalOpen(false)
      setEditing(undefined)
      showToast(editing ? 'Student updated.' : 'Student added.')
    } catch (error) {
      showToast(error instanceof Error ? error.message : 'Unable to save student.', 'error')
    }
  }

  const exportCsv = () => {
    const header = ['Name', 'Admission Number', 'Class', 'Section', 'Contact', 'Status']
    const lines = filtered.map((student) => [student.fullName, student.admissionNumber, student.className, student.section, student.contactNumber, student.status])
    const csv = [header, ...lines].map((row) => row.map((value) => `"${value}"`).join(',')).join('\n')
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }))
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = 'students.csv'
    anchor.click()
    URL.revokeObjectURL(url)
  }

  return (
    <>
      <PageHeader title="Student records" description="Manage admissions, academic placement and complete student profiles." actions={
        <>
          <Button variant="secondary" onClick={exportCsv}><Download size={16} />Export CSV</Button>
          <Button onClick={() => { setEditing(undefined); setModalOpen(true) }}><Plus size={16} />Add student</Button>
        </>
      } />
      <section className="card table-card">
        <div className="card-header">
          <div><h2>All students</h2><p>{filtered.length} records match the current filters</p></div>
        </div>
        <div className="card-body">
          <div className="toolbar">
            <div className="toolbar-controls">
              <div className="search-control"><Search size={16} /><input value={search} onChange={(event) => { setSearch(event.target.value); setPage(1) }} placeholder="Search name, admission number..." /></div>
              <select className="filter-select" value={classFilter} onChange={(event) => setClassFilter(event.target.value)}><option value="">All classes</option>{['Grade 6','Grade 7','Grade 8','Grade 9','Grade 10'].map((item) => <option key={item}>{item}</option>)}</select>
              <select className="filter-select" value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}><option value="">All statuses</option><option>Active</option><option>Inactive</option><option>Archived</option></select>
            </div>
          </div>
          <DataTable
            rows={visible}
            keyField="id"
            columns={[
              { key: 'name', header: 'Student', render: (student) => <div><strong>{student.fullName}</strong><span className="student-admission-badge">{student.admissionNumber}</span></div> },
              { key: 'class', header: 'Class', render: (student) => `${student.className} · ${student.section}` },
              { key: 'roll', header: 'Roll', render: (student) => student.rollNumber },
              { key: 'parent', header: 'Guardian', render: (student) => <div><strong>{student.guardianName}</strong><small>{student.contactNumber}</small></div> },
              { key: 'status', header: 'Status', render: (student) => <StatusBadge tone={student.status === 'Active' ? 'success' : student.status === 'Archived' ? 'warning' : 'neutral'}>{student.status}</StatusBadge> },
              { key: 'actions', header: 'Actions', render: (student) => (
                <div className="row-actions">
                  <Link className="row-action" to={`/students/${student.id}`} aria-label={`View ${student.fullName}`}><Eye size={15} /></Link>
                  <button className="row-action" onClick={() => { setEditing(student); setModalOpen(true) }} aria-label={`Edit ${student.fullName}`}><Pencil size={15} /></button>
                  <button className="row-action danger" onClick={() => setArchiveTarget(student)} aria-label={`Archive ${student.fullName}`}><Trash2 size={15} /></button>
                </div>
              ) },
            ]}
          />
          <div className="toolbar" style={{ marginTop: 16, marginBottom: 0 }}>
            <span className="kpi-meta">Page {page} of {pages}</span>
            <div className="toolbar-controls">
              <Button variant="secondary" disabled={page <= 1} onClick={() => setPage((value) => value - 1)}>Previous</Button>
              <Button variant="secondary" disabled={page >= pages} onClick={() => setPage((value) => value + 1)}>Next</Button>
            </div>
          </div>
        </div>
      </section>
      <Modal open={modalOpen} title={editing ? 'Edit student' : 'Add a student'} description="Complete the required academic and guardian details." onClose={() => setModalOpen(false)}>
        <StudentForm initial={editing} onSubmit={save} onCancel={() => setModalOpen(false)} />
      </Modal>
      <ConfirmDialog open={Boolean(archiveTarget)} title="Archive this student?" description="The record is retained for reporting and relationships remain intact." confirmLabel="Archive" onCancel={() => setArchiveTarget(undefined)} onConfirm={() => {
        if (archiveTarget) {
          archive(archiveTarget.id)
          showToast('Student archived.')
          setArchiveTarget(undefined)
        }
      }} />
    </>
  )
}
