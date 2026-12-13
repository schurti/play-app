import { EMOJI_IMAGES } from '../../lib/emojiImages'
import { fishTask, options, POND_COLS, POND_ROWS } from '../fish/tasks'
import { LEVELS, pairsTask, rate, THEMES, TOGETHER } from '../pairs/deck'
import {
  MAX_TIMES,
  robotTask,
  run,
  shortest,
  SPECS,
  type RobotTask,
} from '../robot/level'
import { afterMiss, afterSolve, afterStruggle, START, STEPS } from './adaptive'
import { agesFor, initialAge, PLAY_AGES, type PlayAge } from './ages'

/** Wiederholbarer Zufall für die Generatoren. */
function seeded(seed: number): () => number {
  let a = seed
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const each = (fn: (age: PlayAge, step: number, rng: () => number) => void) => {
  for (const age of PLAY_AGES)
    for (let step = 0; step < STEPS; step++)
      for (let seed = 1; seed <= 40; seed++)
        fn(age, step, seeded(seed * 7919 + age * 31 + step))
}

describe('Stufen-Logik', () => {
  it('steigt nach drei fehlerfreien Aufgaben in Folge auf', () => {
    let s = START
    s = afterSolve(s, true)
    s = afterSolve(s, true)
    expect(s.step).toBe(0)
    s = afterSolve(s, true)
    expect(s).toEqual({ step: 1, streak: 0, misses: 0 })
  })

  it('beginnt die Serie nach einer Aufgabe mit Fehler neu', () => {
    let s = afterSolve(afterSolve(START, true), true)
    s = afterSolve(s, false)
    expect(s.streak).toBe(0)
    expect(afterSolve(afterSolve(s, true), true).step).toBe(0)
  })

  it('geht nach zwei Fehlern eine Stufe zurück und bietet Hilfe an', () => {
    const s = { step: 2, streak: 1, misses: 0 }
    const one = afterMiss(s)
    expect(one).toEqual({
      adapt: { step: 2, streak: 0, misses: 1 },
      help: false,
    })
    const two = afterMiss(one.adapt)
    expect(two).toEqual({
      adapt: { step: 1, streak: 0, misses: 0 },
      help: true,
    })
  })

  it('zählt Fehler über Aufgaben hinweg, bis eine fehlerfrei gelingt', () => {
    let s = afterMiss({ step: 1, streak: 0, misses: 0 }).adapt
    s = afterSolve(s, false)
    expect(afterMiss(s).adapt.step).toBe(0)
    s = afterSolve(s, true)
    expect(s.misses).toBe(0)
  })

  it('bleibt innerhalb der drei Stufen', () => {
    expect(afterSolve({ step: 2, streak: 2, misses: 0 }, true).step).toBe(2)
    expect(afterMiss({ step: 0, streak: 0, misses: 1 }).adapt.step).toBe(0)
    expect(afterStruggle(START).step).toBe(0)
    expect(afterSolve(START, true, { up: 1, down: 2 }).step).toBe(1)
  })
})

describe('Alterswahl', () => {
  it('bietet die Stufen ab dem Mindestalter an', () => {
    expect(agesFor(2)).toEqual([3, 4, 5, 6])
    expect(agesFor(4)).toEqual([4, 5, 6])
    expect(agesFor(6)).toEqual([6])
  })

  it('nimmt zuerst den Altersfilter, dann das gemerkte Alter', () => {
    const all = agesFor(2)
    expect(initialAge(all, 5, 3)).toBe(5)
    expect(initialAge(all, 0, 4)).toBe(4)
    expect(initialAge(all, 0, null)).toBe(3)
    expect(initialAge(all, 2, null)).toBe(3)
  })

  it('passt ein zu junges Alter an die jüngste Stufe des Spiels an', () => {
    expect(initialAge(agesFor(4), 2, null)).toBe(4)
    expect(initialAge(agesFor(4), 0, 3)).toBe(4)
  })
})

describe('Mengen-Fischen', () => {
  it('passt Aufgabenart und Zahlenraum dem Alter an', () => {
    each((age, step, rng) => {
      const task = fishTask(age, step, rng)
      if (age === 3) expect(task).toMatchObject({ kind: 'catch', auto: true })
      if (age === 4) expect(['catch', 'compare']).toContain(task.kind)
      if (age === 5) expect(['catch', 'flash']).toContain(task.kind)
      if (age === 6) expect(task.kind).toBe('calc')
      if (task.kind === 'catch') {
        expect(task.target).toBeLessThanOrEqual([0, 0, 0, 3, 5, 10, 0][age])
        expect(task.target).toBeGreaterThanOrEqual(1)
        expect(task.spots.length).toBeGreaterThan(task.target)
        expect(new Set(task.spots).size).toBe(task.spots.length)
        expect(Math.max(...task.spots)).toBeLessThan(POND_COLS * POND_ROWS)
        if (age > 3) expect(task.auto).toBe(false)
      }
      if (task.kind === 'compare')
        expect(task.left.length).not.toBe(task.right.length)
      if (task.kind === 'flash') {
        expect(task.options).toContain(task.count)
        expect(Math.min(...task.options)).toBeGreaterThanOrEqual(1)
      }
      if (task.kind === 'calc') {
        expect(task.options).toContain(task.answer)
        expect(new Set(task.options).size).toBe(4)
        const max = step === 2 ? 20 : 10
        if (task.op === '+') expect(task.a + task.b).toBe(task.answer)
        if (task.op === '-') expect(task.a - task.b).toBe(task.answer)
        if (task.op === 'ten') expect(task.a + task.answer).toBe(10)
        expect(Math.max(task.a, task.answer)).toBeLessThanOrEqual(max)
        expect(task.visual).toBe(step < 2)
        if (step === 0) expect(task.op).toBe('+')
      }
    })
  })

  it('bietet nahe Nachbarn als Antworten an', () => {
    for (let seed = 1; seed <= 20; seed++) {
      const low = options(1, 3, 1, 12, seeded(seed))
      expect(low).toHaveLength(3)
      expect(low).toContain(1)
      expect(Math.min(...low)).toBeGreaterThanOrEqual(1)
      const mid = options(5, 4, 0, 20, seeded(seed))
      expect(mid).toContain(5)
      expect(new Set(mid).size).toBe(4)
      expect(mid.every((v) => Math.abs(v - 5) <= 3)).toBe(true)
      expect(mid).toEqual([...mid].sort((a, b) => a - b))
    }
  })
})

describe('Paare finden', () => {
  it('legt je Alter und Stufe die richtige Anzahl Paare', () => {
    each((age, step, rng) => {
      const task = pairsTask(age, step, rng)
      const pairs = LEVELS[age][step].pairs
      expect(task.cards).toHaveLength(pairs * 2)
      expect(task.cards.map((c) => c.id)).toEqual(task.cards.map((_, i) => i))
      for (let pair = 0; pair < pairs; pair++) {
        expect(task.cards.filter((c) => c.pair === pair)).toHaveLength(2)
      }
      const emojis = task.cards.flatMap((c) =>
        'emoji' in c.face ? [c.face.emoji] : [],
      )
      if (LEVELS[age][step].kind !== 'concept') {
        expect(new Set(emojis).size).toBe(pairs)
      }
      expect(task.cards.length / task.cols).toBeLessThanOrEqual(4)
    })
  })

  it('zeigt den Kleinsten die Karten am Anfang kurz offen', () => {
    expect(pairsTask(3, 0, seeded(1)).preview).toBeGreaterThan(0)
    expect(pairsTask(6, 0, seeded(1)).preview).toBe(0)
  })

  it('hat für jedes Bild eine Illustration', () => {
    const all = [...Object.values(THEMES).flat(), ...TOGETHER.flat()]
    for (const e of all)
      expect(EMOJI_IMAGES[e.replace(/️/g, '')], e).toBeDefined()
  })

  it('bewertet ein Spielfeld nach Fehlgriffen', () => {
    expect(rate(3, 4)).toBe('clean')
    expect(rate(6, 4)).toBe('ok')
    expect(rate(13, 4)).toBe('struggled')
  })
})

describe('Roboter-Weg', () => {
  const ages = PLAY_AGES.filter((a) => SPECS[a].length)

  it('baut lösbare Felder in der passenden Länge', () => {
    for (const age of ages)
      for (let step = 0; step < STEPS; step++)
        for (let seed = 1; seed <= 40; seed++) {
          const spec = SPECS[age][step]
          const task = robotTask(
            age,
            step,
            seeded(seed * 104729 + age * 13 + step),
          )
          expect(task.size).toBe(spec.size)
          expect(task.mode).toBe(spec.mode)
          expect(task.blocks).not.toContain(task.start)
          expect(task.blocks).not.toContain(task.goal)
          const walk = shortest(task.size, task.blocks, task.start, task.goal)!
          expect(walk.moves).toBeGreaterThanOrEqual(spec.dist[0])
          expect(walk.moves).toBeLessThanOrEqual(spec.dist[1])
          expect(task.path[0]).toBe(task.start)
          expect(task.path.at(-1)).toBe(task.goal)
          if (spec.limit) {
            const fast = shortest(
              task.size,
              task.blocks,
              task.start,
              task.goal,
              MAX_TIMES,
            )!
            expect(task.limit).toBe(
              fast.moves + (spec.limit === 'slack' ? 1 : 0),
            )
            expect(task.limit!).toBeLessThan(walk.moves)
          }
        }
  })

  const task: RobotTask = {
    size: 3,
    start: 0,
    goal: 8,
    blocks: [4],
    mode: 'plan',
    repeat: true,
    path: [0, 1, 2, 5, 8],
  }

  it('führt Programme aus und hält am Stern', () => {
    const ok = run(task, [
      { dir: 'right', times: 2 },
      { dir: 'down', times: 3 },
    ])
    expect(ok).toEqual({
      result: 'goal',
      trail: [1, 2, 5, 8],
      cmdAt: [0, 0, 1, 1],
    })
  })

  it('erkennt Rand, Hindernis und zu kurze Programme', () => {
    expect(run(task, [{ dir: 'up', times: 1 }])).toMatchObject({
      result: 'bump',
      edge: true,
    })
    expect(
      run(task, [
        { dir: 'right', times: 1 },
        { dir: 'down', times: 1 },
      ]),
    ).toMatchObject({
      result: 'bump',
      edge: false,
      trail: [1],
    })
    expect(run(task, [{ dir: 'down', times: 1 }])).toMatchObject({
      result: 'short',
      trail: [3],
    })
  })

  it('zählt beim kürzesten Weg mit Wiederholung Befehle statt Felder', () => {
    expect(shortest(3, [4], 0, 8)?.moves).toBe(4)
    expect(shortest(3, [4], 0, 8, 3)?.moves).toBe(2)
    expect(shortest(3, [1, 3], 0, 8)).toBeNull()
  })
})
