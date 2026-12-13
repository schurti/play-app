import { shuffle } from '../../lib/random'
import type { PlayAge } from '../play/ages'

type Rng = () => number

/** Öffnungen eines Rohrstücks als Bits */
export const N = 1
export const E = 2
export const S = 4
export const W = 8

export type PipeKind = 'straight' | 'curve' | 'tee'

/** Ungedrehte Form: gerade senkrecht, Kurve oben-rechts, T oben-rechts-unten */
export const BASE: Record<PipeKind, number> = {
  straight: N | S,
  curve: N | E,
  tee: N | E | S,
}

/** Um 90° im Uhrzeigersinn drehen, `turns` mal */
export function rotate(mask: number, turns: number): number {
  let m = mask
  for (let i = 0; i < ((turns % 4) + 4) % 4; i++) m = ((m << 1) | (m >> 3)) & 15
  return m
}

export interface Pipe {
  kind: PipeKind
  /** Viertelumdrehungen im Uhrzeigersinn (kann über 3 gehen: so dreht es sich immer weiter) */
  turns: number
}

export interface PipeTask {
  cols: number
  rows: number
  /** Reihe, in der links das Wasser hereinkommt */
  inRow: number
  /** Reihe, in der rechts die Blume steht */
  outRow: number
  /** `null` = leeres Feld */
  tiles: (Pipe | null)[]
  /** Felder des vorgesehenen Wegs (für den Tipp) */
  path: number[]
}

const DIRS = [
  { bit: N, dr: -1, dc: 0, back: S },
  { bit: E, dr: 0, dc: 1, back: W },
  { bit: S, dr: 1, dc: 0, back: N },
  { bit: W, dr: 0, dc: -1, back: E },
]

export const openings = (p: Pipe | null) =>
  p ? rotate(BASE[p.kind], p.turns) : 0

/** Felder, bis zu denen das Wasser fliesst */
export function wet(
  task: Pick<PipeTask, 'cols' | 'rows' | 'inRow'>,
  tiles: readonly (Pipe | null)[],
): Set<number> {
  const { cols, rows, inRow } = task
  const first = inRow * cols
  const out = new Set<number>()
  if (!(openings(tiles[first]) & W)) return out
  const queue = [first]
  out.add(first)
  while (queue.length) {
    const cur = queue.shift()!
    const m = openings(tiles[cur])
    const r = Math.floor(cur / cols)
    const c = cur % cols
    for (const d of DIRS) {
      if (!(m & d.bit)) continue
      const nr = r + d.dr
      const nc = c + d.dc
      if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue
      const n = nr * cols + nc
      if (!out.has(n) && openings(tiles[n]) & d.back) {
        out.add(n)
        queue.push(n)
      }
    }
  }
  return out
}

/** Kommt das Wasser bei der Blume an? */
export function flows(
  task: Pick<PipeTask, 'cols' | 'rows' | 'inRow' | 'outRow'>,
  tiles: readonly (Pipe | null)[],
): boolean {
  const last = task.outRow * task.cols + task.cols - 1
  return wet(task, tiles).has(last) && (openings(tiles[last]) & E) !== 0
}

/** Zufälliger Weg ohne Kreuzungen von links (inRow) nach rechts (outRow) */
function randomPath(
  cols: number,
  rows: number,
  inRow: number,
  outRow: number,
  rng: Rng,
): number[] {
  const goal = outRow * cols + cols - 1
  const seen = new Set<number>()
  const walk = (cur: number, path: number[]): number[] | null => {
    if (cur === goal) return path
    const r = Math.floor(cur / cols)
    const c = cur % cols
    for (const d of shuffle(DIRS, rng)) {
      const nr = r + d.dr
      const nc = c + d.dc
      if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue
      const n = nr * cols + nc
      if (seen.has(n)) continue
      seen.add(n)
      const found = walk(n, [...path, n])
      if (found) return found
    }
    return null
  }
  const start = inRow * cols
  seen.add(start)
  return walk(start, [start])!
}

