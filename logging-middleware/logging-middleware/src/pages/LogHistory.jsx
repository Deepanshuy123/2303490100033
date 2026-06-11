import { useEffect, useState } from 'react'
import { useLogStore } from '../context/LogContext'
import { Log } from '../utils/logger'
import { useLogFilter } from '../hooks/useLogFilter'
import FilterBar from '../components/logs/FilterBar'
import LogRow from '../components/logs/LogRow'
import LogDetail from '../components/logs/LogDetail'
import EmptyState from '../components/ui/EmptyState'
import styles from './LogHistory.module.css'

export default function LogHistory() {
  const { logs, clearLogs } = useLogStore()
  const [selected, setSelected] = useState(null)
  const filter = useLogFilter(logs)

  useEffect(() => {
    Log('frontend', 'info', 'page', `LogHistory mounted — ${logs.length} entries in store`)
  }, [])

  function handleSelect(log) {
    Log('frontend', 'debug', 'component', `Log entry selected for inspection — id: ${log.id}, level: ${log.level}`)
    setSelected(prev => prev?.id === log.id ? null : log)
  }

  function handleClear() {
    Log('frontend', 'warn', 'state', 'User cleared all logs from in-memory store')
    clearLogs()
    setSelected(null)
  }

  return (
    <div className={styles.page}>
      <div className={styles.listPane}>
        <div className={styles.listHeader}>
          <h2 className={styles.listTitle}>Log history</h2>
          <button
            className={styles.clearBtn}
            onClick={handleClear}
            disabled={logs.length === 0}
          >
            Clear all
          </button>
        </div>
        <FilterBar
          {...filter}
          total={filter.filtered.length}
        />
        <div className={styles.tableHead}>
          <span />
          <span>Time</span>
          <span>Level</span>
          <span>Stack</span>
          <span>Package</span>
          <span>Message</span>
        </div>
        <div className={styles.rows}>
          {filter.filtered.length === 0 ? (
            <EmptyState
              icon="≡"
              title={logs.length === 0 ? 'No logs recorded' : 'No results match your filters'}
              description={logs.length === 0
                ? 'Logs generated anywhere in the app will appear here.'
                : 'Try adjusting your search or filter criteria.'}
            />
          ) : (
            filter.filtered.map(log => (
              <LogRow
                key={log.id}
                log={log}
                onClick={handleSelect}
                selected={selected?.id === log.id}
              />
            ))
          )}
        </div>
      </div>

      <div className={styles.detailPane}>
        <LogDetail log={selected} onClose={() => setSelected(null)} />
      </div>
    </div>
  )
}
