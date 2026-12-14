import { useMemo, useState } from 'react'
import { COGNATES } from '../lib/verbs'
import { speak } from '../lib/tts'

const TEXT =
  'A minha família é muito internacional. O meu pai é dentista e a minha mãe é artista. ' +
  'Na nossa cidade há um hospital importante e uma universidade fantástica. ' +
  'Normalmente a informação sobre o turismo é completamente natural para os visitantes. ' +
  'A música é incrível e a qualidade da comida é excelente. É possível ser feliz aqui.'

export default function Reading() {
  const [show, setShow] = useState(false)
  const [sel, setSel] = useState<string | null>(null)
  const dict = useMemo(() => {
    const m = new Map<string, string>()
    for (const c of COGNATES) m.set(c.pt, c.en)
    return m
  }, [])

  const lookup = (w: string) => {
    const k = w.toLowerCase()
    return dict.get(k) ?? dict.get(k.replace(/a$/, 'o')) ?? dict.get(k.replace(/s$/, ''))
  }

  return (
    <>
      <h1>Reading challenge</h1>
      <p className="muted">Read it first. How much do you understand without help?</p>
      <div className="card" style={{ lineHeight: 2 }}>
        {TEXT.split(/(\s+)/).map((tok, i) => {
          const word = tok.replace(/[.,;!?]/g, '')
          const en = show && word ? lookup(word) : undefined
          return en ? (
            <span key={i} className="hl" onClick={() => { setSel(`${word} = ${en}`); speak(word) }}>{tok}</span>
          ) : (
            <span key={i}>{tok}</span>
          )
        })}
      </div>
      <div className="row">
        <button className="primary" onClick={() => setShow(s => !s)}>{show ? 'Hide' : 'Highlight'} cognates</button>
        <button onClick={() => speak(TEXT)}>▶ Listen</button>
      </div>
      {sel && <p><b>{sel}</b></p>}
    </>
  )
}