/** Öffnungen, die jedes Feld des Wegs braucht: von wo das Wasser kommt und wohin */
export function pathMasks(path: readonly number[], cols: number): number[] {
  const dir = (a: number, b: number) =>
    b - a === -cols ? N : b - a === 1 ? E : b - a === cols ? S : W
  return path.map(
    (cell, i) =>
      (i === 0 ? W : dir(cell, path[i - 1])) |
      (i === path.length - 1 ? E : dir(cell, path[i + 1])),
  )
}

/** Welches Stück mit welcher Drehung hat genau diese Öffnungen? */
function pieceFor(mask: number): Pipe {
  for (const kind of ['straight', 'curve', 'tee'] as const)
    for (let turns = 0; turns < 4; turns++)
      if (rotate(BASE[kind], turns) === mask) return { kind, turns }
  throw new Error(`Kein Rohrstück für ${mask}`)
}

/** Wie oft man mindestens tippen muss, bis das Stück `want` öffnet */
export function tapsTo(p: Pipe, want: number): number {
  for (let t = 0; t < 4; t++)
    if (rotate(BASE[p.kind], p.turns + t) === want) return t
  return 0
}

interface Spec {
  cols: number
  rows: number
  /** Leere Felder mit Stücken füllen, die nicht gebraucht werden */
  fill?: readonly PipeKind[]
}

const SPECS: Record<PlayAge, Spec[]> = {
  3: [
    { cols: 2, rows: 1 },
    { cols: 3, rows: 1 },
    { cols: 2, rows: 2 },
  ],
  4: [
    { cols: 3, rows: 2 },
    { cols: 3, rows: 3 },
    { cols: 3, rows: 3, fill: ['straight', 'curve'] },
  ],
  5: [
    { cols: 4, rows: 3, fill: ['straight', 'curve'] },
    { cols: 4, rows: 4, fill: ['straight', 'curve'] },
    { cols: 4, rows: 4, fill: ['straight', 'curve', 'tee'] },
  ],
  6: [
    { cols: 4, rows: 4, fill: ['curve', 'tee'] },
    { cols: 5, rows: 4, fill: ['straight', 'curve', 'tee'] },
    { cols: 5, rows: 5, fill: ['straight', 'curve', 'tee'] },
  ],
}

/**
 * 2–3 J.: 2–3 Stücke in einer Reihe. 4 J.: kleine Felder mit Kurven.
 * 5 J.: 4 × 4 mit überzähligen Stücken. 6+ J.: grösser, auch mit T-Stücken.
 */
export function pipeTask(
  age: PlayAge,
  step: number,
  rng: Rng = Math.random,
): PipeTask {
  const { cols, rows, fill } = SPECS[age][step]
  for (;;) {
    const inRow = Math.floor(rng() * rows)
    const outRow = Math.floor(rng() * rows)
    const path = randomPath(cols, rows, inRow, outRow, rng)
    const tiles: (Pipe | null)[] = Array.from({ length: cols * rows }, () =>
      fill
        ? {
            kind: fill[Math.floor(rng() * fill.length)],
            turns: Math.floor(rng() * 4),
          }
        : null,
    )
    const masks = pathMasks(path, cols)
    path.forEach((cell, i) => {
      const right = pieceFor(masks[i])
      // Jedes Stück des Wegs ist verdreht: so muss man es antippen
      const off = right.kind === 'straight' ? 1 : 1 + Math.floor(rng() * 3)
      tiles[cell] = { kind: right.kind, turns: right.turns + off }
    })
    const task = { cols, rows, inRow, outRow, tiles, path }
    // Läuft das Wasser schon durch (über Umwege), nochmals
    if (!flows(task, tiles)) return task
  }
}

/** Wie oft man mindestens tippen muss: jedes Stück des Wegs in seine Lage */
export function minTaps(task: PipeTask): number {
  const masks = pathMasks(task.path, task.cols)
  return task.path.reduce(
    (sum, cell, i) => sum + tapsTo(task.tiles[cell]!, masks[i]),
    0,
  )
}

export function pipeSay(): string {
  return 'Tippe die Rohre an, bis das Wasser zur Blume fliesst!'
}

export function pipeKey(task: PipeTask): string {
  return task.path.join() + task.tiles.map((t) => t?.kind[0] ?? '-').join('')
}
