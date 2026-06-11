import { useState, useEffect, useCallback } from 'react'
import { fetchPriorityNotifications } from '../services/notificationsService'
import { useNotificationsContext } from '../context/NotificationsContext'
import { Log } from '../utils/logger'

export function usePriorityNotifications(n = 10) {
  const { priorityNotifications, setPriorityNotifications } = useNotificationsContext()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const load = useCallback(async () => {
    setLoading(true)
    setError(null)

    Log(
      'usePriorityNotifications',
      'info',
      'campus-notifications/hook',
      `Fetching top ${n} priority notifications`
    )

    try {
      const top = await fetchPriorityNotifications(n)
      setPriorityNotifications(top)

      Log(
        'usePriorityNotifications',
        'success',
        'campus-notifications/hook',
        `Priority inbox loaded: ${top.length} items`
      )
    } catch (err) {
      setError(err.message || 'Failed to load priority notifications')
      Log(
        'usePriorityNotifications',
        'error',
        'campus-notifications/hook',
        `Priority load failed: ${err.message}`
      )
    } finally {
      setLoading(false)
    }
  }, [n, setPriorityNotifications])

  useEffect(() => {
    load()
  }, [load])

  return { priorityNotifications, loading, error, refresh: load }
}
