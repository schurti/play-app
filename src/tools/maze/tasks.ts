import { shuffle } from '../../lib/random'
import type { PlayAge } from '../play/ages'

type Rng = () => number

export interface MazeTask {
  cols: number
  rows: number
  /** Begehbare Felder; die anderen sind Hecke */
  open: boolean[]
  /** Durchgänge zwischen Nachbarfeldern, je als „kleiner-grösser“ */
  links: string[]
  start: number
  goal: number
  /** Feld mit dem Schlüssel für die Tür beim Ziel (nur ab 6 Jahren) */
  key: number | null
}

export const linkId = (a: number, b: number) =>
  a < b ? `${a}-${b}` : `${b}-${a}`

/** Nachbarfelder oben, rechts, unten, links */
export function neighbours(cell: number, cols: number, rows: number): number[] {
  const r = Math.floor(cell / cols)
  const c = cell % cols
  const out: number[] = []
  if (r > 0) out.push(cell - cols)
  if (c < cols - 1) out.push(cell + 1)
  if (r < rows - 1) out.push(cell + cols)
  if (c > 0) out.push(cell - 1)
  return out
}

/** Wohin man von einem Feld aus gehen kann */
export function exits(task: MazeTask, cell: number): number[] {
  return neighbours(cell, task.cols, task.rows).filter((n) =>
    task.links.includes(linkId(cell, n)),
  )
}

/** Kürzester Weg (Felder von `from` bis `to`), `null` wenn keiner */
export function route(task: MazeTask, from: number, to: number) {
  const prev = new Map<number, number>([[from, -1]])
  const queue = [from]
  while (queue.length) {
    const cur = queue.shift()!
    if (cur === to) break
    for (const n of exits(task, cur))
      if (!prev.has(n)) {
        prev.set(n, cur)
        queue.push(n)
      }
  }
  if (!prev.has(to)) return null
  const out = [to]
  while (out[0] !== from) out.unshift(prev.get(out[0])!)
  return out
}

/** Der ganze Lösungsweg, mit Umweg über den Schlüssel */
export function solution(task: MazeTask): number[] {
  if (task.key === null) return route(task, task.start, task.goal) ?? []
  const a = route(task, task.start, task.key) ?? []
  const b = route(task, task.key, task.goal) ?? []
  return [...a, ...b.slice(1)]
}

/** Zufälliges Labyrinth ohne Kreise (Tiefensuche): lange Gänge, wenige Abzweigungen */
function carve(cols: number, rows: number, start: number, rng: Rng) {
  const seen = new Set([start])
  const stack = [start]
  const links: string[] = []
  while (stack.length) {
    const cur = stack[stack.length - 1]
    const next = shuffle(
      neighbours(cur, cols, rows).filter((n) => !seen.has(n)),
      rng,
    )
    if (!next.length) {
      stack.pop()
      continue
    }
    seen.add(next[0])
    links.push(linkId(cur, next[0]))
    stack.push(next[0])
  }
  return links
}

const corners = (cols: number, rows: number) => [
  0,
  cols - 1,
  cols * (rows - 1),
  cols * rows - 1,
]

/** Ein einziger Weg ohne Abzweigungen, der Rest ist Hecke */
function pathMaze(cols: number, rows: number, rng: Rng): MazeTask {
  const n = cols * rows
  for (let tries = 0; ; tries++) {
    const start = corners(cols, rows)[Math.floor(rng() * 4)]
    const all: MazeTask = {
      cols,
      rows,
      open: Array<boolean>(n).fill(true),
      links: carve(cols, rows, start, rng),
      start,
      goal: start,
      key: null,
    }
    // Ziel ist das Feld am weitesten weg
    let best: number[] = [start]
    for (let cell = 0; cell < n; cell++) {
      const r = route(all, start, cell)!
      if (r.length > best.length) best = r
    }
    // Nicht zu kurz, sonst ist es kein Weg
    if (best.length < Math.ceil(n * 0.6) && tries < 30) continue
    const links = best.slice(1).map((cell, i) => linkId(best[i], cell))
    return {
      ...all,
      open: all.open.map((_, cell) => best.includes(cell)),
      links,
      goal: best[best.length - 1],
    }
  }
}

function fullMaze(
  cols: number,
  rows: number,
  withKey: boolean,
  rng: Rng,
): MazeTask {
  for (;;) {
    const c = corners(cols, rows)
    const i = Math.floor(rng() * 4)
    const start = c[i]
    const task: MazeTask = {
      cols,
      rows,
      open: Array<boolean>(cols * rows).fill(true),
      links: carve(cols, rows, start, rng),
      start,
      goal: c[3 - i],
      key: null,
    }
    if (!withKey) return task
    // Schlüssel in einer Sackgasse abseits des Wegs, möglichst tief drin
    const way = route(task, start, task.goal)!
    const depth = (cell: number) =>
      Math.min(...way.map((w) => route(task, w, cell)!.length))
    const dead = task.open
      .map((_, cell) => cell)
      .filter(
        (cell) =>
          !way.includes(cell) &&
          exits(task, cell).length === 1 &&
          // Der Weg zum Schlüssel darf nicht durch die verschlossene Tür führen
          !route(task, start, cell)!.includes(task.goal),
      )
      .map((cell) => ({ cell, d: depth(cell) }))
      .filter((x) => x.d >= 3)
    if (!dead.length) continue
    const deepest = Math.max(...dead.map((x) => x.d))
    const pick = shuffle(
      dead.filter((x) => x.d >= deepest - 1),
      rng,
    )[0]
    return { ...task, key: pick.cell }
  }
}

type Spec = [cols: number, rows: number, kind: 'path' | 'maze' | 'key']

const SPECS: Record<PlayAge, Spec[]> = {
  3: [
    [3, 2, 'path'],
    [3, 3, 'path'],
    [4, 3, 'path'],
  ],
  4: [
    [3, 3, 'maze'],
    [4, 3, 'maze'],
    [4, 4, 'maze'],
  ],
  5: [
    [5, 4, 'maze'],
    [5, 5, 'maze'],
    [6, 5, 'maze'],
  ],
  6: [
    [5, 5, 'key'],
    [6, 5, 'key'],
    [6, 6, 'key'],
  ],
}

/**
 * 2–3 J.: ein breiter Weg ohne Abzweigungen. 4 J.: kleines Labyrinth mit
 * wenigen Sackgassen. 5 J.: grösser. 6+ J.: erst den Schlüssel holen.
 */
export function mazeTask(
  age: PlayAge,
  step: number,
  rng: Rng = Math.random,
): MazeTask {
  const [cols, rows, kind] = SPECS[age][step]
  return kind === 'path'
    ? pathMaze(cols, rows, rng)
    : fullMaze(cols, rows, kind === 'key', rng)
}

export function mazeSay(task: MazeTask): string {
  return task.key !== null
    ? 'Hilf der Maus zum Käse! Die Tür ist zu: Hol zuerst den Schlüssel.'
    : 'Hilf der Maus zum Käse! Fahr mit dem Finger den Weg entlang.'
}

export function mazeKey(task: MazeTask): string {
  return `${task.start} ${task.links.join()}`
}
