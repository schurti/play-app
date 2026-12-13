import { shuffle } from '../../lib/random'
import type { PlayAge } from '../play/ages'

type Rng = () => number

/** Bilder, die das Feld gut füllen: Gesichter und grosse Formen */
export const PICTURES = [
  '🦁',
  '🐸',
  '🐶',
  '🐱',
  '🐵',
  '🐷',
  '🐮',
  '🦊',
  '🐨',
  '🐰',
  '🐻',
  '🐯',
  '🦄',
  '🌻',
] as const

/**
 * Hintergründe mit schrägem Verlauf: so sehen auch die leeren Ecken
 * verschieden aus und jedes Teil hat genau einen Platz.
 */
export const BACKDROPS: readonly [string, string][] = [
  ['#bfe3ff', '#ffe08a'],
  ['#c8f0c4', '#b9c6ff'],
  ['#ffd0e0', '#bff0ea'],
  ['#ffe2b8', '#d5c8ff'],
]

/** Wie stark das Bild als Vorlage auf dem leeren Feld durchscheint */
export type Ghost = 'strong' | 'faint' | 'none'

export type PuzzleTask =
  /** Teile aus der Ablage an ihren Platz legen */
  | {
      kind: 'jigsaw'
      picture: string
      backdrop: number
      cols: number
      rows: number
      ghost: Ghost
      /** Teile in der Ablage (Teil i gehört auf Platz i) */
      tray: number[]
    }
  /**
   * Schiebe-Puzzle: `tiles[platz]` ist das Teil auf diesem Platz,
   * das letzte Teil (`size² − 1`) ist die Lücke.
   */
  | {
      kind: 'slide'
      picture: string
      backdrop: number
      size: number
      tiles: number[]
      scramble: number
    }

/** Nachbarplätze im Raster */
export function neighbours(pos: number, size: number): number[] {
  const r = Math.floor(pos / size)
  const c = pos % size
  const out: number[] = []
  if (r > 0) out.push(pos - size)
  if (r < size - 1) out.push(pos + size)
  if (c > 0) out.push(pos - 1)
  if (c < size - 1) out.push(pos + 1)
  return out
}

/** Ein Teil neben der Lücke in die Lücke schieben; sonst bleibt alles gleich */
export function slide(tiles: readonly number[], pos: number): number[] {
  const size = Math.round(Math.sqrt(tiles.length))
  const gap = tiles.indexOf(tiles.length - 1)
  if (!neighbours(gap, size).includes(pos)) return [...tiles]
  const next = [...tiles]
  ;[next[gap], next[pos]] = [next[pos], next[gap]]
  return next
}

export const isSolved = (tiles: readonly number[]) =>
  tiles.every((t, i) => t === i)

/** Mischen mit echten Zügen: so bleibt das Puzzle immer lösbar. */
export function scrambled(size: number, moves: number, rng: Rng): number[] {
  let tiles = Array.from({ length: size * size }, (_, i) => i)
  let last = -1
  for (let i = 0; i < moves || isSolved(tiles); i++) {
    const gap = tiles.indexOf(tiles.length - 1)
    // Nicht gleich wieder zurückschieben
    const options = neighbours(gap, size).filter((p) => p !== last)
    const pos = options[Math.floor(rng() * options.length)]
    tiles = slide(tiles, pos)
    last = gap
  }
  return tiles
}

function jigsaw(
  cols: number,
  rows: number,
  ghost: Ghost,
  rng: Rng,
): PuzzleTask {
  const n = cols * rows
  let tray = shuffle(
    Array.from({ length: n }, (_, i) => i),
    rng,
  )
  // Nie schon in der richtigen Reihenfolge auslegen
  if (tray.every((t, i) => t === i)) tray = [...tray.slice(1), tray[0]]
  return {
    kind: 'jigsaw',
    picture: PICTURES[Math.floor(rng() * PICTURES.length)],
    backdrop: Math.floor(rng() * BACKDROPS.length),
    cols,
    rows,
    ghost,
    tray,
  }
}

function slideTask(size: number, moves: number, rng: Rng): PuzzleTask {
  return {
    kind: 'slide',
    picture: PICTURES[Math.floor(rng() * PICTURES.length)],
    backdrop: Math.floor(rng() * BACKDROPS.length),
    size,
    tiles: scrambled(size, moves, rng),
    scramble: moves,
  }
}

/**
 * 2–3 J.: 2 bis 4 Teile mit deutlicher Vorlage; 4 J. 6 Teile; 5 J. 9 Teile;
 * 6+ J. 12 Teile ohne Vorlage oder ein Schiebe-Puzzle 3 × 3.
 */
export function puzzleTask(
  age: PlayAge,
  step: number,
  rng: Rng = Math.random,
): PuzzleTask {
  switch (age) {
    case 3:
      return [
        () => jigsaw(2, 1, 'strong', rng),
        () => jigsaw(2, 2, 'strong', rng),
        () => jigsaw(2, 2, 'faint', rng),
      ][step]()
    case 4:
      return [
        () => jigsaw(2, 2, 'strong', rng),
        () => jigsaw(3, 2, 'strong', rng),
        () => jigsaw(3, 2, 'faint', rng),
      ][step]()
    case 5:
      return [
        () => jigsaw(3, 2, 'faint', rng),
        () => jigsaw(3, 3, 'strong', rng),
        () => jigsaw(3, 3, 'faint', rng),
      ][step]()
    case 6:
      return [
        () => jigsaw(3, 3, 'faint', rng),
        () => jigsaw(4, 3, 'none', rng),
        () => slideTask(3, 14, rng),
      ][step]()
  }
}

export function puzzleSay(task: PuzzleTask): string {
  return task.kind === 'jigsaw'
    ? 'Lege jedes Teil an seinen Platz. Tippe ein Teil an und dann den Platz, oder ziehe es hin.'
    : 'Schiebe die Teile in die Lücke, bis das Bild wieder stimmt.'
}

export function puzzleKey(task: PuzzleTask): string {
  return task.picture
}
