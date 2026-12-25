import { shuffle } from '../../lib/random'
import type { PlayAge } from '../play/ages'

export const COLORS = {
  rot: '#ef4444',
  blau: '#3b82f6',
  gelb: '#facc15',
  gruen: '#22c55e',
  lila: '#a855f7',
  orange: '#f97316',
} as const
export type ColorId = keyof typeof COLORS

export const COLOR_NAMES: Record<ColorId, string> = {
  rot: 'rot',
  blau: 'blau',
  gelb: 'gelb',
  gruen: 'grün',
  lila: 'lila',
  orange: 'orange',
}

export const SHAPE_IDS = ['Kreis', 'Quadrat', 'Dreieck', 'Herz'] as const
export type ShapeId = (typeof SHAPE_IDS)[number]

/** Bilder für Ketten mit Emojis: gut unterscheidbar */
export const PICTURES = [
  '🍎',
  '🍌',
  '🍇',
  '🐶',
  '🐱',
  '🐟',
  '⭐',
  '🌙',
  '☀️',
  '🚗',
  '⚽',
  '🎈',
] as const

export type Item =
  | { kind: 'bead'; color: ColorId }
  | { kind: 'shape'; shape: ShapeId; color: ColorId }
  | { kind: 'emoji'; emoji: string }
  | { kind: 'num'; n: number }

export interface PatternTask {
  /** Die Kette; `null` ist die Lücke */
  seq: (Item | null)[]
  answer: Item
  options: Item[]
  /** Länge des sich wiederholenden Teils (für den Tipp); fehlt bei Zahlenreihen */
  unit?: number
  /** Abstände zwischen den Zahlen (für den Tipp) */
  steps?: number[]
}

type Rng = () => number

export function itemKey(item: Item): string {
  switch (item.kind) {
    case 'bead':
      return `b:${item.color}`
    case 'shape':
      return `s:${item.shape}:${item.color}`
    case 'emoji':
      return `e:${item.emoji}`
    case 'num':
      return `n:${item.n}`
  }
}

const pickN = <T>(list: readonly T[], n: number, rng: Rng): T[] =>
  shuffle(list, rng).slice(0, n)

type Kind = 'bead' | 'emoji' | 'shape'

/** `n` verschiedene Elemente einer Art */
function palette(kind: Kind, n: number, rng: Rng): Item[] {
  const colors = Object.keys(COLORS) as ColorId[]
  if (kind === 'bead')
    return pickN(colors, n, rng).map((color) => ({ kind, color }))
  if (kind === 'emoji')
    return pickN(PICTURES, n, rng).map((emoji) => ({ kind, emoji }))
  const shapes = pickN(SHAPE_IDS, n, rng)
  const cs = pickN(colors, n, rng)
  return shapes.map((shape, i) => ({ kind, shape, color: cs[i] }))
}

/** Antworten: die richtige, dazu falsche ohne Doppelte, gemischt. */
function withOptions(answer: Item, pool: Item[], n: number, rng: Rng): Item[] {
  const seen = new Set([itemKey(answer)])
  const others: Item[] = []
  for (const it of shuffle(pool, rng)) {
    if (others.length >= n - 1) break
    if (seen.has(itemKey(it))) continue
    seen.add(itemKey(it))
    others.push(it)
  }
  return shuffle([answer, ...others], rng)
}

/**
 * Wiederholte Kette nach einer Vorlage wie „AAB“. `gap`: wo die Lücke ist
 * (Ende oder Mitte). Gezeigt werden mindestens zwei volle Durchgänge.
 */
function repeating(
  template: string,
  kind: Kind,
  nOptions: number,
  gap: 'end' | 'middle',
  rng: Rng,
): PatternTask {
  const letters = [...new Set(template)]
  const extra = palette(kind, letters.length + 3, rng)
  const items = extra.slice(0, letters.length)
  const unit = template.length
  const len = Math.max(unit * 2 + 1, 6)
  const full = Array.from(
    { length: len + 1 },
    (_, i) => items[letters.indexOf(template[i % unit])],
  )
  const at = gap === 'end' ? len : unit + Math.floor(rng() * unit)
  const seq = (gap === 'end' ? full.slice(0, len + 1) : full.slice(0, len)).map(
    (it, i) => (i === at ? null : it),
  )
  const answer = full[at]
  return {
    seq,
    answer,
    unit,
    options: withOptions(answer, [...items, ...extra], nOptions, rng),
  }
}

/** Zwei Eigenschaften mit verschiedenem Takt: Form wechselt alle 2, Farbe alle 3. */
function twoAttributes(rng: Rng): PatternTask {
  const shapes = pickN(SHAPE_IDS, 2, rng)
  const colors = pickN(Object.keys(COLORS) as ColorId[], 3, rng)
  const at = (i: number): Item => ({
    kind: 'shape',
    shape: shapes[i % 2],
    color: colors[i % 3],
  })
  const len = 7
  const answer = at(len)
  const a = answer as Extract<Item, { kind: 'shape' }>
  const otherShape = shapes.find((s) => s !== a.shape)!
  const otherColor = colors.find((c) => c !== a.color)!
  const pool: Item[] = [
    { kind: 'shape', shape: otherShape, color: a.color },
    { kind: 'shape', shape: a.shape, color: otherColor },
    { kind: 'shape', shape: otherShape, color: otherColor },
  ]
  return {
    seq: [...Array.from({ length: len }, (_, i) => at(i)), null],
    answer,
    unit: 6,
    options: withOptions(answer, pool, 4, rng),
  }
}

