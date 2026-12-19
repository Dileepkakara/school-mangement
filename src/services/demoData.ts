import type {
  AttendanceRecord,
  Exam,
  ExamMark,
  FeePayment,
  InventoryItem,
  StaffMember,
  Student,
  TimetablePeriod,
} from '../types/common.types'

const now = new Date().toISOString()
const today = new Date().toISOString().slice(0, 10)

const student = (
  id: string,
  fullName: string,
  admissionNumber: string,
  dateOfBirth: string,
  gender: Student['gender'],
  className: string,
  section: string,
  rollNumber: string,
  fatherName: string,
  motherName: string,
  contactNumber: string,
): Student => ({
  id,
  fullName,
  admissionNumber,
  dateOfBirth,
  gender,
  bloodGroup: id.endsWith('1') ? 'O+' : id.endsWith('2') ? 'A+' : 'B+',
  academicYear: '2025-26',
  className,
  section,
  rollNumber,
  admissionDate: '2025-04-10',
  fatherName,
  motherName,
  guardianName: fatherName,
  contactNumber,
  email: `${fullName.toLowerCase().replaceAll(' ', '.')}@example.com`,
  address: `${rollNumber} School Road`,
  city: 'Pune',
  state: 'Maharashtra',
  pinCode: '411001',
  status: 'Active',
  createdAt: now,
  updatedAt: now,
})

export const demoStudents: Student[] = [
  student('student-001', 'Aarav Sharma', 'NS-2025-001', '2012-04-18', 'Male', 'Grade 6', 'A', '01', 'Rajesh Sharma', 'Priya Sharma', '9876543210'),
  student('student-002', 'Mira Patel', 'NS-2025-002', '2011-09-12', 'Female', 'Grade 7', 'A', '07', 'Nikhil Patel', 'Anaya Patel', '9876543211'),
  student('student-003', 'Vivaan Gupta', 'NS-2025-003', '2013-01-20', 'Male', 'Grade 5', 'B', '03', 'Sanjay Gupta', 'Neha Gupta', '9876543212'),
  student('student-004', 'Ananya Iyer', 'NS-2025-004', '2012-07-08', 'Female', 'Grade 6', 'A', '04', 'Karthik Iyer', 'Meera Iyer', '9876543213'),
  student('student-005', 'Reyansh Mehta', 'NS-2025-005', '2010-11-30', 'Male', 'Grade 8', 'B', '12', 'Harish Mehta', 'Ritu Mehta', '9876543214'),
  student('student-006', 'Isha Reddy', 'NS-2025-006', '2011-03-15', 'Female', 'Grade 7', 'A', '09', 'Venkatesh Reddy', 'Lakshmi Reddy', '9876543215'),
  student('student-007', 'Kabir Singh', 'NS-2025-007', '2009-12-02', 'Male', 'Grade 9', 'A', '15', 'Manpreet Singh', 'Harleen Singh', '9876543216'),
  student('student-008', 'Saanvi Joshi', 'NS-2025-008', '2013-05-22', 'Female', 'Grade 5', 'A', '05', 'Rahul Joshi', 'Pallavi Joshi', '9876543217'),
  student('student-009', 'Aditya Nair', 'NS-2025-009', '2010-08-19', 'Male', 'Grade 8', 'A', '08', 'Arun Nair', 'Deepa Nair', '9876543218'),
  student('student-010', 'Riya Deshmukh', 'NS-2025-010', '2012-02-14', 'Female', 'Grade 6', 'B', '10', 'Ajay Deshmukh', 'Kavita Deshmukh', '9876543219'),
]

export const demoAttendance: AttendanceRecord[] = demoStudents.slice(0, 8).map((record, index) => ({
  id: `attendance-${index + 1}`,
  studentId: record.id,
  studentName: record.fullName,
  className: record.className,
  section: record.section,
  date: today,
  status: index === 5 ? 'Absent' : index === 6 ? 'Late' : 'Present',
  createdAt: now,
  updatedAt: now,
}))

