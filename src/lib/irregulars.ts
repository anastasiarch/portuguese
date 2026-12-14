export interface Irregular {
  presente?: string[]
  perfeito?: string[]
  imperfeito?: string[]
  subjuntivo?: string[]
  futStem?: string
}

const s = (x: string) => x.split(' ')

const BASE: Record<string, Irregular> = {
  ser: { presente: s('sou és é somos são'), perfeito: s('fui foste foi fomos foram'), imperfeito: s('era eras era éramos eram'), subjuntivo: s('seja sejas seja sejamos sejam') },
  estar: { presente: s('estou estás está estamos estão'), perfeito: s('estive estiveste esteve estivemos estiveram'), subjuntivo: s('esteja estejas esteja estejamos estejam') },
  ter: { presente: s('tenho tens tem temos têm'), perfeito: s('tive tiveste teve tivemos tiveram'), imperfeito: s('tinha tinhas tinha tínhamos tinham'), subjuntivo: s('tenha tenhas tenha tenhamos tenham') },
  haver: { presente: s('hei hás há havemos hão'), perfeito: s('houve houveste houve houvemos houveram'), subjuntivo: s('haja hajas haja hajamos hajam') },
  ir: { presente: s('vou vais vai vamos vão'), perfeito: s('fui foste foi fomos foram'), imperfeito: s('ia ias ia íamos iam'), subjuntivo: s('vá vás vá vamos vão') },
  vir: { presente: s('venho vens vem vimos vêm'), perfeito: s('vim vieste veio viemos vieram'), imperfeito: s('vinha vinhas vinha vínhamos vinham'), subjuntivo: s('venha venhas venha venhamos venham') },
  ver: { presente: s('vejo vês vê vemos veem'), perfeito: s('vi viste viu vimos viram'), imperfeito: s('via vias via víamos viam'), subjuntivo: s('veja vejas veja vejamos vejam') },
  ler: { presente: s('leio lês lê lemos leem'), subjuntivo: s('leia leias leia leiamos leiam') },
  crer: { presente: s('creio crês crê cremos creem'), subjuntivo: s('creia creias creia creiamos creiam') },
  dar: { presente: s('dou dás dá damos dão'), perfeito: s('dei deste deu demos deram'), subjuntivo: s('dê dês dê demos deem') },
  fazer: { presente: s('faço fazes faz fazemos fazem'), perfeito: s('fiz fizeste fez fizemos fizeram'), subjuntivo: s('faça faças faça façamos façam'), futStem: 'far' },
  dizer: { presente: s('digo dizes diz dizemos dizem'), perfeito: s('disse disseste disse dissemos disseram'), subjuntivo: s('diga digas diga digamos digam'), futStem: 'dir' },
  trazer: { presente: s('trago trazes traz trazemos trazem'), perfeito: s('trouxe trouxeste trouxe trouxemos trouxeram'), subjuntivo: s('traga tragas traga tragamos tragam'), futStem: 'trar' },
  pôr: { presente: s('ponho pões põe pomos põem'), perfeito: s('pus puseste pôs pusemos puseram'), imperfeito: s('punha punhas punha púnhamos punham'), subjuntivo: s('ponha ponhas ponha ponhamos ponham'), futStem: 'por' },
  poder: { presente: s('posso podes pode podemos podem'), perfeito: s('pude pudeste pôde pudemos puderam'), subjuntivo: s('possa possas possa possamos possam') },
  querer: { presente: s('quero queres quer queremos querem'), perfeito: s('quis quiseste quis quisemos quiseram'), subjuntivo: s('queira queiras queira queiramos queiram') },
  saber: { presente: s('sei sabes sabe sabemos sabem'), perfeito: s('soube soubeste soube soubemos souberam'), subjuntivo: s('saiba saibas saiba saibamos saibam') },
  caber: { presente: s('caibo cabes cabe cabemos cabem'), perfeito: s('coube coubeste coube coubemos couberam'), subjuntivo: s('caiba caibas caiba caibamos caibam') },
  valer: { presente: s('valho vales vale valemos valem'), subjuntivo: s('valha valhas valha valhamos valham') },
  ouvir: { presente: s('ouço ouves ouve ouvimos ouvem'), subjuntivo: s('ouça ouças ouça ouçamos ouçam') },
}

