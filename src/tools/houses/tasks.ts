import { shuffle } from '../../lib/random'
import type { PlayAge } from '../play/ages'

type Rng = () => number

export interface Animal {
  emoji: string
  /** „der Hase“ */
  nom: string
  /** „dem Hasen“ */
  dat: string
}

export const ANIMALS: readonly Animal[] = [
  { emoji: '🐰', nom: 'der Hase', dat: 'dem Hasen' },
  { emoji: '🐻', nom: 'der Bär', dat: 'dem Bären' },
  { emoji: '🐱', nom: 'die Katze', dat: 'der Katze' },
  { emoji: '🐶', nom: 'der Hund', dat: 'dem Hund' },
  { emoji: '🐷', nom: 'das Schwein', dat: 'dem Schwein' },
  { emoji: '🦊', nom: 'der Fuchs', dat: 'dem Fuchs' },
  { emoji: '🐸', nom: 'der Frosch', dat: 'dem Frosch' },
  { emoji: '🐭', nom: 'die Maus', dat: 'der Maus' },
]

export interface HouseColor {
  id: string
  /** „Rotes Haus“ */
  name: string
  /** „im roten Haus“ */
  adj: string
  css: string
}

export const COLORS: readonly HouseColor[] = [
  { id: 'rot', name: 'Rotes Haus', adj: 'roten', css: '#e8554e' },
  { id: 'blau', name: 'Blaues Haus', adj: 'blauen', css: '#4f8fe6' },
  { id: 'gelb', name: 'Gelbes Haus', adj: 'gelben', css: '#f2c230' },
  { id: 'grün', name: 'Grünes Haus', adj: 'grünen', css: '#55b363' },
]

export type ClueType = 'in' | 'notIn' | 'end' | 'nextTo' | 'leftOf'

/** `a`, `b`: Tiere; `house`: Hausnummer von links; `side`: 0 links, 1 rechts */
export type Clue =
  | { type: 'in' | 'notIn'; a: number; house: number }
  | { type: 'end'; a: number; side: 0 | 1 }
  | { type: 'nextTo' | 'leftOf'; a: number; b: number }

export interface HouseTask {
  animals: Animal[]
  /** Farben der Häuser von links nach rechts */
  houses: HouseColor[]
  clues: Clue[]
  /** Lösung: Haus jedes Tiers */
  solution: number[]
}

/** Stimmt der Hinweis, wenn Tier i in Haus `at[i]` wohnt? */
export function holds(clue: Clue, at: readonly number[], n: number): boolean {
  switch (clue.type) {
    case 'in':
      return at[clue.a] === clue.house
    case 'notIn':
      return at[clue.a] !== clue.house
    case 'end':
      return at[clue.a] === (clue.side === 0 ? 0 : n - 1)
    case 'nextTo':
      return Math.abs(at[clue.a] - at[clue.b]) === 1
    case 'leftOf':
      return at[clue.a] < at[clue.b]
  }
}

/** Alle Verteilungen der Tiere auf die Häuser */
function permutations(n: number): number[][] {
  if (n === 1) return [[0]]
  return permutations(n - 1).flatMap((p) =>
    Array.from({ length: n }, (_, i) => [
      ...p.slice(0, i),
      n - 1,
      ...p.slice(i),
    ]),
  )
}

/** Wie viele Verteilungen passen zu allen Hinweisen? */
export function countSolutions(clues: readonly Clue[], n: number): number {
  return permutations(n).filter((at) => clues.every((c) => holds(c, at, n)))
    .length
}

/** Alle Hinweise einer Art, die für die Lösung stimmen */
function trueClues(type: ClueType, at: readonly number[]): Clue[] {
  const n = at.length
  const ids = at.map((_, i) => i)
  const out: Clue[] = []
  for (const a of ids) {
    if (type === 'in') out.push({ type, a, house: at[a] })
    if (type === 'notIn')
      for (let h = 0; h < n; h++)
        if (h !== at[a]) out.push({ type, a, house: h })
    if (type === 'end') {
      if (at[a] === 0) out.push({ type, a, side: 0 })
      if (at[a] === n - 1) out.push({ type, a, side: 1 })
    }
    for (const b of ids) {
      if (a === b) continue
      if (type === 'nextTo' && a < b && Math.abs(at[a] - at[b]) === 1)
        out.push({ type, a, b })
      if (type === 'leftOf' && at[a] < at[b]) out.push({ type, a, b })
    }
  }
  return out
}

