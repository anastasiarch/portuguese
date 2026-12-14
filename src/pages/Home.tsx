import { useState } from 'react'
import { Link } from 'react-router-dom'
import { getStats } from '../lib/stats'
import { loadCards } from '../lib/srs'

const KEYS = ['pt.cards', 'pt.activity']

export default function Home() {
  const stats = getStats()
  const cards = Object.values(loadCards())
  const due = cards.filter(c => c.due <= Date.now()).length
  const [msg, setMsg] = useState('')

  const exportData = () => {
    const data: Record<string, unknown> = {}
    for (const k of KEYS) data[k] = JSON.parse(localStorage.getItem(k) ?? 'null')
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([JSON.stringify(data)], { type: 'application/json' }))
    a.download = 'portuguese-progress.json'
    a.click()
  }

  const importData = async (f: File | undefined) => {
    if (!f) return
    try {
      const data = JSON.parse(await f.text()) as Record<string, unknown>
      for (const k of KEYS) if (data[k]) localStorage.setItem(k, JSON.stringify(data[k]))
      setMsg('Imported. Reload the page.')
    } catch {
      setMsg('Invalid file.')
    }
  }

  return (
    <>
      <h1>Aprender Português (pt-PT)</h1>
      <div className="card row">
        <div>Streak: <b>{stats.streak}</b> days</div>
        <div>Today: <b>{stats.today}</b></div>
        <div>Total: <b>{stats.total}</b></div>
        <div>Cards due: <b>{due}</b> / {cards.length}</div>
      </div>
      <div className="card">
        <h2>Daily plan</h2>
        <ol>
          <li><Link to="/cards">Flashcards</Link>: review due cards (spaced repetition).</li>
          <li><Link to="/drill">Drill</Link>: type the conjugation in a sentence.</li>
          <li><Link to="/cognates">Cognates</Link>: learn a suffix rule, then quiz yourself.</li>
          <li><Link to="/reading">Reading</Link>: spot the words you already know.</li>
        </ol>
      </div>
      <div className="card row">
        <button onClick={exportData}>Export progress</button>
        <input type="file" accept="application/json" onChange={e => importData(e.target.files?.[0])} />
        <span className="muted">{msg}</span>
      </div>
    </>
  )
}
