import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { PageHeader } from '../../components/layout/PageHeader'
import { EmptyState } from '../../components/common/EmptyState'
import { StatusBadge } from '../../components/common/StatusBadge'
import { studentService } from '../../services/studentService'
import { UserRound } from 'lucide-react'

export function StudentProfilePage() {
  const { id } = useParams()
  const student = studentService.getStudentById(id ?? '')
  const [tab, setTab] = useState('Overview')
  if (!student) return <EmptyState icon={UserRound} title="Student not found" description="The requested student record does not exist." />
  const detailRows = [
    ['Admission number', student.admissionNumber], ['Date of birth', student.dateOfBirth],
    ['Gender', student.gender], ['Blood group', student.bloodGroup], ['Academic year', student.academicYear],
    ['Class', `${student.className} · ${student.section}`], ['Roll number', student.rollNumber],
    ['Admission date', student.admissionDate], ['Guardian', student.guardianName],
    ['Contact', student.contactNumber], ['Email', student.email], ['Address', `${student.address}, ${student.city}, ${student.state} ${student.pinCode}`],
  ]
  return (
    <>
      <PageHeader title="Student profile" description="Complete academic and personal record." />
      <section className="card profile-hero student-profile-hero">
        <div className="profile-avatar">{student.fullName.split(' ').map((part) => part[0]).slice(0, 2).join('')}</div>
        <div><h2>{student.fullName}</h2><p>{student.className} · Section {student.section} · Admission {student.admissionNumber}</p><StatusBadge tone={student.status === 'Active' ? 'success' : 'neutral'}>{student.status}</StatusBadge></div>
      </section>
      <div className="tabs">{['Overview','Personal Information','Attendance','Fees','Examination Results','Documents'].map((item) => <button className={tab === item ? 'active' : ''} key={item} onClick={() => setTab(item)}>{item}</button>)}</div>
      {tab === 'Overview' || tab === 'Personal Information' ? (
        <section className="profile-grid">
          <article className="card"><h3>Personal information</h3>{detailRows.slice(0, 5).map(([label, value]) => <div className="detail-row" key={label}><span>{label}</span><strong>{value}</strong></div>)}</article>
          <article className="card"><h3>Academic details</h3>{detailRows.slice(5, 8).map(([label, value]) => <div className="detail-row" key={label}><span>{label}</span><strong>{value}</strong></div>)}</article>
          <article className="card"><h3>Guardian and address</h3>{detailRows.slice(8).map(([label, value]) => <div className="detail-row" key={label}><span>{label}</span><strong>{value}</strong></div>)}</article>
        </section>
      ) : <section className="card"><div className="empty-state-card"><UserRound size={28} /><h3>{tab}</h3><p>Related records will appear here as they are added in the corresponding module.</p></div></section>}
    </>
  )
}
