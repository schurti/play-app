import { shuffle } from '../../lib/random'
import type { PlayAge } from '../play/ages'

export type Dir = 'up' | 'down' | 'left' | 'right'

export const DIRS: Readonly<Record<Dir, readonly [number, number]>> = {
  up: [0, -1],
  down: [0, 1],
  left: [-1, 0],
  right: [1, 0],
}

export const ARROWS: Readonly<Record<Dir, string>> = {
  up: '↑',
  down: '↓',
  left: '←',
  right: '→',
}

export const DIR_NAMES: Readonly<Record<Dir, string>> = {
  up: 'Hoch',
  down: 'Runter',
  left: 'Links',
  right: 'Rechts',
}

/** Höchste Wiederholung eines Befehls (×2, ×3). */
export const MAX_TIMES = 3
/** Längstes Programm, wenn keine Grenze gilt. */
export const MAX_PROGRAM = 12

export interface Cmd {
  dir: Dir
  times: number
}

export interface RobotTask {
  size: number
  start: number
  goal: number
  blocks: number[]
  /** `live`: jeder Pfeil fährt sofort. `plan`: erst planen, dann starten. */
  mode: 'live' | 'plan'
  /** ×2 / ×3 erlaubt */
  repeat: boolean
  /** Höchstens so viele Befehle */
  limit?: number
  /** Ein guter Weg (Felder ab Start bis Stern), für den Tipp */
  path: number[]
}

/** Nachbarfeld in Richtung `dir`, `null` am Rand. */
export function step(size: number, cell: number, dir: Dir): number | null {
  const [dx, dy] = DIRS[dir]
  const x = (cell % size) + dx
  const y = Math.floor(cell / size) + dy
  if (x < 0 || y < 0 || x >= size || y >= size) return null
  return y * size + x
}

/**
 * Kürzester Weg (Felder inkl. Start und Ziel). `maxRun` > 1: ein Zug darf bis zu
 * so viele Felder geradeaus gehen; dann zählt der Weg Befehle statt Felder.
 */
export function shortest(
  size: number,
  blocks: readonly number[],
  start: number,
  goal: number,
  maxRun = 1,
): { moves: number; path: number[] } | null {
  const blocked = new Set(blocks)
  const prev = new Map<number, number[]>([[start, [start]]])
  let frontier = [start]
  for (let moves = 0; frontier.length; moves++) {
    const next: number[] = []
    for (const cell of frontier) {
      if (cell === goal) return { moves, path: prev.get(cell)! }
      for (const dir of Object.keys(DIRS) as Dir[]) {
        const trail = prev.get(cell)!
        let cur: number | null = cell
        const seg: number[] = []
        for (let k = 0; k < maxRun; k++) {
          cur = step(size, cur, dir)
          if (cur === null || blocked.has(cur)) break
          seg.push(cur)
          if (!prev.has(cur)) {
            prev.set(cur, [...trail, ...seg])
            next.push(cur)
          }
        }
      }
    }
    frontier = next
  }
  return null
}

export type RunResult =
  | { result: 'goal'; trail: number[]; cmdAt: number[] }
  | { result: 'bump'; trail: number[]; cmdAt: number[]; edge: boolean }
  | { result: 'short'; trail: number[]; cmdAt: number[] }

/**
 * Führt ein Programm aus. `trail`: besuchte Felder nach jedem Schritt,
 * `cmdAt`: zu welchem Befehl der Schritt gehört. Am Stern hält der Roboter an.
 */
export function run(task: RobotTask, program: readonly Cmd[]): RunResult {
  const blocked = new Set(task.blocks)
  const trail: number[] = []
  const cmdAt: number[] = []
  let pos = task.start
  for (let c = 0; c < program.length; c++) {
    for (let k = 0; k < program[c].times; k++) {
      const next = step(task.size, pos, program[c].dir)
      if (next === null || blocked.has(next)) {
        return { result: 'bump', trail, cmdAt, edge: next === null }
      }
      pos = next
      trail.push(pos)
      cmdAt.push(c)
      if (pos === task.goal) return { result: 'goal', trail, cmdAt }
    }
  }
  return { result: 'short', trail, cmdAt }
}

