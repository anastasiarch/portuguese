import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { PHRASES, byInf } from '../lib/verbs'
import { norm } from '../lib/text'
import { speak } from '../lib/tts'

const CATS = [...new Set(PHRASES.map(p => p.cat))]

export default function Phrases() {
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('all')
  const [hide, setHide] = useState(false)
  const list = useMemo(() => {
    const n = norm(q)
    return PHRASES.filter(p => (cat === 'all' || p.cat === cat) && (!n || norm(p.pt).includes(n) || norm(p.en).includes(n) || p.verb === n))
  }, [q, cat])

  return (
    <>
      <h1>Common phrases ({PHRASES.length})</h1>
      <div className="row">
        <input placeholder="Search phrase or verb" value={q} onChange={e => setQ(e.target.value)} />
        <select value={cat} onChange={e => setCat(e.target.value)}>
          <option value="all">All topics</option>
          {CATS.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        <label><input type="checkbox" checked={hide} onChange={e => setHide(e.target.checked)} /> Hide English (test yourself)</label>
      </div>
      <ul className="list">
        {list.map(p => (
          <li key={p.pt}>
            <b>{p.pt}</b> <button className="sm" onClick={() => speak(p.pt)}>▶</button><br />
            {!hide && <span className="muted">{p.en} </span>}
            {byInf.has(p.verb) && <Link to={`/verbs/${encodeURIComponent(p.verb)}`}>[{p.verb}]</Link>}
          </li>
        ))}
      </ul>
    </>
  )
}
