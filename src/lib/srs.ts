import { load, save } from './store'

export interface Card {
  ease: number
  interval: number // days
  reps: number
  due: number // ms timestamp
}

const KEY = 'pt.cards'
const DAY = 86400000

export const loadCards = () => load<Record<string, Card>>(KEY, {})
export const saveCards = (c: Record<string, Card>) => save(KEY, c)

// SM-2; q: 1 again, 3 hard, 4 good, 5 easy
export function review(card: Card | undefined, q: number, now = Date.now()): Card {
  let { ease, interval, reps } = card ?? { ease: 2.5, interval: 0, reps: 0 }
  if (q < 3) {
    return { ease: Math.max(1.3, ease - 0.2), interval: 0, reps: 0, due: now + 10 * 60000 }
  }
  reps += 1
  interval = reps === 1 ? 1 : reps === 2 ? 6 : Math.round(interval * ease)
  ease = Math.max(1.3, ease + 0.1 - (5 - q) * (0.08 + (5 - q) * 0.02))
  return { ease, interval, reps, due: now + interval * DAY }
}
