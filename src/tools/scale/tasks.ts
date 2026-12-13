import { shuffle } from '../../lib/random'
import type { PlayAge } from '../play/ages'

type Rng = () => number

/** Ein Ding mit Gewichtsklasse: 1 = federleicht … 7 = tonnenschwer */
export interface Thing {
  emoji: string
  /** Mit Artikel, wie es im Satz steht: „der Elefant“ */
  name: string
  weight: number
}

const t = (emoji: string, name: string, weight: number): Thing => ({
  emoji,
  name,
  weight,
})

/**
 * Innerhalb einer Klasse wird nie verglichen; zwischen benachbarten Klassen
 * muss die Antwort für jedes Paar klar sein.
 */
export const THINGS: readonly Thing[] = [
  t('🪶', 'die Feder', 1),
  t('🦋', 'der Schmetterling', 1),
  t('🐞', 'der Marienkäfer', 1),
  t('🐜', 'die Ameise', 1),
  t('🐭', 'die Maus', 2),
  t('🍓', 'die Erdbeere', 2),
  t('🥚', 'das Ei', 2),
  t('🐤', 'das Küken', 2),
  t('🍎', 'der Apfel', 3),
  t('🍌', 'die Banane', 3),
  t('⚽', 'der Ball', 3),
  t('🐱', 'die Katze', 4),
  t('🐰', 'der Hase', 4),
  t('🍉', 'die Melone', 4),
  t('🐔', 'das Huhn', 4),
  t('🐶', 'der Hund', 5),
  t('🐑', 'das Schaf', 5),
  t('🐷', 'das Schwein', 5),
  t('🚲', 'das Velo', 5),
  t('🐴', 'das Pferd', 6),
  t('🐄', 'die Kuh', 6),
  t('🚗', 'das Auto', 6),
  t('🦛', 'das Nilpferd', 6),
  t('🐘', 'der Elefant', 7),
  t('🐳', 'der Wal', 7),
  t('🚌', 'der Bus', 7),
  t('🚂', 'die Lok', 7),
]

/** Dinge für die Gleichungen, ohne bekanntes Gewicht */
export const SYMBOLS = ['🍎', '🍐', '🍋', '🍓', '🍇', '🍒'] as const

/** Ein Klotz auf der Wippe */
export const BLOCK = 'block'

export type ScaleTask =
  /** Welches von zwei Dingen ist schwerer (bzw. leichter)? */
  | { kind: 'pick'; left: Thing; right: Thing; ask: 'heavy' | 'light' }
  /**
   * Rechts so viele Klötze hinlegen, dass die Wippe gerade steht.
   * `fixed` Klötze liegen rechts schon (Ergänzen).
   */
  | { kind: 'balance'; left: number; fixed: number }
  /** Aus Wippen im Gleichgewicht ausrechnen, wie viele Klötze `ask` wiegt */
  | {
      kind: 'equation'
      facts: Fact[]
      ask: string
      answer: number
      options: number[]
    }

/** Eine Wippe im Gleichgewicht: links und rechts gleich schwer */
export interface Fact {
  left: string[]
  right: string[]
}

const int = (lo: number, hi: number, rng: Rng) =>
  lo + Math.floor(rng() * (hi - lo + 1))

/** Zwei Dinge, deren Gewichtsklassen `minGap` bis `maxGap` auseinanderliegen */
function pickTask(
  minGap: number,
  maxGap: number,
  asks: readonly ('heavy' | 'light')[],
  rng: Rng,
): ScaleTask {
  const pairs: [Thing, Thing][] = []
  for (const a of THINGS)
    for (const b of THINGS) {
      const gap = b.weight - a.weight
      if (gap >= minGap && gap <= maxGap) pairs.push([a, b])
    }
  const pair = pairs[Math.floor(rng() * pairs.length)]
  const [left, right] = rng() < 0.5 ? pair : [pair[1], pair[0]]
  return {
    kind: 'pick',
    left,
    right,
    ask: asks[Math.floor(rng() * asks.length)],
  }
}

const blocks = (n: number) => Array.from({ length: n }, () => BLOCK)
const times = (s: string, n: number) => Array.from({ length: n }, () => s)

/** Antworten zur Wahl: die richtige und nahe Nachbarn (mindestens 1). */
export function numberOptions(answer: number, n: number, rng: Rng): number[] {
  const near = [-1, 1, -2, 2, 3, -3, 4]
    .map((d) => answer + d)
    .filter((v) => v >= 1)
  return [answer, ...shuffle(near.slice(0, 5), rng).slice(0, n - 1)].sort(
    (x, y) => x - y,
  )
}

function equation(
  facts: Fact[],
  ask: string,
  answer: number,
  rng: Rng,
): ScaleTask {
  return {
    kind: 'equation',
    facts,
    ask,
    answer,
    options: numberOptions(answer, 4, rng),
  }
}

