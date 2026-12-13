import { shuffle } from '../../lib/random'
import type { PlayAge } from '../play/ages'
import {
  hasClearStart,
  initial,
  isBuildable,
  WORDS,
  type Word,
} from '../words/words'

export interface Animal {
  emoji: string
  /** Mit Artikel, z. B. „die Kuh“ */
  name: string
  /** So klingt es (wird angezeigt und vorgelesen) */
  sound: string
}

export const ANIMALS: readonly Animal[] = [
  { emoji: '🐮', name: 'die Kuh', sound: 'Muh' },
  { emoji: '🐶', name: 'der Hund', sound: 'Wau wau' },
  { emoji: '🐱', name: 'die Katze', sound: 'Miau' },
  { emoji: '🐑', name: 'das Schaf', sound: 'Mäh' },
  { emoji: '🐷', name: 'das Schwein', sound: 'Grunz grunz' },
  { emoji: '🐓', name: 'der Hahn', sound: 'Kikeriki' },
  { emoji: '🦆', name: 'die Ente', sound: 'Quak quak' },
  { emoji: '🦁', name: 'der Löwe', sound: 'Roaar' },
  { emoji: '🐝', name: 'die Biene', sound: 'Summ summ' },
  { emoji: '🐍', name: 'die Schlange', sound: 'Zzzzz' },
  { emoji: '🦉', name: 'die Eule', sound: 'Huhu' },
  { emoji: '🐭', name: 'die Maus', sound: 'Piep piep' },
]

/** Buchstaben, die ähnlich klingen: auf der schwersten Stufe als Falle. */
export const SIMILAR: Readonly<Record<string, string>> = {
  M: 'N',
  N: 'M',
  B: 'P',
  P: 'B',
  D: 'T',
  T: 'D',
  G: 'K',
  K: 'G',
  F: 'W',
  W: 'F',
  E: 'I',
  I: 'E',
  O: 'U',
  U: 'O',
}

export type SoundTask =
  /** 2–3 J.: Wer macht diesen Laut? */
  | { kind: 'animal'; animal: Animal; options: Animal[] }
  /** 4 J.: Was fängt an wie das Bild auf der Lok? */
  | { kind: 'like'; ref: Word; answer: Word; options: Word[] }
  /** 5 J.: Was fängt mit diesem Buchstaben an? */
  | { kind: 'letter'; letter: string; answer: Word; options: Word[] }
  /** 6+ J.: Das Wort aus Buchstaben legen */
  | { kind: 'build'; target: Word; tiles: string[] }

type Rng = () => number

const START_WORDS = WORDS.filter((w) => hasClearStart(w.word))

/** Wörter mit klarem Anfangslaut, nach Anfangsbuchstabe */
export const BY_INITIAL: ReadonlyMap<string, readonly Word[]> = (() => {
  const map = new Map<string, Word[]>()
  for (const w of START_WORDS) {
    const k = initial(w.word)
    map.set(k, [...(map.get(k) ?? []), w])
  }
  return map
})()

/** `n` Wörter mit lauter verschiedenen Anfangsbuchstaben, keiner davon `not`. */
function distractors(
  n: number,
  not: string,
  rng: Rng,
  prefer?: string,
): Word[] {
  const letters = shuffle(
    [...BY_INITIAL.keys()].filter((l) => l !== not),
    rng,
  )
  if (prefer && letters.includes(prefer)) {
    letters.splice(letters.indexOf(prefer), 1)
    letters.unshift(prefer)
  }
  return letters.slice(0, n).map((l) => shuffle(BY_INITIAL.get(l)!, rng)[0])
}

function animalTask(n: number, rng: Rng): SoundTask {
  const options = shuffle(ANIMALS, rng).slice(0, n)
  return { kind: 'animal', animal: options[Math.floor(rng() * n)], options }
}

function likeTask(n: number, tricky: boolean, rng: Rng): SoundTask {
  const letters = [...BY_INITIAL.entries()].filter(([, ws]) => ws.length >= 2)
  const [letter, words] = letters[Math.floor(rng() * letters.length)]
  const [ref, answer] = shuffle(words, rng)
  const others = distractors(
    n - 1,
    letter,
    rng,
    tricky ? SIMILAR[letter] : undefined,
  )
  return {
    kind: 'like',
    ref,
    answer,
    options: shuffle([answer, ...others], rng),
  }
}

function letterTask(n: number, tricky: boolean, rng: Rng): SoundTask {
  const letters = [...BY_INITIAL.keys()]
  const letter = letters[Math.floor(rng() * letters.length)]
  const answer = shuffle(BY_INITIAL.get(letter)!, rng)[0]
  const others = distractors(
    n - 1,
    letter,
    rng,
    tricky ? SIMILAR[letter] : undefined,
  )
  return {
    kind: 'letter',
    letter,
    answer,
    options: shuffle([answer, ...others], rng),
  }
}

const ALPHABET = 'ABDEFGHIKLMNOPRSTUWZ'

function buildTask(len: number, extra: number, rng: Rng): SoundTask {
  const pool = WORDS.filter((w) => w.word.length === len && isBuildable(w.word))
  const target = pool[Math.floor(rng() * pool.length)]
  const letters = [...target.word.toUpperCase()]
  const spare = shuffle(
    [...ALPHABET].filter((l) => !letters.includes(l)),
    rng,
  ).slice(0, extra)
  let tiles = shuffle([...letters, ...spare], rng)
  // Nicht schon in der richtigen Reihenfolge anbieten
  if (tiles.slice(0, len).join('') === letters.join(''))
    tiles = [...tiles.slice(1), tiles[0]]
  return { kind: 'build', target, tiles }
}

export function soundTask(
  age: PlayAge,
  step: number,
  rng: Rng = Math.random,
): SoundTask {
  switch (age) {
    case 3:
      return animalTask([2, 3, 4][step], rng)
    case 4:
      return likeTask([2, 3, 4][step], step === 2, rng)
    case 5:
      return letterTask([3, 4, 4][step], step === 2, rng)
    case 6:
      return [
        () => buildTask(3, 0, rng),
        () => buildTask(4, 1, rng),
        () => buildTask(5, 2, rng),
      ][step]()
  }
}

/** Was auf dem Bildschirm steht. */
export function soundQuestion(task: SoundTask): string {
  switch (task.kind) {
    case 'animal':
      return `Wer macht „${task.animal.sound}“?`
    case 'like':
      return `Was fängt an wie ${task.ref.word}?`
    case 'letter':
      return `Was fängt mit ${task.letter} an?`
    case 'build':
      return 'Lege das Wort!'
  }
}

/** Was vorgelesen wird: bei Bildern auch die Namen der Bilder zur Wahl. */
export function soundSay(task: SoundTask): string {
  switch (task.kind) {
    case 'animal':
      return `Wer macht ${task.animal.sound}?`
    case 'like':
      return `Was fängt an wie ${task.ref.word}? ${task.options.map((o) => o.word).join(', ')}.`
    case 'letter':
      return `Was fängt mit ${task.letter} an? ${task.options.map((o) => o.word).join(', ')}.`
    case 'build':
      return `Lege das Wort ${task.target.word}.`
  }
}

/** Gleiche Aufgabe = dasselbe gesuchte Tier, Bild, Buchstabe oder Wort */
export function soundKey(task: SoundTask): string {
  switch (task.kind) {
    case 'animal':
      return task.animal.name
    case 'like':
      return task.ref.word
    case 'letter':
      return task.letter
    case 'build':
      return task.target.word
  }
}
