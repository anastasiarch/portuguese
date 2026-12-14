import { describe, expect, it } from 'vitest'
import { conjugate } from './conjugate'

const f = (inf: string) => conjugate(inf).forms

describe('conjugate', () => {
  it('regular -ar', () => {
    expect(f('falar').presente).toEqual(['falo', 'falas', 'fala', 'falamos', 'falam'])
    expect(f('falar').perfeito).toEqual(['falei', 'falaste', 'falou', 'falámos', 'falaram'])
    expect(f('falar').futuro[0]).toBe('falarei')
    expect(f('falar').condicional[3]).toBe('falaríamos')
  })
  it('regular -er / -ir', () => {
    expect(f('comer').imperfeito[3]).toBe('comíamos')
    expect(f('partir').presente[3]).toBe('partimos')
    expect(f('partir').perfeito[2]).toBe('partiu')
  })
  it('spelling changes', () => {
    expect(f('ficar').perfeito[0]).toBe('fiquei')
    expect(f('pagar').subjuntivo[0]).toBe('pague')
    expect(f('começar').perfeito[0]).toBe('comecei')
    expect(f('esquecer').presente[0]).toBe('esqueço')
    expect(f('dirigir').presente[0]).toBe('dirijo')
    expect(f('pedir').presente[0]).toBe('peço')
    expect(f('pedir').subjuntivo[3]).toBe('peçamos')
    expect(f('dormir').presente[0]).toBe('durmo')
  })
  it('-ear and -uir', () => {
    expect(f('passear').presente).toEqual(['passeio', 'passeias', 'passeia', 'passeamos', 'passeiam'])
    expect(f('construir').presente).toEqual(['construo', 'constróis', 'constrói', 'construímos', 'constroem'])
    expect(f('construir').perfeito[0]).toBe('construí')
  })
  it('irregulars', () => {
    expect(f('ser').presente).toEqual(['sou', 'és', 'é', 'somos', 'são'])
    expect(f('ter').perfeito[2]).toBe('teve')
    expect(f('fazer').futuro[0]).toBe('farei')
    expect(f('dizer').condicional[0]).toBe('diria')
    expect(f('pôr').futuro[0]).toBe('porei')
    expect(f('ler').presente[0]).toBe('leio')
    expect(f('cair').presente).toEqual(['caio', 'cais', 'cai', 'caímos', 'caem'])
  })
  it('compounds', () => {
    expect(f('conter').presente[2]).toBe('contém')
    expect(f('conter').presente[4]).toBe('contêm')
    expect(f('compor').presente[2]).toBe('compõe')
    expect(f('compor').futuro[0]).toBe('comporei')
    expect(f('reler').presente[0]).toBe('releio')
    expect(f('prever').presente[1]).toBe('prevês')
    expect(f('sorrir').presente[0]).toBe('sorrio')
  })
  it('flags uncertain verbs', () => {
    expect(conjugate('falar').check).toBe(false)
    expect(conjugate('odiar').check).toBe(true)
    expect(conjugate('ser').check).toBe(false)
  })
})
