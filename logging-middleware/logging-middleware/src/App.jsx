import { Routes, Route } from 'react-router-dom'
import { useRouteLogger } from './hooks/useRouteLogger'
import Layout from './components/layout/Layout'
import Dashboard from './pages/Dashboard'
import LogGenerator from './pages/LogGenerator'
import LogHistory from './pages/LogHistory'
import Settings from './pages/Settings'

function AppRoutes() {
  useRouteLogger()
  return (
    <Layout>
      <Routes>
        <Route path="/"          element={<Dashboard />}    />
        <Route path="/generator" element={<LogGenerator />} />
        <Route path="/history"   element={<LogHistory />}   />
        <Route path="/settings"  element={<Settings />}     />
        <Route path="*"          element={<NotFound />}     />
      </Routes>
    </Layout>
  )
}

function NotFound() {
  return (
    <div style={{ padding: '48px 0', textAlign: 'center', color: 'var(--text-secondary)' }}>
      <div style={{ fontSize: 32, marginBottom: 12 }}>404</div>
      <p>Page not found.</p>
    </div>
  )
}

export default function App() {
  return <AppRoutes />
}
