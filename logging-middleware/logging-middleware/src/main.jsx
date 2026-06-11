import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { LogProvider, useLogStore } from './context/LogContext'
import { initLogger, Log } from './utils/logger'
import App from './App'
import './styles/global.css'

// Bridge: connect the logger singleton to the React store.
// We need the store's addLog inside a component so we can call initLogger.
function LogBridge({ children }) {
  const { addLog } = useLogStore()
  initLogger((entry) => {
    // de-duplicate: if id already in store (pending→resolved update), replace
    addLog(entry)
  })
  return children
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <LogProvider>
        <LogBridge>
          <App />
        </LogBridge>
      </LogProvider>
    </BrowserRouter>
  </StrictMode>
)

// Startup log — fired once after mount
setTimeout(() => {
  Log('frontend', 'info', 'page', 'logging-middleware application started — React tree mounted, router initialised, logger connected to store')
}, 0)
