import { useEffect, useState } from 'react'
import { usePriorityNotifications } from '../hooks/usePriorityNotifications'
import { Log } from '../utils/logger'
import NotificationCard from '../components/notifications/NotificationCard'
import PageHeader from '../components/common/PageHeader'
import { DEFAULT_PRIORITY_N_OPTIONS } from '../constants'
import './Priority.css'

export default function Priority() {
  const [n, setN] = useState(10)
  const { priorityNotifications, loading, error, refresh } = usePriorityNotifications(n)

  useEffect(() => {
    Log(
      'Priority',
      'info',
      'campus-notifications/pages',
      `Priority Inbox mounted — top-n=${n}`
    )
  }, [])

  useEffect(() => {
    Log(
      'Priority',
      'debug',
      'campus-notifications/pages',
      `Priority n changed to ${n} — refreshing`
    )
    refresh()
  }, [n])

  const placementItems = priorityNotifications.filter((p) => p.notification_type === 'Placement')
  const resultItems    = priorityNotifications.filter((p) => p.notification_type === 'Result')
  const eventItems     = priorityNotifications.filter((p) => p.notification_type === 'Event')

  return (
    <div className="priority-page">
      <PageHeader
        title="⚡ Priority Inbox"
        subtitle="Most important unread notifications, ranked by type weight and recency"
        actions={
          <div className="priority-controls">
            <label htmlFor="priority-n" className="priority-label">Show top</label>
            <select
              id="priority-n"
              className="select priority-select"
              value={n}
              onChange={(e) => {
                const val = Number(e.target.value)
                Log('Priority', 'debug', 'campus-notifications/pages', `User changed priority-n to ${val}`)
                setN(val)
              }}
              aria-label="Number of priority notifications to show"
            >
              {DEFAULT_PRIORITY_N_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
            <button
              className="btn btn-ghost"
              onClick={() => {
                Log('Priority', 'debug', 'campus-notifications/pages', 'User triggered manual refresh of priority inbox')
                refresh()
              }}
              disabled={loading}
              aria-label="Refresh priority notifications"
            >
              {loading ? <span className="spinner" /> : '↻ Refresh'}
            </button>
          </div>
        }
      />

      {/* Priority algorithm explanation card */}
      <div className="priority-info card">
        <p className="priority-info__text">
          <strong>Priority formula:</strong> Notifications are ranked by type weight
          (<span className="w-placement">Placement = 3</span>,{' '}
          <span className="w-result">Result = 2</span>,{' '}
          <span className="w-event">Event = 1</span>), then by read status (unread first),
          then by recency. The algorithm runs client-side over the latest 100 notifications.
        </p>
      </div>

      {error && (
        <div className="error-banner" role="alert">
          <span>⚠</span>
          {error} — the notifications service may be unavailable.
        </div>
      )}

      {loading && (
        <div className="priority-loading">
          <span className="spinner" />
          <span>Computing priority order…</span>
        </div>
      )}

      {!loading && priorityNotifications.length === 0 && !error && (
        <div className="empty-state">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
          </svg>
          <h3>Priority inbox is clear</h3>
          <p>All notifications have been read, or there's nothing to prioritise right now.</p>
        </div>
      )}

      {!loading && priorityNotifications.length > 0 && (
        <div className="priority-sections">
          {placementItems.length > 0 && (
            <section className="priority-section">
              <h2 className="priority-section__title badge badge-placement">
                Placements · {placementItems.length}
              </h2>
              <div className="priority-section__list">
                {placementItems.map((n, i) => (
                  <div key={n.id} className="priority-item">
                    <span className="priority-rank">#{i + 1}</span>
                    <div className="priority-item__card">
                      <NotificationCard notification={n} showPriorityBadge />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {resultItems.length > 0 && (
            <section className="priority-section">
              <h2 className="priority-section__title badge badge-result">
                Results · {resultItems.length}
              </h2>
              <div className="priority-section__list">
                {resultItems.map((n, i) => (
                  <div key={n.id} className="priority-item">
                    <span className="priority-rank">#{i + 1}</span>
                    <div className="priority-item__card">
                      <NotificationCard notification={n} showPriorityBadge />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {eventItems.length > 0 && (
            <section className="priority-section">
              <h2 className="priority-section__title badge badge-event">
                Events · {eventItems.length}
              </h2>
              <div className="priority-section__list">
                {eventItems.map((n, i) => (
                  <div key={n.id} className="priority-item">
                    <span className="priority-rank">#{i + 1}</span>
                    <div className="priority-item__card">
                      <NotificationCard notification={n} showPriorityBadge />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  )
}
