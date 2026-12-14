import { useMemo, useState } from 'react'
import { COGNATES, FALSE_FRIENDS, RULES } from '../lib/verbs'
import { compare } from '../lib/text'
import { speak } from '../lib/tts'
import { recordActivity } from '../lib/stats'

const pick = () => COGNATES[Math.floor(Math.random() * COGNATES.length)]

function Quiz() {
  const [c, setC] = useState(pick)
  const [ans, setAns] = useState('')
  const [res, setRes] = useState<'exact' | 'accent' | 'wrong' | null>(null)
  const rule = RULES.find(r => r.id === c.rule)!

  const check = () => {
    const r = compare(ans, c.pt)
    setRes(r)
    recordActivity()
    if (r !== 'wrong') speak(c.pt)
  }
  const next = () => { setC(pick()); setAns(''); setRes(null) }

  return (
    <div className="card">
      <div className="muted">Guess the Portuguese. Hint: {rule.title}</div>
      <div className="big">{c.en}</div>
      <div className="row">
        <input value={ans} autoFocus onChange={e => setAns(e.target.value)} onKeyDown={e => e.key === 'Enter' && (res ? next() : check())} />
        {res ? <button className="primary" onClick={next}>Next</button> : <button className="primary" onClick={check}>Check</button>}
      </div>
      {res && (
        <p className={res === 'wrong' ? 'bad' : 'ok'}>
          {res === 'wrong' ? 'Not quite: ' : res === 'accent' ? 'Check the accents: ' : 'Correct: '}
          <b>{c.pt}</b> {c.gender && <span className="muted">({c.gender})</span>}
          <button className="sm" onClick={() => speak(c.pt)}>▶</button>
        </p>
      )}
      {res && <p className="muted">{rule.note}</p>}
    </div>
  )
}

export default function Rules() {
  const [mode, setMode] = useState<'learn' | 'quiz'>('learn')
  const groups = useMemo(() => RULES.map(r => ({ r, words: COGNATES.filter(c => c.rule === r.id) })), [])
  return (
    <>
      <h1>Words you already know</h1>
      <div className="row">
        <button className={mode === 'learn' ? 'primary' : ''} onClick={() => setMode('learn')}>Rules</button>
        <button className={mode === 'quiz' ? 'primary' : ''} onClick={() => setMode('quiz')}>Quiz</button>
      </div>
      {mode === 'quiz' ? <Quiz /> : (
        <>
          <div className="card">
            <b>What is a rule?</b> A rule is a magic swap: <i>English ending → Portuguese ending</i>. Learn one swap and you unlock
            dozens of words for free. Example: every English word ending in <b>-ity</b> ends in <b>-idade</b> in Portuguese.
          </div>
          {groups.map(({ r, words }) => (
            <details key={r.id} className="card">
              <summary><b>{r.title}</b> <span className="muted">({words.length} words)</span></summary>
              <p>{r.note}</p>
              <p><b>Why?</b> {r.why}</p>
              <p style={{ background: '#fff4c9', padding: '.5rem', borderRadius: 8 }}><b>Remember it:</b> {r.kid}</p>
              {r.say && <p><b>Say it:</b> {r.say}</p>}
              <ul className="list">
                {words.map(w => (
                  <li key={w.pt}>
                    {w.en} → <b>{w.pt}</b> {w.gender && <span className="muted">{w.gender}</span>}{' '}
                    <button className="sm" onClick={() => speak(w.pt)}>▶</button>
                  </li>
                ))}
              </ul>
            </details>
          ))}
          <h2>False friends</h2>
          <div className="card">
            <ul className="list">
              {FALSE_FRIENDS.map(f => (
                <li key={f.pt}><b>{f.pt}</b> looks like "{f.looksLike}" but means <b>{f.means}</b>. For the English word use: {f.correct}</li>
              ))}
            </ul>
          </div>
        </>
      )}
    </>
  )
}
