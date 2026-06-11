import { Routes, Route } from 'react-router-dom'
import { useEffect } from 'react'
import { Log } from './utils/logger'
import Layout from './components/layout/Layout'
import Dashboard from './pages/Dashboard'
import Notifications from './pages/Notifications'
import Priority from './pages/Priority'
import Logs from './pages/Logs'

export default function App() {
  useEffect(() => {
    Log('App', 'success', 'campus-notifications/app', 'React app mounted and router ready')
  }, [])

  return (
    <Layout>
      <Routes>
        <Route path="/"               element={<Dashboard />} />
        <Route path="/notifications"  element={<Notifications />} />
        <Route path="/priority"       element={<Priority />} />
        <Route path="/logs"           element={<Logs />} />
        <Route path="*"               element={<NotFound />} />
      </Routes>
    </Layout>
  )
}

function NotFound() {
  useEffect(() => {
    Log('App', 'warn', 'campus-notifications/router', 'User navigated to unknown route — 404')
  }, [])

  return (
    <div className="empty-state" style={{ marginTop: '80px' }}>
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10"/>
        <line x1="12" y1="8" x2="12" y2="12"/>
        <line x1="12" y1="16" x2="12.01" y2="16"/>
      </svg>
      <h3>Page not found</h3>
      <p>The route you're looking for doesn't exist.</p>
    </div>
  )
}
