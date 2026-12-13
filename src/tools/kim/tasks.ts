import { shuffle } from '../../lib/random'
import type { PlayAge } from '../play/ages'

type Rng = () => number

/** Was auf dem Tablett liegen kann; je mindestens 13 Dinge */
export const THEMES: readonly { name: string; items: readonly string[] }[] = [
  {
    name: 'Spielsachen',
    items: [
      '🧸',
      '🪀',
      '🎈',
      '🪁',
      '🚂',
      '🎨',
      '🥁',
      '🧩',
      '⚽',
      '🪆',
      '🎲',
      '🎺',
      '🎸',
      '🏀',
      '🛴',
      '🚁',
    ],
  },
  {
    name: 'Essen',
    items: [
      '🍎',
      '🍌',
      '🍇',
      '🍓',
      '🍐',
      '🍊',
      '🍋',
      '🍉',
      '🥕',
      '🥦',
      '🌽',
      '🧀',
      '🍞',
      '🥨',
      '🥚',
      '🍪',
      '🧁',
      '🍒',
    ],
  },
  {
    name: 'Tiere',
    items: [
      '🐰',
      '🐻',
      '🐱',
      '🐶',
      '🐷',
      '🦊',
      '🐸',
      '🐭',
      '🐮',
      '🐔',
      '🦁',
      '🐵',
      '🐼',
      '🐴',
      '🐑',
      '🐘',
      '🐢',
      '🐌',
    ],
  },
  {
    name: 'Sachen im Haus',
    items: [
      '🔑',
      '⏰',
      '☂️',
      '🎁',
      '🕯️',
      '🔔',
      '💡',
      '✏️',
      '🧦',
      '👟',
      '🧢',
      '👓',
      '🧤',
      '🪥',
      '🥄',
      '🧺',
    ],
  },
]

export interface KimTask {
  theme: string
  /** Was zuerst auf dem Tablett liegt, Platz für Platz */
  before: string[]
  /**
   * Was danach daliegt. `null` = leerer Platz (die Kleinen sehen, wo etwas fehlt).
   */
  after: (string | null)[]
  mode: 'missing' | 'swap'
  /** Was weg ist (bei `missing`) */
  missing: string[]
  /** Plätze, die getauscht haben (bei `swap`) */
  swapped: number[]
  /** Zur Auswahl: was weg ist und Dinge, die nie dalagen */
  options: string[]
}

interface Spec {
  n: number
  mode: 'missing' | 'swap'
  /** Wie viele fehlen */
  gone?: number
  /** Bleiben die Plätze, mit Lücke? Sonst wird neu gemischt */
  gap?: boolean
  choices?: number
}

const SPECS: Record<PlayAge, Spec[]> = {
  3: [
    { n: 3, mode: 'missing', gone: 1, gap: true, choices: 3 },
    { n: 3, mode: 'missing', gone: 1, gap: true, choices: 3 },
    { n: 4, mode: 'missing', gone: 1, gap: true, choices: 3 },
  ],
  4: [
    { n: 4, mode: 'missing', gone: 1, gap: true, choices: 3 },
    { n: 5, mode: 'missing', gone: 1, gap: true, choices: 4 },
    { n: 5, mode: 'missing', gone: 1, gap: false, choices: 4 },
  ],
  5: [
    { n: 6, mode: 'missing', gone: 1, gap: false, choices: 4 },
    { n: 6, mode: 'swap' },
    { n: 7, mode: 'missing', gone: 1, gap: false, choices: 4 },
  ],
  6: [
    { n: 7, mode: 'swap' },
    { n: 8, mode: 'missing', gone: 2, gap: false, choices: 5 },
    { n: 8, mode: 'missing', gone: 2, gap: false, choices: 6 },
  ],
}

/**
 * 2–3 J.: 3–4 Dinge, eines fehlt, die Lücke bleibt sichtbar. 4 J.: bis 5 Dinge,
 * zuletzt neu gemischt. 5 J.: 6–7 Dinge, auch „wer hat getauscht?“.
 * 6+ J.: 7–8 Dinge, zwei fehlen.
 */
export function kimTask(
  age: PlayAge,
  step: number,
  rng: Rng = Math.random,
): KimTask {
  const spec = SPECS[age][step]
  const theme = THEMES[Math.floor(rng() * THEMES.length)]
  const pool = shuffle(theme.items, rng)
  const before = pool.slice(0, spec.n)
  if (spec.mode === 'swap') {
    const [a, b] = shuffle(
      before.map((_, i) => i),
      rng,
    )
    const after = [...before]
    ;[after[a], after[b]] = [after[b], after[a]]
    return {
      theme: theme.name,
      before,
      after,
      mode: 'swap',
      missing: [],
      swapped: [a, b].sort((x, y) => x - y),
      options: [],
    }
  }
  const gone = spec.gone ?? 1
  const missing = shuffle(before, rng).slice(0, gone)
  const rest = before.filter((x) => !missing.includes(x))
  const after = spec.gap
    ? before.map((x) => (missing.includes(x) ? null : x))
    : shuffle(rest, rng)
  const never = pool.slice(spec.n, spec.n + (spec.choices ?? 3) - gone)
  return {
    theme: theme.name,
    before,
    after,
    mode: 'missing',
    missing,
    swapped: [],
    options: shuffle([...missing, ...never], rng),
  }
}

export function kimSay(task: KimTask): string {
  const look = 'Schau dir alles gut an und tippe dann auf „Augen zu“.'
  if (task.mode === 'swap') return `${look} Danach tauschen zwei die Plätze.`
  return task.missing.length > 1
    ? `${look} Danach sind zwei Dinge weg.`
    : `${look} Danach ist etwas weg.`
}

export function kimKey(task: KimTask): string {
  return task.before.join('')
}
