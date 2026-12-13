import { shuffle } from '../../lib/random'
import type { PlayAge } from '../play/ages'

type Rng = () => number

export interface Scene {
  name: string
  items: readonly string[]
}

export const SCENES: readonly Scene[] = [
  {
    name: 'Garten',
    items: ['🌻', '🌷', '🐝', '🐞', '🦋', '🐌', '🍄', '🌳', '🐛', '🌹'],
  },
  {
    name: 'Bauernhof',
    items: ['🐄', '🐷', '🐑', '🐔', '🐴', '🚜', '🐐', '🐤', '🏠', '🐶'],
  },
  {
    name: 'Meer',
    items: ['🐟', '🐡', '🐙', '🦀', '🐚', '🐬', '🐳', '🦈', '⛵', '🐢'],
  },
  {
    name: 'Küche',
    items: ['🍎', '🍌', '🍐', '🥕', '🧀', '🍞', '🥛', '🍓', '🥐', '🍇'],
  },
  {
    name: 'Kinderzimmer',
    items: ['🧸', '🎈', '🪁', '🚗', '🎲', '🧩', '🖍️', '🪀', '📚', '🎸'],
  },
]

/** Ein Feld im Bild: leer oder ein Ding, normal gross oder klein */
export type Cell = { emoji: string; small: boolean } | null

/**
 * Arten von Unterschieden, von leicht nach schwer:
 * fehlt, kommt dazu, ganz anderes Ding, ähnliches Ding, kleiner.
 */
export type DiffKind = 'missing' | 'extra' | 'far' | 'near' | 'small'

export interface SpotTask {
  scene: string
  cols: number
  rows: number
  /** Das Vorlage-Bild oben */
  top: Cell[]
  /** Das Bild unten mit den Unterschieden */
  bottom: Cell[]
  /** Felder mit einem Unterschied */
  diffs: number[]
}

interface Spec {
  cols: number
  rows: number
  items: number
  diffs: number
  kinds: readonly DiffKind[]
}

const EASY: readonly DiffKind[] = ['missing', 'far']
const MID: readonly DiffKind[] = ['missing', 'far', 'extra']
const HARD: readonly DiffKind[] = ['missing', 'extra', 'far', 'near']
const ALL: readonly DiffKind[] = ['missing', 'extra', 'far', 'near', 'small']
const FINE: readonly DiffKind[] = ['missing', 'extra', 'near', 'small']

const spec = (
  cols: number,
  rows: number,
  items: number,
  diffs: number,
  kinds: readonly DiffKind[],
): Spec => ({ cols, rows, items, diffs, kinds })

/** 2–3 J. ein grosser Unterschied, 4 J. zwei, 5 J. drei, 6+ J. bis fünf feine */
const SPECS: Record<PlayAge, readonly Spec[]> = {
  3: [spec(3, 2, 3, 1, EASY), spec(3, 2, 4, 1, EASY), spec(4, 2, 5, 1, MID)],
  4: [spec(3, 2, 4, 2, MID), spec(4, 2, 5, 2, MID), spec(4, 3, 7, 2, HARD)],
  5: [spec(4, 3, 7, 3, HARD), spec(4, 3, 8, 3, ALL), spec(4, 3, 9, 3, FINE)],
  6: [spec(4, 3, 9, 4, ALL), spec(4, 4, 11, 5, ALL), spec(4, 4, 12, 5, FINE)],
}

export function spotTask(
  age: PlayAge,
  step: number,
  rng: Rng = Math.random,
): SpotTask {
  const { cols, rows, items, diffs, kinds } = SPECS[age][step]
  const cells = cols * rows
  const scene = SCENES[Math.floor(rng() * SCENES.length)]
  const pool = shuffle(scene.items, rng)
  const top: Cell[] = Array.from({ length: cells }, () => null)
  const spots = shuffle(
    Array.from({ length: cells }, (_, i) => i),
    rng,
  )
  spots.slice(0, items).forEach((cell, i) => {
    top[cell] = { emoji: pool[i % pool.length], small: false }
  })
  const unused = pool.slice(items)
  const pickNear = (not: string) => {
    const choice = unused.length
      ? unused.shift()!
      : pool.find((e) => e !== not)!
    return choice
  }
  const others = SCENES.filter((x) => x !== scene)

  const bottom = [...top]
  const found: number[] = []
  // Leere und besetzte Felder durchgehen, bis genug Unterschiede gesetzt sind
  for (const cell of shuffle(spots, rng)) {
    if (found.length === diffs) break
    const c = top[cell]
    const fits = kinds.filter((k) => (k === 'extra' ? !c : !!c))
    if (fits.length === 0) continue
    const kind = fits[Math.floor(rng() * fits.length)]
    if (kind === 'extra') {
      bottom[cell] = { emoji: pickNear(''), small: false }
    } else if (c) {
      if (kind === 'missing') bottom[cell] = null
      else if (kind === 'small') bottom[cell] = { ...c, small: true }
      else if (kind === 'near')
        bottom[cell] = { emoji: pickNear(c.emoji), small: false }
      else {
        const other = others[Math.floor(rng() * others.length)].items
        bottom[cell] = {
          emoji: other[Math.floor(rng() * other.length)],
          small: false,
        }
      }
    }
    found.push(cell)
  }
  return {
    scene: scene.name,
    cols,
    rows,
    top,
    bottom,
    diffs: found.sort((a, b) => a - b),
  }
}

export function spotSay(task: SpotTask): string {
  const n = task.diffs.length
  return n === 1
    ? 'Im unteren Bild ist etwas anders. Tippe es an!'
    : `Im unteren Bild sind ${n} Dinge anders. Findest du sie?`
}

export function spotKey(task: SpotTask): string {
  return JSON.stringify(task.top)
}
