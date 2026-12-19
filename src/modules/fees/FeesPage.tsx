import { useMemo, useState } from 'react'
import { Printer, ReceiptIndianRupee } from 'lucide-react'
import { PageHeader } from '../../components/layout/PageHeader'
import { Button } from '../../components/common/Button'
import { DataTable } from '../../components/common/DataTable'
import { Modal } from '../../components/common/Modal'
import { StatusBadge } from '../../components/common/StatusBadge'
import { useToast } from '../../components/common/Toast'
import { useStudents } from '../../hooks/useStudents'
import { useRecords } from '../../hooks/useRecords'
import { feeService } from '../../services/feeService'
import type { FeePayment } from '../../types/common.types'

const feeCategoryClass = (category: string) => {
  const classes: Record<string, string> = {
    'Tuition Fees': 'fee-tuition',
    'Building Fees': 'fee-building',
    'Admission Fees': 'fee-admission',
    'Examination Fees': 'fee-examination',
    'Transport Fees': 'fee-transport',
    'Library Fees': 'fee-library',
    'Other Fees': 'fee-other',
  }
  return classes[category] ?? 'fee-other'
}

function FeeCategoryBadge({ category }: { category: string }) {
  return <span className={`fee-category-badge ${feeCategoryClass(category)}`}>{category}</span>
}

