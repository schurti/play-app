import type { PlayAge } from '../play/ages'

type Rng = () => number

export interface Car {
  /** Waagrecht (fährt links-rechts) oder senkrecht (fährt hoch-runter) */
  dir: 'h' | 'v'
  len: 2 | 3
  /** Feste Reihe (waagrecht) bzw. feste Spalte (senkrecht) */
  lane: number
}

export interface ParkTask {
  size: number
  /** Reihe des roten Autos; der Ausgang ist rechts in dieser Reihe */
  exitRow: number
  /** Auto 0 ist das rote */
  cars: Car[]
  /** Startposition jedes Autos: Spalte (waagrecht) bzw. Reihe (senkrecht) */
  start: number[]
  /** So viele Züge braucht es mindestens */
  least: number
}

/** Felder, die ein Auto an einer Position belegt */
function cellsOf(car: Car, pos: number, size: number): number[] {
  return Array.from({ length: car.len }, (_, i) =>
    car.dir === 'h' ? car.lane * size + pos + i : (pos + i) * size + car.lane,
  )
}

/** Belegte Felder: Feld → Auto */
export function occupancy(
  cars: readonly Car[],
  pos: readonly number[],
  size: number,
): Int8Array {
  const grid = new Int8Array(size * size).fill(-1)
  cars.forEach((car, i) => {
    for (const c of cellsOf(car, pos[i], size)) grid[c] = i
  })
  return grid
}

/** Wie weit ein Auto zurück (min) und vor (max) fahren kann */
export function range(
  cars: readonly Car[],
  pos: readonly number[],
  size: number,
  i: number,
  grid: Int8Array = occupancy(cars, pos, size),
): [number, number] {
  const car = cars[i]
  const at = (p: number) =>
    car.dir === 'h' ? grid[car.lane * size + p] : grid[p * size + car.lane]
  let lo = pos[i]
  while (lo > 0 && at(lo - 1) === -1) lo--
  let hi = pos[i]
  while (hi + car.len < size && at(hi + car.len) === -1) hi++
  return [lo, hi]
}

export const solved = (task: Pick<ParkTask, 'size'>, pos: readonly number[]) =>
  pos[0] === task.size - 2

/**
 * Kürzeste Lösung (Breitensuche). Ein Zug = ein Auto beliebig weit schieben.
 * Gibt die Stellungen nach jedem Zug zurück, `null` wenn unlösbar.
 */
export function solve(
  cars: readonly Car[],
  start: readonly number[],
  size: number,
  limit = 20000,
): number[][] | null {
  // Stellung als Zahl: 3 Bit je Auto (Positionen 0–5), schneller als Text
  const encode = (p: readonly number[]) =>
    p.reduce((k, x, i) => k + x * 8 ** i, 0)
  const decode = (k: number) => cars.map((_, i) => Math.floor(k / 8 ** i) % 8)
  const first = encode(start)
  const prev = new Map<number, number>([[first, -1]])
  const queue = [first]
  for (let head = 0; head < queue.length && prev.size < limit; head++) {
    const key = queue[head]
    const cur = decode(key)
    if (cur[0] === size - 2) {
      const out: number[][] = []
      for (let k = key; k !== first; k = prev.get(k)!) out.unshift(decode(k))
      return out
    }
    const grid = occupancy(cars, cur, size)
    for (let i = 0; i < cars.length; i++) {
      const [lo, hi] = range(cars, cur, size, i, grid)
      const unit = 8 ** i
      for (let p = lo; p <= hi; p++) {
        if (p === cur[i]) continue
        const k = key + (p - cur[i]) * unit
        if (!prev.has(k)) {
          prev.set(k, key)
          queue.push(k)
        }
      }
    }
  }
  return null
}

interface Spec {
  size: number
  /** Weitere Autos neben dem roten */
  others: number
  /** Gewünschte Anzahl Züge */
  moves: [number, number]
  /** Lastwagen (3 lang) erlaubt */
  trucks: boolean
}

