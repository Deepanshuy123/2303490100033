import './LogEntry.css'

export default function LogEntry({ entry }) {
  const time = new Date(entry.timestamp).toLocaleTimeString('en-IN', {
    hour: '2-digit', minute: '2-digit', second: '2-digit',
  })

  return (
    <div className={`log-entry log-entry--${entry.level}`}>
      <span className="log-entry__time">{time}</span>
      <span className={`level-chip level-${entry.level}`}>{entry.level.toUpperCase()}</span>
      <span className="log-entry__stack">{entry.stack}</span>
      <span className="log-entry__pkg">({entry.pkg})</span>
      <span className="log-entry__msg">{entry.message}</span>
    </div>
  )
}
