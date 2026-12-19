import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { Button } from '../../components/common/Button'
import { Input } from '../../components/common/Input'
import type { Student } from '../../types/common.types'

const schema = z.object({
  fullName: z.string().min(2, 'Full name is required'),
  admissionNumber: z.string().min(3, 'Admission number is required'),
  dateOfBirth: z.string().min(1, 'Date of birth is required'),
  gender: z.enum(['Male', 'Female', 'Other']),
  bloodGroup: z.string().min(1, 'Blood group is required'),
  academicYear: z.string().min(1, 'Academic year is required'),
  className: z.string().min(1, 'Class is required'),
  section: z.string().min(1, 'Section is required'),
  rollNumber: z.string().min(1, 'Roll number is required'),
  admissionDate: z.string().min(1, 'Admission date is required'),
  fatherName: z.string().min(1, 'Father name is required'),
  motherName: z.string().min(1, 'Mother name is required'),
  guardianName: z.string().min(1, 'Guardian name is required'),
  contactNumber: z.string().min(10, 'Enter a valid contact number'),
  email: z.email('Enter a valid email'),
  address: z.string().min(3, 'Address is required'),
  city: z.string().min(1, 'City is required'),
  state: z.string().min(1, 'State is required'),
  pinCode: z.string().min(5, 'PIN code is required'),
  status: z.enum(['Active', 'Inactive', 'Archived']),
})

type FormValues = z.infer<typeof schema>

const defaults: FormValues = {
  fullName: '', admissionNumber: '', dateOfBirth: '', gender: 'Male', bloodGroup: '',
  academicYear: '2025-26', className: '', section: '', rollNumber: '', admissionDate: '',
  fatherName: '', motherName: '', guardianName: '', contactNumber: '', email: '',
  address: '', city: '', state: '', pinCode: '', status: 'Active',
}

export function StudentForm({ initial, onSubmit, onCancel }: {
  initial?: Student
  onSubmit: (values: FormValues) => void
  onCancel: () => void
}) {
  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormValues>({
    defaultValues: initial ? {
      fullName: initial.fullName, admissionNumber: initial.admissionNumber, dateOfBirth: initial.dateOfBirth,
      gender: initial.gender, bloodGroup: initial.bloodGroup, academicYear: initial.academicYear,
      className: initial.className, section: initial.section, rollNumber: initial.rollNumber,
      admissionDate: initial.admissionDate, fatherName: initial.fatherName, motherName: initial.motherName,
      guardianName: initial.guardianName, contactNumber: initial.contactNumber, email: initial.email,
      address: initial.address, city: initial.city, state: initial.state, pinCode: initial.pinCode,
      status: initial.status,
    } : defaults,
  })
  useEffect(() => {
    if (initial) reset({ ...initial })
  }, [initial, reset])

  const submit = handleSubmit((values) => {
    const result = schema.safeParse(values)
    if (result.success) onSubmit(result.data)
  })

  return (
    <form onSubmit={submit}>
      <div className="form-grid">
        <h3 className="form-section-title">Personal details</h3>
        <Input label="Full name" {...register('fullName')} error={errors.fullName?.message} />
        <Input label="Admission number" {...register('admissionNumber')} error={errors.admissionNumber?.message} />
        <Input label="Date of birth" type="date" {...register('dateOfBirth')} error={errors.dateOfBirth?.message} />
        <label className="field"><span className="field-label">Gender</span><select className="field-control" {...register('gender')}><option>Male</option><option>Female</option><option>Other</option></select></label>
        <Input label="Blood group" {...register('bloodGroup')} error={errors.bloodGroup?.message} />
        <Input label="Admission date" type="date" {...register('admissionDate')} error={errors.admissionDate?.message} />
        <h3 className="form-section-title">Academic details</h3>
        <Input label="Academic year" {...register('academicYear')} />
        <label className="field"><span className="field-label">Class</span><select className="field-control" {...register('className')}><option value="">Select class</option>{['Grade 1','Grade 2','Grade 3','Grade 4','Grade 5','Grade 6','Grade 7','Grade 8','Grade 9','Grade 10'].map((item) => <option key={item}>{item}</option>)}</select></label>
        <label className="field"><span className="field-label">Section</span><select className="field-control" {...register('section')}><option value="">Select section</option>{['A','B','C'].map((item) => <option key={item}>{item}</option>)}</select></label>
        <Input label="Roll number" {...register('rollNumber')} error={errors.rollNumber?.message} />
        <h3 className="form-section-title">Parent and guardian</h3>
        <Input label="Father name" {...register('fatherName')} error={errors.fatherName?.message} />
        <Input label="Mother name" {...register('motherName')} error={errors.motherName?.message} />
        <Input label="Guardian name" {...register('guardianName')} error={errors.guardianName?.message} />
        <Input label="Contact number" {...register('contactNumber')} error={errors.contactNumber?.message} />
        <Input label="Email" type="email" {...register('email')} error={errors.email?.message} />
        <h3 className="form-section-title">Address and status</h3>
        <Input label="Address" className="span-2" {...register('address')} error={errors.address?.message} />
        <Input label="City" {...register('city')} error={errors.city?.message} />
        <Input label="State" {...register('state')} error={errors.state?.message} />
        <Input label="PIN code" {...register('pinCode')} error={errors.pinCode?.message} />
        <label className="field"><span className="field-label">Status</span><select className="field-control" {...register('status')}><option>Active</option><option>Inactive</option><option>Archived</option></select></label>
      </div>
      <div className="form-actions">
        <Button variant="secondary" type="button" onClick={onCancel}>Cancel</Button>
        <Button type="submit">{initial ? 'Save changes' : 'Add student'}</Button>
      </div>
    </form>
  )
}