const SPECS: Record<PlayAge, Spec[]> = {
  3: [
    { size: 4, others: 1, moves: [2, 2], trucks: false },
    { size: 4, others: 2, moves: [2, 2], trucks: false },
    { size: 4, others: 2, moves: [2, 3], trucks: false },
  ],
  4: [
    { size: 4, others: 2, moves: [2, 3], trucks: false },
    { size: 5, others: 3, moves: [3, 3], trucks: false },
    { size: 5, others: 3, moves: [3, 4], trucks: true },
  ],
  5: [
    { size: 5, others: 4, moves: [3, 4], trucks: true },
    { size: 5, others: 5, moves: [4, 6], trucks: true },
    { size: 6, others: 6, moves: [5, 7], trucks: true },
  ],
  6: [
    { size: 6, others: 7, moves: [5, 8], trucks: true },
    { size: 6, others: 8, moves: [7, 10], trucks: true },
    { size: 6, others: 9, moves: [8, 14], trucks: true },
  ],
}

/** Zufällige Stellung: rotes Auto links, die anderen irgendwo ohne Überlappung */
function randomLayout(spec: Spec, rng: Rng) {
  const { size } = spec
  const exitRow = Math.floor(rng() * (size - 2)) + (size > 4 ? 1 : 0)
  const red: Car = { dir: 'h', len: 2, lane: exitRow }
  const cars: Car[] = [red]
  const pos = [Math.floor(rng() * (size - 3))]
  const grid = occupancy(cars, pos, size)
  for (let tries = 0; cars.length <= spec.others && tries < 200; tries++) {
    // Mindestens ein Auto steht vor dem roten im Weg
    const blocker = cars.length === 1
    const dir: Car['dir'] = blocker || rng() < 0.55 ? 'v' : 'h'
    const len: Car['len'] = spec.trucks && rng() < 0.3 ? 3 : 2
    const lane = blocker
      ? pos[0] + 2 + Math.floor(rng() * (size - pos[0] - 2))
      : Math.floor(rng() * size)
    // Keine waagrechten Autos in der Reihe des roten: sonst unlösbar
    if (dir === 'h' && lane === exitRow) continue
    const at = Math.floor(rng() * (size - len + 1))
    const car: Car = { dir, len, lane }
    const cells = cellsOf(car, at, size)
    if (blocker && !cells.includes(exitRow * size + lane)) continue
    if (cells.some((c) => grid[c] !== -1)) continue
    for (const c of cells) grid[c] = cars.length
    cars.push(car)
    pos.push(at)
  }
  return { exitRow, cars, pos }
}

/**
 * 2–3 J.: 4 × 4, ein oder zwei Autos im Weg, zwei Züge. 4 J.: bis 5 × 5.
 * 5 J.: mit Lastwagen, bis 7 Züge. 6+ J.: 6 × 6, bis 14 Züge.
 */
export function parkTask(
  age: PlayAge,
  step: number,
  rng: Rng = Math.random,
): ParkTask {
  const spec = SPECS[age][step]
  const [lo, hi] = spec.moves
  let best: ParkTask | null = null
  for (let tries = 0; tries < 150; tries++) {
    const { exitRow, cars, pos } = randomLayout(spec, rng)
    const way = solve(cars, pos, spec.size)
    if (!way || way.length < 2) continue
    const task = {
      size: spec.size,
      exitRow,
      cars,
      start: pos,
      least: way.length,
    }
    if (way.length >= lo && way.length <= hi) return task
    // Sonst das Rätsel merken, das am nächsten dran ist
    const miss = (t: ParkTask) => (t.least < lo ? lo - t.least : t.least - hi)
    if (!best || miss(task) < miss(best)) best = task
  }
  return best!
}

export function parkSay(): string {
  return 'Schiebe die Autos zur Seite, bis das rote Auto hinausfahren kann!'
}

export function parkKey(task: ParkTask): string {
  return JSON.stringify([task.cars, task.start])
}
