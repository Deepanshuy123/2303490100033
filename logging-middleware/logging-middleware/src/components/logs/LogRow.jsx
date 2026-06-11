import LevelBadge from '../ui/LevelBadge'
import StatusDot from '../ui/StatusDot'
import styles from './LogRow.module.css'

function fmt(ts) {
  const d = new Date(ts)
  return d.toLocaleTimeString('en-US', { hour12: false }) + '.' +
    String(d.getMilliseconds()).padStart(3, '0')
}

export default function LogRow({ log, onClick, selected }) {
  return (
    <button
      className={`${styles.row} ${selected ? styles.selected : ''}`}
      onClick={() => onClick(log)}
      aria-pressed={selected}
    >
      <StatusDot status={log.status} />
      <span className={styles.time}>{fmt(log.timestamp)}</span>
      <LevelBadge level={log.level} />
      <span className={styles.stack}>{log.stack}</span>
      <span className={styles.pkg}>{log.package}</span>
      <span className={styles.msg}>{log.message}</span>
    </button>
  )
}
