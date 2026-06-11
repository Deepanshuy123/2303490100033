import { useNotificationsContext } from '../../context/NotificationsContext'
import { Log } from '../../utils/logger'
import { TYPE_META } from '../../constants'
import './NotificationCard.css'

function formatTime(ts) {
  if (!ts) return '—'
  const d = new Date(ts)
  if (isNaN(d)) return ts
  const now = Date.now()
  const diff = (now - d.getTime()) / 1000

  if (diff < 60) return 'Just now'
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
}

export default function NotificationCard({ notification, showPriorityBadge = false }) {
  const { markAsRead } = useNotificationsContext()
  const type = notification.notification_type || 'Event'
  const meta = TYPE_META[type] || TYPE_META.Event
  const isUnread = !notification.is_read

  function handleClick() {
    if (isUnread) {
      markAsRead(notification.id)
      Log(
        'NotificationCard',
        'info',
        'campus-notifications/ui',
        `User opened notification id=${notification.id} type=${type}`
      )
    }
  }

  return (
    <div
      className={`notif-card${isUnread ? ' notif-card--unread' : ''}`}
      onClick={handleClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && handleClick()}
      aria-label={`${isUnread ? 'Unread ' : ''}${type} notification`}
    >
      <div className="notif-card__left">
        {isUnread && <span className="unread-dot" aria-label="Unread" />}
      </div>

      <div className="notif-card__body">
        <div className="notif-card__meta">
          <span className={`badge badge-${type.toLowerCase()}`}>{meta.label}</span>
          {showPriorityBadge && (
            <span className="priority-flag" title="Priority notification">⚡</span>
          )}
          <span className="notif-card__time">{formatTime(notification.created_at || notification.timestamp)}</span>
        </div>
        <p className="notif-card__title">
          {notification.title || notification.message || 'Untitled notification'}
        </p>
        {notification.description && (
          <p className="notif-card__desc">{notification.description}</p>
        )}
      </div>
    </div>
  )
}
