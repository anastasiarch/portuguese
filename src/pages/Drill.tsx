import { useState } from 'react'
import { CORE, VERBS, type Verb } from '../lib/verbs'
import { conjugate, PERSONS, TENSES, TENSE_LABEL, type Tense } from '../lib/conjugate'
import { compare } from '../lib/text'
import { speak } from '../lib/tts'
import { recordActivity } from '../lib/stats'

const LEAD: Record<Tense, string> = {
  presente: 'Hoje,',
  perfeito: 'Ontem,',
  imperfeito: 'Antigamente,',
  futuro: 'Amanhã,',
  condicional: 'Nesse caso,',
  subjuntivo: 'Espero que',
}

interface Q { v: Verb; t: Tense; p: number }

const rnd = <T,>(a: readonly T[]) => a[Math.floor(Math.random() * a.length)]

export default function Drill() {
  const [pool, setPool] = useState<'core' | 'all'>('core')
  const [tense, setTense] = useState<Tense | 'all'>('all')
  const make = (): Q => ({ v: rnd(pool === 'core' ? CORE : VERBS), t: tense === 'all' ? rnd(TENSES) : tense, p: Math.floor(Math.random() * 5) })
  const [q, setQ] = useState<Q>(make)
  const [ans, setAns] = useState('')
  const [res, setRes] = useState<'exact' | 'accent' | 'wrong' | null>(null)
  const [score, setScore] = useState({ ok: 0, n: 0 })

  const expected = conjugate(q.v.pt).forms[q.t][q.p]
  const check = () => {
    const r = compare(ans, expected)
    setRes(r)
    setScore(s => ({ ok: s.ok + (r === 'wrong' ? 0 : 1), n: s.n + 1 }))
    recordActivity()
    if (r !== 'wrong') speak(expected)
  }
  const next = () => { setQ(make()); setAns(''); setRes(null) }

  return (
    <>
      <h1>Conjugation drill</h1>
      <div className="row">
        <select value={pool} onChange={e => setPool(e.target.value as 'core' | 'all')}>
          <option value="core">Core verbs ({CORE.length})</option>
          <option value="all">All verbs</option>
        </select>
        <select value={tense} onChange={e => setTense(e.target.value as Tense | 'all')}>
          <option value="all">All tenses</option>
          {TENSES.map(t => <option key={t} value={t}>{TENSE_LABEL[t]}</option>)}
        </select>
        <span className="muted">{score.ok}/{score.n}</span>
      </div>
      <div className="card">
        <div className="muted">{TENSE_LABEL[q.t]} · {q.v.en}</div>
        <div className="big">{LEAD[q.t]} {PERSONS[q.p]} ___ ({q.v.pt})</div>
        <div className="row">
          <input value={ans} autoFocus onChange={e => setAns(e.target.value)} onKeyDown={e => e.key === 'Enter' && (res ? next() : check())} />
          {res ? <button className="primary" onClick={next}>Next</button> : <button className="primary" onClick={check}>Check</button>}
        </div>
        {res && (
          <p className={res === 'wrong' ? 'bad' : 'ok'}>
            {res === 'wrong' ? 'Answer: ' : res === 'accent' ? 'Watch the accent: ' : 'Correct: '}<b>{expected}</b>
          </p>
        )}
      </div>
    </>
  )
}
