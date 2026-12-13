/** Reine Logik der Mal-Tafel: Striche, Glättung und Rückgängig. */

export type Point = readonly [number, number]

export interface Stroke {
  color: string
  size: number
  /** Radiergummi: löscht statt zu malen. */
  erase: boolean
  points: Point[]
}

/** Ein Schritt der Zeichnung: ein Strich oder „alles löschen“. */
export type Action = { kind: 'stroke'; stroke: Stroke } | { kind: 'clear' }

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
