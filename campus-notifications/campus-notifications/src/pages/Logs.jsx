import { useEffect, useState, useMemo } from 'react'
import { useNotificationsContext } from '../context/NotificationsContext'
import { clear, LOG_LEVELS } from '../utils/logger'
import { Log } from '../utils/logger'
import LogEntry from '../components/common/LogEntry'
import PageHeader from '../components/common/PageHeader'
import './Logs.css'

const LEVELS = ['', 'info', 'warn', 'error', 'debug', 'success']

export default function Logs() {
  const { logs } = useNotificationsContext()
  const [levelFilter, setLevelFilter] = useState('')
  const [search, setSearch] = useState('')

  useEffect(() => {
    Log('Logs', 'info', 'campus-notifications/pages', 'System Logs page mounted')
  }, [])

  const filtered = useMemo(() => {
    return logs.filter((e) => {
      const matchLevel = !levelFilter || e.level === levelFilter
      const matchSearch =
        !search ||
        e.message.toLowerCase().includes(search.toLowerCase()) ||
        e.stack.toLowerCase().includes(search.toLowerCase()) ||
        e.pkg.toLowerCase().includes(search.toLowerCase())
      return matchLevel && matchSearch
    })
  }, [logs, levelFilter, search])

  const counts = useMemo(() => {
    const c = {}
    logs.forEach((e) => { c[e.level] = (c[e.level] || 0) + 1 })
    return c
  }, [logs])

  function handleClear() {
    clear()
    Log('Logs', 'warn', 'campus-notifications/pages', 'User cleared all log entries')
  }

  return (
    <div className="logs-page">
      <PageHeader
        title="System Logs"
        subtitle={`${logs.length} entries this session`}
        actions={
          <button className="btn btn-danger" onClick={handleClear} disabled={logs.length === 0}>
            Clear logs
          </button>
        }
      />

      {/* Level summary chips */}
      <div className="logs-summary">
        {LEVELS.filter(Boolean).map((lvl) => (
          <button
            key={lvl}
            className={`logs-level-btn${levelFilter === lvl ? ' active' : ''}`}
            onClick={() => setLevelFilter(levelFilter === lvl ? '' : lvl)}
          >
            <span className={`level-chip level-${lvl}`}>{lvl}</span>
            <span className="logs-level-count">{counts[lvl] || 0}</span>
          </button>
        ))}
        {levelFilter && (
          <button className="btn btn-ghost logs-clear-filter" onClick={() => setLevelFilter('')}>
            ✕ Clear filter
          </button>
        )}
      </div>

      <input
        className="input logs-search"
        type="search"
        placeholder="Search by message, stack, or package…"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        aria-label="Search logs"
      />

      {filtered.length === 0 ? (
        <div className="empty-state">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
            <polyline points="14 2 14 8 20 8"/>
            <line x1="16" y1="13" x2="8" y2="13"/>
            <line x1="16" y1="17" x2="8" y2="17"/>
          </svg>
          <h3>No log entries</h3>
          <p>
            {search || levelFilter
              ? 'No logs match the current filter.'
              : 'Interact with the app to generate log events.'}
          </p>
        </div>
      ) : (
        <div className="logs-viewer card">
          {filtered.map((entry) => (
            <LogEntry key={entry.id} entry={entry} />
          ))}
        </div>
      )}
    </div>
  )
}
