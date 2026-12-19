import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { AppLayout } from '../components/layout/AppLayout'

const DashboardPage = lazy(() => import('../modules/dashboard/DashboardPage').then((module) => ({ default: module.DashboardPage })))
const StudentsPage = lazy(() => import('../modules/students/StudentsPage').then((module) => ({ default: module.StudentsPage })))
const StudentProfilePage = lazy(() => import('../modules/students/StudentProfilePage').then((module) => ({ default: module.StudentProfilePage })))
const AttendancePage = lazy(() => import('../modules/attendance/AttendancePage').then((module) => ({ default: module.AttendancePage })))
const TimetablePage = lazy(() => import('../modules/timetable/TimetablePage').then((module) => ({ default: module.TimetablePage })))
const FeesPage = lazy(() => import('../modules/fees/FeesPage').then((module) => ({ default: module.FeesPage })))
const ExamsPage = lazy(() => import('../modules/examinations/ExamsPage').then((module) => ({ default: module.ExamsPage })))
const ReportsPage = lazy(() => import('../modules/reports/ReportsPage').then((module) => ({ default: module.ReportsPage })))
const InventoryPage = lazy(() => import('../modules/inventory/InventoryPage').then((module) => ({ default: module.InventoryPage })))
const AdministrationPage = lazy(() => import('../modules/administration/AdministrationPage').then((module) => ({ default: module.AdministrationPage })))

export function AppRoutes() {
  return (
    <Suspense fallback={<div className="route-loading">Loading workspace...</div>}>
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/students" element={<StudentsPage />} />
          <Route path="/students/:id" element={<StudentProfilePage />} />
          <Route path="/attendance" element={<AttendancePage />} />
          <Route path="/attendance/history" element={<AttendancePage />} />
          <Route path="/timetable" element={<TimetablePage />} />
          <Route path="/fees" element={<FeesPage />} />
          <Route path="/fees/structures" element={<FeesPage />} />
          <Route path="/fees/payments" element={<FeesPage />} />
          <Route path="/examinations" element={<ExamsPage />} />
          <Route path="/examinations/marks" element={<ExamsPage />} />
          <Route path="/examinations/results" element={<ExamsPage />} />
          <Route path="/reports" element={<ReportsPage />} />
          <Route path="/inventory" element={<InventoryPage />} />
          <Route path="/inventory/history" element={<InventoryPage />} />
          <Route path="/administration" element={<AdministrationPage />} />
          <Route path="/administration/:section" element={<AdministrationPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </Suspense>
  )
}
