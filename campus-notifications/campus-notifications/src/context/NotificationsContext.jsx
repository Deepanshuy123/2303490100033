import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { subscribe, getAll } from '../utils/logger'
import { Log } from '../utils/logger'

const NotificationsContext = createContext(null)

export function NotificationsProvider({ children }) {
  const [logs, setLogs] = useState(() => getAll())
  const [notifications, setNotifications] = useState([])
  const [priorityNotifications, setPriorityNotifications] = useState([])
  const [unreadCount, setUnreadCount] = useState(0)

  // Subscribe to logger updates
  useEffect(() => {
    const unsub = subscribe((updated) => setLogs(updated))
    return unsub
  }, [])

  const markAsRead = useCallback((id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, is_read: true } : n))
    )
    setPriorityNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, is_read: true } : n))
    )
    Log('NotificationsContext', 'info', 'campus-notifications/context', `Notification ${id} marked as read`)
  }, [])

  const markAllRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, is_read: true })))
    setPriorityNotifications((prev) => prev.map((n) => ({ ...n, is_read: true })))
    Log('NotificationsContext', 'info', 'campus-notifications/context', 'All notifications marked as read')
  }, [])

  // Keep unread count in sync
  useEffect(() => {
    const count = notifications.filter((n) => !n.is_read).length
    setUnreadCount(count)
  }, [notifications])

  return (
    <NotificationsContext.Provider
      value={{
        logs,
        notifications,
        setNotifications,
        priorityNotifications,
        setPriorityNotifications,
        unreadCount,
        markAsRead,
        markAllRead,
      }}
    >
      {children}
    </NotificationsContext.Provider>
  )
}

export function useNotificationsContext() {
  const ctx = useContext(NotificationsContext)
  if (!ctx) throw new Error('useNotificationsContext must be used inside NotificationsProvider')
  return ctx
}
