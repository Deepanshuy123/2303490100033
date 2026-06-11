import { Log } from '../utils/logger'

const BASE_URL = 'http://4.224.186.213/evaluation-service'

/**
 * fetchNotifications({ page, limit, notification_type })
 * Fetches paginated notifications from the campus API.
 */
async function fetchNotifications({ page = 1, limit = 20, notification_type = '' } = {}) {
  const params = new URLSearchParams({ page, limit })
  if (notification_type) params.set('notification_type', notification_type)

  const url = `${BASE_URL}/notifications?${params.toString()}`

  Log('notificationsService', 'debug', 'campus-notifications/api', `GET ${url}`)

  try {
    const res = await fetch(url)

    if (!res.ok) {
      Log(
        'notificationsService',
        'error',
        'campus-notifications/api',
        `HTTP ${res.status} from notifications endpoint`
      )
      throw new Error(`Request failed with status ${res.status}`)
    }

    const data = await res.json()

    Log(
      'notificationsService',
      'success',
      'campus-notifications/api',
      `Fetched ${data?.notifications?.length ?? 0} notifications (page ${page}, type="${notification_type || 'all'}")`
    )

    return data
  } catch (err) {
    Log(
      'notificationsService',
      'error',
      'campus-notifications/api',
      `Fetch failed: ${err.message}`
    )
    throw err
  }
}

/**
 * fetchPriorityNotifications(n)
 * Returns the top-n priority notifications sorted by weight + recency.
 * Priority: Placement > Result > Event
 */
async function fetchPriorityNotifications(n = 10) {
  Log(
    'notificationsService',
    'info',
    'campus-notifications/priority',
    `Fetching top ${n} priority notifications`
  )

  try {
    // Fetch a generous pool to calculate priority from
    const data = await fetchNotifications({ page: 1, limit: 100 })
    const notifications = data?.notifications ?? []

    const WEIGHT = { Placement: 3, Result: 2, Event: 1 }

    const scored = notifications.map((n) => ({
      ...n,
      _score:
        (WEIGHT[n.notification_type] ?? 0) * 1000 +
        (n.is_read ? 0 : 500) +
        new Date(n.created_at || n.timestamp || 0).getTime() / 1e10,
    }))

    const top = scored
      .sort((a, b) => b._score - a._score)
      .slice(0, n)
      .map(({ _score, ...rest }) => rest)

    Log(
      'notificationsService',
      'success',
      'campus-notifications/priority',
      `Resolved top ${top.length} priority notifications`
    )

    return top
  } catch (err) {
    Log(
      'notificationsService',
      'error',
      'campus-notifications/priority',
      `Priority fetch failed: ${err.message}`
    )
    throw err
  }
}

export { fetchNotifications, fetchPriorityNotifications }
