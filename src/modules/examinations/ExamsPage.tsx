import { useMemo, useState } from 'react'
import { Plus, Printer } from 'lucide-react'
import { PageHeader } from '../../components/layout/PageHeader'
import { Button } from '../../components/common/Button'
import { DataTable } from '../../components/common/DataTable'
import { Modal } from '../../components/common/Modal'
import { StatusBadge } from '../../components/common/StatusBadge'
import { useToast } from '../../components/common/Toast'
import { useRecords } from '../../hooks/useRecords'
import { useStudents } from '../../hooks/useStudents'
import { examService, markService } from '../../services/examinationService'

const getGrade = (percentage: number) => percentage >= 90 ? 'A+' : percentage >= 80 ? 'A' : percentage >= 70 ? 'B+' : percentage >= 60 ? 'B' : percentage >= 50 ? 'C' : 'D'

export function ExamsPage() {
  const { records: exams, create: createExam } = useRecords(examService)
  const { records: marks, create: createMark, update: updateMark } = useRecords(markService)
  const { students } = useStudents()
  const { showToast } = useToast()
  const [examModal, setExamModal] = useState(false)
  const [selectedExamId, setSelectedExamId] = useState('')
  const [markValues, setMarkValues] = useState<Record<string, number>>({})
  const [examForm, setExamForm] = useState({ name: '', academicYear: '2025-26', className: 'Grade 6', subject: '', examDate: '', maximumMarks: 100, passingMarks: 40 })
  const selectedExam = exams.find((exam) => exam.id === selectedExamId)
  const selectedStudents = useMemo(() => selectedExam ? students.filter((student) => student.className === selectedExam.className && !student.isArchived) : [], [selectedExam, students])
  const selectedMarks = marks.filter((mark) => mark.examId === selectedExamId)

  const saveExam = () => {
    if (!examForm.name || !examForm.subject || !examForm.examDate) return showToast('Complete the examination details.', 'error')
    const created = createExam(examForm)
    setSelectedExamId(created.id)
    setExamModal(false)
    showToast('Examination created.')
  }
  const saveMarks = () => {
    if (!selectedExam) return
    selectedStudents.forEach((student) => {
      const marksValue = markValues[student.id]
      if (marksValue === undefined) return
      if (marksValue < 0 || marksValue > selectedExam.maximumMarks) return showToast(`Marks for ${student.fullName} exceed the maximum.`, 'error')
      const percentage = (marksValue / selectedExam.maximumMarks) * 100
      const existing = selectedMarks.find((mark) => mark.studentId === student.id)
      const values = { examId: selectedExam.id, studentId: student.id, studentName: student.fullName, marks: marksValue, maximumMarks: selectedExam.maximumMarks, grade: getGrade(percentage), result: marksValue >= selectedExam.passingMarks ? 'Pass' as const : 'Fail' as const }
      if (existing) updateMark(existing.id, values)
      else createMark(values)
    })
    showToast('Marks saved.')
  }

  return (
    <>
      <PageHeader title="Examinations & marks" description="Create examinations, enter marks and produce printable marksheets." actions={<Button onClick={() => setExamModal(true)}><Plus size={16} />Create examination</Button>} />
      <section className="attendance-controls card" style={{ padding: 16 }}>
        <label className="field"><span className="field-label">Examination</span><select className="field-control" value={selectedExamId} onChange={(event) => setSelectedExamId(event.target.value)}><option value="">Select examination</option>{exams.map((exam) => <option key={exam.id} value={exam.id}>{exam.name} · {exam.className}</option>)}</select></label>
        {selectedExam && <div className="field"><span className="field-label">Maximum / passing marks</span><StatusBadge tone="neutral">{selectedExam.maximumMarks} / {selectedExam.passingMarks}</StatusBadge></div>}
      </section>
      {selectedExam ? (
        <section className="card table-card">
          <div className="card-header"><div><h2>Marks entry</h2><p>{selectedExam.subject} · {selectedExam.className}</p></div><Button onClick={saveMarks}>Save marks</Button></div>
          <div className="card-body">
            <DataTable rows={selectedStudents} keyField="id" emptyMessage="No students are enrolled in this class." columns={[
              { key: 'student', header: 'Student', render: (student) => <div><strong>{student.fullName}</strong><small>{student.admissionNumber}</small></div> },
              { key: 'roll', header: 'Roll', render: (student) => student.rollNumber },
              { key: 'marks', header: 'Marks', render: (student) => <input className="field-control" style={{ maxWidth: 110 }} type="number" min="0" max={selectedExam.maximumMarks} value={markValues[student.id] ?? selectedMarks.find((mark) => mark.studentId === student.id)?.marks ?? ''} onChange={(event) => setMarkValues({ ...markValues, [student.id]: Number(event.target.value) })} /> },
              { key: 'result', header: 'Result', render: (student) => {
                const mark = selectedMarks.find((item) => item.studentId === student.id)
                return mark ? <StatusBadge tone={mark.result === 'Pass' ? 'success' : 'danger'}>{mark.result} · {mark.grade}</StatusBadge> : <StatusBadge tone="neutral">Pending</StatusBadge>
              } },
            ]} />
          </div>
        </section>
      ) : <section className="card empty-state-card"><Plus size={28} /><h3>Create or select an examination</h3><p>Marks entry becomes available after an examination is selected.</p></section>}
      <Modal open={examModal} title="Create examination" onClose={() => setExamModal(false)}>
        <div className="form-grid">
          <label className="field span-2"><span className="field-label">Exam name</span><input className="field-control" value={examForm.name} onChange={(event) => setExamForm({ ...examForm, name: event.target.value })} /></label>
          <label className="field"><span className="field-label">Academic year</span><input className="field-control" value={examForm.academicYear} onChange={(event) => setExamForm({ ...examForm, academicYear: event.target.value })} /></label>
          <label className="field"><span className="field-label">Class</span><select className="field-control" value={examForm.className} onChange={(event) => setExamForm({ ...examForm, className: event.target.value })}>{['Grade 6','Grade 7','Grade 8','Grade 9','Grade 10'].map((item) => <option key={item}>{item}</option>)}</select></label>
          <label className="field"><span className="field-label">Subject</span><input className="field-control" value={examForm.subject} onChange={(event) => setExamForm({ ...examForm, subject: event.target.value })} /></label>
          <label className="field"><span className="field-label">Exam date</span><input className="field-control" type="date" value={examForm.examDate} onChange={(event) => setExamForm({ ...examForm, examDate: event.target.value })} /></label>
          <label className="field"><span className="field-label">Maximum marks</span><input className="field-control" type="number" value={examForm.maximumMarks} onChange={(event) => setExamForm({ ...examForm, maximumMarks: Number(event.target.value) })} /></label>
          <label className="field"><span className="field-label">Passing marks</span><input className="field-control" type="number" value={examForm.passingMarks} onChange={(event) => setExamForm({ ...examForm, passingMarks: Number(event.target.value) })} /></label>
        </div>
        <div className="form-actions"><Button variant="secondary" onClick={() => setExamModal(false)}>Cancel</Button><Button onClick={saveExam}>Create examination</Button></div>
      </Modal>
      {selectedMarks.length > 0 && <section className="card" style={{ marginTop: 18, padding: 18 }}><div className="card-header"><div><h2>Marksheet preview</h2><p>Class performance summary</p></div><Button variant="secondary" onClick={() => window.print()}><Printer size={16} />Print marksheet</Button></div><div className="card-body"><DataTable rows={selectedMarks} keyField="id" columns={[{ key: 'student', header: 'Student', render: (mark) => mark.studentName },{ key: 'obtained', header: 'Obtained', render: (mark) => `${mark.marks}/${mark.maximumMarks}` },{ key: 'percentage', header: 'Percentage', render: (mark) => `${Math.round((mark.marks / mark.maximumMarks) * 100)}%` },{ key: 'grade', header: 'Grade', render: (mark) => mark.grade },{ key: 'result', header: 'Result', render: (mark) => <StatusBadge tone={mark.result === 'Pass' ? 'success' : 'danger'}>{mark.result}</StatusBadge> }]} /></div></section>}
    </>
  )
}
