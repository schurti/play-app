import type { Game, Season } from '../games/types'

const MS_PER_DAY = 864e5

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

/**
 * Spiel des Tages: gleiches Spiel für den ganzen lokalen Kalendertag.
 * Jeden zweiten Tag kommt ein Spiel zur aktuellen Jahreszeit, sonst ein
 * ganzjähriges. Spiele, die nur zu einer anderen Jahreszeit passen, kommen nie.
 */
export function gameOfTheDay(games: readonly Game[], date: Date): Game {
  const day = Math.floor(
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / MS_PER_DAY,
  )
  const season = seasonOf(date)
  const seasonal = games.filter((g) => fitsSeason(g, season))
  const yearRound = games.filter((g) => !g.seasons?.length)
  const pool = day % 2 === 0 && seasonal.length ? seasonal : yearRound
  return pool[Math.floor(day / 2) % pool.length]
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
