import { LOG_API_URL } from '../constants/log'

// Module-level ref; set by initLogger() called from main.jsx
let _addLog = null

export function initLogger(addLogFn) {
  _addLog = addLogFn
}

/**
 * Log(stack, level, pkg, message)
 *
 * stack   — 'frontend' | 'backend'
 * level   — 'debug' | 'info' | 'warn' | 'error' | 'fatal'
 * pkg     — package identifier (see constants/log.js)
 * message — human-readable description with full context
 *
 * Posts to the evaluation server and stores locally for the dashboard.
 */
export async function Log(stack, level, pkg, message) {
  const entry = {
    id:        crypto.randomUUID(),
    stack,
    level,
    package:   pkg,
    message,
    timestamp: new Date().toISOString(),
    status:    'pending',
    logID:     null,
  }

  // Push to local store immediately so UI stays responsive
  if (_addLog) _addLog({ ...entry })

  try {
    const res = await fetch(LOG_API_URL, {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify({ stack, level, package: pkg, message }),
    })

    const data = await res.json()

    const updated = {
      ...entry,
      status: res.ok ? 'success' : 'failed',
      logID:  data.logID ?? null,
      serverMessage: data.message ?? null,
    }

    if (_addLog) _addLog(updated)
    return updated
  } catch (err) {
    const failed = {
      ...entry,
      status: 'failed',
      error:  err.message,
    }
    if (_addLog) _addLog(failed)
    return failed
  }
}
