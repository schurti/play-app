import type { Occasion } from '../games/occasions'
import type { Game, Season } from '../games/types'
import { activeOccasion, dayNumber } from './occasions'

export const SEASON_LABEL: Record<Season, { name: string; emoji: string }> = {
  fruehling: { name: 'Frühling', emoji: '🌷' },
  sommer: { name: 'Sommer', emoji: '☀️' },
  herbst: { name: 'Herbst', emoji: '🍂' },
  winter: { name: 'Winter', emoji: '❄️' },
}

/** Meteorologische Jahreszeit: März–Mai Frühling, Juni–August Sommer usw. */
export function seasonOf(date: Date): Season {
  const m = date.getMonth()
  if (m >= 2 && m <= 4) return 'fruehling'
  if (m >= 5 && m <= 7) return 'sommer'
  if (m >= 8 && m <= 10) return 'herbst'
  return 'winter'
}

export const fitsSeason = (g: Game, s: Season) => !!g.seasons?.includes(s)

export interface DailyPick {
  game: Game
  /** Ausgewählt, weil gerade dieser Anlass ist */
  occasion?: Occasion
}

/**
 * Spiel des Tages: gleiches Spiel für den ganzen lokalen Kalendertag.
 * Jeden zweiten Tag kommt ein besonderes Spiel – zum aktuellen Anlass
 * (Samichlaus, Ostern …) oder sonst zur Jahreszeit –, an den anderen Tagen
 * ein ganzjähriges. Spiele, die nur zu einer anderen Jahreszeit oder zu
 * einem Anlass passen, kommen ausserhalb dieser Zeit nie.
 */
export function dailyPick(games: readonly Game[], date: Date): DailyPick {
  const day = dayNumber(date)
  const special = day % 2 === 0
  const occ = activeOccasion(date)
  if (special && occ) {
    const pool = games.filter((g) => g.occasions?.includes(occ.occasion))
    if (pool.length) {
      // jeder besondere Tag im Zeitfenster ein anderes Spiel des Anlasses
      const k = Math.floor(day / 2) - Math.ceil(occ.start / 2)
      return { game: pool[k % pool.length], occasion: occ.occasion }
    }
  }
  const season = seasonOf(date)
  const seasonal = games.filter(
    (g) => fitsSeason(g, season) && !g.occasions?.length,
  )
  const yearRound = games.filter((g) => !g.seasons?.length)
  const pool = special && seasonal.length ? seasonal : yearRound
  return { game: pool[Math.floor(day / 2) % pool.length] }
}

export function gameOfTheDay(games: readonly Game[], date: Date): Game {
  return dailyPick(games, date).game
}

/** Lokaler Kalendertag, z. B. „2026-12-02“. */
export function dayKey(date: Date): string {
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${date.getFullYear()}-${m}-${d}`
}

const PIN_KEY = 'play-app:spiel-des-tages'

type PinStorage = Pick<Storage, 'getItem' | 'setItem'>

/**
 * Spiel des Tages, für den Tag festgehalten: Kommen mit einer neuen Version
 * Spiele dazu, ändert sich die Auswahl erst am nächsten Tag.
 */
export function pinnedGameOfTheDay(
  games: readonly Game[],
  date: Date,
  storage?: PinStorage,
): Game {
  const day = dayKey(date)
  try {
    const s = storage ?? localStorage
    const pin = JSON.parse(s.getItem(PIN_KEY) ?? 'null') as {
      day?: unknown
      id?: unknown
    } | null
    if (pin?.day === day) {
      const g = games.find((x) => x.id === pin.id)
      if (g) return g
    }
  } catch {
    /* privater Modus oder kaputter Eintrag */
  }
  const g = gameOfTheDay(games, date)
  try {
    ;(storage ?? localStorage).setItem(
      PIN_KEY,
      JSON.stringify({ day, id: g.id }),
    )
  } catch {
    /* privater Modus */
  }
  return g
}
