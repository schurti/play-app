import { shuffle } from '../../lib/random'
import type { PlayAge } from '../play/ages'
import { WORDS, type Word } from '../words/words'

/** Am meisten Schläge auf der Trommel */
export const MAX_BEATS = 6

export type SyllableTask =
  /** Pro Silbe einmal trommeln */
  | { kind: 'drum'; word: Word }
  /** Welches Wort hat die meisten Silben? */
  | { kind: 'most'; options: Word[]; answer: Word }
  /** Welches Wort hat genau `n` Silben? */
  | { kind: 'count'; n: number; options: Word[]; answer: Word }

type Rng = () => number

const count = (w: Word) => w.syllables.length

function withCount(n: number, rng: Rng): Word {
  const pool = WORDS.filter((w) => count(w) === n)
  return pool[Math.floor(rng() * pool.length)]
}

function drumTask(lo: number, hi: number, rng: Rng): SyllableTask {
  return {
    kind: 'drum',
    word: withCount(lo + Math.floor(rng() * (hi - lo + 1)), rng),
  }
}

/** `n` Wörter mit lauter verschiedenen Silbenzahlen aus `counts` */
function distinct(n: number, counts: readonly number[], rng: Rng): Word[] {
  return shuffle(counts, rng)
    .slice(0, n)
    .map((c) => withCount(c, rng))
}

function mostTask(rng: Rng): SyllableTask {
  const options = distinct(3, [1, 2, 3, 4], rng)
  const answer = options.reduce((a, b) => (count(b) > count(a) ? b : a))
  return { kind: 'most', options, answer }
}

function countTask(rng: Rng): SyllableTask {
  const options = distinct(4, [1, 2, 3, 4], rng)
  const answer = options[Math.floor(rng() * options.length)]
  return { kind: 'count', n: count(answer), options, answer }
}

/**
 * 4 J. trommeln Wörter mit 1–2, später 3 Silben; 5 J. bis 4 Silben;
 * 6+ J. trommeln lange Wörter und vergleichen Silbenzahlen.
 */
export function syllableTask(
  age: PlayAge,
  step: number,
  rng: Rng = Math.random,
): SyllableTask {
  switch (age) {
    case 3:
    case 4:
      return [
        () => drumTask(1, 2, rng),
        () => drumTask(1, 3, rng),
        () => drumTask(2, 3, rng),
      ][step]()
    case 5:
      return [
        () => drumTask(1, 3, rng),
        () => drumTask(2, 3, rng),
        () => drumTask(2, 4, rng),
      ][step]()
    case 6:
      return [
        () => drumTask(2, 4, rng),
        () => mostTask(rng),
        () => countTask(rng),
      ][step]()
  }
}

const NUMBERS = ['null', 'einer', 'zwei', 'drei', 'vier', 'fünf']

export function syllableQuestion(task: SyllableTask): string {
  switch (task.kind) {
    case 'drum':
      return 'Trommle für jede Silbe einmal!'
    case 'most':
      return 'Welches Wort hat die meisten Silben?'
    case 'count':
      return task.n === 1
        ? 'Welches Wort hat nur eine Silbe?'
        : `Welches Wort hat ${NUMBERS[task.n]} Silben?`
  }
}

export function syllableSay(task: SyllableTask): string {
  if (task.kind === 'drum')
    return `Trommle für jede Silbe einmal: ${task.word.word}.`
  return `${syllableQuestion(task)} ${task.options.map((w) => w.word).join(', ')}.`
}

/** Langsam in Silben vorlesen, mit kurzen Pausen dazwischen. */
export function spoken(w: Word): string {
  return w.syllables.join(', ')
}

/** Gleiche Aufgabe = dasselbe Wort bzw. dieselben Wörter zur Wahl */
export function syllableKey(task: SyllableTask): string {
  if (task.kind === 'drum') return task.word.word
  return task.options
    .map((w) => w.word)
    .sort()
    .join(',')
}
