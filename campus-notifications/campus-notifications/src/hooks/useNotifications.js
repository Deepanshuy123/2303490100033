import { useState, useEffect, useCallback } from 'react'
import { fetchNotifications } from '../services/notificationsService'
import { useNotificationsContext } from '../context/NotificationsContext'
import { Log } from '../utils/logger'

export function useNotifications({ notification_type = '', limit = 20 } = {}) {
  const { notifications, setNotifications } = useNotificationsContext()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [page, setPage] = useState(1)
  const [hasMore, setHasMore] = useState(true)
  const [total, setTotal] = useState(0)

  const load = useCallback(
    async (pageNum = 1, replace = true) => {
      setLoading(true)
      setError(null)

      Log(
        'useNotifications',
        'debug',
        'campus-notifications/hook',
        `Loading page ${pageNum} — type="${notification_type || 'all'}", limit=${limit}`
      )

      try {
        const data = await fetchNotifications({
          page: pageNum,
          limit,
          notification_type,
        })

        const incoming = data?.notifications ?? []
        const totalCount = data?.total ?? incoming.length

        setTotal(totalCount)
        setHasMore(incoming.length === limit)

        setNotifications((prev) =>
          replace ? incoming : [...prev, ...incoming]
        )

        Log(
          'useNotifications',
          'success',
          'campus-notifications/hook',
          `Loaded ${incoming.length} notifications (total=${totalCount})`
        )
      } catch (err) {
        setError(err.message || 'Failed to load notifications')
        Log(
          'useNotifications',
          'error',
          'campus-notifications/hook',
          `Load error: ${err.message}`
        )
      } finally {
        setLoading(false)
      }
    },
    [notification_type, limit, setNotifications]
  )

  useEffect(() => {
    setPage(1)
    load(1, true)
  }, [notification_type, limit, load])

  const loadMore = useCallback(() => {
    const next = page + 1
    setPage(next)
    load(next, false)
  }, [page, load])

  const refresh = useCallback(() => {
    setPage(1)
    load(1, true)
  }, [load])

  return { notifications, loading, error, hasMore, total, page, loadMore, refresh }
}