export function FeesPage() {
  const { students } = useStudents()
  const { records, create } = useRecords(feeService)
  const { showToast } = useToast()
  const [modalOpen, setModalOpen] = useState(false)
  const [receipt, setReceipt] = useState<FeePayment | undefined>()
  const [form, setForm] = useState({ studentId: '', category: 'Tuition Fees', amount: 0, paymentDate: new Date().toISOString().slice(0, 10), method: 'UPI' as FeePayment['method'], reference: '' })
  const selectedStudent = students.find((student) => student.id === form.studentId)
  const paidSoFar = useMemo(() => {
    if (!selectedStudent) return 0
    return records
      .filter((payment) => payment.studentId === selectedStudent.id)
      .reduce((sum, payment) => sum + payment.amount, 0)
  }, [selectedStudent, records])
  const outstanding = useMemo(() => {
    return Math.max(0, 25000 - paidSoFar)
  }, [paidSoFar])
  const collected = records.reduce((sum, payment) => sum + payment.amount, 0)
  const expectedFees = students.length * 25000
  const collectionPercent = expectedFees ? Math.min(100, Math.round((collected / expectedFees) * 100)) : 0

  const save = () => {
    if (!selectedStudent || form.amount <= 0) return showToast('Select a student and enter a valid amount.', 'error')
    if (form.amount > outstanding) return showToast(`Payment exceeds the outstanding balance of ₹${outstanding}.`, 'error')
    const created = create({
      studentId: selectedStudent.id, studentName: selectedStudent.fullName, admissionNumber: selectedStudent.admissionNumber,
      className: selectedStudent.className, category: form.category, amount: form.amount,
      paymentDate: form.paymentDate, method: form.method, reference: form.reference,
    })
    setModalOpen(false)
    setReceipt(created)
    showToast('Payment recorded.')
  }

  return (
    <>
      <PageHeader title="Fees & billing" description="Record payments, calculate balances and generate printable receipts." actions={<Button onClick={() => setModalOpen(true)}><ReceiptIndianRupee size={16} />Record payment</Button>} />
      <section className="metric-strip">
        <article className="card fee-summary-card fee-summary-paid"><span>Total collected</span><strong>₹{collected.toLocaleString('en-IN')}</strong><small>{records.length} payment records</small></article>
        <article className="card fee-summary-card fee-summary-pending"><span>Expected fees</span><strong>₹{expectedFees.toLocaleString('en-IN')}</strong><small>{collectionPercent}% collected</small></article>
        <article className="card fee-summary-card fee-summary-average"><span>Average payment</span><strong>₹{records.length ? Math.round(collected / records.length).toLocaleString('en-IN') : 0}</strong><small>Across current payments</small></article>
      </section>
      <section className="card fee-progress-card">
        <div><span>Fee collection progress</span><strong>{collectionPercent}%</strong></div>
        <div className="fee-progress-track"><span style={{ width: `${collectionPercent}%` }} /></div>
      </section>
      <section className="card table-card">
        <div className="card-header"><div><h2>Payment records</h2><p>All collected student payments</p></div></div>
        <div className="card-body">
          <DataTable rows={records} keyField="id" emptyMessage="No fee payments have been recorded." columns={[
            { key: 'student', header: 'Student', render: (payment) => <div><strong>{payment.studentName}</strong><small>{payment.admissionNumber}</small></div> },
            { key: 'category', header: 'Category', render: (payment) => <FeeCategoryBadge category={payment.category} /> },
            { key: 'amount', header: 'Amount', render: (payment) => `₹${payment.amount.toLocaleString('en-IN')}` },
            { key: 'method', header: 'Method', render: (payment) => <span className="payment-status-paid"><StatusBadge tone="success">Paid</StatusBadge><small>{payment.method}</small></span> },
            { key: 'date', header: 'Date', render: (payment) => payment.paymentDate },
            { key: 'receipt', header: 'Receipt', render: (payment) => <button className="row-action" onClick={() => setReceipt(payment)} aria-label="Print receipt"><Printer size={14} /></button> },
          ]} />
        </div>
      </section>
      <Modal open={modalOpen} title="Record fee payment" description="The amount cannot exceed the student’s outstanding balance." onClose={() => setModalOpen(false)}>
        <div className="form-grid">
          <label className="field span-2"><span className="field-label">Student</span><select className="field-control" value={form.studentId} onChange={(event) => setForm({ ...form, studentId: event.target.value })}><option value="">Select student</option>{students.map((student) => <option key={student.id} value={student.id}>{student.fullName} · {student.admissionNumber}</option>)}</select></label>
          <label className="field"><span className="field-label">Fee category</span><select className="field-control" value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })}>{['Tuition Fees','Building Fees','Admission Fees','Examination Fees','Transport Fees','Library Fees','Other Fees'].map((item) => <option key={item}>{item}</option>)}</select></label>
          <label className="field"><span className="field-label">Amount</span><input className="field-control" type="number" min="1" value={form.amount || ''} onChange={(event) => setForm({ ...form, amount: Number(event.target.value) })} /></label>
          <label className="field"><span className="field-label">Payment date</span><input className="field-control" type="date" value={form.paymentDate} onChange={(event) => setForm({ ...form, paymentDate: event.target.value })} /></label>
          <label className="field"><span className="field-label">Method</span><select className="field-control" value={form.method} onChange={(event) => setForm({ ...form, method: event.target.value as FeePayment['method'] })}>{['Cash','UPI','Bank Transfer','Card','Other'].map((item) => <option key={item}>{item}</option>)}</select></label>
          <label className="field span-2"><span className="field-label">Transaction reference</span><input className="field-control" value={form.reference} onChange={(event) => setForm({ ...form, reference: event.target.value })} /></label>
          {selectedStudent && (
            <div className="payment-summary span-2">
              <div><span>Total Amount</span><strong>₹25,000</strong></div>
              <div><span>Paid Amount</span><strong>₹{paidSoFar.toLocaleString('en-IN')}</strong></div>
              <div><span>Remaining Balance</span><strong>₹{outstanding.toLocaleString('en-IN')}</strong></div>
            </div>
          )}
        </div>
        <div className="form-actions"><Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button><Button onClick={save}>Save payment</Button></div>
      </Modal>
      <Modal open={Boolean(receipt)} title="Fee receipt" onClose={() => setReceipt(undefined)}>
        {receipt && <div className="receipt"><h2>School</h2><p>Fee payment receipt</p><div className="detail-row"><span>Receipt</span><strong>{receipt.id.slice(0, 8).toUpperCase()}</strong></div><div className="detail-row"><span>Student</span><strong>{receipt.studentName}</strong></div><div className="detail-row"><span>Admission number</span><strong>{receipt.admissionNumber}</strong></div><div className="detail-row"><span>Category</span><strong>{receipt.category}</strong></div><div className="detail-row"><span>Amount</span><strong>₹{receipt.amount.toLocaleString('en-IN')}</strong></div><div className="detail-row"><span>Method</span><strong>{receipt.method}</strong></div><div className="detail-row"><span>Date</span><strong>{receipt.paymentDate}</strong></div><div className="form-actions"><Button onClick={() => window.print()}><Printer size={16} />Print receipt</Button></div></div>}
      </Modal>
    </>
  )
}
