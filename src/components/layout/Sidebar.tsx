import { NavLink } from 'react-router-dom'
import { GraduationCap, PanelLeftClose, PanelLeftOpen } from 'lucide-react'
import { navigationItems } from '../../constants/navigation'

export function Sidebar({ collapsed, onToggle, mobile = false, onNavigate }: {
  collapsed?: boolean
  onToggle?: () => void
  mobile?: boolean
  onNavigate?: () => void
}) {
  return (
    <aside className={`sidebar ${collapsed ? 'sidebar-collapsed' : ''} ${mobile ? 'sidebar-mobile' : ''}`}>
      <div className="sidebar-brand">
        <div className="brand-copy">
          <div className="brand-mark"><GraduationCap size={23} /></div>
          {!collapsed && <div><strong>School</strong><span>SCHOOL MANAGEMENT</span></div>}
        </div>
        {!mobile && (
          <button
            className="sidebar-toggle"
            onClick={onToggle}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}
          </button>
        )}
      </div>
      <nav className="sidebar-nav" aria-label="Primary navigation">
        {navigationItems.map(({ label, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            onClick={onNavigate}
            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
            title={collapsed ? label : undefined}
          >
            <Icon size={19} />
            {!collapsed && <span>{label}</span>}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
