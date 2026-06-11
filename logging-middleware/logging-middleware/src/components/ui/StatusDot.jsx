import styles from './StatusDot.module.css'

const MAP = {
  pending: { color: 'var(--level-warn)',    title: 'Pending'  },
  success: { color: 'var(--level-success)', title: 'Sent'     },
  failed:  { color: 'var(--level-error)',   title: 'Failed'   },
}

export default function StatusDot({ status }) {
  const s = MAP[status] ?? MAP.pending
  return (
    <span
      className={styles.dot}
      style={{ background: s.color }}
      title={s.title}
      aria-label={s.title}
    />
  )
}
