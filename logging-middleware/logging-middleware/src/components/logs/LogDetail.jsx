import LevelBadge from '../ui/LevelBadge'
import StatusDot from '../ui/StatusDot'
import styles from './LogDetail.module.css'

export default function LogDetail({ log, onClose }) {
  if (!log) return (
    <div className={styles.empty}>
      <span>Select a log entry to inspect</span>
    </div>
  )

  const fields = [
    { label: 'Log ID',    value: log.logID ?? '—',        mono: true  },
    { label: 'Timestamp', value: new Date(log.timestamp).toISOString(), mono: true },
    { label: 'Stack',     value: log.stack,                mono: true  },
    { label: 'Level',     value: <LevelBadge level={log.level} /> },
    { label: 'Package',   value: log.package,              mono: true  },
    { label: 'Status',    value: <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><StatusDot status={log.status} />{log.status}</span> },
    { label: 'Message',   value: log.message,              wide: true  },
    log.error        && { label: 'Network error', value: log.error, mono: true, warn: true },
    log.serverMessage && { label: 'Server reply', value: log.serverMessage, mono: true },
  ].filter(Boolean)

  return (
    <div className={styles.panel}>
      <div className={styles.header}>
        <span className={styles.headerTitle}>Log detail</span>
        <button className={styles.close} onClick={onClose} aria-label="Close detail">✕</button>
      </div>
      <dl className={styles.list}>
        {fields.map(({ label, value, mono, wide, warn }) => (
          <div key={label} className={`${styles.item} ${wide ? styles.wide : ''}`}>
            <dt className={styles.label}>{label}</dt>
            <dd className={`${styles.value} ${mono ? styles.mono : ''} ${warn ? styles.warn : ''}`}>
              {value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
