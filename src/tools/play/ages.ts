/** Altersstufen der Bildschirm-Spiele: 3 steht für „2–3 Jahre“, 6 für „6 und älter“. */
export type PlayAge = 3 | 4 | 5 | 6

export const PLAY_AGES: readonly PlayAge[] = [3, 4, 5, 6]

export const AGE_LABELS: Record<PlayAge, string> = {
  3: '2–3 J.',
  4: '4 J.',
  5: '5 J.',
  6: '6+ J.',
}

const KEY = 'play-app:play-age'

/** Altersstufen, die ein Spiel ab `minAge` anbietet. */
export function agesFor(minAge: number): PlayAge[] {
  return PLAY_AGES.filter((a) => a >= Math.min(6, Math.max(3, minAge)))
}

function toAge(n: number): PlayAge | null {
  if (!Number.isInteger(n) || n < 1) return null
  return Math.min(6, Math.max(3, n)) as PlayAge
}

export function loadAge(): PlayAge | null {
  try {
    return toAge(Number(localStorage.getItem(KEY)))
  } catch {
    return null
  }
}

export function saveAge(age: PlayAge): void {
  try {
    localStorage.setItem(KEY, String(age))
  } catch {
    /* privater Modus: nicht merken */
  }
}

/**
 * Startalter: zuerst der Altersfilter aus der URL (`?alter=`), dann das zuletzt
 * gewählte Alter, sonst die jüngste Stufe des Spiels. Immer eine Stufe des Spiels.
 */
export function initialAge(
  ages: readonly PlayAge[],
  filterAge: number,
  stored: PlayAge | null,
): PlayAge {
  const wish = toAge(filterAge) ?? stored ?? ages[0]
  return ages.includes(wish)
    ? wish
    : wish < ages[0]
      ? ages[0]
      : ages[ages.length - 1]
}
