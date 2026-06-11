import { createContext, useContext, useState, useCallback } from 'react'

const LogContext = createContext(null)

export function LogProvider({ children }) {
  const [logs, setLogs] = useState([])

  const addLog = useCallback((entry) => {
    setLogs(prev => [entry, ...prev].slice(0, 500))
  }, [])

  const clearLogs = useCallback(() => setLogs([]), [])

  return (
    <LogContext.Provider value={{ logs, addLog, clearLogs }}>
      {children}
    </LogContext.Provider>
  )
}

export function useLogStore() {
  const ctx = useContext(LogContext)
  if (!ctx) throw new Error('useLogStore must be used inside LogProvider')
  return ctx
}
