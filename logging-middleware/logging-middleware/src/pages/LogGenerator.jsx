import { useEffect, useState } from 'react'
import { Log } from '../utils/logger'
import { STACKS, LEVELS, ALL_PACKAGES } from '../constants/log'
import LevelBadge from '../components/ui/LevelBadge'
import styles from './LogGenerator.module.css'

const QUICK_PRESETS = [
  { label: 'App startup',       stack: 'frontend', level: 'info',  pkg: 'page',    message: 'React app mounted, initial state hydrated from localStorage' },
  { label: 'API success',       stack: 'frontend', level: 'info',  pkg: 'api',     message: 'POST /evaluation-service/logs — response 200, logID received' },
  { label: 'API failure',       stack: 'frontend', level: 'error', pkg: 'api',     message: 'POST /evaluation-service/logs — network timeout after 5000ms' },
  { label: 'Validation fail',   stack: 'frontend', level: 'warn',  pkg: 'hook',    message: 'Form validation failed: message field is empty, submission blocked' },
  { label: 'Auth warning',      stack: 'frontend', level: 'warn',  pkg: 'auth',    message: 'Auth token expiring in 5 minutes, refresh initiated' },
  { label: 'State update',      stack: 'frontend', level: 'debug', pkg: 'state',   message: 'Log store updated: 47 entries in memory, oldest evicted' },
  { label: 'Config loaded',     stack: 'frontend', level: 'info',  pkg: 'config',  message: 'App config loaded: env=production, api_url=http://4.224.186.213' },
  { label: 'Fatal crash',       stack: 'frontend', level: 'fatal', pkg: 'middleware', message: 'Unhandled exception in error boundary — component tree unmounted' },
]

function validate(form) {
  const errors = {}
  if (!form.stack)   errors.stack   = 'Stack is required'
  if (!form.level)   errors.level   = 'Level is required'
  if (!form.pkg)     errors.pkg     = 'Package is required'
  if (!form.message.trim()) errors.message = 'Message cannot be empty'
  else if (form.message.trim().length < 10) errors.message = 'Message should be descriptive (≥10 chars)'
  return errors
}

export default function LogGenerator() {
  const [form, setForm] = useState({ stack: 'frontend', level: 'info', pkg: 'page', message: '' })
  const [errors, setErrors] = useState({})
  const [sending, setSending] = useState(false)
  const [lastResult, setLastResult] = useState(null)

  useEffect(() => {
    Log('frontend', 'info', 'page', 'LogGenerator page mounted — user opened log composition interface')
  }, [])

  function setField(k, v) {
    setForm(f => ({ ...f, [k]: v }))
    if (errors[k]) setErrors(e => ({ ...e, [k]: undefined }))
  }

  function applyPreset(preset) {
    Log('frontend', 'debug', 'component', `Quick preset selected: "${preset.label}"`)
    setForm({ stack: preset.stack, level: preset.level, pkg: preset.pkg, message: preset.message })
    setErrors({})
    setLastResult(null)
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const errs = validate(form)
    if (Object.keys(errs).length) {
      setErrors(errs)
      Log('frontend', 'warn', 'hook', `Log form validation failed: ${Object.values(errs).join('; ')}`)
      return
    }

    setSending(true)
    setLastResult(null)
    Log('frontend', 'debug', 'component', `Log form submitted — dispatching Log(${form.stack}, ${form.level}, ${form.pkg}, …)`)

    const result = await Log(form.stack, form.level, form.pkg, form.message.trim())
    setLastResult(result)
    setSending(false)

    if (result.status === 'success') {
      Log('frontend', 'info', 'page', `Manual log dispatched successfully — logID: ${result.logID}`)
      setForm(f => ({ ...f, message: '' }))
    }
  }

  return (
    <div className={styles.page}>
      <div className={styles.left}>
        <div className={styles.card}>
          <h2 className={styles.sectionTitle}>Compose a log</h2>
          <form onSubmit={handleSubmit} className={styles.form} noValidate>
            <div className={styles.row}>
              <div className={styles.field}>
                <label htmlFor="stack">Stack</label>
                <select id="stack" value={form.stack} onChange={e => setField('stack', e.target.value)}>
                  {STACKS.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
                {errors.stack && <span className={styles.err}>{errors.stack}</span>}
              </div>
              <div className={styles.field}>
                <label htmlFor="level">Level</label>
                <select id="level" value={form.level} onChange={e => setField('level', e.target.value)}>
                  {LEVELS.map(l => <option key={l} value={l}>{l}</option>)}
                </select>
                {errors.level && <span className={styles.err}>{errors.level}</span>}
              </div>
              <div className={styles.field}>
                <label htmlFor="pkg">Package</label>
                <select id="pkg" value={form.pkg} onChange={e => setField('pkg', e.target.value)}>
                  {ALL_PACKAGES.map(p => <option key={p} value={p}>{p}</option>)}
                </select>
                {errors.pkg && <span className={styles.err}>{errors.pkg}</span>}
              </div>
            </div>

            <div className={styles.field}>
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                rows={4}
                placeholder="Describe what is happening with full context — e.g. 'User session expired after 30min inactivity, redirect to /login'"
                value={form.message}
                onChange={e => setField('message', e.target.value)}
              />
              {errors.message && <span className={styles.err}>{errors.message}</span>}
            </div>

            <div className={styles.preview}>
              <span className={styles.previewLabel}>Preview</span>
              <code className={styles.previewCode}>
                Log(<span className={styles.s}>"{form.stack}"</span>,{' '}
                <LevelBadge level={form.level} />{' '}
                <span className={styles.s}>"{form.level}"</span>,{' '}
                <span className={styles.p}>"{form.pkg}"</span>,{' '}
                <span className={styles.m}>"{form.message || '…'}"</span>)
              </code>
            </div>

            <button type="submit" className={styles.submit} disabled={sending}>
              {sending ? 'Sending…' : 'Send log'}
            </button>
          </form>
        </div>

        {lastResult && (
          <div className={`${styles.result} ${lastResult.status === 'success' ? styles.ok : styles.fail}`}>
            <span className={styles.resultIcon}>{lastResult.status === 'success' ? '✓' : '✗'}</span>
            <div>
              <div className={styles.resultTitle}>
                {lastResult.status === 'success' ? 'Log sent successfully' : 'Delivery failed'}
              </div>
              {lastResult.logID && (
                <div className={styles.resultId}>logID: {lastResult.logID}</div>
              )}
              {lastResult.error && (
                <div className={styles.resultId}>{lastResult.error}</div>
              )}
            </div>
          </div>
        )}
      </div>

      <aside className={styles.right}>
        <h2 className={styles.sectionTitle}>Quick presets</h2>
        <p className={styles.hint}>Common log scenarios from across the app lifecycle.</p>
        <ul className={styles.presets} role="list">
          {QUICK_PRESETS.map(p => (
            <li key={p.label}>
              <button className={styles.preset} onClick={() => applyPreset(p)}>
                <div className={styles.presetTop}>
                  <span className={styles.presetLabel}>{p.label}</span>
                  <LevelBadge level={p.level} />
                </div>
                <div className={styles.presetMsg}>{p.message}</div>
              </button>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  )
}
