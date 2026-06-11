import { NOTIFICATION_TYPES } from '../../constants'
import './FilterBar.css'

export default function FilterBar({ type, onTypeChange, search, onSearchChange, onRefresh, loading }) {
  return (
    <div className="filter-bar">
      <input
        className="input filter-bar__search"
        type="search"
        placeholder="Search notifications…"
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        aria-label="Search notifications"
      />

      <div className="filter-bar__types">
        <button
          className={`type-pill${type === '' ? ' type-pill--active' : ''}`}
          onClick={() => onTypeChange('')}
        >
          All
        </button>
        {NOTIFICATION_TYPES.map((t) => (
          <button
            key={t}
            className={`type-pill type-pill--${t.toLowerCase()}${type === t ? ' type-pill--active' : ''}`}
            onClick={() => onTypeChange(t)}
          >
            {t}
          </button>
        ))}
      </div>

      <button
        className="btn btn-ghost filter-bar__refresh"
        onClick={onRefresh}
        disabled={loading}
        aria-label="Refresh notifications"
      >
        {loading ? <span className="spinner" /> : '↻'}
      </button>
    </div>
  )
}
