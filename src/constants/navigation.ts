import {
  BarChart3,
  CalendarDays,
  ClipboardCheck,
  GraduationCap,
  LayoutDashboard,
  Package,
  Settings,
  Users,
  WalletCards,
} from 'lucide-react'

export const navigationItems = [
  { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { label: 'Student Records', path: '/students', icon: Users },
  { label: 'Attendance', path: '/attendance', icon: ClipboardCheck },
  { label: 'Timetable', path: '/timetable', icon: CalendarDays },
  { label: 'Fees & Billing', path: '/fees', icon: WalletCards },
  { label: 'Marksheets & Exams', path: '/examinations', icon: GraduationCap },
  { label: 'Reports & Analytics', path: '/reports', icon: BarChart3 },
  { label: 'Assets & Inventory', path: '/inventory', icon: Package },
  { label: 'Administration', path: '/administration', icon: Settings },
] as const
