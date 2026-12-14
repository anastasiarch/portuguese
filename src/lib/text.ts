export const norm = (s: string) =>
  s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim().toLowerCase()

// 'exact' = identical, 'accent' = right letters but accents differ
export function compare(answer: string, expected: string): 'exact' | 'accent' | 'wrong' {
  const a = answer.trim().toLowerCase()
  const e = expected.toLowerCase()
  if (a === e) return 'exact'
  return norm(a) === norm(e) ? 'accent' : 'wrong'
}