type Spec = [n: number, types: ClueType[], max: number]

const SPECS: Record<PlayAge, Spec[]> = {
  3: [
    [2, ['in'], 1],
    [2, ['notIn'], 1],
    [3, ['in', 'notIn'], 2],
  ],
  4: [
    [2, ['in'], 1],
    [2, ['notIn'], 1],
    [3, ['in', 'notIn'], 2],
  ],
  5: [
    [3, ['notIn', 'in'], 2],
    [3, ['notIn', 'end'], 3],
    [3, ['nextTo', 'notIn', 'end'], 3],
  ],
  6: [
    [3, ['nextTo', 'leftOf', 'notIn'], 3],
    [4, ['nextTo', 'notIn', 'end', 'in'], 4],
    [4, ['leftOf', 'nextTo', 'notIn', 'end'], 4],
  ],
}

/**
 * 4 J.: zwei Tiere, ein Hinweis („wohnt im …“, „wohnt nicht im …“), zuletzt drei.
 * 5 J.: drei Tiere, auch „ganz links“ und „neben“. 6+ J.: bis vier Tiere,
 * auch „links von“. Es gibt immer genau eine Lösung.
 */
export function houseTask(
  age: PlayAge,
  step: number,
  rng: Rng = Math.random,
): HouseTask {
  const [n, types, max] = SPECS[age][step]
  for (;;) {
    const animals = shuffle(ANIMALS, rng).slice(0, n)
    const houses = shuffle(COLORS, rng).slice(0, n)
    const solution = shuffle(
      Array.from({ length: n }, (_, i) => i),
      rng,
    )
    // Die erste Art ist die neue dieser Stufe: sie kommt sicher vor
    const [main, ...rest] = types
    const pool = [
      ...shuffle(trueClues(main, solution), rng),
      ...shuffle(
        rest.flatMap((t) => trueClues(t, solution)),
        rng,
      ),
    ]
    if (!pool.length) continue
    const clues: Clue[] = [pool[0]]
    for (const c of shuffle(pool.slice(1), rng)) {
      if (countSolutions(clues, n) === 1) break
      clues.push(c)
    }
    if (countSolutions(clues, n) !== 1) continue
    // Überflüssige Hinweise weglassen (der neue der Stufe bleibt)
    for (let i = clues.length - 1; i > 0; i--) {
      const without = clues.filter((_, k) => k !== i)
      if (countSolutions(without, n) === 1) clues.splice(i, 1)
    }
    if (clues.length > max) continue
    return { animals, houses, clues: shuffle(clues, rng), solution }
  }
}

const cap = (s: string) => s[0].toUpperCase() + s.slice(1)

export function clueText(task: HouseTask, clue: Clue): string {
  const a = task.animals[clue.a]
  switch (clue.type) {
    case 'in':
      return `${cap(a.nom)} wohnt im ${task.houses[clue.house].adj} Haus.`
    case 'notIn':
      return `${cap(a.nom)} wohnt nicht im ${task.houses[clue.house].adj} Haus.`
    case 'end':
      return `${cap(a.nom)} wohnt ganz ${clue.side === 0 ? 'links' : 'rechts'}.`
    case 'nextTo':
      return `${cap(a.nom)} wohnt neben ${task.animals[clue.b].dat}.`
    case 'leftOf':
      return `${cap(a.nom)} wohnt weiter links als ${task.animals[clue.b].nom}.`
  }
}

export function houseSay(task: HouseTask): string {
  return `Wer wohnt wo? ${task.clues.map((c) => clueText(task, c)).join(' ')}`
}

export function houseKey(task: HouseTask): string {
  return JSON.stringify([task.animals.map((a) => a.emoji), task.clues])
}
