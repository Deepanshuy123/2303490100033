import { LEVELS, STACKS } from '../../constants/log'
import styles from './FilterBar.module.css'

export default function FilterBar({
  search, setSearch,
  level, setLevel,
  stack, setStack,
  pkg, setPkg,
  sort, setSort,
  packages,
  total,
}) {
  return (
    <div className={styles.bar}>
      <div className={styles.search}>
        <span className={styles.searchIcon} aria-hidden>⌕</span>
        <input
          type="search"
          placeholder="Search messages, packages, log IDs…"
          value={search}
          onChange={e => setSearch(e.target.value)}
          aria-label="Search logs"
        />
      </div>
      <div className={styles.filters}>
        <select value={level} onChange={e => setLevel(e.target.value)} aria-label="Filter by level">
          <option value="all">All levels</option>
          {LEVELS.map(l => <option key={l} value={l}>{l}</option>)}
        </select>
        <select value={stack} onChange={e => setStack(e.target.value)} aria-label="Filter by stack">
          <option value="all">All stacks</option>
          {STACKS.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
        <select value={pkg} onChange={e => setPkg(e.target.value)} aria-label="Filter by package">
          <option value="all">All packages</option>
          {packages.map(p => <option key={p} value={p}>{p}</option>)}
        </select>
        <select value={sort} onChange={e => setSort(e.target.value)} aria-label="Sort order">
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
          <option value="level">By level</option>
        </select>
        <span className={styles.count}>{total} entries</span>
      </div>
    </div>
  )
}
