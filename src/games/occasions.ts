/** Anlässe im Jahreslauf, zu denen Spiele besonders passen. */
export type Occasion =
  | 'samichlaus'
  | 'advent'
  | 'silvester'
  | 'fasnacht'
  | 'ostern'
  | 'august'
  | 'raebeliechtli'

export interface OccasionInfo {
  /** Kurz, z. B. für „Spiel des Tages · Ostern“ */
  name: string
  emoji: string
  /** Überschrift auf Entdecken */
  title: string
}

export const OCCASIONS: Record<Occasion, OccasionInfo> = {
  samichlaus: {
    name: 'Samichlaus',
    emoji: '🎅',
    title: 'Bald kommt der Samichlaus',
  },
  advent: {
    name: 'Advent',
    emoji: '🎄',
    title: 'Advent & Weihnachten',
  },
  silvester: {
    name: 'Silvester',
    emoji: '🎆',
    title: 'Silvester & Neujahr',
  },
  fasnacht: { name: 'Fasnacht', emoji: '🎭', title: 'Fasnacht' },
  ostern: { name: 'Ostern', emoji: '🐰', title: 'Ostern' },
  august: { name: '1. August', emoji: '🏮', title: 'Zum 1. August' },
  raebeliechtli: {
    name: 'Räbeliechtli',
    emoji: '🕯️',
    title: 'Räbeliechtli-Zeit',
  },
}
