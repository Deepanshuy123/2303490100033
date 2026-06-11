export const LOG_API_URL = 'http://4.224.186.213/evaluation-service/logs'

export const STACKS = ['frontend', 'backend']

export const LEVELS = ['debug', 'info', 'warn', 'error', 'fatal']

export const PACKAGES_FRONTEND = ['api', 'component', 'hook', 'page', 'state', 'style']
export const PACKAGES_SHARED   = ['auth', 'config', 'middleware', 'utils']
export const PACKAGES_BACKEND  = ['handler', 'repository', 'route', 'service']

export const ALL_PACKAGES = [
  ...PACKAGES_FRONTEND,
  ...PACKAGES_SHARED,
  ...PACKAGES_BACKEND,
]

export const LEVEL_META = {
  debug:   { color: 'var(--level-debug)',   bg: 'var(--level-debug-bg)',   label: 'DEBUG'   },
  info:    { color: 'var(--level-info)',    bg: 'var(--level-info-bg)',    label: 'INFO'    },
  warn:    { color: 'var(--level-warn)',    bg: 'var(--level-warn-bg)',    label: 'WARN'    },
  error:   { color: 'var(--level-error)',   bg: 'var(--level-error-bg)',   label: 'ERROR'   },
  fatal:   { color: 'var(--level-fatal)',   bg: 'var(--level-fatal-bg)',   label: 'FATAL'   },
  success: { color: 'var(--level-success)', bg: 'var(--level-success-bg)', label: 'SUCCESS' },
}
