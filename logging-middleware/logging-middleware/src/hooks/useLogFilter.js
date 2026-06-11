import { useState, useMemo } from 'react'

export function useLogFilter(logs) {
  const [search,  setSearch]  = useState('')
  const [level,   setLevel]   = useState('all')
  const [stack,   setStack]   = useState('all')
  const [pkg,     setPkg]     = useState('all')
  const [sort,    setSort]    = useState('newest')

  const filtered = useMemo(() => {
    let result = [...logs]

    if (level !== 'all')  result = result.filter(l => l.level   === level)
    if (stack !== 'all')  result = result.filter(l => l.stack   === stack)
    if (pkg   !== 'all')  result = result.filter(l => l.package === pkg)

    if (search.trim()) {
      const q = search.toLowerCase()
      result = result.filter(l =>
        l.message.toLowerCase().includes(q) ||
        l.package.toLowerCase().includes(q) ||
        (l.logID ?? '').toLowerCase().includes(q)
      )
    }

    result.sort((a, b) => {
      if (sort === 'newest') return new Date(b.timestamp) - new Date(a.timestamp)
      if (sort === 'oldest') return new Date(a.timestamp) - new Date(b.timestamp)
      if (sort === 'level')  return a.level.localeCompare(b.level)
      return 0
    })

    return result
  }, [logs, search, level, stack, pkg, sort])

  const packages = useMemo(() => {
    return [...new Set(logs.map(l => l.package))].sort()
  }, [logs])

  return {
    filtered, packages,
    search, setSearch,
    level, setLevel,
    stack, setStack,
    pkg, setPkg,
    sort, setSort,
  }
}
