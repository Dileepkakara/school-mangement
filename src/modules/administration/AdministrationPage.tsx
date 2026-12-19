import { useState } from 'react'
import { Plus, Save } from 'lucide-react'
import { PageHeader } from '../../components/layout/PageHeader'
import { Button } from '../../components/common/Button'
import { DataTable } from '../../components/common/DataTable'
import { Modal } from '../../components/common/Modal'
import { StatusBadge } from '../../components/common/StatusBadge'
import { useToast } from '../../components/common/Toast'
import { useRecords } from '../../hooks/useRecords'
import { schoolProfileService, staffService } from '../../services/administrationService'
import type { StaffMember } from '../../types/common.types'

export function AdministrationPage() {
  const { records: staff, create } = useRecords(staffService)
  const { showToast } = useToast()
  const [tab, setTab] = useState('School Profile')
  const [profile, setProfile] = useState(schoolProfileService.getProfile)
  const [staffModal, setStaffModal] = useState(false)
  const [staffForm, setStaffForm] = useState({ name: '', employeeId: '', designation: '', department: '', contact: '', role: 'Teacher' as StaffMember['role'], status: 'Active' as const })
  const saveProfile = () => {
    schoolProfileService.saveProfile(profile)
    showToast('School profile saved.')
  }
  const saveStaff = () => {
    if (!staffForm.name || !staffForm.employeeId) return showToast('Name and employee ID are required.', 'error')
    create(staffForm)
    setStaffModal(false)
    showToast('Staff member added.')
  }
  return (
    <>
      <PageHeader title="Administration" description="Configure school profile, academic settings, staff and permission-ready roles." actions={tab === 'School Profile' ? <Button onClick={saveProfile}><Save size={16} />Save profile</Button> : tab === 'Staff Management' ? <Button onClick={() => setStaffModal(true)}><Plus size={16} />Add staff</Button> : undefined} />
      <div className="tabs">{['School Profile','Academic Settings','Staff Management','Roles & Permissions'].map((item) => <button key={item} className={tab === item ? 'active' : ''} onClick={() => setTab(item)}>{item}</button>)}</div>
      {tab === 'School Profile' && <section className="card" style={{ padding: 20 }}>
        <div className="form-grid">
          <label className="field span-2"><span className="field-label">School name</span><input className="field-control" value={profile.schoolName} onChange={(event) => setProfile({ ...profile, schoolName: event.target.value })} /></label>
          <label className="field span-2"><span className="field-label">Address</span><input className="field-control" value={profile.address} onChange={(event) => setProfile({ ...profile, address: event.target.value })} /></label>
          <label className="field"><span className="field-label">Phone</span><input className="field-control" value={profile.phone} onChange={(event) => setProfile({ ...profile, phone: event.target.value })} /></label>
          <label className="field"><span className="field-label">Email</span><input className="field-control" value={profile.email} onChange={(event) => setProfile({ ...profile, email: event.target.value })} /></label>
          <label className="field span-2"><span className="field-label">Affiliation details</span><input className="field-control" value={profile.affiliation} onChange={(event) => setProfile({ ...profile, affiliation: event.target.value })} /></label>
        </div>
      </section>}
      {tab === 'Academic Settings' && <section className="card" style={{ padding: 20 }}><div className="form-grid"><label className="field"><span className="field-label">Academic year</span><input className="field-control" defaultValue="2025-26" /></label><label className="field"><span className="field-label">Working days</span><input className="field-control" defaultValue="Monday – Saturday" /></label><label className="field"><span className="field-label">School start time</span><input className="field-control" type="time" defaultValue="08:00" /></label><label className="field"><span className="field-label">School end time</span><input className="field-control" type="time" defaultValue="15:30" /></label></div></section>}
      {tab === 'Staff Management' && <section className="card table-card"><div className="card-header"><div><h2>Staff records</h2><p>Teachers and administrative employees</p></div></div><div className="card-body"><DataTable rows={staff} keyField="id" emptyMessage="No staff records have been added." columns={[{ key:'name', header:'Staff member', render:(member)=><div><strong>{member.name}</strong><small>{member.employeeId}</small></div> },{ key:'designation', header:'Designation', render:(member)=>member.designation },{ key:'department', header:'Department', render:(member)=>member.department },{ key:'role', header:'Role', render:(member)=>member.role },{ key:'status', header:'Status', render:(member)=><StatusBadge tone="success">{member.status}</StatusBadge> }]} /></div></section>}
      {tab === 'Roles & Permissions' && <section className="report-grid">{['Super Admin','Principal','Administrator','Teacher','Accountant','Office Staff'].map((role) => <article className="card report-card" key={role}><h3>{role}</h3><p>Permission-ready role definition</p><StatusBadge tone="neutral">Configured</StatusBadge></article>)}</section>}
      <Modal open={staffModal} title="Add staff member" onClose={() => setStaffModal(false)}>
        <div className="form-grid">
          <label className="field"><span className="field-label">Full name</span><input className="field-control" value={staffForm.name} onChange={(event) => setStaffForm({ ...staffForm, name: event.target.value })} /></label>
          <label className="field"><span className="field-label">Employee ID</span><input className="field-control" value={staffForm.employeeId} onChange={(event) => setStaffForm({ ...staffForm, employeeId: event.target.value })} /></label>
          <label className="field"><span className="field-label">Designation</span><input className="field-control" value={staffForm.designation} onChange={(event) => setStaffForm({ ...staffForm, designation: event.target.value })} /></label>
          <label className="field"><span className="field-label">Department</span><input className="field-control" value={staffForm.department} onChange={(event) => setStaffForm({ ...staffForm, department: event.target.value })} /></label>
          <label className="field"><span className="field-label">Contact</span><input className="field-control" value={staffForm.contact} onChange={(event) => setStaffForm({ ...staffForm, contact: event.target.value })} /></label>
          <label className="field"><span className="field-label">Role</span><select className="field-control" value={staffForm.role} onChange={(event) => setStaffForm({ ...staffForm, role: event.target.value as StaffMember['role'] })}>{['Super Admin','Principal','Administrator','Teacher','Accountant','Office Staff'].map((role) => <option key={role}>{role}</option>)}</select></label>
        </div>
        <div className="form-actions"><Button variant="secondary" onClick={() => setStaffModal(false)}>Cancel</Button><Button onClick={saveStaff}>Add staff</Button></div>
      </Modal>
    </>
  )
}
