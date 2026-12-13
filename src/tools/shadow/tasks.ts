import { shuffle } from '../../lib/random'
import type { PlayAge } from '../play/ages'

type Rng = () => number

/**
 * Gruppen mit ähnlichen Umrissen. Innerhalb einer Gruppe ähneln sich die
 * Schatten, sind aber noch unterscheidbar (ganz runde Dinge wie Orange und
 * Ball fehlen deshalb, ebenso Paare wie Bär und Panda).
 */
export const SHADOW_GROUPS: readonly (readonly string[])[] = [
  ['🐶', '🐱', '🐰', '🐻', '🦊', '🐭', '🐨', '🦁', '🐮', '🐷', '🐸', '🐵'],
  ['🐔', '🐦', '🐤', '🦆', '🐧', '🦉', '🦜'],
  ['🐟', '🐡', '🦈', '🐬', '🐳', '🐙', '🦀'],
  ['🍎', '🍐', '🍋', '🍌', '🍇', '🍓', '🍒', '🍍'],
  ['🚗', '🚌', '🚜', '🚒', '🚲', '🛴', '🏍️'],
  ['✈️', '🚁', '🚀', '⛵', '🚢', '🚂'],
  ['🔨', '🔧', '🪚', '✂️', '✏️', '🔑', '☂️'],
  ['🎈', '🪁', '🧸', '🧩', '🪀', '🎸', '🎺'],
  ['🎩', '👑', '👒', '🧢', '👟', '👢', '🧤', '🧦'],
  ['🌻', '🌷', '🌹', '🌳', '🌲', '🌵', '🍀'],
  ['🐌', '🐢', '🐝', '🐞', '🦋', '🐛', '🐜', '🦎', '🐍'],
]

export interface ShadowTask {
  /** Das Bild, zu dem der Schatten gesucht wird */
  target: string
  /** Schatten zur Wahl, einer davon ist `target` */
  options: string[]
  /** Drehung je Schatten in Grad (gleiche Reihenfolge wie `options`) */
  turns: number[]
}

interface Spec {
  /** Schatten zur Wahl */
  n: number
  /** Wie viele falsche aus derselben Gruppe (ähnlich) */
  similar: number
  /** Schatten gedreht (ab 6 Jahren) */
  turn: boolean
}

const spec = (n: number, similar: number, turn = false): Spec => ({
  n,
  similar,
  turn,
})

/** Stufen je Alter: mehr Schatten, ähnlichere, zuletzt gedreht */
const SPECS: Record<PlayAge, readonly Spec[]> = {
  3: [spec(2, 0), spec(2, 0), spec(3, 0)],
  4: [spec(3, 0), spec(3, 1), spec(4, 1)],
  5: [spec(4, 2), spec(4, 3), spec(5, 4)],
  6: [spec(4, 3, true), spec(5, 4, true), spec(6, 5, true)],
}

const TURNS = [90, 180, 270]

export function shadowTask(
  age: PlayAge,
  step: number,
  rng: Rng = Math.random,
): ShadowTask {
  const { n, similar, turn } = SPECS[age][step]
  const groups = shuffle(SHADOW_GROUPS, rng)
  const home = groups.find((g) => g.length > similar)!
  const [target, ...same] = shuffle(home, rng)
  // Unähnliche Schatten: je einer aus anderen Gruppen
  const far = groups
    .filter((g) => g !== home)
    .map((g) => g[Math.floor(rng() * g.length)])
  const wrong = [...same.slice(0, similar), ...far.slice(0, n - 1 - similar)]
  const options = shuffle([target, ...wrong], rng)
  return {
    target,
    options,
    turns: options.map(() =>
      // Ab 6 Jahren ist jeder Schatten gedreht, auch der richtige
      turn ? TURNS[Math.floor(rng() * TURNS.length)] : 0,
    ),
  }
}

export function shadowKey(task: ShadowTask): string {
  return task.target
}