/** 🍎 = n Klötze, 🍐 = k × 🍎 */
function doubleTask(rng: Rng): ScaleTask {
  const [a, b] = shuffle(SYMBOLS, rng)
  const n = int(1, 3, rng)
  const k = int(2, 3, rng)
  return equation(
    [
      { left: [a], right: blocks(n) },
      { left: [b], right: times(a, k) },
    ],
    b,
    n * k,
    rng,
  )
}

/** 🍎 = n Klötze, 🍐 = k × 🍎 und noch m Klötze */
function mixTask(rng: Rng): ScaleTask {
  const [a, b] = shuffle(SYMBOLS, rng)
  const n = int(2, 3, rng)
  const k = int(1, 2, rng)
  const m = int(1, 3, rng)
  return equation(
    [
      { left: [a], right: blocks(n) },
      { left: [b], right: [...times(a, k), ...blocks(m)] },
    ],
    b,
    n * k + m,
    rng,
  )
}

/** 🍎 = n Klötze, 🍐 + 🍎 = s Klötze: wegnehmen statt dazuzählen */
function minusTask(rng: Rng): ScaleTask {
  const [a, b] = shuffle(SYMBOLS, rng)
  const n = int(2, 4, rng)
  const x = int(1, 5, rng)
  return equation(
    [
      { left: [a], right: blocks(n) },
      { left: [b, a], right: blocks(n + x) },
    ],
    b,
    x,
    rng,
  )
}

/** Kette über drei Dinge: 🍒 = n, 🍎 = 🍒🍒, 🍐 = 🍎🍎 */
function chainTask(rng: Rng): ScaleTask {
  const [a, b, c] = shuffle(SYMBOLS, rng)
  const n = int(1, 2, rng)
  return equation(
    [
      { left: [a], right: blocks(n) },
      { left: [b], right: [a, a] },
      { left: [c], right: [b, b] },
    ],
    c,
    n * 4,
    rng,
  )
}

/**
 * 2–3 J.: Elefant oder Maus? 4 J.: ähnlichere Dinge, auch „leichter“.
 * 5 J.: mit Klötzen ins Gleichgewicht bringen. 6+ J.: Gleichungen mit Bildern.
 */
export function scaleTask(
  age: PlayAge,
  step: number,
  rng: Rng = Math.random,
): ScaleTask {
  switch (age) {
    case 3:
      return [
        () => pickTask(5, 6, ['heavy'], rng),
        () => pickTask(4, 6, ['heavy'], rng),
        () => pickTask(3, 6, ['heavy', 'light'], rng),
      ][step]()
    case 4:
      return [
        () => pickTask(3, 6, ['heavy', 'light'], rng),
        () => pickTask(2, 3, ['heavy', 'light'], rng),
        () => pickTask(1, 2, ['heavy', 'light'], rng),
      ][step]()
    case 5:
      return [
        () => ({ kind: 'balance', left: int(1, 4, rng), fixed: 0 }) as const,
        () => ({ kind: 'balance', left: int(3, 7, rng), fixed: 0 }) as const,
        () => {
          const left = int(4, 8, rng)
          return {
            kind: 'balance',
            left,
            fixed: int(1, left - 2, rng),
          } as const
        },
      ][step]()
    case 6:
      return [
        () => doubleTask(rng),
        () => mixTask(rng),
        () => (rng() < 0.5 ? minusTask(rng) : chainTask(rng)),
      ][step]()
  }
}

const cap = (s: string) => s[0].toUpperCase() + s.slice(1)

/** Die Frage über der Wippe */
export function scaleQuestion(task: ScaleTask): string {
  switch (task.kind) {
    case 'pick':
      return task.ask === 'heavy' ? 'Was ist schwerer?' : 'Was ist leichter?'
    case 'balance':
      return 'Mach die Wippe gerade!'
    case 'equation':
      return 'Wie viele Klötze wiegt das?'
  }
}

/** Zum Vorlesen */
export function scaleSay(task: ScaleTask): string {
  switch (task.kind) {
    case 'pick':
      return `${scaleQuestion(task).slice(0, -1)}: ${task.left.name} oder ${task.right.name}?`
    case 'balance':
      return task.fixed
        ? 'Leg rechts so viele Klötze dazu, dass beide Seiten gleich schwer sind.'
        : 'Leg rechts so viele Klötze hin, dass beide Seiten gleich schwer sind.'
    case 'equation':
      return 'Jede Wippe ist im Gleichgewicht. Wie viele Klötze wiegt das letzte Ding?'
  }
}

/** Erklärung nach einem Fehlgriff: „Der Elefant ist schwerer als die Maus.“ */
export function compareText(heavy: Thing, light: Thing): string {
  return `${cap(heavy.name)} ist schwerer als ${light.name}.`
}

/** Gleiche Aufgabe = dieselben Dinge bzw. dieselbe Zahl */
export function scaleKey(task: ScaleTask): string {
  switch (task.kind) {
    case 'pick':
      return [task.left.emoji, task.right.emoji].sort().join()
    case 'balance':
      return `${task.left}/${task.fixed}`
    case 'equation':
      return JSON.stringify(task.facts)
  }
}
