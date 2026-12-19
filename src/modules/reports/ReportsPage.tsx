import { Download, Printer } from 'lucide-react'
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { PageHeader } from '../../components/layout/PageHeader'
import { Button } from '../../components/common/Button'
import { useStudents } from '../../hooks/useStudents'
import { useRecords } from '../../hooks/useRecords'
import { attendanceService } from '../../services/attendanceService'
import { feeService } from '../../services/feeService'
import { markService } from '../../services/examinationService'
import { inventoryService } from '../../services/inventoryService'

export function ReportsPage() {
  const { students } = useStudents()
  const { records: attendance } = useRecords(attendanceService)
  const { records: payments } = useRecords(feeService)
  const { records: marks } = useRecords(markService)
  const { records: inventory } = useRecords(inventoryService)
  const active = students.filter((student) => !student.isArchived)
  const classData = [...new Set(active.map((student) => student.className))].map((name) => ({
    name,
    students: active.filter((student) => student.className === name).length,
  }))
  const collected = payments.reduce((sum, payment) => sum + payment.amount, 0)
  const present = attendance.filter((record) => record.status === 'Present').length
  const attendanceRate = attendance.length ? Math.round((present / attendance.length) * 100) : 0
  const passRate = marks.length ? Math.round((marks.filter((mark) => mark.result === 'Pass').length / marks.length) * 100) : 0
  const inventoryValue = inventory.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0)

  const exportReport = () => {
    const rows = [
      ['Metric','Value'],
      ['Total Students', active.length],
      ['Attendance Rate', `${attendanceRate}%`],
      ['Fees Collected', collected],
      ['Pass Rate', `${passRate}%`],
      ['Inventory Value', inventoryValue],
    ]
    const csv = rows.map((row) => row.join(',')).join('\n')
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }))
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = 'school-report.csv'
    anchor.click()
    URL.revokeObjectURL(url)
  }

  return (
    <>
      <PageHeader title="Reports & analytics" description="Generate operational reports from current school records." actions={<><Button variant="secondary" onClick={exportReport}><Download size={16} />Export CSV</Button><Button variant="secondary" onClick={() => window.print()}><Printer size={16} />Print report</Button></>} />
      <section className="report-grid">
        <article className="card report-card"><h3>Student population</h3><p>Active student records</p><strong>{active.length}</strong></article>
        <article className="card report-card"><h3>Attendance rate</h3><p>All recorded attendance</p><strong>{attendanceRate}%</strong></article>
        <article className="card report-card"><h3>Fee collection</h3><p>Recorded payments</p><strong>₹{collected.toLocaleString('en-IN')}</strong></article>
        <article className="card report-card"><h3>Examination pass rate</h3><p>Recorded marks</p><strong>{passRate}%</strong></article>
        <article className="card report-card"><h3>Inventory value</h3><p>Current stock valuation</p><strong>₹{inventoryValue.toLocaleString('en-IN')}</strong></article>
        <article className="card report-card"><h3>Low stock items</h3><p>Items requiring attention</p><strong>{inventory.filter((item) => item.quantity <= 5).length}</strong></article>
      </section>
      <section className="card" style={{ marginTop: 18 }}>
        <div className="card-header"><div><h2>Class-wise student distribution</h2><p>Current active enrollment</p></div></div>
        <div className="card-body chart-wrap">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={classData}>
              <CartesianGrid stroke="#EDF0F5" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 10 }} />
              <YAxis allowDecimals={false} tick={{ fontSize: 10 }} />
              <Tooltip />
              <Bar dataKey="students" fill="#3978E8" radius={[5,5,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>
    </>
  )
}
