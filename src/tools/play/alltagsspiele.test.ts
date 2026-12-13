import { EMOJI_IMAGES } from '../../lib/emojiImages'
import { seeded } from '../../test/seeded'
import {
  clockTask,
  DAY,
  DAY_TIMES,
  handHint,
  minutes,
  MOMENTS,
  sameTime,
  timeLabel,
} from '../clock/tasks'
import { BLOCK, scaleTask, SYMBOLS, THINGS, type Fact } from '../scale/tasks'
import { money, PRODUCTS, shopTask, spokenMoney } from '../shop/tasks'
import { STEPS } from './adaptive'
import { PLAY_AGES, type PlayAge } from './ages'

const each = (fn: (age: PlayAge, step: number, rng: () => number) => void) => {
  for (const age of PLAY_AGES)
    for (let step = 0; step < STEPS; step++)
      for (let seed = 1; seed <= 40; seed++)
        fn(age, step, seeded(seed * 7919 + age * 13 + step))
}

const hasImage = (e: string) => EMOJI_IMAGES[e.replace(/️/g, '')]

/** Rechnet die Gleichungen Wippe für Wippe aus (jede führt ein neues Ding ein). */
function solve(facts: Fact[]): Record<string, number> {
  const known: Record<string, number> = { [BLOCK]: 1 }
  const sum = (side: string[]) => side.reduce((a, x) => a + (known[x] ?? 0), 0)
  for (const f of facts) {
    const unknown = f.left.filter((x) => known[x] === undefined)
    expect(unknown).toHaveLength(1)
    expect(f.right.every((x) => known[x] !== undefined)).toBe(true)
    known[unknown[0]] = sum(f.right) - sum(f.left)
  }
  return known
}

describe('Wippe', () => {
  it('hat für alle Dinge ein Bild', () => {
    for (const x of [...THINGS.map((x) => x.emoji), ...SYMBOLS])
      expect(hasImage(x), x).toBeDefined()
  })

  it('vergleicht nur Dinge aus verschiedenen Gewichtsklassen, die Kleinsten nur sehr verschiedene', () => {
    each((age, step, rng) => {
      const task = scaleTask(age, step, rng)
      if (age > 4) return
      if (task.kind !== 'pick') throw new Error('Vergleich erwartet')
      const gap = Math.abs(task.left.weight - task.right.weight)
      expect(gap).toBeGreaterThanOrEqual(1)
      if (age === 3) expect(gap).toBeGreaterThanOrEqual(3)
      if (age === 3 && step < 2) expect(task.ask).toBe('heavy')
    })
  })

  it('5 J.: rechts liegt nie schon zu viel', () => {
    each((age, step, rng) => {
      if (age !== 5) return
      const task = scaleTask(age, step, rng)
      if (task.kind !== 'balance') throw new Error('Gleichgewicht erwartet')
      expect(task.left).toBeGreaterThanOrEqual(1)
      expect(task.fixed).toBeLessThan(task.left)
      if (step < 2) expect(task.fixed).toBe(0)
    })
  })

  it('6+ J.: die Gleichungen gehen auf und die Antwort steht zur Wahl', () => {
    each((age, step, rng) => {
      if (age !== 6) return
      const task = scaleTask(age, step, rng)
      if (task.kind !== 'equation') throw new Error('Gleichung erwartet')
      const known = solve(task.facts)
      expect(known[task.ask]).toBe(task.answer)
      expect(task.answer).toBeGreaterThanOrEqual(1)
      expect(task.options).toContain(task.answer)
      expect(new Set(task.options).size).toBe(4)
      expect(task.options.every((n) => n >= 1)).toBe(true)
    })
  })
})

