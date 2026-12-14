import { Link, useParams } from 'react-router-dom'
import { byInf, EXAMPLES, hintFor } from '../lib/verbs'
import { conjugate, PERSONS, TENSES, TENSE_LABEL } from '../lib/conjugate'
import { speak } from '../lib/tts'

export default function VerbPage() {
  const inf = decodeURIComponent(useParams().inf ?? '')
  const v = byInf.get(inf)
  if (!v) return <p>Verb not found. <Link to="/verbs">Back</Link></p>
  const { forms, check } = conjugate(inf)
  const ex = EXAMPLES[inf]
  const hint = hintFor(v)
  return (
    <>
      <Link to="/verbs">← Verbs</Link>
      <h1>{inf} <button className="sm" onClick={() => speak(inf)}>▶</button></h1>
      <p>{v.en} {check && <span className="badge" title="The engine is unsure about this verb">check forms</span>}</p>
      {hint && <p className="card">Memory hook: {hint}</p>}
      {ex?.[0] && <p className="card"><b>{ex[0]}</b> <button className="sm" onClick={() => speak(ex[0]!)}>▶</button><br /><span className="muted">{ex[1]}</span></p>}
      {TENSES.map(t => (
        <div key={t} className="card">
          <b>{TENSE_LABEL[t]}</b>
          <table><tbody>
            {PERSONS.map((p, i) => (
              <tr key={p}><td className="muted">{p}</td><td>{forms[t][i]} <button className="sm" onClick={() => speak(`${p.split('/')[0]} ${forms[t][i]}`)}>▶</button></td></tr>
            ))}
          </tbody></table>
        </div>
      ))}
    </>
  )
}