export const demoTimetable: TimetablePeriod[] = [
  ['Monday', 1, 'Mathematics', 'Mrs. Kavita Rao', '08:00', '08:45'],
  ['Monday', 2, 'English', 'Mr. Daniel Joseph', '08:45', '09:30'],
  ['Tuesday', 1, 'Science', 'Mr. Arun Kulkarni', '08:00', '08:45'],
  ['Tuesday', 2, 'Hindi', 'Mrs. Sunita Verma', '08:45', '09:30'],
  ['Wednesday', 1, 'Social Studies', 'Mrs. Nisha Khan', '08:00', '08:45'],
  ['Wednesday', 2, 'Computer Science', 'Mr. Vivek Shah', '08:45', '09:30'],
  ['Thursday', 1, 'Mathematics', 'Mrs. Kavita Rao', '08:00', '08:45'],
  ['Thursday', 2, 'Physical Education', 'Mr. Rohan Desai', '08:45', '09:30'],
  ['Friday', 1, 'Science', 'Mr. Arun Kulkarni', '08:00', '08:45'],
  ['Friday', 2, 'Telugu', 'Mrs. Latha Rao', '08:45', '09:30'],
].map(([day, period, subject, teacher, startTime, endTime], index) => ({
  id: `period-${index + 1}`,
  className: 'Grade 6',
  section: 'A',
  day: day as string,
  period: period as number,
  subject: subject as string,
  teacher: teacher as string,
  startTime: startTime as string,
  endTime: endTime as string,
  createdAt: now,
  updatedAt: now,
}))

demoTimetable.push({
  id: 'period-011',
  className: 'Grade 6',
  section: 'A',
  day: 'Thursday',
  period: 2,
  subject: 'Physical Education',
  teacher: 'Mr. Rohan Desai',
  startTime: '08:45',
  endTime: '09:30',
  roomNumber: 'Sports Ground',
  createdAt: now,
  updatedAt: now,
})

export const demoPayments: FeePayment[] = [
  ['payment-001', 'student-001', 'Aarav Sharma', 'NS-2025-001', 'Grade 6', 'Tuition Fees', 12000, '2025-09-05', 'UPI', 'UPI120005'],
  ['payment-002', 'student-001', 'Aarav Sharma', 'NS-2025-001', 'Grade 6', 'Transport Fees', 5000, '2025-09-12', 'Bank Transfer', 'NEFT500012'],
  ['payment-003', 'student-002', 'Mira Patel', 'NS-2025-002', 'Grade 7', 'Tuition Fees', 18000, '2025-09-06', 'UPI', 'UPI180006'],
  ['payment-004', 'student-003', 'Vivaan Gupta', 'NS-2025-003', 'Grade 5', 'Tuition Fees', 15000, '2025-09-07', 'Card', 'CARD150007'],
  ['payment-005', 'student-004', 'Ananya Iyer', 'NS-2025-004', 'Grade 6', 'Tuition Fees', 22000, '2025-09-08', 'Bank Transfer', 'NEFT220008'],
  ['payment-006', 'student-005', 'Reyansh Mehta', 'NS-2025-005', 'Grade 8', 'Tuition Fees', 19500, '2025-09-09', 'UPI', 'UPI195009'],
  ['payment-007', 'student-006', 'Isha Reddy', 'NS-2025-006', 'Grade 7', 'Examination Fees', 2500, '2025-09-10', 'Cash', 'CASH250010'],
  ['payment-008', 'student-007', 'Kabir Singh', 'NS-2025-007', 'Grade 9', 'Tuition Fees', 25000, '2025-09-11', 'Bank Transfer', 'NEFT250011'],
].map(([id, studentId, studentName, admissionNumber, className, category, amount, paymentDate, method, reference]) => ({
  id: id as string,
  studentId: studentId as string,
  studentName: studentName as string,
  admissionNumber: admissionNumber as string,
  className: className as string,
  category: category as string,
  amount: amount as number,
  paymentDate: paymentDate as string,
  method: method as FeePayment['method'],
  reference: reference as string,
  createdAt: now,
  updatedAt: now,
}))

