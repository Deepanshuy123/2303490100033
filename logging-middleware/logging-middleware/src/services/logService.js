import { Log } from '../utils/logger'

const BASE = 'http://4.224.186.213/evaluation-service'

async function request(method, path, body) {
  Log('frontend', 'debug', 'api', `${method} ${path} — request initiated`)

  const opts = {
    method,
    headers: { 'Content-Type': 'application/json' },
  }
  if (body) opts.body = JSON.stringify(body)

  try {
    const res = await fetch(`${BASE}${path}`, opts)
    if (!res.ok) {
      const text = await res.text()
      Log('frontend', 'error', 'api', `${method} ${path} — HTTP ${res.status}: ${text}`)
      throw new Error(`HTTP ${res.status}: ${text}`)
    }
    const data = await res.json()
    Log('frontend', 'info', 'api', `${method} ${path} — response OK, logID: ${data.logID ?? 'n/a'}`)
    return data
  } catch (err) {
    Log('frontend', 'error', 'api', `${method} ${path} — network failure: ${err.message}`)
    throw err
  }
}

export const logService = {
  postLog: (payload) => request('POST', '/logs', payload),
}
