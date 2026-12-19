import { Bell, Menu, Search, Settings, UserRound } from 'lucide-react'

export function TopNavbar({ onMenu }: { onMenu: () => void }) {
  return (
    <header className="top-navbar">
      <button className="icon-button mobile-menu" onClick={onMenu} aria-label="Open navigation menu">
        <Menu size={21} />
      </button>
      <div className="navbar-search">
        <Search size={17} aria-hidden="true" />
        <input aria-label="Global search" placeholder="Search students, staff, records..." />
      </div>
      <div className="navbar-actions">
        <select aria-label="Academic year" defaultValue="2025-26">
          <option>2025-26</option>
          <option>2024-25</option>
        </select>
        <button className="icon-button" aria-label="Notifications"><Bell size={19} /></button>
        <button className="icon-button" aria-label="Settings"><Settings size={19} /></button>
        <div className="profile-chip">
          <div><UserRound size={18} /></div>
          <span><strong>Admin User</strong><small>Administrator</small></span>
        </div>
      </div>
    </header>
  )
}
