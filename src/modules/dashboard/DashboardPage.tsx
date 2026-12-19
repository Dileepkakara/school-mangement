import { useMemo } from 'react'
import { BarChart3, CalendarCheck2, GraduationCap, Users, WalletCards } from 'lucide-react'
import { Bar, BarChart, CartesianGrid, Cell, LabelList, Legend, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { PageHeader } from '../../components/layout/PageHeader'
import { DataTable } from '../../components/common/DataTable'
import { useStudents } from '../../hooks/useStudents'
import { useRecords } from '../../hooks/useRecords'
import { attendanceService } from '../../services/attendanceService'
import { feeService } from '../../services/feeService'
import { examService } from '../../services/examinationService'

// DashboardPage
// Calculates all overview metrics from persisted module records.
export function DashboardPage() {
  const { students } = useStudents()
  const { records: attendance } = useRecords(attendanceService)
  const { records: payments } = useRecords(feeService)
  const { records: exams } = useRecords(examService)
  const activeStudents = students.filter((student) => !student.isArchived)
  const today = new Date().toISOString().slice(0, 10)
  const todayAttendance = attendance.filter((record) => record.date === today)
  const presentToday = todayAttendance.filter((record) => record.status === 'Present').length
  const attendanceRate = todayAttendance.length ? Math.round((presentToday / todayAttendance.length) * 100) : 0
  const collected = payments.reduce((sum, payment) => sum + payment.amount, 0)
  const pendingFees = activeStudents.reduce((sum, student) => {
    const paid = payments
      .filter((payment) => payment.studentId === student.id)
      .reduce((total, payment) => total + payment.amount, 0)
    return sum + Math.max(0, 25000 - paid)
  }, 0)

  const classStrength = useMemo(() => {
    const result = new Map<string, number>()
    activeStudents.forEach((student) => result.set(student.className, (result.get(student.className) ?? 0) + 1))
    return [...result].map(([name, value]) => ({ name, value }))
  }, [activeStudents])

  const genderData = useMemo(() => {
    const male = activeStudents.filter((student) => student.gender === 'Male').length
    const female = activeStudents.filter((student) => student.gender === 'Female').length
    const other = activeStudents.length - male - female
    return [
      { name: 'Male', value: male, color: '#3978E8' },
      { name: 'Female', value: female, color: '#16A36A' },
      { name: 'Other', value: other, color: '#E8A23A' },
    ]
  }, [activeStudents])

  const attendanceData = useMemo(() => {
    const statusCounts = [
      { name: 'Present', value: todayAttendance.filter((record) => record.status === 'Present').length, color: '#16A36A' },
      { name: 'Absent', value: todayAttendance.filter((record) => record.status === 'Absent').length, color: '#DC5252' },
      { name: 'Late', value: todayAttendance.filter((record) => record.status === 'Late').length, color: '#E89A32' },
      { name: 'Leave', value: todayAttendance.filter((record) => record.status === 'Leave').length, color: '#6675D8' },
      { name: 'Half Day', value: todayAttendance.filter((record) => record.status === 'Half Day').length, color: '#8B68C9' },
    ]
    return statusCounts.filter((item) => item.value > 0)
  }, [todayAttendance])

  const monthlyFeeData = useMemo(() => {
    const monthly = new Map<string, number>()
    payments.forEach((payment) => {
      const date = new Date(`${payment.paymentDate}T00:00:00Z`)
      const key = date.toLocaleString('en-IN', { month: 'short', year: 'numeric', timeZone: 'UTC' })
      monthly.set(key, (monthly.get(key) ?? 0) + payment.amount)
    })
    return [...monthly].map(([name, value]) => ({ name, value })).sort((a, b) => a.name.localeCompare(b.name))
  }, [payments])

  const feeStatusData = [
    { name: 'Fees', Paid: collected, Pending: pendingFees },
  ]

  const recentAdmissions = [...activeStudents].sort((a, b) => b.admissionDate.localeCompare(a.admissionDate)).slice(0, 5)
  const recentPayments = [...payments].sort((a, b) => b.paymentDate.localeCompare(a.paymentDate)).slice(0, 5)
  const upcomingExams = [...exams].sort((a, b) => a.examDate.localeCompare(b.examDate)).slice(0, 4)

  const metrics = [
    { label: 'Total Students', value: activeStudents.length, meta: 'Active student records', icon: Users },
    { label: 'Attendance Today', value: `${attendanceRate}%`, meta: `${presentToday} present`, icon: CalendarCheck2 },
    { label: 'Fees Collected', value: `₹${collected.toLocaleString('en-IN')}`, meta: `${payments.length} payments`, icon: WalletCards },
    { label: 'Pending Fees', value: `₹${pendingFees.toLocaleString('en-IN')}`, meta: 'Outstanding balances', icon: GraduationCap },
  ]

  return (
    <div className="dashboard-page">
      <PageHeader title="School overview" description="Monitor academic performance, attendance, finance and operational activity." />
      <section className="kpi-grid" aria-label="Key metrics">
        {metrics.map(({ label, value, meta, icon: Icon }) => (
          <article className="card kpi-card" key={label}>
            <div className="kpi-top"><span className="kpi-label">{label}</span><span className="kpi-icon"><Icon size={18} /></span></div>
            <div className="kpi-value">{value}</div>
            <div className="kpi-meta">{meta}</div>
          </article>
        ))}
      </section>
      <section className="dashboard-grid">
        <article className="card">
          <div className="card-header"><div><h2>Student strength by class</h2><p>Active enrollment distribution</p></div><BarChart3 size={18} /></div>
          <div className="card-body chart-wrap">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={classStrength}>
                <CartesianGrid stroke="#EDF0F5" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="value" name="Students" fill="#3978E8" radius={[5, 5, 0, 0]}>
                  <LabelList dataKey="value" position="top" fontSize={11} />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </article>
        <article className="card">
          <div className="card-header"><div><h2>Gender distribution</h2><p>Current student population</p></div></div>
          <div className="card-body chart-wrap">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={genderData} dataKey="value" nameKey="name" innerRadius={55} outerRadius={86} paddingAngle={3}>
                  {genderData.map((entry) => <Cell key={entry.name} fill={entry.color} />)}
                </Pie>
                <Tooltip />
                <Legend verticalAlign="bottom" iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </article>
      </section>
      <section className="dashboard-grid">
        <article className="card">
          <div className="card-header"><div><h2>Today’s attendance</h2><p>Current-day attendance status</p></div></div>
          <div className="card-body chart-wrap">
            {attendanceData.length ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={attendanceData} dataKey="value" nameKey="name" innerRadius={55} outerRadius={88} paddingAngle={3}>
                    {attendanceData.map((entry) => <Cell key={entry.name} fill={entry.color} />)}
                  </Pie>
                  <Tooltip />
                  <Legend verticalAlign="bottom" iconType="circle" />
                </PieChart>
              </ResponsiveContainer>
            ) : <div className="empty-state">No attendance records for today.</div>}
          </div>
        </article>
        <article className="card">
          <div className="card-header"><div><h2>Monthly fee collection</h2><p>Payments grouped by month</p></div></div>
          <div className="card-body chart-wrap">
            {monthlyFeeData.length ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyFeeData}>
                  <CartesianGrid stroke="#EDF0F5" vertical={false} />
                  <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                  <YAxis tickFormatter={(value) => `₹${Number(value) / 1000}k`} tick={{ fontSize: 11 }} />
                  <Tooltip formatter={(value) => [`₹${Number(value).toLocaleString('en-IN')}`, 'Collected']} />
                  <Bar dataKey="value" name="Collected" fill="#3978E8" radius={[5,5,0,0]}>
                    <LabelList dataKey="value" position="top" formatter={(value) => `₹${Number(value).toLocaleString('en-IN')}`} fontSize={10} />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            ) : <div className="empty-state">No fee payments recorded.</div>}
          </div>
        </article>
      </section>
      <section className="dashboard-grid">
        <article className="card">
          <div className="card-header"><div><h2>Paid vs pending fees</h2><p>Current fee collection status</p></div></div>
          <div className="card-body chart-wrap">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={feeStatusData}>
                <CartesianGrid stroke="#EDF0F5" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis tickFormatter={(value) => `₹${Number(value) / 1000}k`} tick={{ fontSize: 11 }} />
                <Tooltip formatter={(value) => [`₹${Number(value).toLocaleString('en-IN')}`, 'Amount']} />
                <Legend verticalAlign="bottom" iconType="circle" />
                <Bar dataKey="Paid" fill="#16A36A" radius={[5,5,0,0]}>
                  <LabelList dataKey="Paid" position="top" formatter={(value) => `₹${Number(value).toLocaleString('en-IN')}`} fontSize={10} />
                </Bar>
                <Bar dataKey="Pending" fill="#E8A23A" radius={[5,5,0,0]}>
                  <LabelList dataKey="Pending" position="top" formatter={(value) => `₹${Number(value).toLocaleString('en-IN')}`} fontSize={10} />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </article>
        <article className="card">
          <div className="card-header"><div><h2>Upcoming examinations</h2><p>Next scheduled assessments</p></div></div>
          <div className="card-body mini-list">
            {upcomingExams.length ? upcomingExams.map((exam) => (
              <div className="mini-item" key={exam.id}>
                <div className="avatar"><GraduationCap size={16} /></div>
                <div><strong>{exam.name}</strong><small>{exam.className} · {exam.subject}</small></div>
                <span>{exam.examDate}</span>
              </div>
            )) : <div className="empty-state">No examinations scheduled.</div>}
          </div>
        </article>
      </section>
      <section className="dashboard-grid">
        <article className="card">
          <div className="card-header"><div><h2>Recent admissions</h2><p>Latest active enrollments</p></div></div>
          <div className="card-body">
            <DataTable rows={recentAdmissions} keyField="id" emptyMessage="No admissions recorded." columns={[
              { key: 'name', header: 'Student', render: (student) => student.fullName },
              { key: 'class', header: 'Class', render: (student) => `${student.className} · ${student.section}` },
              { key: 'date', header: 'Admission date', render: (student) => student.admissionDate },
            ]} />
          </div>
        </article>
        <article className="card">
          <div className="card-header"><div><h2>Recent fee payments</h2><p>Latest collected payments</p></div></div>
          <div className="card-body">
            <DataTable rows={recentPayments} keyField="id" emptyMessage="No payments recorded." columns={[
              { key: 'name', header: 'Student', render: (payment) => payment.studentName },
              { key: 'category', header: 'Category', render: (payment) => payment.category },
              { key: 'amount', header: 'Amount', render: (payment) => `₹${payment.amount.toLocaleString('en-IN')}` },
              { key: 'date', header: 'Date', render: (payment) => payment.paymentDate },
            ]} />
          </div>
        </article>
      </section>
    </div>
  )
}
