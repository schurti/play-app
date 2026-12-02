import type { Occasion } from '../games/occasions'

const MS_PER_DAY = 864e5

/** Tage seit 1970 für den lokalen Kalendertag (unabhängig von der Uhrzeit). */
export function dayNumber(date: Date): number {
  return Math.floor(
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / MS_PER_DAY,
  )
}

const dayOf = (y: number, month: number, d: number) =>
  dayNumber(new Date(y, month, d))

/** Ostersonntag (gregorianisch, anonymer Algorithmus). */
export function easter(year: number): Date {
  const a = year % 19
  const b = Math.floor(year / 100)
  const c = year % 100
  const d = Math.floor(b / 4)
  const e = b % 4
  const f = Math.floor((b + 8) / 25)
  const g = Math.floor((b - f + 1) / 3)
  const h = (19 * a + b - d - g + 15) % 30
  const i = Math.floor(c / 4)
  const k = c % 4
  const l = (32 + 2 * e + 2 * i - h - k) % 7
  const m = Math.floor((a + 11 * h + 22 * l) / 451)
  const n = h + l - 7 * m + 114
  return new Date(year, Math.floor(n / 31) - 1, (n % 31) + 1)
}

/** Erster Adventssonntag: vier Sonntage vor Weihnachten. */
export function firstAdvent(year: number): Date {
  const christmas = new Date(year, 11, 25)
  const fourth = 25 - (christmas.getDay() || 7)
  return new Date(year, 11, fourth - 21)
}

/** Zeitfenster [erster, letzter Tag] eines Anlasses, der im Jahr `y` beginnt. */
function window(o: Occasion, y: number): [number, number] {
  switch (o) {
    case 'samichlaus':
      return [dayOf(y, 11, 1), dayOf(y, 11, 6)]
    case 'advent':
      // ein paar Tage vorher: Adventskranz und -kalender wollen gebastelt sein
      return [dayNumber(firstAdvent(y)) - 3, dayOf(y, 11, 26)]
    case 'silvester':
      return [dayOf(y, 11, 28), dayOf(y + 1, 0, 1)]
    case 'fasnacht': {
      // vom Schmutzigen Donnerstag bis nach der Basler Fasnacht
      const e = dayNumber(easter(y))
      return [e - 52, e - 39]
    }
    case 'ostern': {
      const e = dayNumber(easter(y))
      return [e - 8, e + 1]
    }
    case 'august':
      return [dayOf(y, 6, 28), dayOf(y, 7, 1)]
    case 'raebeliechtli':
      return [dayOf(y, 10, 3), dayOf(y, 10, 12)]
  }
}

/** Bei Überschneidungen gewinnt der speziellere Anlass (Samichlaus vor Advent). */
const PRIORITY: readonly Occasion[] = [
  'samichlaus',
  'silvester',
  'ostern',
  'fasnacht',
  'august',
  'raebeliechtli',
  'advent',
]

export interface ActiveOccasion {
  occasion: Occasion
  /** Erster Tag des Zeitfensters (Tage seit 1970) */
  start: number
}

/** Der Anlass, der an diesem Tag gerade ist – oder null. */
export function activeOccasion(date: Date): ActiveOccasion | null {
  const day = dayNumber(date)
  const y = date.getFullYear()
  for (const occasion of PRIORITY) {
    for (const year of [y, y - 1]) {
      const [start, end] = window(occasion, year)
      if (day >= start && day <= end) return { occasion, start }
    }
  }
  return null
}
