import { useEffect, useState, useMemo } from 'react'
import { useNotifications } from '../hooks/useNotifications'
import { useNotificationsContext } from '../context/NotificationsContext'
import { Log } from '../utils/logger'
import NotificationCard from '../components/notifications/NotificationCard'
import FilterBar from '../components/notifications/FilterBar'
import PageHeader from '../components/common/PageHeader'
import './Notifications.css'

export default function Notifications() {
  const [typeFilter, setTypeFilter] = useState('')
  const [search, setSearch] = useState('')
  const { markAllRead, unreadCount } = useNotificationsContext()

  const { notifications, loading, error, hasMore, loadMore, refresh, total } =
    useNotifications({ notification_type: typeFilter, limit: 20 })

  useEffect(() => {
    Log(
      'Notifications',
      'info',
      'campus-notifications/pages',
      `Notifications page mounted — type="${typeFilter || 'all'}"`
    )
  }, [])

  useEffect(() => {
    if (typeFilter) {
      Log(
        'Notifications',
        'debug',
        'campus-notifications/pages',
        `Filter changed to type="${typeFilter}"`
      )
    }
  }, [typeFilter])

  const filtered = useMemo(() => {
    if (!search.trim()) return notifications
    const q = search.toLowerCase()
    return notifications.filter(
      (n) =>
        (n.title || '').toLowerCase().includes(q) ||
        (n.message || '').toLowerCase().includes(q) ||
        (n.description || '').toLowerCase().includes(q)
    )
  }, [notifications, search])

  function handleMarkAll() {
    markAllRead()
    Log(
      'Notifications',
      'info',
      'campus-notifications/pages',
      'User marked all notifications as read'
    )
  }

  return (
    <div className="notifs-page">
      <PageHeader
        title="All Notifications"
        subtitle={total ? `${total} total · ${unreadCount} unread` : 'Campus updates'}
        actions={
          unreadCount > 0 && (
            <button className="btn btn-ghost" onClick={handleMarkAll}>
              Mark all read
            </button>
          )
        }
      />

      <FilterBar
        type={typeFilter}
        onTypeChange={setTypeFilter}
        search={search}
        onSearchChange={setSearch}
        onRefresh={refresh}
        loading={loading}
      />

      {error && (
        <div className="error-banner" role="alert">
          <span>⚠</span>
          {error} — check if the notifications API is reachable.
        </div>
      )}

      <div className="notifs-list">
        {filtered.length === 0 && !loading ? (
          <div className="empty-state">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0" />
            </svg>
            <h3>No notifications found</h3>
            <p>
              {search
                ? `No results for "${search}". Try a different search.`
                : 'No notifications match the current filter.'}
            </p>
          </div>
        ) : (
          filtered.map((n) => <NotificationCard key={n.id} notification={n} />)
        )}

        {loading && (
          <div className="notifs-loading">
            <span className="spinner" />
            <span>Loading notifications…</span>
          </div>
        )}

        {hasMore && !loading && filtered.length > 0 && (
          <button className="btn btn-ghost notifs-load-more" onClick={loadMore}>
            Load more
          </button>
        )}
      </div>
    </div>
  )
}
