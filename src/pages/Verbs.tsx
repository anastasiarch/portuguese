import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { CORE, VERBS } from '../lib/verbs'
import { norm } from '../lib/text'

export default function Verbs() {
  const [q, setQ] = useState('')
  const [coreOnly, setCoreOnly] = useState(false)
  const list = useMemo(() => {
    const n = norm(q)
    return (coreOnly ? CORE : VERBS).filter(v => !n || norm(v.pt).includes(n) || v.en.includes(n))
  }, [q, coreOnly])
  return (
    <>
      <h1>Verbs ({VERBS.length})</h1>
      <div className="row">
        <input placeholder="Search" value={q} onChange={e => setQ(e.target.value)} />
        <label><input type="checkbox" checked={coreOnly} onChange={e => setCoreOnly(e.target.checked)} /> Core only ({CORE.length})</label>
      </div>
      <ul className="list">
        {list.map(v => (
          <li key={v.pt}><Link to={`/verbs/${encodeURIComponent(v.pt)}`}><b>{v.pt}</b></Link> <span className="muted">{v.en}</span></li>
        ))}
      </ul>
    </>
  )
}