interface Spec {
  size: number
  blocks: readonly [number, number]
  dist: readonly [number, number]
  mode: 'live' | 'plan'
  repeat?: boolean
  /** Grenze: genau so viele Befehle wie nötig oder einer mehr */
  limit?: 'exact' | 'slack'
  /** Der kürzeste Weg muss um ein Hindernis herum führen */
  detour?: boolean
}

export const SPECS: Record<PlayAge, readonly Spec[]> = {
  3: [],
  4: [
    { size: 3, blocks: [0, 0], dist: [2, 3], mode: 'live' },
    { size: 4, blocks: [1, 2], dist: [3, 5], mode: 'live' },
    { size: 4, blocks: [3, 4], dist: [4, 6], mode: 'live', detour: true },
  ],
  5: [
    { size: 3, blocks: [0, 0], dist: [2, 3], mode: 'plan' },
    { size: 4, blocks: [1, 1], dist: [3, 4], mode: 'plan' },
    { size: 4, blocks: [2, 3], dist: [4, 6], mode: 'plan' },
  ],
  6: [
    { size: 5, blocks: [2, 2], dist: [4, 6], mode: 'plan', repeat: true },
    {
      size: 5,
      blocks: [1, 2],
      dist: [5, 7],
      mode: 'plan',
      repeat: true,
      limit: 'slack',
    },
    {
      size: 5,
      blocks: [3, 4],
      dist: [5, 8],
      mode: 'plan',
      repeat: true,
      limit: 'exact',
    },
  ],
}

type Rng = () => number

function manhattan(size: number, a: number, b: number): number {
  return (
    Math.abs((a % size) - (b % size)) +
    Math.abs(Math.floor(a / size) - Math.floor(b / size))
  )
}

function tryBuild(spec: Spec, rng: Rng): RobotTask | null {
  const { size } = spec
  const cells = shuffle(
    Array.from({ length: size * size }, (_, i) => i),
    rng,
  )
  const nBlocks =
    spec.blocks[0] + Math.floor(rng() * (spec.blocks[1] - spec.blocks[0] + 1))
  const [start, goal, ...rest] = cells
  const blocks = rest.slice(0, nBlocks)
  const walk = shortest(size, blocks, start, goal)
  if (!walk || walk.moves < spec.dist[0] || walk.moves > spec.dist[1])
    return null
  if (spec.detour && walk.moves <= manhattan(size, start, goal)) return null
  const base = {
    size,
    start,
    goal,
    blocks,
    mode: spec.mode,
    repeat: Boolean(spec.repeat),
  }
  if (!spec.limit) return { ...base, path: walk.path }
  const fast = shortest(size, blocks, start, goal, MAX_TIMES)!
  // Mit Grenze lohnt sich das Wiederholen erst, wenn es deutlich weniger Befehle braucht
  if (fast.moves > walk.moves - 2) return null
  return {
    ...base,
    path: fast.path,
    limit: fast.moves + (spec.limit === 'slack' ? 1 : 0),
  }
}

export function robotTask(
  age: PlayAge,
  stepIndex: number,
  rng: Rng = Math.random,
): RobotTask {
  const spec = (SPECS[age].length ? SPECS[age] : SPECS[4])[stepIndex]
  for (let i = 0; i < 2000; i++) {
    const task = tryBuild(spec, rng)
    if (task) return task
  }
  // Sicherheitsnetz: gerader Weg ohne Hindernisse
  const goal = Math.min(spec.size - 1, spec.dist[0])
  return {
    size: spec.size,
    start: 0,
    goal,
    blocks: [],
    mode: spec.mode,
    repeat: Boolean(spec.repeat),
    path: Array.from({ length: goal + 1 }, (_, i) => i),
  }
}

export function robotSay(task: RobotTask): string {
  if (task.mode === 'live') return 'Bring den Roboter zum Stern!'
  if (task.limit)
    return `Plane den Weg zum Stern. Höchstens ${task.limit} Befehle!`
  return 'Plane den Weg zum Stern, dann drück auf Start!'
}
