import { shuffle } from '../../lib/random'
import type { PlayAge } from '../play/ages'

type Rng = () => number

/** Bildersätze; der erste ist der aus dem Papierspiel „Bilder-Sudoku“ */
export const SYMBOL_SETS: readonly (readonly string[])[] = [
  ['🍎', '⭐', '❤️', '☀️'],
  ['🐶', '🐱', '🐰', '🐸'],
  ['🍌', '🍇', '🍓', '🍎'],
  ['🚗', '🚀', '⛵', '🚂'],
  ['🌻', '🌷', '🍄', '🌳'],
]

export const NUMBERS = ['1', '2', '3', '4'] as const

export interface SudokuTask {
  /** Seitenlänge: 3 (ohne Blöcke) oder 4 (mit 2 × 2-Blöcken) */
  size: 3 | 4
  /** Was in den Feldern steht: Bilder oder Zahlen */
  symbols: string[]
  /** Die fertige Lösung, Zeile für Zeile: Index in `symbols` */
  solution: number[]
  /** Felder, die das Kind ausfüllt */
  holes: number[]
}

/** Gehören zwei Felder zur selben Zeile, Spalte oder (bei 4 × 4) zum selben Block? */
export function sees(a: number, b: number, size: number): boolean {
  if (a === b) return false
  const [ra, ca, rb, cb] = [
    Math.floor(a / size),
    a % size,
    Math.floor(b / size),
    b % size,
  ]
  if (ra === rb || ca === cb) return true
  return (
    size === 4 &&
    Math.floor(ra / 2) === Math.floor(rb / 2) &&
    Math.floor(ca / 2) === Math.floor(cb / 2)
  )
}

/** Erlaubte Werte für ein leeres Feld (`-1` = leer) */
export function candidates(
  grid: readonly number[],
  cell: number,
  size: number,
): number[] {
  const taken = new Set(grid.filter((v, i) => v >= 0 && sees(cell, i, size)))
  return Array.from({ length: size }, (_, v) => v).filter((v) => !taken.has(v))
}

/** Zählt Lösungen, hört bei `limit` auf. */
export function countSolutions(
  grid: readonly number[],
  size: number,
  limit = 2,
): number {
  const cell = grid.indexOf(-1)
  if (cell < 0) return 1
  let n = 0
  for (const v of candidates(grid, cell, size)) {
    const next = [...grid]
    next[cell] = v
    n += countSolutions(next, size, limit - n)
    if (n >= limit) break
  }
  return n
}

/** Zufälliges fertiges Gitter: verschobenes Grundmuster, dann gemischt. */
export function solvedGrid(size: 3 | 4, rng: Rng): number[] {
  // Grundmuster, das alle Regeln erfüllt
  const base =
    size === 3
      ? (r: number, c: number) => (r + c) % 3
      : (r: number, c: number) => ((r % 2) * 2 + Math.floor(r / 2) + c) % 4
  // Zeilen und Spalten nur so tauschen, dass Blöcke Blöcke bleiben
  const order = (): number[] => {
    if (size === 3) return shuffle([0, 1, 2], rng)
    const bands = shuffle([0, 1], rng)
    return bands.flatMap((b) => shuffle([b * 2, b * 2 + 1], rng))
  }
  const rows = order()
  const cols = order()
  const values = shuffle(
    Array.from({ length: size }, (_, i) => i),
    rng,
  )
  const transpose = rng() < 0.5
  const grid: number[] = []
  for (let r = 0; r < size; r++)
    for (let c = 0; c < size; c++) {
      const [rr, cc] = transpose ? [cols[c], rows[r]] : [rows[r], cols[c]]
      grid.push(values[base(rr, cc)])
    }
  return grid
}

/**
 * Löcher in zufälliger Reihenfolge, nur solange das Rätsel eindeutig bleibt.
 * Höchstens `want` Löcher (bei 4 × 4 sind mehr als etwa 10 selten eindeutig).
 */
export function digHoles(
  solution: readonly number[],
  size: number,
  want: number,
  rng: Rng,
): number[] {
  const grid = [...solution]
  const holes: number[] = []
  for (const cell of shuffle(
    solution.map((_, i) => i),
    rng,
  )) {
    if (holes.length === want) break
    const v = grid[cell]
    grid[cell] = -1
    if (countSolutions(grid, size) === 1) holes.push(cell)
    else grid[cell] = v
  }
  return holes.sort((a, b) => a - b)
}

function sudoku(
  size: 3 | 4,
  holes: number,
  numbers: boolean,
  rng: Rng,
): SudokuTask {
  const solution = solvedGrid(size, rng)
  const set = SYMBOL_SETS[Math.floor(rng() * SYMBOL_SETS.length)]
  const symbols = numbers
    ? NUMBERS.slice(0, size)
    : shuffle(set, rng).slice(0, size)
  return {
    size,
    symbols,
    solution,
    holes: digHoles(solution, size, holes, rng),
  }
}

/**
 * 4 J.: 3 × 3 mit 3 Bildern, wenige Lücken. 5 J.: 4 × 4 mit Bildern.
 * 6+ J.: 4 × 4 mit Zahlen und mehr Lücken.
 */
export function sudokuTask(
  age: PlayAge,
  step: number,
  rng: Rng = Math.random,
): SudokuTask {
  switch (age) {
    case 3:
    case 4:
      return [
        () => sudoku(3, 2, false, rng),
        () => sudoku(3, 3, false, rng),
        () => sudoku(3, 5, false, rng),
      ][step]()
    case 5:
      return [
        () => sudoku(4, 4, false, rng),
        () => sudoku(4, 6, false, rng),
        () => sudoku(4, 8, false, rng),
      ][step]()
    case 6:
      return [
        () => sudoku(4, 6, true, rng),
        () => sudoku(4, 8, true, rng),
        () => sudoku(4, 10, true, rng),
      ][step]()
  }
}

export function sudokuSay(task: SudokuTask): string {
  const what = task.symbols[0] === '1' ? 'Zahl' : 'Bild'
  const rule =
    task.size === 4
      ? 'in jeder Reihe, jeder Spalte und jedem Viererblock'
      : 'in jeder Reihe und jeder Spalte'
  return `Fülle die leeren Felder. Jedes ${what} kommt ${rule} genau einmal vor.`
}

export function sudokuKey(task: SudokuTask): string {
  return `${task.solution.join('')} ${task.holes.join()}`
}
