import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { Sidebar } from './Sidebar'
import { TopNavbar } from './TopNavbar'

export function AppLayout() {
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  return (
    <div className={`app-shell ${collapsed ? 'shell-collapsed' : ''}`}>
      <div className="desktop-sidebar"><Sidebar collapsed={collapsed} onToggle={() => setCollapsed((value) => !value)} /></div>
      {mobileOpen && (
        <div className="mobile-drawer">
          <button className="drawer-backdrop" aria-label="Close navigation" onClick={() => setMobileOpen(false)} />
          <Sidebar mobile onNavigate={() => setMobileOpen(false)} />
        </div>
      )}
      <div className="app-main">
        <TopNavbar onMenu={() => setMobileOpen(true)} />
        <main className="page-container"><Outlet /></main>
      </div>
    </div>
  )
}
