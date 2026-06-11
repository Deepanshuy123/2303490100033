import { useEffect, useState } from 'react'
import { LOG_API_URL, STACKS, LEVELS, ALL_PACKAGES } from '../constants/log'
import { Log } from '../utils/logger'
import styles from './Settings.module.css'

export default function Settings() {
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    Log('frontend', 'info', 'page', 'Settings page mounted — user viewing API configuration and field constraints')
  }, [])

  function handleSave(e) {
    e.preventDefault()
    Log('frontend', 'info', 'config', 'Settings saved — no mutable config in this session, UI acknowledged')
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  return (
    <div className={styles.page}>
      <div className={styles.section}>
        <h2 className={styles.heading}>API configuration</h2>
        <div className={styles.row}>
          <div className={styles.field}>
            <label>Endpoint (POST)</label>
            <code className={styles.code}>{LOG_API_URL}</code>
          </div>
        </div>
        <div className={styles.row}>
          <InfoBlock label="Authentication" value="Protected route — credentials managed server-side" />
          <InfoBlock label="Content-Type" value="application/json" />
          <InfoBlock label="Method" value="POST" />
        </div>
      </div>

      <div className={styles.section}>
        <h2 className={styles.heading}>Accepted field values</h2>
        <div className={styles.row}>
          <FieldBlock label="stack" values={STACKS} color="var(--level-warn)" />
          <FieldBlock label="level" values={LEVELS} color="var(--level-error)" />
          <FieldBlock label="package" values={ALL_PACKAGES} color="var(--level-info)" />
        </div>
        <p className={styles.note}>All field values must be lowercase. The API rejects requests with unrecognized values.</p>
      </div>

      <div className={styles.section}>
        <h2 className={styles.heading}>Request / response schema</h2>
        <div className={styles.schemaGrid}>
          <div>
            <p className={styles.schemaLabel}>Request body</p>
            <pre className={styles.pre}>{`{
  "stack":   "frontend",
  "level":   "error",
  "package": "api",
  "message": "Human-readable context"
}`}</pre>
          </div>
          <div>
            <p className={styles.schemaLabel}>Response (200)</p>
            <pre className={styles.pre}>{`{
  "logID":   "a4aad02e-19d0-4153-…",
  "message": "log created successfully"
}`}</pre>
          </div>
        </div>
      </div>

      <div className={styles.section}>
        <h2 className={styles.heading}>About</h2>
        <p className={styles.about}>
          logging-middleware is a frontend-only logging middleware dashboard. It implements{' '}
          <code>Log(stack, level, package, message)</code> as a reusable utility
          that posts every call to the AffordMed evaluation server and mirrors
          entries into an in-memory store for live inspection.
        </p>
        <form onSubmit={handleSave} style={{ marginTop: 16 }}>
          <button type="submit" className={styles.saveBtn}>
            {saved ? '✓ Saved' : 'Acknowledge settings'}
          </button>
        </form>
      </div>
    </div>
  )
}

function InfoBlock({ label, value }) {
  return (
    <div className={styles.infoBlock}>
      <span className={styles.infoLabel}>{label}</span>
      <span className={styles.infoValue}>{value}</span>
    </div>
  )
}

function FieldBlock({ label, values, color }) {
  return (
    <div className={styles.fieldBlock}>
      <span className={styles.fieldLabel}>{label}</span>
      <div className={styles.tags}>
        {values.map(v => (
          <span key={v} className={styles.tag} style={{ color, background: `${color}18` }}>{v}</span>
        ))}
      </div>
    </div>
  )
}
