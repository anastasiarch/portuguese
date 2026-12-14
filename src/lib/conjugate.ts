import { overrideFor } from './irregulars'

export const TENSES = ['presente', 'perfeito', 'imperfeito', 'futuro', 'condicional', 'subjuntivo'] as const
export type Tense = (typeof TENSES)[number]

export const TENSE_LABEL: Record<Tense, string> = {
  presente: 'Presente',
  perfeito: 'Pretérito perfeito',
  imperfeito: 'Pretérito imperfeito',
  futuro: 'Futuro simples',
  condicional: 'Condicional',
  subjuntivo: 'Conjuntivo presente',
}

export const PERSONS = ['eu', 'tu', 'ele/ela/você', 'nós', 'eles/elas/vocês']

export type Forms = Record<Tense, string[]>
export interface Conjugation {
  forms: Forms
  check: boolean
}

type Kind = 'ar' | 'er' | 'ir'

const ENDINGS = {
  ar: {
    presente: ['o', 'as', 'a', 'amos', 'am'],
    perfeito: ['ei', 'aste', 'ou', 'ámos', 'aram'],
    imperfeito: ['ava', 'avas', 'ava', 'ávamos', 'avam'],
    subjuntivo: ['e', 'es', 'e', 'emos', 'em'],
  },
  er: {
    presente: ['o', 'es', 'e', 'emos', 'em'],
    perfeito: ['i', 'este', 'eu', 'emos', 'eram'],
    imperfeito: ['ia', 'ias', 'ia', 'íamos', 'iam'],
    subjuntivo: ['a', 'as', 'a', 'amos', 'am'],
  },
  ir: {
    presente: ['o', 'es', 'e', 'imos', 'em'],
    perfeito: ['i', 'iste', 'iu', 'imos', 'iram'],
    imperfeito: ['ia', 'ias', 'ia', 'íamos', 'iam'],
    subjuntivo: ['a', 'as', 'a', 'amos', 'am'],
  },
}
const FUT = ['ei', 'ás', 'á', 'emos', 'ão']
const COND = ['ia', 'ias', 'ia', 'íamos', 'iam']

// first-person stem for verbs with a vowel change or consonant shift (also used for the whole subjunctive)
const EU_STEM: Record<string, string> = {
  pedir: 'peç', impedir: 'impeç', despedir: 'despeç', medir: 'meç', perder: 'perc',
  sentir: 'sint', consentir: 'consint', ressentir: 'ressint', mentir: 'mint',
  sugerir: 'sugir', divertir: 'divirt', repetir: 'repit', competir: 'compit',
  vestir: 'vist', revestir: 'revist', despir: 'disp', servir: 'sirv',
  seguir: 'sig', conseguir: 'consig', perseguir: 'persig', prosseguir: 'prossig',
  dormir: 'durm', cobrir: 'cubr', descobrir: 'descubr', encobrir: 'encubr',
  tossir: 'tuss', engolir: 'engul', fugir: 'fuj', preferir: 'prefir',
  referir: 'refir', transferir: 'transfir', conferir: 'confir', interferir: 'interfir',
  ferir: 'fir', digerir: 'digir', invertir: 'invirt', refletir: 'reflit', aderir: 'adir',
}

// verbs with extra vowel alternations in tu/ele/eles that the engine does not model
const UNSURE = new Set(['fugir', 'subir', 'sacudir', 'consumir', 'sumir', 'cuspir', 'bulir', 'acudir', 'requerer', 'prevenir'])

function adj(stem: string, ending: string, kind: Kind): string {
  const c = ending[0]
  if (kind === 'ar') {
    if (c === 'e') {
      if (stem.endsWith('ç')) return stem.slice(0, -1) + 'c'
      if (stem.endsWith('c')) return stem.slice(0, -1) + 'qu'
      if (stem.endsWith('g')) return stem + 'u'
    }
  } else if (c === 'o' || c === 'a') {
    if (stem.endsWith('gu')) return stem.slice(0, -1)
    if (stem.endsWith('qu')) return stem.slice(0, -2) + 'c'
    if (stem.endsWith('g')) return stem.slice(0, -1) + 'j'
    if (stem.endsWith('c')) return stem.slice(0, -1) + 'ç'
  }
  return stem
}

function regular(inf: string, futStem?: string): Forms {
  const kind: Kind = inf.endsWith('ar') ? 'ar' : inf.endsWith('ir') ? 'ir' : 'er'
  const E = ENDINGS[kind]
  const stem = inf.slice(0, -2)
  const base = futStem ?? inf
  const fut = FUT.map(e => base + e)
  const cond = COND.map(e => base + e)

  if (kind === 'ir' && /[^gq]u$/.test(stem)) {
    const st = stem.slice(0, -1)
    return {
      presente: [stem + 'o', st + 'óis', st + 'ói', stem + 'ímos', st + 'oem'],
      perfeito: [stem + 'í', stem + 'íste', stem + 'iu', stem + 'ímos', stem + 'íram'],
      imperfeito: ['ía', 'ías', 'ía', 'íamos', 'íam'].map(e => stem + e),
      futuro: fut,
      condicional: cond,
      subjuntivo: ['a', 'as', 'a', 'amos', 'am'].map(e => stem + e),
    }
  }

  const ear = inf.endsWith('ear')
  const sp = (i: number) => (ear && [0, 1, 2, 4].includes(i) ? stem + 'i' : stem)
  const euStem = EU_STEM[inf] ?? (kind === 'ar' ? stem : adj(stem, 'o', kind))

  const presente = E.presente.map((e, i) => (i === 0 && kind !== 'ar' ? euStem : sp(i)) + e)
  if (inf.endsWith('zir')) presente[2] = stem
  const subjuntivo =
    kind === 'ar'
      ? E.subjuntivo.map((e, i) => adj(sp(i), e, 'ar') + e)
      : E.subjuntivo.map(e => euStem + e)
  const perfeito = E.perfeito.map(e => (kind === 'ar' ? adj(stem, e, 'ar') : stem) + e)
  const imperfeito = E.imperfeito.map(e => stem + e)
  return { presente, perfeito, imperfeito, futuro: fut, condicional: cond, subjuntivo }
}

export function conjugate(inf: string): Conjugation {
  const ov = overrideFor(inf)
  const forms = regular(inf, ov?.futStem)
  if (ov) {
    for (const t of ['presente', 'perfeito', 'imperfeito', 'subjuntivo'] as const) {
      if (ov[t]) forms[t] = ov[t]!
    }
  }
  const stem = inf.slice(0, -2)
  const check =
    !ov &&
    (!/(ar|er|ir)$/.test(inf) ||
      inf.endsWith('iar') ||
      UNSURE.has(inf) ||
      (!inf.endsWith('ar') && /[aeio]$/.test(stem)))
  return { forms, check }
}
