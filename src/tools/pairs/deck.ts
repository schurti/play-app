import { shuffle } from '../../lib/random'
import type { PlayAge } from '../play/ages'

/** Bild-Themen; bei „ähnlich“ kommen alle Paare aus einem Thema. */
export const THEMES: Readonly<Record<string, readonly string[]>> = {
  tiere: [
    '🐶',
    '🐱',
    '🐭',
    '🐰',
    '🦊',
    '🐻',
    '🐼',
    '🐸',
    '🐷',
    '🐮',
    '🐵',
    '🐔',
    '🦁',
    '🐯',
    '🐨',
    '🐧',
  ],
  fruechte: [
    '🍎',
    '🍌',
    '🍇',
    '🍓',
    '🍒',
    '🍐',
    '🍊',
    '🍋',
    '🍉',
    '🍍',
    '🥝',
    '🍑',
  ],
  fahrzeuge: [
    '🚗',
    '🚌',
    '🚒',
    '🚑',
    '🚜',
    '🚲',
    '🚂',
    '✈️',
    '🚀',
    '⛵',
    '🚁',
    '🛴',
  ],
  dinge: [
    '⚽',
    '🎈',
    '🎁',
    '⏰',
    '🔑',
    '☂️',
    '🎸',
    '📚',
    '✏️',
    '🧸',
    '🪁',
    '🎨',
  ],
}

/** Was gehört zusammen? Zwei verschiedene Bilder bilden ein Paar. */
export const TOGETHER: readonly (readonly [string, string])[] = [
  ['🐝', '🍯'],
  ['🐄', '🥛'],
  ['🐔', '🥚'],
  ['🐒', '🍌'],
  ['🐰', '🥕'],
  ['🐶', '🦴'],
  ['🐭', '🧀'],
  ['🦋', '🐛'],
  ['🔑', '🔒'],
  ['🌧️', '☂️'],
  ['🦷', '🪥'],
  ['🧦', '👟'],
]

export type Face = { emoji: string } | { number: number } | { dots: number }

export interface Card {
  /** Position im Spielfeld */
  id: number
  /** Gleiche Nummer = gleiches Paar */
  pair: number
  face: Face
}

export interface PairsTask {
  cards: Card[]
  /** So lange liegen am Anfang alle Karten offen (ms), 0 = gar nicht */
  preview: number
  cols: number
  /** Kurzer Hinweis, wenn die Paare nicht gleich aussehen */
  rule?: string
}

type Kind = 'mixed' | 'similar' | 'concept'

interface Level {
  pairs: number
  preview: number
  kind: Kind
}

/** Karten, Vorschau und Art der Paare je Alter und Stufe (0–2). */
export const LEVELS: Record<PlayAge, readonly Level[]> = {
  3: [
    { pairs: 2, preview: 3000, kind: 'mixed' },
    { pairs: 2, preview: 1500, kind: 'mixed' },
    { pairs: 3, preview: 1500, kind: 'mixed' },
  ],
  4: [
    { pairs: 3, preview: 1500, kind: 'mixed' },
    { pairs: 4, preview: 0, kind: 'mixed' },
    { pairs: 4, preview: 0, kind: 'similar' },
  ],
  5: [
    { pairs: 5, preview: 0, kind: 'mixed' },
    { pairs: 6, preview: 0, kind: 'mixed' },
    { pairs: 6, preview: 0, kind: 'similar' },
  ],
  6: [
    { pairs: 6, preview: 0, kind: 'similar' },
    { pairs: 8, preview: 0, kind: 'similar' },
    { pairs: 8, preview: 0, kind: 'concept' },
  ],
}

/** Spalten: möglichst wenige Zeilen, höchstens vier Spalten bei vielen Karten. */
export function colsFor(cards: number): number {
  if (cards <= 4) return 2
  if (cards === 6) return 3
  if (cards === 10) return 5
  return 4
}

type Rng = () => number

function faces(
  level: Level,
  rng: Rng,
): { faces: [Face, Face][]; rule?: string } {
  const n = level.pairs
  if (level.kind === 'concept') {
    if (rng() < 0.5) {
      const nums = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9], rng).slice(0, n)
      return {
        faces: nums.map((k) => [{ number: k }, { dots: k }]),
        rule: 'Finde die Zahl und die passende Menge.',
      }
    }
    return {
      faces: shuffle(TOGETHER, rng)
        .slice(0, n)
        .map(([a, b]) => [{ emoji: a }, { emoji: b }]),
      rule: 'Finde, was zusammengehört.',
    }
  }
  const themes = Object.values(THEMES).map((th) => shuffle(th, rng))
  let picked: string[]
  if (level.kind === 'similar') {
    picked = themes[Math.floor(rng() * themes.length)].slice(0, n)
  } else {
    // Gemischt: reihum aus allen Themen, damit sich die Bilder gut unterscheiden
    const order = shuffle(themes, rng)
    picked = []
    for (let i = 0; picked.length < n; i++) {
      for (const th of order) if (picked.length < n) picked.push(th[i])
    }
  }
  return { faces: picked.map((e) => [{ emoji: e }, { emoji: e }]) }
}

export function pairsTask(
  age: PlayAge,
  step: number,
  rng: Rng = Math.random,
): PairsTask {
  const level = LEVELS[age][step]
  const { faces: list, rule } = faces(level, rng)
  const cards = shuffle(
    list.flatMap(([a, b], pair) => [
      { pair, face: a },
      { pair, face: b },
    ]),
    rng,
  ).map((c, id) => ({ ...c, id }))
  return { cards, preview: level.preview, cols: colsFor(cards.length), rule }
}

/** Mühelos, ok oder sehr mühsam – nach Anzahl Fehlgriffe im Verhältnis zu den Paaren. */
export function rate(
  misses: number,
  pairs: number,
): 'clean' | 'ok' | 'struggled' {
  if (misses <= pairs) return 'clean'
  if (misses > pairs * 3) return 'struggled'
  return 'ok'
}
