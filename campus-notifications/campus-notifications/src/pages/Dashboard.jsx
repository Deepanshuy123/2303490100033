import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useNotificationsContext } from '../context/NotificationsContext'
import { useNotifications } from '../hooks/useNotifications'
import { usePriorityNotifications } from '../hooks/usePriorityNotifications'
import { Log } from '../utils/logger'
import NotificationCard from '../components/notifications/NotificationCard'
import StatCard from '../components/common/StatCard'
import PageHeader from '../components/common/PageHeader'
import './Dashboard.css'

export default function Dashboard() {
  const { unreadCount, logs } = useNotificationsContext()
  const { notifications, loading: nLoading } = useNotifications({ limit: 5 })
  const { priorityNotifications, loading: pLoading } = usePriorityNotifications(5)

  useEffect(() => {
    Log('Dashboard', 'info', 'campus-notifications/pages', 'Dashboard mounted')
  }, [])

  const placementCount = notifications.filter((n) => n.notification_type === 'Placement').length
  const resultCount    = notifications.filter((n) => n.notification_type === 'Result').length
  const eventCount     = notifications.filter((n) => n.notification_type === 'Event').length

  return (
    <div className="dashboard">
      <PageHeader
        title="Dashboard"
        subtitle="Campus notification overview"
      />

      {/* Stats row */}
      <div className="dashboard__stats">
        <StatCard label="Unread" value={unreadCount} sub="needs your attention" accent="#6366f1" />
        <StatCard label="Placements" value={placementCount} accent="#7c3aed" />
        <StatCard label="Results" value={resultCount} accent="#0891b2" />
        <StatCard label="Events" value={eventCount} accent="#d97706" />
        <StatCard label="Log entries" value={logs.length} sub="this session" />
      </div>

      {/* Two column layout */}
      <div className="dashboard__grid">
        {/* Priority section */}
        <section className="dashboard__section card">
          <div className="section-header">
            <h2 className="section-title">⚡ Priority Inbox</h2>
            <Link to="/priority" className="section-link">View all →</Link>
          </div>
          {pLoading ? (
            <div className="section-loading"><span className="spinner" /></div>
          ) : priorityNotifications.length === 0 ? (
            <div className="empty-state">
              <h3>No priority notifications</h3>
              <p>Check back when new updates arrive.</p>
            </div>
          ) : (
            <div className="section-list">
              {priorityNotifications.map((n) => (
                <NotificationCard key={n.id} notification={n} showPriorityBadge />
              ))}
            </div>
          )}
        </section>

        {/* Recent section */}
        <section className="dashboard__section card">
          <div className="section-header">
            <h2 className="section-title">🔔 Recent</h2>
            <Link to="/notifications" className="section-link">View all →</Link>
          </div>
          {nLoading ? (
            <div className="section-loading"><span className="spinner" /></div>
          ) : notifications.length === 0 ? (
            <div className="empty-state">
              <h3>No notifications yet</h3>
              <p>New campus events will appear here.</p>
            </div>
          ) : (
            <div className="section-list">
              {notifications.slice(0, 5).map((n) => (
                <NotificationCard key={n.id} notification={n} />
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Recent logs preview */}
      <section className="card dashboard__logs">
        <div className="section-header">
          <h2 className="section-title">📋 Recent Log Events</h2>
          <Link to="/logs" className="section-link">View all →</Link>
        </div>
        {logs.length === 0 ? (
          <p className="logs-empty">No log entries yet this session.</p>
        ) : (
          <div className="logs-preview">
            {logs.slice(0, 6).map((entry) => (
              <div key={entry.id} className={`log-row log-row--${entry.level}`}>
                <span className={`level-chip level-${entry.level}`}>{entry.level}</span>
                <span className="log-row__stack">{entry.stack}</span>
                <span className="log-row__msg">{entry.message}</span>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
