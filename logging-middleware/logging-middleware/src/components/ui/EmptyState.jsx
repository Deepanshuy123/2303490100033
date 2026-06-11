import styles from './EmptyState.module.css'

export default function EmptyState({ icon = '≡', title, description, action }) {
  return (
    <div className={styles.wrap}>
      <span className={styles.icon} aria-hidden="true">{icon}</span>
      <p className={styles.title}>{title}</p>
      {description && <p className={styles.desc}>{description}</p>}
      {action}
    </div>
  )
}
