/**
 * Reine Logik der Mal-Tafel: Striche, Glättung, Rückgängig, Papier-Koordinaten,
 * Speichern und das Haus vom Nikolaus.
 */

/**
 * Punkt in Papier-Koordinaten: Das Papier ist ein Quadrat von PAPER × PAPER
 * Einheiten, mittig in die Tafel eingepasst. So passen Striche und Vorlagen
 * bei jeder Grösse (Dialog, Vollbild, gedreht) zusammen. Gemalt werden darf
 * auch daneben.
 */
export type Point = readonly [number, number]

export const PAPER = 1000

export interface Stroke {
  color: string
  /** Dicke in Papier-Einheiten */
  size: number
  /** Radiergummi: löscht statt zu malen. */
  erase: boolean
  /** Spiegelbildlich an der senkrechten Mittellinie verdoppeln. */
  mirror?: boolean
  points: Point[]
}

/**
 * Ein Schritt der Zeichnung: ein Strich oder ein neues Blatt. Ein neues
 * Blatt löscht alles und trägt die Vorlage (`page`), die darauf liegt.
 */
export type Action =
  { kind: 'stroke'; stroke: Stroke } | { kind: 'clear'; page?: string }

/** Kurvenstück von `from` nach `to`; mit `ctrl` als Kontrollpunkt einer Bézierkurve. */
export interface Segment {
  from: Point
  ctrl?: Point
  to: Point
}

const mid = (a: Point, b: Point): Point => [
  (a[0] + b[0]) / 2,
  (a[1] + b[1]) / 2,
]

/**
 * Das Stück, das hinzukommt, wenn Punkt `i` (ab 1) neu zum Strich kommt.
 * Gezeichnet wird von Mittelpunkt zu Mittelpunkt, mit dem Punkt dazwischen
 * als Kontrollpunkt. So werden Ecken zu Kurven, und Stücke schliessen
 * nahtlos aneinander an.
 */
export function segmentAt(points: readonly Point[], i: number): Segment {
  const p = points[i - 1]
  const q = points[i]
  if (i === 1) return { from: p, to: mid(p, q) }
  return { from: mid(points[i - 2], p), ctrl: p, to: mid(p, q) }
}

/** Das letzte Stück beim Loslassen: vom letzten Mittelpunkt bis zum Endpunkt. */
export function tailSegment(points: readonly Point[]): Segment | null {
  const n = points.length
  if (n < 2) return null
  return { from: mid(points[n - 2], points[n - 1]), to: points[n - 1] }
}

/** Alle Stücke eines fertigen Strichs, in derselben Reihenfolge wie beim Malen. */
export function strokeSegments(points: readonly Point[]): Segment[] {
  const out: Segment[] = []
  for (let i = 1; i < points.length; i++) out.push(segmentAt(points, i))
  const tail = tailSegment(points)
  if (tail) out.push(tail)
  return out
}

/** Die sichtbaren Striche: alles nach dem letzten „alles löschen“. */
export function visibleStrokes(actions: readonly Action[]): Stroke[] {
  const out: Stroke[] = []
  for (const a of actions) {
    if (a.kind === 'clear') out.length = 0
    else out.push(a.stroke)
  }
  return out
}

/** Ist gerade etwas auf der Tafel? (Dann hat „Neu“ etwas zu tun.) */
export function hasDrawing(actions: readonly Action[]): boolean {
  return visibleStrokes(actions).length > 0
}

/** Die Vorlage des aktuellen Blatts (vom letzten neuen Blatt, sonst `start`). */
export function currentPage(
  actions: readonly Action[],
  start: string | undefined,
): string | undefined {
  for (let i = actions.length - 1; i >= 0; i--) {
    const a = actions[i]
    if (a.kind === 'clear') return a.page
  }
  return start
}

/** Massstab und Versatz, mit denen das Papier in eine Tafel w × h passt. */
export interface View {
  scale: number
  x: number
  y: number
}

