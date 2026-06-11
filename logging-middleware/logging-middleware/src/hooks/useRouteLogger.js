import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { Log } from '../utils/logger'

export function useRouteLogger() {
  const location = useLocation()
  const prevRef  = useRef(null)

  useEffect(() => {
    const from = prevRef.current
    const to   = location.pathname

    if (from === null) {
      Log('frontend', 'info', 'page', `App loaded at route: ${to}`)
    } else if (from !== to) {
      Log('frontend', 'debug', 'page', `Route changed: ${from} → ${to}`)
    }

    prevRef.current = to
  }, [location.pathname])
}
