// Central logger utility
// Signature: Log(stack, level, package, message)
// Levels: info | warn | error | debug | success

const LOG_LEVELS = {
  info: { label: 'INFO', color: '#3b82f6', consoleMethod: 'info' },
  warn: { label: 'WARN', color: '#f59e0b', consoleMethod: 'warn' },
  error: { label: 'ERROR', color: '#ef4444', consoleMethod: 'error' },
  debug: { label: 'DEBUG', color: '#8b5cf6', consoleMethod: 'debug' },
  success: { label: 'SUCCESS', color: '#10b981', consoleMethod: 'log' },
}

// In-memory log store (accessible across the app via context)
let _logStore = []
let _listeners = []

function subscribe(fn) {
  _listeners.push(fn)
  return () => {
    _listeners = _listeners.filter((l) => l !== fn)
  }
}

function getAll() {
  return [..._logStore]
}

function clear() {
  _logStore = []
  _listeners.forEach((fn) => fn([..._logStore]))
}

/**
 * Log(stack, level, pkg, message)
 * @param {string} stack   - Component/service/hook/route name
 * @param {string} level   - info | warn | error | debug | success
 * @param {string} pkg     - App module identifier (e.g. "campus-notifications/api")
 * @param {string} message - Human-readable context message
 */
function Log(stack, level, pkg, message) {
  const normalizedLevel = LOG_LEVELS[level] ? level : 'info'
  const meta = LOG_LEVELS[normalizedLevel]

  const entry = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    timestamp: new Date().toISOString(),
    stack,
    level: normalizedLevel,
    pkg,
    message,
  }

  _logStore = [entry, ..._logStore].slice(0, 500) // cap at 500

  // Console output for dev
  console[meta.consoleMethod](
    `%c[${meta.label}] %c${stack} %c(${pkg})\n→ ${message}`,
    `color:${meta.color};font-weight:600`,
    'color:#94a3b8;font-style:italic',
    'color:#64748b',
    `\n  timestamp: ${entry.timestamp}`
  )

  _listeners.forEach((fn) => fn([..._logStore]))
  return entry
}

export { Log, subscribe, getAll, clear, LOG_LEVELS }
