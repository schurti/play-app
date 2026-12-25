import { shuffle } from '../../lib/random'
import type { PlayAge } from '../play/ages'

/** Teich-Raster für das Verteilen der Fische (Spalten × Zeilen). */
export const POND_COLS = 6
export const POND_ROWS = 3
/** Raster eines kleinen Teichs beim Vergleichen. */
export const SMALL_COLS = 3
export const SMALL_ROWS = 3

export type FishTask =
  /** Fische fangen. `auto`: gelöst, sobald genug gefangen sind (mit Mitzählen). */
  | { kind: 'catch'; target: number; spots: number[]; auto: boolean }
  /** Zwei Teiche: Wo schwimmen mehr Fische? */
  | { kind: 'compare'; left: number[]; right: number[] }
  /** Fische kurz zeigen, dann die Anzahl wählen. */
  | { kind: 'flash'; count: number; showMs: number; options: number[] }
  /** Rechnen: dazu, weg oder bis 10 auffüllen. `visual`: Fische werden gezeigt. */
  | {
      kind: 'calc'
      op: '+' | '-' | 'ten'
      a: number
      b: number
      answer: number
      options: number[]
      visual: boolean
    }

type Rng = () => number

export function int(lo: number, hi: number, rng: Rng = Math.random): number {
  return lo + Math.floor(rng() * (hi - lo + 1))
}

/** `n` verschiedene Felder aus `cells` Rasterfeldern. */
export function spots(
  n: number,
  cells: number,
  rng: Rng = Math.random,
): number[] {
  return shuffle(
    Array.from({ length: cells }, (_, i) => i),
    rng,
  ).slice(0, n)
}

/** Antworten zur Wahl: die richtige und nahe Nachbarn, aufsteigend sortiert. */
export function options(
  answer: number,
  n: number,
  min: number,
  max: number,
  rng: Rng = Math.random,
): number[] {
  const near = [-1, 1, -2, 2, -3, 3, 4, -4]
    .map((d) => answer + d)
    .filter((v) => v >= min && v <= max)
  const others = shuffle(near.slice(0, 4), rng).slice(0, n - 1)
  return [answer, ...others].sort((x, y) => x - y)
}

function catchTask(
  lo: number,
  hi: number,
  extra: number,
  auto: boolean,
  rng: Rng,
): FishTask {
  const target = int(lo, hi, rng)
  const total = Math.min(POND_COLS * POND_ROWS, target + extra)
  return {
    kind: 'catch',
    target,
    auto,
    spots: spots(total, POND_COLS * POND_ROWS, rng),
  }
}

function compareTask(
  lo: number,
  hi: number,
  minDiff: number,
  rng: Rng,
): FishTask {
  const cells = SMALL_COLS * SMALL_ROWS
  let a = int(lo, hi, rng)
  let b = int(lo, hi, rng)
  for (let i = 0; i < 50 && Math.abs(a - b) < minDiff; i++) {
    a = int(lo, hi, rng)
    b = int(lo, hi, rng)
  }
  if (Math.abs(a - b) < minDiff) [a, b] = [lo, Math.min(hi, lo + minDiff)]
  return {
    kind: 'compare',
    left: spots(a, cells, rng),
    right: spots(b, cells, rng),
  }
}

function flashTask(
  lo: number,
  hi: number,
  n: number,
  showMs: number,
  rng: Rng,
): FishTask {
  const count = int(lo, hi, rng)
  return {
    kind: 'flash',
    count,
    showMs,
    options: options(count, n, 1, 12, rng),
  }
}

function calcTask(
  ops: readonly FishTaskOp[],
  max: number,
  visual: boolean,
  rng: Rng,
): FishTask {
  const op = ops[Math.floor(rng() * ops.length)]
  let a: number
  let b: number
  let answer: number
  if (op === '+') {
    answer = int(2, max, rng)
    a = int(1, answer - 1, rng)
    b = answer - a
  } else if (op === '-') {
    a = int(2, max, rng)
    b = int(1, a - 1, rng)
    answer = a - b
  } else {
    a = int(1, 9, rng)
    b = 10 - a
    answer = b
  }
  return {
    kind: 'calc',
    op,
    a,
    b,
    answer,
    visual,
    options: options(answer, 4, 0, 20, rng),
  }
}

type FishTaskOp = '+' | '-' | 'ten'

/**
 * Aufgabe für Alter und Stufe:
 * 2–3 J. fangen mit Mitzählen, 4 J. fangen und vergleichen, 5 J. fangen und
 * Blitz-Blick, 6+ J. rechnen (dazu, weg, Zehner-Freunde, bis 20).
 */
export function fishTask(
  age: PlayAge,
  step: number,
  rng: Rng = Math.random,
): FishTask {
  const coin = rng() < 0.5
  switch (age) {
    case 3:
      return [
        () => catchTask(1, 2, 1, true, rng),
        () => catchTask(1, 3, 2, true, rng),
        () => catchTask(2, 3, 3, true, rng),
      ][step]()
    case 4:
      return [
        () =>
          coin ? catchTask(1, 3, 2, false, rng) : compareTask(1, 4, 2, rng),
        () =>
          coin ? catchTask(2, 5, 2, false, rng) : compareTask(1, 5, 1, rng),
        () =>
          coin ? catchTask(3, 5, 3, false, rng) : compareTask(2, 6, 1, rng),
      ][step]()
    case 5:
      return [
        () =>
          coin ? catchTask(3, 6, 3, false, rng) : flashTask(1, 5, 3, 2000, rng),
        () =>
          coin ? catchTask(4, 8, 3, false, rng) : flashTask(3, 7, 3, 2000, rng),
        () =>
          coin
            ? catchTask(6, 10, 2, false, rng)
            : flashTask(4, 10, 4, 1500, rng),
      ][step]()
    case 6:
      return [
        () => calcTask(['+'], 10, true, rng),
        () => calcTask(['+', '-', 'ten'], 10, true, rng),
        () => calcTask(['+', '-', 'ten'], 20, false, rng),
      ][step]()
  }
}

/** Kurzer Auftrag zum Anzeigen und Vorlesen. */
export function fishSay(task: FishTask): string {
  switch (task.kind) {
    case 'catch':
      return task.target === 1
        ? 'Fange einen Fisch!'
        : `Fange ${task.target} Fische!`
    case 'compare':
      return 'Wo schwimmen mehr Fische?'
    case 'flash':
      return 'Wie viele Fische waren es?'
    case 'calc':
      if (task.op === '+')
        return `${task.a} Fische sind im Netz. ${task.b} schwimmen dazu. Wie viele sind es jetzt?`
      if (task.op === '-')
        return `${task.a} Fische sind im Netz. ${task.b} schwimmen weg. Wie viele bleiben?`
      return `Ins Netz passen 10 Fische. ${task.a} sind schon drin. Wie viele fehlen noch?`
  }
}

/** Gleiche Aufgabe = dieselben Zahlen, egal wo die Fische schwimmen */
export function fishKey(task: FishTask): string {
  switch (task.kind) {
    case 'catch':
      return `catch ${task.target}`
    case 'compare':
      return `compare ${task.left.length}:${task.right.length}`
    case 'flash':
      return `flash ${task.count}`
    case 'calc':
      return `${task.a} ${task.op} ${task.b}`
  }
}