export const demoExams: Exam[] = [
  ['exam-001', 'Term 1 Mathematics', 'Grade 6', 'Mathematics', '2025-10-08', 100, 40],
  ['exam-002', 'Term 1 Science', 'Grade 6', 'Science', '2025-10-10', 100, 40],
  ['exam-003', 'Term 1 English', 'Grade 7', 'English', '2025-10-12', 80, 32],
  ['exam-004', 'Term 1 Social Studies', 'Grade 8', 'Social Studies', '2025-10-15', 100, 40],
].map(([id, name, className, subject, examDate, maximumMarks, passingMarks]) => ({
  id: id as string,
  name: name as string,
  academicYear: '2025-26',
  className: className as string,
  subject: subject as string,
  examDate: examDate as string,
  maximumMarks: maximumMarks as number,
  passingMarks: passingMarks as number,
  createdAt: now,
  updatedAt: now,
}))

export const demoMarks: ExamMark[] = demoStudents.slice(0, 6).map((record, index) => {
  const marks = [92, 84, 76, 68, 54, 36][index]
  return {
    id: `mark-${index + 1}`,
    examId: 'exam-001',
    studentId: record.id,
    studentName: record.fullName,
    marks,
    maximumMarks: 100,
    grade: marks >= 90 ? 'A+' : marks >= 80 ? 'A' : marks >= 70 ? 'B+' : marks >= 60 ? 'B' : marks >= 50 ? 'C' : 'D',
    result: marks >= 40 ? 'Pass' : 'Fail',
    createdAt: now,
    updatedAt: now,
  }
})

export const demoInventory: InventoryItem[] = [
  ['inventory-001', 'Student Desks', 'FURN-001', 'Furniture', 42, 3200, 'Campus Furnishers', 'Block A'],
  ['inventory-002', 'Dell Desktop Computers', 'COMP-001', 'Computers', 18, 46000, 'TechWorld Pune', 'Computer Lab'],
  ['inventory-003', 'Science Lab Microscopes', 'LAB-001', 'Laboratory Equipment', 5, 8500, 'EduLab Instruments', 'Science Lab'],
  ['inventory-004', 'Football Sets', 'SPORT-001', 'Sports Equipment', 4, 4200, 'SportsLine India', 'Sports Store'],
  ['inventory-005', 'Library Reference Books', 'BOOK-001', 'Books', 120, 650, 'Sagar Publications', 'Library'],
  ['inventory-006', 'Whiteboard Markers', 'STAT-001', 'Stationery', 3, 95, 'OfficeMart', 'Stationery Store'],
].map(([id, itemName, itemCode, category, quantity, unitPrice, supplier, location]) => ({
  id: id as string,
  itemName: itemName as string,
  itemCode: itemCode as string,
  category: category as string,
  quantity: quantity as number,
  unitPrice: unitPrice as number,
  supplier: supplier as string,
  location: location as string,
  status: (quantity as number) <= 5 ? 'Low Stock' : 'Available',
  createdAt: now,
  updatedAt: now,
}))

export const demoStaff: StaffMember[] = [
  ['staff-001', 'Kavita Rao', 'EMP-001', 'Senior Mathematics Teacher', 'Academics', '9876500010', 'Teacher'],
  ['staff-002', 'Arun Kulkarni', 'EMP-002', 'Science Teacher', 'Academics', '9876500011', 'Teacher'],
  ['staff-003', 'Nisha Khan', 'EMP-003', 'Social Studies Teacher', 'Academics', '9876500012', 'Teacher'],
  ['staff-004', 'Rahul Mehta', 'EMP-004', 'Principal', 'Administration', '9876500013', 'Principal'],
  ['staff-005', 'Pooja Shah', 'EMP-005', 'Accounts Officer', 'Finance', '9876500014', 'Accountant'],
  ['staff-006', 'Vikram Patil', 'EMP-006', 'Office Administrator', 'Administration', '9876500015', 'Office Staff'],
].map(([id, name, employeeId, designation, department, contact, role]) => ({
  id: id as string,
  name: name as string,
  employeeId: employeeId as string,
  designation: designation as string,
  department: department as string,
  contact: contact as string,
  role: role as StaffMember['role'],
  status: 'Active',
  createdAt: now,
  updatedAt: now,
}))
