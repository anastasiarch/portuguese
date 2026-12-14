import { useState } from 'react'
import { Link } from 'react-router-dom'
import { byInf, EXAMPLES, hintFor, LEARN_ORDER, PHRASES } from '../lib/verbs'
import { conjugate, PERSONS, TENSES, TENSE_LABEL, type Tense } from '../lib/conjugate'
import { loadCards, review, saveCards, type Card } from '../lib/srs'
import { speak } from '../lib/tts'
import { recordActivity } from '../lib/stats'

type Mode = 'meaning' | 'phrase' | Tense
const NEW_PER_SESSION = 10

function buildQueue(mode: Mode, cards: Record<string, Card>): string[] {
  const now = Date.now()
  const due = Object.keys(cards).filter(id => id.split('|')[1] === mode && cards[id].due <= now)
  const fresh: string[] = []
  if (mode === 'phrase') {
    PHRASES.forEach((_, i) => { if (!cards[`${i}|phrase|0`]) fresh.push(`${i}|phrase|0`) })
    return [...due, ...fresh.slice(0, NEW_PER_SESSION)]
  }
  for (const v of LEARN_ORDER) {
    if (fresh.length >= NEW_PER_SESSION) break
    if (mode === 'meaning') {
      const id = `${v.pt}|meaning|0`
      if (!cards[id]) fresh.push(id)
    } else {
      for (let p = 0; p < PERSONS.length; p++) {
        const id = `${v.pt}|${mode}|${p}`
        if (!cards[id]) fresh.push(id)
      }
    }
  }
  return [...due, ...fresh.slice(0, NEW_PER_SESSION)]
}

export default function Flashcards() {
  const [mode, setMode] = useState<Mode>('meaning')
  const [cards, setCards] = useState(loadCards)
  const [queue, setQueue] = useState(() => buildQueue('meaning', loadCards()))
  const [flipped, setFlipped] = useState(false)

  const changeMode = (m: Mode) => { setMode(m); setQueue(buildQueue(m, cards)); setFlipped(false) }

  const grade = (q: number) => {
    const id = queue[0]
    const next = { ...cards, [id]: review(cards[id], q) }
    setCards(next)
    saveCards(next)
    recordActivity()
    setQueue(queue.slice(1))
    setFlipped(false)
  }

  const id = queue[0]
  const [inf, , pStr] = id ? id.split('|') : ['', '', '0']
  const ph = mode === 'phrase' ? PHRASES[Number(inf)] : undefined
  const v = mode === 'phrase' ? undefined : byInf.get(inf)
  const p = Number(pStr)

  return (
    <>
      <h1>Flashcards</h1>
      <select value={mode} onChange={e => changeMode(e.target.value as Mode)}>
        <option value="meaning">Meaning (verb → English)</option>
        <option value="phrase">Phrases (English → Portuguese)</option>
        {TENSES.map(t => <option key={t} value={t}>{TENSE_LABEL[t]}</option>)}
      </select>
      <span className="muted"> {queue.length} left</span>
      {!v && !ph ? (
        <div className="card">Done for now. Come back later for more reviews.</div>
      ) : (
        <div className="card">
          {ph ? (
            <>
              <div className="big">{ph.en}</div>
              {flipped && (
                <p className="big">{ph.pt} <button className="sm" onClick={() => speak(ph.pt)}>▶</button></p>
              )}
            </>
          ) : !v || mode === 'phrase' ? null : mode === 'meaning' ? (
            <>
              <div className="big">{inf} <button className="sm" onClick={() => speak(inf)}>▶</button></div>
              {flipped && (
                <>
                  <p className="big">{v.en}</p>
                  {EXAMPLES[inf]?.[0] && <p>{EXAMPLES[inf]![0]} <span className="muted">{EXAMPLES[inf]![1]}</span></p>}
                  {hintFor(v) && <p className="muted">Hook: {hintFor(v)}</p>}
                  <Link to={`/verbs/${encodeURIComponent(inf)}`}>All forms</Link>
                </>
              )}
            </>
          ) : (
            <>
              <div className="muted">{inf} ({v.en}) · {TENSE_LABEL[mode]}</div>
              <div className="big">{PERSONS[p]} …</div>
              {flipped && (
                <p className="big">
                  {conjugate(inf).forms[mode][p]}{' '}
                  <button className="sm" onClick={() => speak(`${PERSONS[p].split('/')[0]} ${conjugate(inf).forms[mode][p]}`)}>▶</button>
                </p>
              )}
            </>
          )}
          {!flipped ? (
            <button className="primary" onClick={() => setFlipped(true)}>Show answer</button>
          ) : (
            <div className="row">
              <button onClick={() => grade(1)}>Again</button>
              <button onClick={() => grade(3)}>Hard</button>
              <button className="primary" onClick={() => grade(4)}>Good</button>
              <button onClick={() => grade(5)}>Easy</button>
            </div>
          )}
        </div>
      )}
    </>
  )
}
