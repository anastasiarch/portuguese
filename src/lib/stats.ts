import { load, save } from './store'

const KEY = 'pt.activity'
const dayKey = (d: Date) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`

export function recordActivity(n = 1) {
  const a = load<Record<string, number>>(KEY, {})
  const k = dayKey(new Date())
  a[k] = (a[k] ?? 0) + n
  save(KEY, a)
}

export function getStats() {
  const a = load<Record<string, number>>(KEY, {})
  const d = new Date()
  const today = a[dayKey(d)] ?? 0
  if (!today) d.setDate(d.getDate() - 1)
  let streak = 0
  while (a[dayKey(d)]) {
    streak++
    d.setDate(d.getDate() - 1)
  }
  const total = Object.values(a).reduce((x, y) => x + y, 0)
  return { today, streak, total }
}
