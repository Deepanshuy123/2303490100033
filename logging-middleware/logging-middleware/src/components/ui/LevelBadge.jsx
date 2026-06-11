import { LEVEL_META } from '../../constants/log'
import styles from './LevelBadge.module.css'

export default function LevelBadge({ level }) {
  const meta = LEVEL_META[level] ?? { color: 'var(--text-muted)', bg: 'transparent', label: level?.toUpperCase() }
  return (
    <span
      className={styles.badge}
      style={{ color: meta.color, background: meta.bg }}
    >
      {meta.label}
    </span>
  )
}
