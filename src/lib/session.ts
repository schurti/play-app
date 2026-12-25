import { pick } from './random'

/**
 * Gedächtnis für eine Spielsession: Was schon dran war, kommt erst wieder,
 * wenn alles andere durch ist. Es gilt, solange die App offen ist – auch wenn
 * man den Spiel-Dialog schliesst, die Stufe wechselt oder dazwischen etwas
 * anderes spielt. Beim Neuladen beginnt alles von vorne.
 */
const memory = new Map<string, Map<string, number>>()
let clock = 0

/** So oft wird eine neue Aufgabe gesucht, bevor sich eine wiederholen darf. */
export const MAX_TRIES = 60

function usedIn(scope: string): Map<string, number> {
  let used = memory.get(scope)
  if (!used) memory.set(scope, (used = new Map()))
  return used
}

/** Alles vergessen (für Tests). */
export function resetSession(): void {
  memory.clear()
}

/**
 * Zieht `n` verschiedene Einträge, die in dieser Session noch nicht dran waren.
 * Ist die Liste durch, beginnt sie von vorne, aber nicht gleich mit dem
 * zuletzt gezogenen Eintrag. `scope` trennt die Spiele voneinander.
 */
export function drawFresh<T>(
  scope: string,
  items: readonly T[],
  n: number,
  keyOf: (item: T) => string = String,
): T[] {
  const used = usedIn(scope)
  const out: T[] = []
  const hand = new Set<string>()
  let pool = items.filter((it) => !used.has(keyOf(it)))
  while (out.length < n) {
    if (!pool.length) {
      const rest = items.filter((it) => !hand.has(keyOf(it)))
      if (!rest.length) break
      const last = Math.max(...rest.map((it) => used.get(keyOf(it)) ?? 0))
      const older = rest.filter((it) => used.get(keyOf(it)) !== last)
      // Nur diese Liste vergessen: Andere Stufen des Spiels merken sich ihre weiter
      for (const it of rest) used.delete(keyOf(it))
      pool = older.length ? older : rest
    }
    const item = pick(pool)
    const key = keyOf(item)
    pool = pool.filter((it) => keyOf(it) !== key)
    used.set(key, ++clock)
    hand.add(key)
    out.push(item)
  }
  return out
}

/** Ein Eintrag, der in dieser Session noch nicht dran war. */
export function pickFresh<T>(
  scope: string,
  items: readonly T[],
  keyOf?: (item: T) => string,
): T {
  return drawFresh(scope, items, 1, keyOf)[0]
}

/**
 * Wie `pickFresh`, aber für erzeugte Aufgaben: ruft `make` auf, bis etwas
 * Neues kommt. Gibt es nichts Neues mehr, kommt eine Aufgabe, die schon
 * länger her ist (zufällig aus der älteren Hälfte, damit keine feste
 * Reihenfolge entsteht).
 */
export function makeFresh<T>(
  scope: string,
  make: () => T,
  keyOf: (item: T) => string = JSON.stringify,
): T {
  const used = usedIn(scope)
  const known = new Map<string, T>()
  let task: T | undefined
  for (let i = 0; i < MAX_TRIES; i++) {
    const next = make()
    const key = keyOf(next)
    if (!used.has(key)) {
      task = next
      break
    }
    known.set(key, next)
  }
  if (task === undefined) {
    const oldest = [...known.entries()].sort(
      ([a], [b]) => used.get(a)! - used.get(b)!,
    )
    task = pick(oldest.slice(0, Math.ceil(oldest.length / 2)))[1]
  }
  used.set(keyOf(task), ++clock)
  return task
}
