import { useEffect, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { useLogStore } from '../context/LogContext'
import { Log } from '../utils/logger'
import LevelBadge from '../components/ui/LevelBadge'
import StatusDot from '../components/ui/StatusDot'
import EmptyState from '../components/ui/EmptyState'
import styles from './Dashboard.module.css'

function StatCard({ label, value, color }) {
  return (
    <div className={styles.statCard}>
      <span className={styles.statLabel}>{label}</span>
      <span className={styles.statValue} style={{ color }}>{value}</span>
    </div>
  )
}

export default function Dashboard() {
  const { logs } = useLogStore()
  const navigate = useNavigate()

  useEffect(() => {
    Log('frontend', 'info', 'page', 'Dashboard mounted — rendering overview metrics and recent log activity')
  }, [])

  const stats = useMemo(() => {
    const counts = { debug: 0, info: 0, warn: 0, error: 0, fatal: 0 }
    let sent = 0, failed = 0
    logs.forEach(l => {
      if (counts[l.level] !== undefined) counts[l.level]++
      if (l.status === 'success') sent++
      if (l.status === 'failed')  failed++
    })
    return { counts, sent, failed }
  }, [logs])

  const recent = logs.slice(0, 10)

  return (
    <div className={styles.page}>
      <section className={styles.statsGrid} aria-label="Log summary">
        <StatCard label="Total logs"  value={logs.length}        color="var(--text-primary)" />
        <StatCard label="Sent to API" value={stats.sent}         color="var(--level-success)" />
        <StatCard label="Failed"      value={stats.failed}       color="var(--level-error)" />
        <StatCard label="Errors"      value={stats.counts.error} color="var(--level-error)" />
        <StatCard label="Warnings"    value={stats.counts.warn}  color="var(--level-warn)" />
        <StatCard label="Debug"       value={stats.counts.debug} color="var(--level-debug)" />
      </section>

      <section className={styles.card}>
        <div className={styles.cardHeader}>
          <h2 className={styles.cardTitle}>Recent activity</h2>
          <button
            className={styles.viewAll}
            onClick={() => {
              Log('frontend', 'debug', 'component', 'Dashboard → "View all logs" button clicked')
              navigate('/history')
            }}
          >
            View all →
          </button>
        </div>
        {recent.length === 0 ? (
          <EmptyState
            icon="≡"
            title="No logs yet"
            description="Generate your first log using the Log Generator page."
            action={
              <button
                className={styles.cta}
                onClick={() => navigate('/generator')}
              >
                Open generator
              </button>
            }
          />
        ) : (
          <div className={styles.recentList}>
            {recent.map(log => (
              <div key={log.id} className={styles.recentRow}>
                <StatusDot status={log.status} />
                <LevelBadge level={log.level} />
                <span className={styles.recentPkg}>{log.package}</span>
                <span className={styles.recentMsg}>{log.message}</span>
                <span className={styles.recentTime}>
                  {new Date(log.timestamp).toLocaleTimeString('en-US', { hour12: false })}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className={styles.card}>
        <h2 className={styles.cardTitle} style={{ marginBottom: 16 }}>Level breakdown</h2>
        <div className={styles.levelBars}>
          {Object.entries(stats.counts).map(([lvl, count]) => {
            const pct = logs.length ? Math.round((count / logs.length) * 100) : 0
            return (
              <div key={lvl} className={styles.levelBar}>
                <LevelBadge level={lvl} />
                <div className={styles.barTrack}>
                  <div
                    className={styles.barFill}
                    style={{
                      width: `${pct}%`,
                      background: `var(--level-${lvl})`,
                    }}
                  />
                </div>
                <span className={styles.barCount}>{count}</span>
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}