function rir(p: string): Irregular {
  return {
    presente: [p + 'rio', p + 'ris', p + 'ri', p + 'rimos', p + 'riem'],
    perfeito: [p + 'ri', p + 'riste', p + 'riu', p + 'rimos', p + 'riram'],
    imperfeito: [p + 'ria', p + 'rias', p + 'ria', p + 'ríamos', p + 'riam'],
    subjuntivo: [p + 'ria', p + 'rias', p + 'ria', p + 'riamos', p + 'riam'],
  }
}

// cair-type verbs: stem ends in a vowel + ir
const AIR_PREFIXES = ['c', 's', 'tr', 'atr', 'distr', 'extr', 'contr', 'subtr', 'retr', 'abstr', 'dec', 'desc', 'rec', 'sobress', 'ress']

function air(stem: string): Irregular {
  return {
    presente: [stem + 'io', stem + 'is', stem + 'i', stem + 'ímos', stem + 'em'],
    perfeito: [stem + 'í', stem + 'íste', stem + 'iu', stem + 'ímos', stem + 'íram'],
    imperfeito: [stem + 'ía', stem + 'ías', stem + 'ía', stem + 'íamos', stem + 'íam'],
    subjuntivo: [stem + 'ia', stem + 'ias', stem + 'ia', stem + 'iamos', stem + 'iam'],
  }
}

// [infinitive suffix, base key, allowed prefixes]
const COMPOUNDS: [string, string, string[]][] = [
  ['ter', 'ter', ['con', 'de', 'man', 'ob', 're', 'abs', 'entre', 'sus']],
  ['vir', 'vir', ['con', 'inter', 'pro', 'ad', 'sobre', 'des']],
  ['ver', 'ver', ['pre', 're', 'ante', 'entre']],
  ['dizer', 'dizer', ['contra', 'pre', 'mal', 'bem']],
  ['fazer', 'fazer', ['des', 're', 'satis', 'contra']],
  ['trazer', 'trazer', ['con']],
  ['ler', 'ler', ['re', 'tre']],
  ['por', 'pôr', ['com', 'dis', 'ex', 'pro', 're', 'im', 'de', 'trans', 'sobre', 'ante', 'pos', 'justa', 'inter', 'contra', 'decom', 'descom', 'recom', 'predis', 'indis', 'pressu', 'su', 'o']],
]

const TER_VIR_ACCENTS: Record<string, string[]> = {
  ter: ['téns', 'tém', 'têm'],
  vir: ['véns', 'vém', 'vêm'],
}

export function overrideFor(inf: string): Irregular | undefined {
  if (BASE[inf]) return BASE[inf]
  if (inf === 'rir') return rir('')
  if (inf === 'sorrir') return rir('sor')
  if (inf.endsWith('air') && AIR_PREFIXES.includes(inf.slice(0, -3))) return air(inf.slice(0, -2))
  for (const [suffix, key, prefixes] of COMPOUNDS) {
    if (!inf.endsWith(suffix)) continue
    const p = inf.slice(0, -suffix.length)
    if (!prefixes.includes(p)) continue
    const base = BASE[key]
    const out: Irregular = {}
    for (const t of ['presente', 'perfeito', 'imperfeito', 'subjuntivo'] as const) {
      const f = base[t]
      if (f) out[t] = f.map(x => p + x)
    }
    if (base.futStem) out.futStem = p + base.futStem
    const acc = TER_VIR_ACCENTS[key]
    if (acc && out.presente) {
      out.presente[1] = p + acc[0]
      out.presente[2] = p + acc[1]
      out.presente[4] = p + acc[2]
    }
    return out
  }
  return undefined
}
