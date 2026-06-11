import { NavLink, useLocation } from 'react-router-dom'
import styles from './Layout.module.css'

const NAV = [
  { to: '/',          icon: '⬡', label: 'Dashboard'   },
  { to: '/generator', icon: '⊕', label: 'Log Generator' },
  { to: '/history',   icon: '≡', label: 'Log History'  },
  { to: '/settings',  icon: '⚙', label: 'Settings'     },
]

export default function Layout({ children }) {
  const location = useLocation()
  const pageTitle = NAV.find(n => n.to === location.pathname)?.label ?? 'logging-middleware'

  return (
    <div className={styles.shell}>
      <nav className={styles.sidebar} aria-label="Main navigation">
        <div className={styles.brand}>
          <span className={styles.brandIcon}>◈</span>
          <span className={styles.brandName}>logging-middleware</span>
        </div>
        <ul className={styles.navList} role="list">
          {NAV.map(({ to, icon, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  `${styles.navItem} ${isActive ? styles.active : ''}`
                }
              >
                <span className={styles.navIcon} aria-hidden="true">{icon}</span>
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
        <div className={styles.sidebarFooter}>
          <span className={styles.apiDot} title="Evaluation server" />
          <span className={styles.apiLabel}>evaluation-service</span>
        </div>
      </nav>

      <div className={styles.main}>
        <header className={styles.topbar}>
          <h1 className={styles.pageTitle}>{pageTitle}</h1>
          <span className={styles.topbarBadge}>Frontend Only</span>
        </header>
        <main className={styles.content}>
          {children}
        </main>
      </div>
    </div>
  )
}
