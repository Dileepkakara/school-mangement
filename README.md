# School Management Software

A responsive React + TypeScript school CRM / ERP frontend for managing students, attendance, timetables, fees, examinations, reports, inventory and administration.

## Technology stack

- React 19 and TypeScript
- Vite
- Tailwind CSS 4
- React Router
- Lucide React
- Recharts
- React Hook Form and Zod
- LocalStorage persistence through a storage adapter

## Installation

```powershell
cd management-school
npm install
```

## Development

```powershell
npm run dev
```

The application is available at `http://localhost:5173`.

## Production build

```powershell
npm run build
npm run preview
```

## Modules

- **Dashboard:** dynamic KPI cards, enrollment, gender and payment summaries.
- **Student Records:** add, edit, archive, search, filter, paginate, export and view profiles.
- **Attendance:** daily class attendance, edit support and duplicate-safe save behavior.
- **Timetable:** class schedule management with teacher conflict validation.
- **Fees & Billing:** payment recording, outstanding-balance validation and printable receipts.
- **Examinations:** exam setup, marks entry, configurable grading and printable marksheets.
- **Reports:** stored-record metrics, charting, CSV export and print.
- **Inventory:** asset CRUD, stock adjustment, low-stock status and movement history.
- **Administration:** school profile, academic settings, staff records and permission-ready roles.

## Folder structure

```text
src/
  app/          Application entry and providers
  components/   Shared layout and UI components
  constants/    Navigation configuration
  hooks/        Reusable state and persistence hooks
  modules/      Feature pages
  routes/       Lazy-loaded route architecture
  services/     Module services and storage adapters
  styles/       Design tokens and responsive CSS
  types/        Strong TypeScript entity definitions
```

## Data storage

The current frontend phase stores records in browser LocalStorage through `StorageAdapter` and `localStorageAdapter`. Components do not access LocalStorage directly. Module services expose stable operations for future API integration.

LocalStorage is suitable for a frontend preview only and is not secure production storage.

## Backend integration

Replace `localStorageAdapter` with an API-backed adapter while keeping module service methods unchanged. Use `VITE_API_BASE_URL` from `.env.example` for the future REST endpoint.