describe('Chäsladen', () => {
  it('hat für alle Waren ein Bild', () => {
    for (const x of PRODUCTS) expect(hasImage(x.emoji), x.emoji).toBeDefined()
  })

  it('schreibt und spricht Beträge wie in der Schweiz', () => {
    expect(money(300)).toBe('3 Fr.')
    expect(money(250)).toBe('2.50 Fr.')
    expect(money(1020)).toBe('10.20 Fr.')
    expect(money(20)).toBe('20 Rp.')
    expect(spokenMoney(100)).toBe('einen Franken')
    expect(spokenMoney(380)).toBe('3 Franken 80')
    expect(spokenMoney(50)).toBe('50 Rappen')
  })

  it('4 J.: im Haufen liegen mindestens zwei gesuchte und andere Münzen', () => {
    each((age, step, rng) => {
      if (age > 4) return
      const task = shopTask(age, step, rng)
      if (task.kind !== 'sort') throw new Error('Sortieren erwartet')
      const hits = task.pile.filter((c) => c.value === task.target)
      expect(hits.length).toBeGreaterThanOrEqual(2)
      expect(hits.length).toBeLessThan(task.pile.length)
      expect(new Set(task.pile.map((c) => c.id)).size).toBe(task.pile.length)
    })
  })

  it('5 J.: der Preis lässt sich mit dem Portemonnaie genau bezahlen', () => {
    each((age, step, rng) => {
      if (age !== 5) return
      const task = shopTask(age, step, rng)
      if (task.kind !== 'pay') throw new Error('Bezahlen erwartet')
      expect(task.wallet).toContain(100)
      expect(task.price % 100).toBe(0)
      expect(task.price).toBeGreaterThanOrEqual(100)
      expect(task.price).toBeLessThanOrEqual(900)
    })
  })

  it('6+ J.: Rückgeld stimmt, zuletzt mit Rappen', () => {
    each((age, step, rng) => {
      if (age !== 6) return
      const task = shopTask(age, step, rng)
      if (task.kind !== 'change') throw new Error('Rückgeld erwartet')
      expect(task.answer).toBe(task.paid - task.price)
      expect(task.answer).toBeGreaterThan(0)
      expect(task.price).toBeGreaterThanOrEqual(100)
      expect(task.price % [100, 50, 10][step]).toBe(0)
      expect(task.options).toContain(task.answer)
      expect(new Set(task.options).size).toBe(4)
      expect(task.options.every((n) => n > 0)).toBe(true)
    })
  })
})

describe('Tages-Uhr', () => {
  it('hat für alle Bilder eine Illustration', () => {
    const emojis = [
      ...MOMENTS.map((x) => x.emoji),
      ...DAY.map((x) => x.emoji),
      ...Object.values(DAY_TIMES).map((x) => x.emoji),
    ]
    for (const e of emojis) expect(hasImage(e), e).toBeDefined()
  })

  it('sagt die Uhrzeit, wie man sie spricht', () => {
    expect(timeLabel({ h: 3, m: 0 })).toBe('3 Uhr')
    expect(timeLabel({ h: 3, m: 30 })).toBe('halb 4')
    expect(timeLabel({ h: 12, m: 30 })).toBe('halb 1')
    expect(timeLabel({ h: 3, m: 15 })).toBe('Viertel nach 3')
    expect(timeLabel({ h: 12, m: 45 })).toBe('Viertel vor 1')
    expect(handHint({ h: 3, m: 30 })).toBe(
      'Der lange Zeiger zeigt auf die 6, der kurze steht zwischen der 3 und der 4.',
    )
  })

  it('stellt passende Aufgaben je Alter', () => {
    each((age, step, rng) => {
      const task = clockTask(age, step, rng)
      switch (task.kind) {
        case 'when':
          expect(age).toBe(3)
          expect(task.options).toContain(task.moment.time)
          expect(task.options).toHaveLength(step === 0 ? 2 : 3)
          break
        case 'order':
          expect(age).toBe(4)
          expect(task.cards).toHaveLength(step + 3)
          expect(task.cards).toEqual([...task.cards].sort((a, b) => a - b))
          expect([...task.shown].sort((a, b) => a - b)).toEqual(task.cards)
          expect(task.shown).not.toEqual(task.cards)
          break
        case 'read': {
          expect(age).toBeGreaterThanOrEqual(5)
          const keys = task.options.map(minutes)
          expect(new Set(keys).size).toBe(task.options.length)
          expect(task.options.some((o) => sameTime(o, task.time))).toBe(true)
          if (age === 5) expect(task.time.m).toBe(0)
          break
        }
        case 'set':
          expect(step).toBe(2)
          expect(sameTime(task.start, task.time)).toBe(false)
          expect(minutes(task.time) % task.stepMin).toBe(0)
          break
      }
    })
  })
})