export function viewFor(w: number, h: number): View {
  const scale = Math.min(w, h) / PAPER
  return { scale, x: (w - PAPER * scale) / 2, y: (h - PAPER * scale) / 2 }
}

/** Bildschirm-Punkt (relativ zur Tafel, CSS-Pixel) in Papier-Koordinaten. */
export function toPaper(v: View, x: number, y: number): Point {
  if (!v.scale) return [x, y]
  return [Math.round((x - v.x) / v.scale), Math.round((y - v.y) / v.scale)]
}

const STORE_VERSION = 1
/** Grössere Zeichnungen werden nicht gespeichert (Speicher der Sitzung). */
const STORE_MAX = 2_000_000

/** Zeichnung als Text für den Speicher der Sitzung, oder null wenn zu gross. */
export function serializeDrawing(actions: readonly Action[]): string | null {
  const s = JSON.stringify({ v: STORE_VERSION, actions })
  return s.length > STORE_MAX ? null : s
}

const isPoint = (p: unknown): p is Point =>
  Array.isArray(p) &&
  p.length === 2 &&
  typeof p[0] === 'number' &&
  typeof p[1] === 'number'

function isAction(a: unknown): a is Action {
  if (!a || typeof a !== 'object') return false
  const o = a as Record<string, unknown>
  if (o.kind === 'clear')
    return o.page === undefined || typeof o.page === 'string'
  if (o.kind !== 'stroke' || !o.stroke || typeof o.stroke !== 'object')
    return false
  const s = o.stroke as Record<string, unknown>
  return (
    typeof s.color === 'string' &&
    typeof s.size === 'number' &&
    typeof s.erase === 'boolean' &&
    Array.isArray(s.points) &&
    s.points.length > 0 &&
    s.points.every(isPoint)
  )
}

/** Gespeicherte Zeichnung lesen; Unlesbares ergibt eine leere Tafel. */
export function parseDrawing(text: string | null): Action[] {
  if (!text) return []
  try {
    const data: unknown = JSON.parse(text)
    if (!data || typeof data !== 'object') return []
    const { v, actions } = data as { v?: unknown; actions?: unknown }
    if (v !== STORE_VERSION || !Array.isArray(actions)) return []
    return actions.every(isAction) ? actions : []
  } catch {
    return []
  }
}

/**
 * Haus vom Nikolaus: Ecken unten links, unten rechts, oben rechts,
 * oben links und Dachspitze (Papier-Koordinaten).
 */
export const HOUSE_CORNERS: readonly Point[] = [
  [250, 850],
  [750, 850],
  [750, 450],
  [250, 450],
  [500, 170],
]
/** Die acht Linien des Hauses als Eckenpaare. */
const HOUSE_EDGES = new Set([
  '0-1',
  '1-2',
  '2-3',
  '0-3',
  '0-2',
  '1-3',
  '3-4',
  '2-4',
])
/** So nah (Papier-Einheiten) muss der Strich an eine Ecke kommen. */
const CORNER_RADIUS = 75

export interface HouseProgress {
  /** Anzahl verschiedener Linien des Hauses, die schon gezogen sind */
  lines: number
  /** Eine Linie wurde doppelt gezogen. */
  twice: boolean
  /** Alle acht Linien, keine doppelt */
  done: boolean
}

/** Wie weit ist ein Strich beim Haus vom Nikolaus? */
export function houseProgress(points: readonly Point[]): HouseProgress {
  const seen = new Set<string>()
  let twice = false
  let last = -1
  for (const [x, y] of points) {
    const i = HOUSE_CORNERS.findIndex(
      ([cx, cy]) => Math.hypot(x - cx, y - cy) <= CORNER_RADIUS,
    )
    if (i < 0 || i === last) continue
    if (last >= 0) {
      const key = `${Math.min(i, last)}-${Math.max(i, last)}`
      if (HOUSE_EDGES.has(key)) {
        if (seen.has(key)) twice = true
        seen.add(key)
      }
    }
    last = i
  }
  return { lines: seen.size, twice, done: seen.size === 8 && !twice }
}
