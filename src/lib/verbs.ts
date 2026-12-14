import verbsData from '../data/verbs.json'
import examplesData from '../data/examples.json'
import cognatesData from '../data/cognates.json'
import rulesData from '../data/cognateRules.json'
import falseData from '../data/falseFriends.json'
import phrasesData from '../data/phrases.json'

export interface Verb { pt: string; en: string; group: string }
export interface Cognate { en: string; pt: string; rule: string; gender?: string; pos?: string }
export interface Rule { id: string; en: string; pt: string; title: string; gender?: string; note: string; why: string; kid: string; say?: string }

export const VERBS = verbsData as Verb[]
export const EXAMPLES = examplesData as Record<string, (string | null)[]>
export const COGNATES = cognatesData as Cognate[]
export const RULES = rulesData as Rule[]
export const FALSE_FRIENDS = falseData as { pt: string; looksLike: string; means: string; correct: string }[]

export const PHRASES = phrasesData as { cat: string; pt: string; en: string; verb: string }[]

export const byInf = new Map(VERBS.map(v => [v.pt, v]))

const coreKeys = Object.keys(EXAMPLES).filter(k => byInf.has(k))
export const CORE = coreKeys.map(k => byInf.get(k)!)
export const LEARN_ORDER = [...CORE, ...VERBS.filter(v => !EXAMPLES[v.pt])]

const lead = (a: string, b: string) => {
  let i = 0
  while (i < a.length && i < b.length && a[i] === b[i]) i++
  return i
}

export function hintFor(v: Verb): string | undefined {
  const m = EXAMPLES[v.pt]?.[2]
  if (m) return m
  const en = v.en.replace(/^to /, '').split(/[ ,/]/)[0]
  if (en.endsWith('ate') && v.pt.endsWith('ar') && lead(v.pt, en) >= 3) return `-ate becomes -ar: ${en} → ${v.pt}`
  if (en.length >= 4 && lead(v.pt, en) >= 4) return `Looks like the English "${en}"`
  return undefined
}