/** Zahlenreihe mit festen Abständen `steps` (wiederholt), Start `start`. */
function numbers(
  start: number,
  steps: number[],
  shown: number,
  rng: Rng,
): PatternTask {
  const seq = [start]
  for (let i = 0; i < shown; i++) seq.push(seq[i] + steps[i % steps.length])
  const n = seq.pop()!
  const answer: Item = { kind: 'num', n }
  const near = [n - 1, n + 1, n - 2, n + 2, n + steps[0], seq[seq.length - 1]]
    .filter((v) => v >= 0 && v !== n)
    .map((v): Item => ({ kind: 'num', n: v }))
  return {
    seq: [...seq.map((v): Item => ({ kind: 'num', n: v })), null],
    answer,
    steps: seq.slice(1).map((v, i) => v - seq[i]),
    options: withOptions(answer, near, 4, rng),
  }
}

const int = (lo: number, hi: number, rng: Rng) =>
  lo + Math.floor(rng() * (hi - lo + 1))

function numberTask(step: number, rng: Rng): PatternTask {
  if (step === 0) {
    const d = [1, 2, 5, 10][int(0, 3, rng)]
    return numbers(d === 1 ? int(1, 5, rng) : d * int(0, 2, rng), [d], 4, rng)
  }
  if (step === 1) {
    const d = [1, 2, 3, 10][int(0, 3, rng)]
    if (rng() < 0.5) return numbers(int(1, 4, rng), [d], 4, rng)
    // abwärts
    return numbers(d * 5 + int(0, 3, rng), [-d], 4, rng)
  }
  // wachsende Abstände oder abwechselnde Sprünge
  if (rng() < 0.5) {
    const start = int(1, 3, rng)
    const seqSteps = [1, 2, 3, 4, 5]
    return numbers(start, seqSteps, 4, rng)
  }
  return numbers(int(1, 5, rng), [int(2, 3, rng), 1], 5, rng)
}

/**
 * 2–3 J.: Farbperlen im Wechsel, 4 J.: ABB/ABC, 5 J.: Bilder, zwei Eigenschaften
 * und Lücken in der Mitte, 6+ J.: Zahlenreihen bis zu wachsenden Abständen.
 */
export function patternTask(
  age: PlayAge,
  step: number,
  rng: Rng = Math.random,
): PatternTask {
  const one = <T>(list: readonly T[]) => list[Math.floor(rng() * list.length)]
  switch (age) {
    case 3:
      return [
        () => repeating('AB', 'bead', 2, 'end', rng),
        () => repeating('AB', 'bead', 3, 'end', rng),
        () => repeating('AB', 'emoji', 3, 'end', rng),
      ][step]()
    case 4:
      return [
        () => repeating(one(['AAB', 'ABB']), 'bead', 3, 'end', rng),
        () => repeating('ABC', 'bead', 3, 'end', rng),
        () => repeating(one(['AABB', 'ABCC']), 'emoji', 4, 'end', rng),
      ][step]()
    case 5:
      return [
        () => repeating(one(['ABC', 'AABC']), 'emoji', 4, 'end', rng),
        () => twoAttributes(rng),
        () => repeating(one(['ABC', 'AAB', 'ABBC']), 'shape', 4, 'middle', rng),
      ][step]()
    case 6:
      return numberTask(step, rng)
  }
}

export function itemName(item: Item): string {
  switch (item.kind) {
    case 'bead':
      return COLOR_NAMES[item.color]
    case 'shape':
      return `${item.shape} ${COLOR_NAMES[item.color]}`
    case 'emoji':
      return item.emoji
    case 'num':
      return String(item.n)
  }
}

export function patternQuestion(task: PatternTask): string {
  const gapAtEnd = task.seq[task.seq.length - 1] === null
  if (task.answer.kind === 'num') return 'Wie geht die Zahlenreihe weiter?'
  return gapAtEnd ? 'Wie geht die Kette weiter?' : 'Was fehlt in der Kette?'
}

export function patternSay(task: PatternTask): string {
  const q = patternQuestion(task)
  if (task.answer.kind === 'num' || task.answer.kind === 'bead') {
    return `${q} ${task.seq.map((it) => (it ? itemName(it) : '…')).join(', ')}`
  }
  return q
}

/** Gleiche Aufgabe = dieselbe Kette, egal was zur Auswahl steht */
export function patternKey(task: PatternTask): string {
  return task.seq.map((it) => itemKey(it ?? task.answer)).join()
}
