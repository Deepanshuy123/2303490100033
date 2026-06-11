import { NavLink, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { useNotificationsContext } from '../../context/NotificationsContext'
import { Log } from '../../utils/logger'
import './Layout.css'

const NAV_ITEMS = [
  { to: '/',               label: 'Dashboard',        icon: '⌂' },
  { to: '/notifications',  label: 'All Notifications', icon: '🔔' },
  { to: '/priority',       label: 'Priority Inbox',    icon: '⚡' },
  { to: '/logs',           label: 'System Logs',       icon: '📋' },
]

export default function Layout({ children }) {
  const location = useLocation()
  const { unreadCount } = useNotificationsContext()

  useEffect(() => {
    Log(
      'Layout',
      'debug',
      'campus-notifications/router',
      `Route changed to ${location.pathname}`
    )
  }, [location.pathname])

  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="brand-logo">CN</div>
          <div className="brand-text">
            <span className="brand-title">Campus</span>
            <span className="brand-sub">Notifications</span>
          </div>
        </div>
        <nav className="sidebar-nav">
          {NAV_ITEMS.map(({ to, label, icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `nav-item${isActive ? ' nav-item--active' : ''}`
              }
            >
              <span className="nav-icon">{icon}</span>
              <span className="nav-label">{label}</span>
              {to === '/notifications' && unreadCount > 0 && (
                <span className="nav-badge">{unreadCount}</span>
              )}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-footer">
          <span className="sidebar-footer-text">AffordMed · Stage 2</span>
        </div>
      </aside>

      <main className="main-content">
        <div className="page-wrapper animate-in">{children}</div>
      </main>
    </div>
  )
}
