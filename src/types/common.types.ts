export type Status = 'Active' | 'Inactive' | 'Archived'

export type BaseRecord = {
  id: string
  createdAt: string
  updatedAt: string
}

export type Student = BaseRecord & {
  fullName: string
  admissionNumber: string
  dateOfBirth: string
  gender: 'Male' | 'Female' | 'Other'
  bloodGroup: string
  academicYear: string
  className: string
  section: string
  rollNumber: string
  admissionDate: string
  fatherName: string
  motherName: string
  guardianName: string
  contactNumber: string
  email: string
  address: string
  city: string
  state: string
  pinCode: string
  status: Status
  isArchived?: boolean
}

export type AttendanceRecord = BaseRecord & {
  studentId: string
  studentName: string
  className: string
  section: string
  date: string
  status: 'Present' | 'Absent' | 'Late' | 'Leave' | 'Half Day'
}

export type TimetablePeriod = BaseRecord & {
  className: string
  section: string
  day: string
  period: number
  subject: string
  teacher: string
  startTime: string
  endTime: string
  roomNumber?: string
}

export type FeePayment = BaseRecord & {
  studentId: string
  studentName: string
  admissionNumber: string
  className: string
  category: string
  amount: number
  paymentDate: string
  method: 'Cash' | 'UPI' | 'Bank Transfer' | 'Card' | 'Other'
  reference: string
}

export type Exam = BaseRecord & {
  name: string
  academicYear: string
  className: string
  subject: string
  examDate: string
  maximumMarks: number
  passingMarks: number
}

export type ExamMark = BaseRecord & {
  examId: string
  studentId: string
  studentName: string
  marks: number
  maximumMarks: number
  grade: string
  result: 'Pass' | 'Fail'
}

export type InventoryItem = BaseRecord & {
  itemName: string
  itemCode: string
  category: string
  quantity: number
  unitPrice: number
  supplier: string
  location: string
  status: 'Available' | 'Low Stock' | 'Out of Stock'
}

export type StaffMember = BaseRecord & {
  name: string
  employeeId: string
  designation: string
  department: string
  contact: string
  role: 'Super Admin' | 'Principal' | 'Administrator' | 'Teacher' | 'Accountant' | 'Office Staff'
  status: Status
}

export type StockMovement = BaseRecord & {
  itemId: string
  itemName: string
  quantity: number
  type: 'Stock In' | 'Stock Out' | 'Adjustment'
  date: string
  note: string
}

export type SchoolProfile = {
  schoolName: string
  address: string
  phone: string
  email: string
  affiliation: string
}
